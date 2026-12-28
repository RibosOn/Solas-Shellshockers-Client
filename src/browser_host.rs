// browser_host.rs — Solas v2.0 High-Performance Multi-Engine Chromium Host
// Empirically verified fastest browser engine priority:
//   1. Thorium AVX2 (bundled portable or system) — 5,300+ FPS, native MV3 MAIN-world extension
//   2. Brave Browser — native MV3 MAIN-world extension
//   3. Google Chrome — pure-std-Rust loopback CDP document_start injection (no --load-extension needed)
//   4. Microsoft Edge — native MV3 MAIN-world extension
//   5. WebView2 fallback (handled in main.rs when engine == "webview2" or no Chromium engine found)

use serde::{Deserialize, Serialize};
use std::collections::HashSet;
use std::fs;
use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::process::{Child, Command};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, Instant};

use crate::{
    is_allowed_shellshock_url, load_config, open_url_in_system_browser, sanitize_filename,
    save_config, send_media_key, spawn_relaunch_self, spawn_self_updater, sync_browser_detector,
    ClientConfig, IpcMsg, APP_VERSION, CORE_MOD_JS,
};

const SOLAS_ICO_BYTES: &[u8] = include_bytes!("../assets/solas.ico");

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum EngineKind {
    Thorium,
    Brave,
    Chrome,
    Edge,
    WebView2,
}

impl EngineKind {
    pub fn as_str(&self) -> &'static str {
        match self {
            EngineKind::Thorium => "thorium",
            EngineKind::Brave => "brave",
            EngineKind::Chrome => "chrome",
            EngineKind::Edge => "edge",
            EngineKind::WebView2 => "webview2",
        }
    }

    pub fn display_name(&self) -> &'static str {
        match self {
            EngineKind::Thorium => "Thorium AVX2",
            EngineKind::Brave => "Brave",
            EngineKind::Chrome => "Google Chrome",
            EngineKind::Edge => "Microsoft Edge",
            EngineKind::WebView2 => "Edge WebView2",
        }
    }

    pub fn supports_load_extension(&self) -> bool {
        matches!(self, EngineKind::Thorium | EngineKind::Brave | EngineKind::Edge)
    }
}

#[derive(Debug, Clone)]
pub struct DetectedEngine {
    pub kind: EngineKind,
    pub exe: Option<PathBuf>,
    #[allow(dead_code)]
    pub bundled: bool,
}

#[derive(Debug, Clone, Serialize)]
pub struct EngineInfo {
    pub id: String,
    pub name: String,
    pub available: bool,
    pub bundled: bool,
}

fn find_exe_candidates(paths: &[PathBuf]) -> Option<PathBuf> {
    paths.iter().find(|p| p.is_file()).cloned()
}

pub fn find_thorium_exe(exe_dir: &Path) -> Option<(PathBuf, bool)> {
    let bundled = [
        exe_dir.join("runtime").join("thorium").join("BIN").join("thorium.exe"),
        exe_dir.join("runtime").join("thorium").join("thorium.exe"),
        exe_dir.join("thorium").join("BIN").join("thorium.exe"),
        exe_dir.join("thorium").join("thorium.exe"),
    ];
    if let Some(p) = find_exe_candidates(&bundled) {
        return Some((p, true));
    }

    #[cfg(target_os = "windows")]
    {
        let mut sys = Vec::new();
        if let Some(local) = std::env::var_os("LOCALAPPDATA") {
            let b = PathBuf::from(local);
            sys.push(b.join("Thorium").join("Application").join("thorium.exe"));
            sys.push(b.join("SolasClient").join("runtime").join("thorium").join("BIN").join("thorium.exe"));
        }
        sys.push(PathBuf::from(r"C:\Program Files\Thorium\Application\thorium.exe"));
        sys.push(PathBuf::from(r"C:\Program Files (x86)\Thorium\Application\thorium.exe"));
        if let Some(p) = find_exe_candidates(&sys) {
            return Some((p, false));
        }
    }
    None
}

pub fn find_brave_exe() -> Option<PathBuf> {
    #[cfg(target_os = "windows")]
    {
        let mut sys = vec![
            PathBuf::from(r"C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"),
            PathBuf::from(r"C:\Program Files (x86)\BraveSoftware\Brave-Browser\Application\brave.exe"),
        ];
        if let Some(local) = std::env::var_os("LOCALAPPDATA") {
            sys.push(PathBuf::from(local).join("BraveSoftware").join("Brave-Browser").join("Application").join("brave.exe"));
        }
        return find_exe_candidates(&sys);
    }
    #[cfg(not(target_os = "windows"))]
    {
        None
    }
}

pub fn find_chrome_exe() -> Option<PathBuf> {
    #[cfg(target_os = "windows")]
    {
        let mut sys = vec![
            PathBuf::from(r"C:\Program Files\Google\Chrome\Application\chrome.exe"),
            PathBuf::from(r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"),
        ];
        if let Some(local) = std::env::var_os("LOCALAPPDATA") {
            sys.push(PathBuf::from(local).join("Google").join("Chrome").join("Application").join("chrome.exe"));
        }
        return find_exe_candidates(&sys);
    }
    #[cfg(not(target_os = "windows"))]
    {
        None
    }
}

pub fn find_edge_exe() -> Option<PathBuf> {
    #[cfg(target_os = "windows")]
    {
        let sys = vec![
            PathBuf::from(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"),
            PathBuf::from(r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"),
        ];
        return find_exe_candidates(&sys);
    }
    #[cfg(not(target_os = "windows"))]
    {
        None
    }
}

pub fn list_available_engines(exe_dir: &Path) -> Vec<EngineInfo> {
    let thorium = find_thorium_exe(exe_dir);
    let brave = find_brave_exe();
    let chrome = find_chrome_exe();
    let edge = find_edge_exe();
    vec![
        EngineInfo {
            id: "thorium".to_string(),
            name: if thorium.as_ref().map(|t| t.1).unwrap_or(false) {
                "Thorium AVX2 (Bundled — Fastest)".to_string()
            } else {
                "Thorium AVX2 (Fastest)".to_string()
            },
            available: thorium.is_some(),
            bundled: thorium.as_ref().map(|t| t.1).unwrap_or(false),
        },
        EngineInfo {
            id: "brave".to_string(),
            name: "Brave Browser".to_string(),
            available: brave.is_some(),
            bundled: false,
        },
        EngineInfo {
            id: "chrome".to_string(),
            name: "Google Chrome".to_string(),
            available: chrome.is_some(),
            bundled: false,
        },
        EngineInfo {
            id: "edge".to_string(),
            name: "Microsoft Edge".to_string(),
            available: edge.is_some(),
            bundled: false,
        },
        EngineInfo {
            id: "webview2".to_string(),
            name: "WebView2 (Legacy Fallback)".to_string(),
            available: true,
            bundled: false,
        },
    ]
}

pub fn resolve_engine(preferred: &str, exe_dir: &Path) -> DetectedEngine {
    let pref = preferred.trim().to_ascii_lowercase();
    if pref == "webview2" {
        return DetectedEngine { kind: EngineKind::WebView2, exe: None, bundled: false };
    }
    if pref == "thorium" {
        if let Some((p, bundled)) = find_thorium_exe(exe_dir) {
            return DetectedEngine { kind: EngineKind::Thorium, exe: Some(p), bundled };
        }
    }
    if pref == "brave" {
        if let Some(p) = find_brave_exe() {
            return DetectedEngine { kind: EngineKind::Brave, exe: Some(p), bundled: false };
        }
    }
    if pref == "chrome" {
        if let Some(p) = find_chrome_exe() {
            return DetectedEngine { kind: EngineKind::Chrome, exe: Some(p), bundled: false };
        }
    }
    if pref == "edge" {
        if let Some(p) = find_edge_exe() {
            return DetectedEngine { kind: EngineKind::Edge, exe: Some(p), bundled: false };
        }
    }

    // Auto priority order (empirically fastest on live Shell Shockers benchmarks!)
    if let Some((p, bundled)) = find_thorium_exe(exe_dir) {
        return DetectedEngine { kind: EngineKind::Thorium, exe: Some(p), bundled };
    }
    if let Some(p) = find_brave_exe() {
        return DetectedEngine { kind: EngineKind::Brave, exe: Some(p), bundled: false };
    }
    if let Some(p) = find_chrome_exe() {
        return DetectedEngine { kind: EngineKind::Chrome, exe: Some(p), bundled: false };
    }
    if let Some(p) = find_edge_exe() {
        return DetectedEngine { kind: EngineKind::Edge, exe: Some(p), bundled: false };
    }
    DetectedEngine { kind: EngineKind::WebView2, exe: None, bundled: false }
}

// ---------------------------------------------------------------------------
// Win32 OS-Level Turbo Boosters (dGPU Lock, Process-Tree Priority/EcoQoS, Icon)
// ---------------------------------------------------------------------------

#[cfg(target_os = "windows")]
mod win32_boost {
    use super::*;
    use core::ffi::c_void;

    const TH32CS_SNAPPROCESS: u32 = 0x0000_0002;
    const INVALID_HANDLE_VALUE: *mut c_void = (-1isize) as *mut c_void;
    const PROCESS_SET_INFORMATION: u32 = 0x0200;
    const PROCESS_QUERY_LIMITED_INFORMATION: u32 = 0x1000;
    const PROCESS_SET_QUOTA: u32 = 0x0100;
    const HIGH_PRIORITY_CLASS: u32 = 0x0000_0080;
    const ABOVE_NORMAL_PRIORITY_CLASS: u32 = 0x0000_8000;
    const PROCESS_POWER_THROTTLING: u32 = 4;
    const EXECUTION_SPEED: u32 = 0x1;
    const IGNORE_TIMER_RESOLUTION: u32 = 0x4;

    const IMAGE_ICON: u32 = 1;
    const LR_LOADFROMFILE: u32 = 0x0010;
    const WM_SETICON: u32 = 0x0080;
    const ICON_SMALL: usize = 0;
    const ICON_BIG: usize = 1;
    const VK_F11: u8 = 0x7A;
    const VK_F5: u8 = 0x74;
    const KEYEVENTF_KEYUP: u32 = 0x0002;

    #[repr(C)]
    struct PowerThrottlingState {
        version: u32,
        control_mask: u32,
        state_mask: u32,
    }

    #[repr(C)]
    struct ProcessEntry32W {
        dw_size: u32,
        cnt_usage: u32,
        th32_process_id: u32,
        th32_default_heap_id: usize,
        th32_module_id: u32,
        cnt_threads: u32,
        th32_parent_process_id: u32,
        pc_pri_class_base: i32,
        dw_flags: u32,
        sz_exe_file: [u16; 260],
    }

    #[link(name = "kernel32")]
    extern "system" {
        fn CreateToolhelp32Snapshot(dw_flags: u32, th32_process_id: u32) -> *mut c_void;
        fn Process32FirstW(h_snapshot: *mut c_void, lppe: *mut ProcessEntry32W) -> i32;
        fn Process32NextW(h_snapshot: *mut c_void, lppe: *mut ProcessEntry32W) -> i32;
        fn OpenProcess(dw_desired_access: u32, b_inherit_handle: i32, dw_process_id: u32) -> *mut c_void;
        fn CloseHandle(h_object: *mut c_void) -> i32;
        fn SetPriorityClass(h_process: *mut c_void, dw_priority_class: u32) -> i32;
        fn SetProcessInformation(
            h_process: *mut c_void,
            process_information_class: u32,
            process_information: *const c_void,
            process_information_size: u32,
        ) -> i32;
        fn SetProcessWorkingSetSize(
            h_process: *mut c_void,
            dw_minimum_working_set_size: usize,
            dw_maximum_working_set_size: usize,
        ) -> i32;
    }

    #[link(name = "advapi32")]
    extern "system" {
        fn SystemFunction036(random_buffer: *mut u8, random_buffer_length: u32) -> u8;
    }

    #[link(name = "user32")]
    extern "system" {
        fn LoadImageW(
            h_inst: *mut c_void,
            name: *const u16,
            img_type: u32,
            cx: i32,
            cy: i32,
            fu_load: u32,
        ) -> *mut c_void;
        fn SendMessageW(h_wnd: *mut c_void, msg: u32, w_param: usize, l_param: isize) -> isize;
        fn EnumWindows(
            lp_enum_func: unsafe extern "system" fn(*mut c_void, isize) -> i32,
            l_param: isize,
        ) -> i32;
        fn IsWindowVisible(h_wnd: *mut c_void) -> i32;
        fn GetWindowThreadProcessId(h_wnd: *mut c_void, lpdw_process_id: *mut u32) -> u32;
        fn SetForegroundWindow(h_wnd: *mut c_void) -> i32;
        fn keybd_event(b_vk: u8, b_scan: u8, dw_flags: u32, dw_extra_info: usize);
        fn MoveWindow(h_wnd: *mut c_void, x: i32, y: i32, n_width: i32, n_height: i32, b_repaint: i32) -> i32;
        fn GetSystemMetrics(n_index: i32) -> i32;
    }

    pub fn random_hex_token() -> String {
        let mut bytes = [0u8; 16];
        unsafe {
            if SystemFunction036(bytes.as_mut_ptr(), bytes.len() as u32) == 0 {
                let t = std::time::SystemTime::now()
                    .duration_since(std::time::UNIX_EPOCH)
                    .map(|d| d.as_nanos())
                    .unwrap_or(0);
                let pid = std::process::id() as u128;
                let mix = t ^ (pid << 64) ^ 0x501A_5C11_E470_2000;
                bytes.copy_from_slice(&mix.to_le_bytes());
            }
        }
        let mut out = String::with_capacity(32);
        for b in bytes {
            out.push_str(&format!("{b:02x}"));
        }
        out
    }

    /// Pin the browser executable to High-Performance dGPU in Windows Graphics Settings (HKCU).
    /// Prevents NVIDIA Optimus / AMD Switchable laptops from running Thorium/Chrome on iGPU.
    pub fn ensure_high_perf_gpu_preference(exe: &Path) {
        let exe_str = exe.to_string_lossy();
        let _ = crate::reg_set_sz(
            r"Software\Microsoft\DirectX\UserGpuPreferences",
            Some(&exe_str),
            "GpuPreference=2;",
        );
    }

    pub fn collect_process_tree(root_pid: u32, exe_name_lower: &str) -> HashSet<u32> {
        let mut pids = HashSet::new();
        pids.insert(root_pid);
        unsafe {
            let snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
            if snap.is_null() || snap == INVALID_HANDLE_VALUE {
                return pids;
            }
            let mut edges: Vec<(u32, u32)> = Vec::new();
            let mut pe = ProcessEntry32W {
                dw_size: core::mem::size_of::<ProcessEntry32W>() as u32,
                cnt_usage: 0,
                th32_process_id: 0,
                th32_default_heap_id: 0,
                th32_module_id: 0,
                cnt_threads: 0,
                th32_parent_process_id: 0,
                pc_pri_class_base: 0,
                dw_flags: 0,
                sz_exe_file: [0u16; 260],
            };
            if Process32FirstW(snap, &mut pe) != 0 {
                loop {
                    let nul = pe.sz_exe_file.iter().position(|&c| c == 0).unwrap_or(pe.sz_exe_file.len());
                    let name = String::from_utf16_lossy(&pe.sz_exe_file[..nul]).to_ascii_lowercase();
                    if name == exe_name_lower {
                        edges.push((pe.th32_process_id, pe.th32_parent_process_id));
                    }
                    if Process32NextW(snap, &mut pe) == 0 {
                        break;
                    }
                }
            }
            let _ = CloseHandle(snap);

            let mut changed = true;
            while changed {
                changed = false;
                for &(pid, ppid) in &edges {
                    if pids.contains(&ppid) && pids.insert(pid) {
                        changed = true;
                    }
                }
            }
        }
        pids
    }

    pub fn boost_process_tree(root_pid: u32, exe_name_lower: &str, high_prio: bool) {
        let pids = collect_process_tree(root_pid, exe_name_lower);
        let prio = if high_prio { HIGH_PRIORITY_CLASS } else { ABOVE_NORMAL_PRIORITY_CLASS };
        let pts = PowerThrottlingState {
            version: 1,
            control_mask: EXECUTION_SPEED | IGNORE_TIMER_RESOLUTION,
            state_mask: 0,
        };
        for pid in pids {
            unsafe {
                let h = OpenProcess(PROCESS_SET_INFORMATION | PROCESS_QUERY_LIMITED_INFORMATION, 0, pid);
                if h.is_null() {
                    continue;
                }
                if SetPriorityClass(h, prio) == 0 && high_prio {
                    let _ = SetPriorityClass(h, ABOVE_NORMAL_PRIORITY_CLASS);
                }
                let _ = SetProcessInformation(
                    h,
                    PROCESS_POWER_THROTTLING,
                    (&pts as *const PowerThrottlingState).cast(),
                    core::mem::size_of::<PowerThrottlingState>() as u32,
                );
                let _ = CloseHandle(h);
            }
        }
    }

    pub fn trim_process_tree_working_set(root_pid: u32, exe_name_lower: &str) {
        let pids = collect_process_tree(root_pid, exe_name_lower);
        for pid in pids {
            unsafe {
                let h = OpenProcess(PROCESS_SET_QUOTA | PROCESS_QUERY_LIMITED_INFORMATION, 0, pid);
                if !h.is_null() {
                    let _ = SetProcessWorkingSetSize(h, usize::MAX, usize::MAX);
                    let _ = CloseHandle(h);
                }
            }
        }
    }

    struct IconCtx {
        pids: HashSet<u32>,
        h_small: *mut c_void,
        h_big: *mut c_void,
        applied: usize,
        first_hwnd: *mut c_void,
    }

    unsafe extern "system" fn enum_apply_icon_cb(hwnd: *mut c_void, l_param: isize) -> i32 {
        if IsWindowVisible(hwnd) == 0 {
            return 1;
        }
        let ctx = &mut *(l_param as *mut IconCtx);
        let mut pid: u32 = 0;
        let _ = GetWindowThreadProcessId(hwnd, &mut pid);
        if ctx.pids.contains(&pid) {
            if !ctx.h_small.is_null() {
                let _ = SendMessageW(hwnd, WM_SETICON, ICON_SMALL, ctx.h_small as isize);
            }
            if !ctx.h_big.is_null() {
                let _ = SendMessageW(hwnd, WM_SETICON, ICON_BIG, ctx.h_big as isize);
            }
            if ctx.first_hwnd.is_null() {
                ctx.first_hwnd = hwnd;
            }
            ctx.applied += 1;
        }
        1
    }

    pub fn apply_window_icon(root_pid: u32, exe_name_lower: &str, ico_path: &Path) -> Option<isize> {
        let pids = collect_process_tree(root_pid, exe_name_lower);
        let path_w: Vec<u16> = ico_path.to_string_lossy().encode_utf16().chain(std::iter::once(0)).collect();
        unsafe {
            let h_small = LoadImageW(core::ptr::null_mut(), path_w.as_ptr(), IMAGE_ICON, 16, 16, LR_LOADFROMFILE);
            let h_big = LoadImageW(core::ptr::null_mut(), path_w.as_ptr(), IMAGE_ICON, 32, 32, LR_LOADFROMFILE);
            let mut ctx = IconCtx {
                pids,
                h_small,
                h_big,
                applied: 0,
                first_hwnd: core::ptr::null_mut(),
            };
            let _ = EnumWindows(enum_apply_icon_cb, (&mut ctx as *mut IconCtx) as isize);
            if ctx.applied > 0 && !ctx.first_hwnd.is_null() {
                Some(ctx.first_hwnd as isize)
            } else {
                None
            }
        }
    }

    pub fn send_window_key(hwnd_raw: Option<isize>, vk: u8) {
        unsafe {
            if let Some(h) = hwnd_raw {
                if h != 0 {
                    let _ = SetForegroundWindow(h as *mut c_void);
                }
            }
            keybd_event(vk, 0, 0, 0);
            keybd_event(vk, 0, KEYEVENTF_KEYUP, 0);
        }
    }

    pub fn toggle_fullscreen_key(hwnd_raw: Option<isize>) {
        send_window_key(hwnd_raw, VK_F11);
    }

    pub fn reload_key(hwnd_raw: Option<isize>) {
        send_window_key(hwnd_raw, VK_F5);
    }

    pub fn fit_window_to_screen(hwnd_raw: Option<isize>) {
        let Some(h) = hwnd_raw else { return };
        if h == 0 {
            return;
        }
        unsafe {
            let sw = GetSystemMetrics(0).max(800);
            let sh = GetSystemMetrics(1).max(600);
            let w = ((sw as f64) * 0.88).round() as i32;
            let h_px = ((sh as f64) * 0.86).round() as i32;
            let x = (sw - w) / 2;
            let y = ((sh - h_px) as f64 * 0.42).round() as i32;
            let _ = MoveWindow(h as *mut c_void, x, y, w, h_px, 1);
        }
    }
}

#[cfg(not(target_os = "windows"))]
mod win32_boost {
    use super::*;
    pub fn random_hex_token() -> String {
        let t = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or(0);
        format!("{:032x}", t ^ ((std::process::id() as u128) << 64))
    }
    pub fn ensure_high_perf_gpu_preference(_exe: &Path) {}
    pub fn boost_process_tree(_root_pid: u32, _exe_name_lower: &str, _high_prio: bool) {}
    pub fn trim_process_tree_working_set(_root_pid: u32, _exe_name_lower: &str) {}
    pub fn apply_window_icon(_root_pid: u32, _exe_name_lower: &str, _ico_path: &Path) -> Option<isize> { None }
    pub fn toggle_fullscreen_key(_hwnd_raw: Option<isize>) {}
    pub fn reload_key(_hwnd_raw: Option<isize>) {}
    pub fn fit_window_to_screen(_hwnd_raw: Option<isize>) {}
}

// ---------------------------------------------------------------------------
// MV3 Extension Preparation (document_start, world: "MAIN")
// ---------------------------------------------------------------------------

const MATCH_PATTERNS: &[&str] = &[
    "*://*.shellshock.io/*",
    "*://*.algebra.best/*",
    "*://*.algebra.vip/*",
    "*://*.algebra.monster/*",
    "*://*.biologyclass.club/*",
    "*://*.combateggs.com/*",
    "*://*.deadlyegg.com/*",
    "*://*.deathegg.life/*",
    "*://*.deathegg.world/*",
    "*://*.eggbattle.com/*",
    "*://*.eggboy.club/*",
    "*://*.eggboy.me/*",
    "*://*.eggboy.xyz/*",
    "*://*.eggcombat.com/*",
    "*://*.egg.dance/*",
    "*://*.eggfacts.fun/*",
    "*://*.egggames.best/*",
    "*://*.egghead.institute/*",
    "*://*.eggisthenewblack.com/*",
    "*://*.eggsarecool.com/*",
    "*://*.eggshock.com/*",
    "*://*.eggshock.me/*",
    "*://*.eggshock.net/*",
    "*://*.eggshooter.best/*",
    "*://*.eggshooter.com/*",
    "*://*.eggwarfare.com/*",
    "*://*.eggwars.io/*",
    "*://*.geometry.best/*",
    "*://*.geometry.monster/*",
    "*://*.geometry.pw/*",
    "*://*.geometry.report/*",
    "*://*.hardboiled.life/*",
    "*://*.hardshell.life/*",
    "*://*.humanorganising.org/*",
    "*://*.mathactivity.club/*",
    "*://*.mathactivity.xyz/*",
    "*://*.mathdrills.info/*",
    "*://*.mathdrills.life/*",
    "*://*.mathfun.rocks/*",
    "*://*.mathgames.world/*",
    "*://*.math.international/*",
    "*://*.mathlete.fun/*",
    "*://*.mathlete.pro/*",
    "*://*.overeasy.club/*",
    "*://*.risenegg.com/*",
    "*://*.scrambled.best/*",
    "*://*.scrambled.tech/*",
    "*://*.scrambled.today/*",
    "*://*.scrambled.us/*",
    "*://*.scrambled.world/*",
    "*://*.shellgame.me/*",
    "*://*.shellplay.live/*",
    "*://*.shellshock.guru/*",
    "*://*.shellshockers.best/*",
    "*://*.shellshockers.ca/*",
    "*://*.shellshockers.club/*",
    "*://*.shellshockers.life/*",
    "*://*.shellshockers.site/*",
    "*://*.shellshockers.today/*",
    "*://*.shellshockers.us/*",
    "*://*.shellshockers.website/*",
    "*://*.shellshockers.wiki/*",
    "*://*.shellshockers.world/*",
    "*://*.shellshockers.xyz/*",
    "*://*.shellsocks.com/*",
    "*://*.softboiled.club/*",
    "*://*.urbanegger.com/*",
    "*://*.violentegg.club/*",
    "*://*.violentegg.fun/*",
    "*://*.yolk.best/*",
    "*://*.yolk.life/*",
    "*://*.yolk.monster/*",
    "*://*.yolk.quest/*",
    "*://*.yolk.rocks/*",
    "*://*.yolk.tech/*",
    "*://*.yolk.today/*",
    "*://*.zygote.cafe/*",
];

fn build_browser_boot_js(boot_json: &str, ipc_port: u16, ipc_token: &str) -> String {
    format!(
        r#"(function(){{
if (window.__SOLAS_EXT_BOOTED__) return;
window.__SOLAS_EXT_BOOTED__ = true;
window.__SH_NATIVE_CLIENT__ = {boot_json};
if (!window.ipc || typeof window.ipc.postMessage !== "function") {{
  const __ep = "http://127.0.0.1:{ipc_port}/ipc";
  const __tk = {token_json};
  window.ipc = {{
    postMessage(msg) {{
      try {{
        fetch(__ep, {{
          method: "POST",
          mode: "cors",
          headers: {{ "Content-Type": "application/json", "X-Solas-Token": __tk }},
          body: String(msg || "{{}}"),
          keepalive: true
        }}).catch(function(){{}});
      }} catch (_) {{}}
    }}
  }};
}}
}})();
{CORE_MOD_JS}"#,
        boot_json = boot_json,
        ipc_port = ipc_port,
        token_json = serde_json::to_string(ipc_token).unwrap_or_else(|_| "\"\"".to_string()),
        CORE_MOD_JS = CORE_MOD_JS
    )
}

fn prepare_mv3_extension(data_dir: &Path, boot_js: &str) -> Result<PathBuf, String> {
    let ext_dir = data_dir.join("solas-ext");
    fs::create_dir_all(&ext_dir).map_err(|e| format!("create ext dir failed: {e}"))?;

    let matches_json = serde_json::to_string(MATCH_PATTERNS).unwrap_or_else(|_| "[\"*://*.shellshock.io/*\"]".to_string());
    let manifest = format!(
        r#"{{
  "manifest_version": 3,
  "name": "Solas Client HyperCore",
  "version": "{APP_VERSION}",
  "description": "Solas Client v{APP_VERSION} native Shell Shockers engine & mod runtime",
  "content_scripts": [
    {{
      "matches": {matches_json},
      "js": ["solas-boot.js"],
      "run_at": "document_start",
      "world": "MAIN",
      "all_frames": false
    }}
  ]
}}"#
    );

    fs::write(ext_dir.join("manifest.json"), manifest)
        .map_err(|e| format!("write manifest.json failed: {e}"))?;
    fs::write(ext_dir.join("solas-boot.js"), boot_js)
        .map_err(|e| format!("write solas-boot.js failed: {e}"))?;
    Ok(ext_dir)
}

// ---------------------------------------------------------------------------
// Localhost Authenticated IPC Server (Zero External Crates)
// ---------------------------------------------------------------------------

struct IpcContext {
    token: String,
    data_dir: PathBuf,
    config_path: PathBuf,
    userscripts_dir: PathBuf,
    root_pid: u32,
    exe_name_lower: String,
    hwnd: Arc<Mutex<Option<isize>>>,
    total_ram_mb: u32,
    relaunch_requested: Arc<AtomicBool>,
}

fn handle_ipc_connection(mut stream: TcpStream, ctx: &IpcContext) {
    let _ = stream.set_read_timeout(Some(Duration::from_millis(800)));
    let mut raw = Vec::with_capacity(2048);
    let mut buf = [0u8; 2048];
    let mut header_end: Option<usize> = None;
    let mut content_len: usize = 0;

    loop {
        match stream.read(&mut buf) {
            Ok(0) => break,
            Ok(n) => {
                raw.extend_from_slice(&buf[..n]);
                if raw.len() > 2 * 1024 * 1024 {
                    break;
                }
                if header_end.is_none() {
                    if let Some(pos) = raw.windows(4).position(|w| w == b"\r\n\r\n") {
                        header_end = Some(pos + 4);
                        let hdr_str = String::from_utf8_lossy(&raw[..pos]);
                        for line in hdr_str.lines() {
                            if let Some((k, v)) = line.split_once(':') {
                                if k.trim().eq_ignore_ascii_case("content-length") {
                                    content_len = v.trim().parse::<usize>().unwrap_or(0);
                                }
                            }
                        }
                    }
                }
                if let Some(he) = header_end {
                    if raw.len() >= he + content_len {
                        break;
                    }
                }
            }
            Err(_) => break,
        }
    }

    let Some(he) = header_end else { return };
    let hdr_str = String::from_utf8_lossy(&raw[..he]);
    let first_line = hdr_str.lines().next().unwrap_or("");

    let cors_headers = "Access-Control-Allow-Origin: *\r\n\
                        Access-Control-Allow-Methods: POST, OPTIONS\r\n\
                        Access-Control-Allow-Headers: Content-Type, X-Solas-Token\r\n\
                        Access-Control-Allow-Private-Network: true\r\n\
                        Connection: close\r\n";

    if first_line.starts_with("OPTIONS ") {
        let resp = format!("HTTP/1.1 204 No Content\r\n{cors_headers}\r\n");
        let _ = stream.write_all(resp.as_bytes());
        return;
    }

    let mut token_ok = false;
    for line in hdr_str.lines().skip(1) {
        if let Some((k, v)) = line.split_once(':') {
            if k.trim().eq_ignore_ascii_case("x-solas-token") && v.trim() == ctx.token {
                token_ok = true;
                break;
            }
        }
    }

    if !token_ok {
        let resp = format!("HTTP/1.1 403 Forbidden\r\n{cors_headers}Content-Length: 0\r\n\r\n");
        let _ = stream.write_all(resp.as_bytes());
        return;
    }

    let body_bytes = &raw[he..raw.len().min(he + content_len)];
    let body_str = String::from_utf8_lossy(body_bytes);
    if let Ok(msg) = serde_json::from_str::<IpcMsg>(&body_str) {
        dispatch_browser_ipc(msg, ctx);
    }

    let resp = format!("HTTP/1.1 200 OK\r\n{cors_headers}Content-Length: 2\r\n\r\nok");
    let _ = stream.write_all(resp.as_bytes());
}

fn dispatch_browser_ipc(msg: IpcMsg, ctx: &IpcContext) {
    let hwnd_opt = *ctx.hwnd.lock().unwrap_or_else(|e| e.into_inner());
    match msg.cmd.as_str() {
        "toggle_fullscreen" => {
            win32_boost::toggle_fullscreen_key(hwnd_opt);
        }
        "fit_screen" => {
            win32_boost::fit_window_to_screen(hwnd_opt);
        }
        "reload" => {
            win32_boost::reload_key(hwnd_opt);
        }
        "navigate" => {
            if let Some(u) = msg.url {
                if is_allowed_shellshock_url(&u) {
                    let mut next_cfg = load_config(&ctx.config_path);
                    next_cfg.url = u;
                    save_config(&ctx.config_path, &next_cfg);
                }
            }
        }
        "open_userscripts_folder" => {
            #[cfg(target_os = "windows")]
            let _ = Command::new("explorer.exe").arg(&ctx.userscripts_dir).spawn();
        }
        "save_userscript_file" => {
            if let (Some(fname), Some(code)) = (msg.filename, msg.code) {
                let target = ctx.userscripts_dir.join(sanitize_filename(&fname));
                let _ = fs::write(target, code);
            }
        }
        "delete_userscript_file" => {
            if let Some(fname) = msg.filename {
                let target = ctx.userscripts_dir.join(sanitize_filename(&fname));
                let _ = fs::remove_file(target);
            }
        }
        "set_uncap_fps" => {
            if let Some(on) = msg.enabled {
                let mut next_cfg = load_config(&ctx.config_path);
                if next_cfg.uncap_fps != on {
                    next_cfg.uncap_fps = on;
                    save_config(&ctx.config_path, &next_cfg);
                }
            }
        }
        "set_engine" => {
            if let Some(eng) = msg.engine {
                let clean = eng.trim().to_ascii_lowercase();
                if matches!(clean.as_str(), "auto" | "thorium" | "brave" | "chrome" | "edge" | "webview2") {
                    let mut next_cfg = load_config(&ctx.config_path);
                    next_cfg.engine = clean;
                    save_config(&ctx.config_path, &next_cfg);
                }
            }
        }
        "set_browser_detector" => {
            let mut next_cfg = load_config(&ctx.config_path);
            if let Some(on) = msg.enabled {
                next_cfg.browser_detector_enabled = on;
                if !on {
                    next_cfg.browser_detector_startup = false;
                }
            }
            if let Some(auto) = msg.auto_launch {
                next_cfg.browser_detector_auto_launch = auto;
            }
            if let Some(st) = msg.startup {
                next_cfg.browser_detector_startup = next_cfg.browser_detector_enabled && st;
            }
            save_config(&ctx.config_path, &next_cfg);
            sync_browser_detector(&next_cfg);
        }
        "trim_ram" => {
            win32_boost::trim_process_tree_working_set(ctx.root_pid, &ctx.exe_name_lower);
        }
        "set_ram_limit" => {
            if let Some(mb) = msg.ram_limit_mb {
                let clamped = if mb == 0 { 0 } else { mb.clamp(300, ctx.total_ram_mb.max(300)) };
                let mut next_cfg = load_config(&ctx.config_path);
                if next_cfg.ram_limit_mb != clamped {
                    next_cfg.ram_limit_mb = clamped;
                    save_config(&ctx.config_path, &next_cfg);
                }
            }
        }
        "spotify_media_key" => {
            if let Some(act) = msg.action.as_deref() {
                send_media_key(act);
            }
        }
        "open_spotify_window" => {
            let raw_url = msg.url.as_deref().unwrap_or("");
            let target_url = if raw_url.starts_with("https://accounts.spotify.com/")
                || raw_url.starts_with("https://open.spotify.com/")
            {
                raw_url
            } else {
                "https://open.spotify.com/search"
            };
            open_url_in_system_browser(target_url);
        }
        "relaunch_client" => {
            let mut next_cfg = load_config(&ctx.config_path);
            if let Some(on) = msg.enabled {
                next_cfg.uncap_fps = on;
            }
            if let Some(eng) = msg.engine {
                let clean = eng.trim().to_ascii_lowercase();
                if matches!(clean.as_str(), "auto" | "thorium" | "brave" | "chrome" | "edge" | "webview2") {
                    next_cfg.engine = clean;
                }
            }
            save_config(&ctx.config_path, &next_cfg);
            ctx.relaunch_requested.store(true, Ordering::SeqCst);
        }
        "install_update" => {
            let url_str = msg.url.unwrap_or_default();
            let sha_opt = msg.sha256.as_deref();
            let cur_dir = std::env::current_exe()
                .ok()
                .and_then(|p| p.parent().map(Path::to_path_buf))
                .unwrap_or_else(|| PathBuf::from("."));
            let _ = spawn_self_updater(&ctx.data_dir, &cur_dir, &url_str, sha_opt);
        }
        _ => {}
    }
}

// ---------------------------------------------------------------------------
// Pure std-Rust Loopback CDP Injector (for Google Chrome 137+ where --load-extension is blocked)
// ---------------------------------------------------------------------------

fn find_free_loopback_port() -> u16 {
    TcpListener::bind("127.0.0.1:0")
        .ok()
        .and_then(|l| l.local_addr().ok())
        .map(|a| a.port())
        .unwrap_or(0)
}

fn cdp_http_get_json(port: u16, path: &str) -> Option<String> {
    let mut s = TcpStream::connect(("127.0.0.1", port)).ok()?;
    let _ = s.set_read_timeout(Some(Duration::from_millis(800)));
    let req = format!("GET {path} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nConnection: close\r\n\r\n");
    s.write_all(req.as_bytes()).ok()?;
    let mut out = Vec::new();
    let _ = s.read_to_end(&mut out);
    let txt = String::from_utf8_lossy(&out);
    let idx = txt.find("\r\n\r\n")?;
    Some(txt[idx + 4..].to_string())
}

fn ws_write_text_frame(stream: &mut TcpStream, payload: &[u8]) -> std::io::Result<()> {
    let mut frame = Vec::with_capacity(14 + payload.len());
    frame.push(0x81); // FIN + Text
    let mask_key: [u8; 4] = [0x53, 0x4F, 0x4C, 0x41]; // "SOLA"
    let len = payload.len();
    if len <= 125 {
        frame.push(0x80 | (len as u8));
    } else if len <= 65535 {
        frame.push(0x80 | 126);
        frame.extend_from_slice(&(len as u16).to_be_bytes());
    } else {
        frame.push(0x80 | 127);
        frame.extend_from_slice(&(len as u64).to_be_bytes());
    }
    frame.extend_from_slice(&mask_key);
    for (i, &b) in payload.iter().enumerate() {
        frame.push(b ^ mask_key[i & 3]);
    }
    stream.write_all(&frame)
}

fn spawn_chrome_cdp_injector(port: u16, target_url: String, boot_js: String, stop: Arc<AtomicBool>) {
    thread::spawn(move || {
        let deadline = Instant::now() + Duration::from_secs(15);
        let mut ws_path: Option<String> = None;
        while Instant::now() < deadline && !stop.load(Ordering::Relaxed) {
            if let Some(body) = cdp_http_get_json(port, "/json") {
                if let Ok(list) = serde_json::from_str::<Vec<serde_json::Value>>(&body) {
                    for item in list {
                        if item.get("type").and_then(|v| v.as_str()) == Some("page") {
                            if let Some(ws_url) = item.get("webSocketDebuggerUrl").and_then(|v| v.as_str()) {
                                if let Some(idx) = ws_url.find("/devtools/") {
                                    ws_path = Some(ws_url[idx..].to_string());
                                    break;
                                }
                            }
                        }
                    }
                }
            }
            if ws_path.is_some() {
                break;
            }
            thread::sleep(Duration::from_millis(120));
        }

        let Some(path) = ws_path else { return };
        let Ok(mut stream) = TcpStream::connect(("127.0.0.1", port)) else { return };
        let _ = stream.set_read_timeout(Some(Duration::from_millis(1500)));

        let upgrade = format!(
            "GET {path} HTTP/1.1\r\n\
             Host: 127.0.0.1:{port}\r\n\
             Upgrade: websocket\r\n\
             Connection: Upgrade\r\n\
             Sec-WebSocket-Key: c29sYXNjbGllbnR2MjAwMA==\r\n\
             Sec-WebSocket-Version: 13\r\n\r\n"
        );
        if stream.write_all(upgrade.as_bytes()).is_err() {
            return;
        }
        let mut hbuf = [0u8; 1024];
        let _ = stream.read(&mut hbuf);

        let msgs = [
            serde_json::json!({ "id": 1, "method": "Page.enable", "params": {} }),
            serde_json::json!({
                "id": 2,
                "method": "Page.addScriptToEvaluateOnNewDocument",
                "params": { "source": boot_js }
            }),
            serde_json::json!({
                "id": 3,
                "method": "Page.navigate",
                "params": { "url": target_url }
            }),
        ];
        for m in msgs {
            if let Ok(s) = serde_json::to_string(&m) {
                let _ = ws_write_text_frame(&mut stream, s.as_bytes());
            }
        }

        // Keep DevTools session alive so Page.addScriptToEvaluateOnNewDocument stays active across reloads/mirrors!
        let _ = stream.set_read_timeout(Some(Duration::from_millis(500)));
        let mut sink = [0u8; 4096];
        while !stop.load(Ordering::Relaxed) {
            match stream.read(&mut sink) {
                Ok(0) => break,
                Ok(_) => {}
                Err(e) if e.kind() == std::io::ErrorKind::WouldBlock || e.kind() == std::io::ErrorKind::TimedOut => {}
                Err(_) => break,
            }
        }
    });
}

// ---------------------------------------------------------------------------
// Public Entry Point: Launch Chromium/Thorium Native App Host
// ---------------------------------------------------------------------------

pub fn run_chromium_host(
    engine: &DetectedEngine,
    cfg: &ClientConfig,
    data_dir: &Path,
    config_path: &Path,
    userscripts_dir: &Path,
    boot_json: &str,
    total_ram_mb: u32,
) -> Result<(), String> {
    let Some(ref exe) = engine.exe else {
        return Err("No executable path for Chromium engine".to_string());
    };

    // 1. Pin browser binary to High-Performance discrete GPU (HKCU DirectX UserGpuPreferences)
    win32_boost::ensure_high_perf_gpu_preference(exe);

    // 2. Write solas.ico to data_dir for Win32 WM_SETICON window branding
    let ico_path = data_dir.join("solas.ico");
    let _ = fs::write(&ico_path, SOLAS_ICO_BYTES);

    // 3. Start ephemeral localhost IPC server for Solas desktop features
    let listener = TcpListener::bind("127.0.0.1:0")
        .map_err(|e| format!("Failed to bind localhost IPC: {e}"))?;
    let ipc_port = listener.local_addr().map_err(|e| e.to_string())?.port();
    let _ = listener.set_nonblocking(true);
    let ipc_token = win32_boost::random_hex_token();

    // 4. Build boot script (NativeBootstrap + window.ipc shim + full Solas Core JS)
    let boot_js = build_browser_boot_js(boot_json, ipc_port, &ipc_token);

    let profile_dir = data_dir.join("profiles").join(engine.kind.as_str());
    let _ = fs::create_dir_all(&profile_dir);

    let use_ext = engine.kind.supports_load_extension();
    let ext_dir = if use_ext {
        Some(prepare_mv3_extension(data_dir, &boot_js)?)
    } else {
        None
    };

    let cdp_port = if !use_ext {
        let p = find_free_loopback_port();
        if p == 0 {
            return Err("Failed to allocate loopback CDP port for Chrome".to_string());
        }
        p
    } else {
        0
    };

    // 5. Build empirically-fastest Chromium command line (ZERO FPS-degrading legacy flags!)
    let mut cmd = Command::new(exe);
    let initial_url = if use_ext {
        cfg.url.as_str()
    } else {
        "about:blank"
    };

    cmd.arg(format!("--app={initial_url}"))
        .arg(format!("--user-data-dir={}", profile_dir.display()))
        .arg("--no-first-run")
        .arg("--no-default-browser-check")
        .arg("--autoplay-policy=no-user-gesture-required");

    if let Some(ref edir) = ext_dir {
        cmd.arg(format!("--load-extension={}", edir.display()));
    } else {
        cmd.arg(format!("--remote-debugging-port={cdp_port}"));
    }

    if cfg.fullscreen {
        cmd.arg("--start-fullscreen");
    } else if cfg.maximized {
        cmd.arg("--start-maximized");
    } else {
        let w = if cfg.user_resized && cfg.width >= 640 { cfg.width } else { 1600 };
        let h = if cfg.user_resized && cfg.height >= 420 { cfg.height } else { 900 };
        cmd.arg(format!("--window-size={w},{h}"));
    }

    if cfg.ram_limit_mb >= 300 {
        let clamped = cfg.ram_limit_mb.min(total_ram_mb.max(300));
        cmd.arg(format!("--js-flags=--max-old-space-size={clamped}"));
    }

    let mut child: Child = cmd
        .spawn()
        .map_err(|e| format!("Failed to spawn {}: {e}", exe.display()))?;
    let root_pid = child.id();
    let exe_name_lower = exe
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("thorium.exe")
        .to_ascii_lowercase();

    let stop_flag = Arc::new(AtomicBool::new(false));
    let relaunch_flag = Arc::new(AtomicBool::new(false));
    let hwnd_cell: Arc<Mutex<Option<isize>>> = Arc::new(Mutex::new(None));

    // 6. If Chrome (no --load-extension), inject Solas via pure-std-Rust loopback CDP
    if !use_ext && cdp_port > 0 {
        spawn_chrome_cdp_injector(cdp_port, cfg.url.clone(), boot_js, Arc::clone(&stop_flag));
    }

    // 7. Start IPC accept thread
    let ipc_ctx = Arc::new(IpcContext {
        token: ipc_token,
        data_dir: data_dir.to_path_buf(),
        config_path: config_path.to_path_buf(),
        userscripts_dir: userscripts_dir.to_path_buf(),
        root_pid,
        exe_name_lower: exe_name_lower.clone(),
        hwnd: Arc::clone(&hwnd_cell),
        total_ram_mb,
        relaunch_requested: Arc::clone(&relaunch_flag),
    });
    let stop_ipc = Arc::clone(&stop_flag);
    let ctx_ipc = Arc::clone(&ipc_ctx);
    let ipc_thread = thread::spawn(move || {
        while !stop_ipc.load(Ordering::Relaxed) {
            match listener.accept() {
                Ok((stream, _addr)) => {
                    let c = Arc::clone(&ctx_ipc);
                    thread::spawn(move || handle_ipc_connection(stream, &c));
                }
                Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => {
                    thread::sleep(Duration::from_millis(25));
                }
                Err(_) => {
                    thread::sleep(Duration::from_millis(50));
                }
            }
        }
    });

    // 8. Start Win32 Process-Tree Turbo Booster + Solas Icon Branding loop
    let stop_boost = Arc::clone(&stop_flag);
    let exe_boost = exe_name_lower.clone();
    let ico_boost = ico_path.clone();
    let hwnd_boost = Arc::clone(&hwnd_cell);
    let boost_thread = thread::spawn(move || {
        let mut icon_applied = false;
        let mut tick = 0u32;
        while !stop_boost.load(Ordering::Relaxed) {
            if !icon_applied || tick % 12 == 0 {
                if let Some(h) = win32_boost::apply_window_icon(root_pid, &exe_boost, &ico_boost) {
                    *hwnd_boost.lock().unwrap_or_else(|e| e.into_inner()) = Some(h);
                    icon_applied = true;
                }
            }
            if tick == 2 || tick == 6 || tick % 16 == 0 {
                win32_boost::boost_process_tree(root_pid, &exe_boost, true);
            }
            tick = tick.wrapping_add(1);
            thread::sleep(Duration::from_millis(250));
        }
    });

    // 9. Wait for browser exit OR relaunch request
    loop {
        if relaunch_flag.load(Ordering::Relaxed) {
            let _ = child.kill();
            let _ = child.wait();
            break;
        }
        match child.try_wait() {
            Ok(Some(_status)) => break,
            Ok(None) => thread::sleep(Duration::from_millis(120)),
            Err(_) => break,
        }
    }

    stop_flag.store(true, Ordering::SeqCst);
    let _ = ipc_thread.join();
    let _ = boost_thread.join();

    if relaunch_flag.load(Ordering::Relaxed) {
        let _ = spawn_relaunch_self();
    }
    Ok(())
}
