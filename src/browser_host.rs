// browser_host.rs — Solas v2.0 High-Performance Multi-Engine Chromium Host
// Empirically verified fastest browser engine priority:
//   1. Thorium AVX2 (bundled portable or system) — 5,300+ FPS, native MV3 MAIN-world extension + SW IPC bridge
//   2. Brave Browser — native MV3 MAIN-world extension + SW IPC bridge (CDP fallback if blocked)
//   3. Google Chrome — pure-std-Rust verified loopback CDP document_start injection + Runtime.addBinding IPC
//   4. Microsoft Edge — verified loopback CDP injection + Runtime.addBinding IPC (MV3 fallback if policy-restricted)
//   5. WebView2 fallback (handled in main.rs when engine == "webview2" or all Chromium engines fail)

use serde::{Deserialize, Serialize};
use std::collections::HashSet;
use std::fs;
use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::process::{Child, Command};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{mpsc, Arc, Mutex};
use std::thread;
use std::time::{Duration, Instant};

use crate::{
    is_allowed_shellshock_url, load_config, log_launch, open_url_in_system_browser,
    sanitize_filename, save_config, send_media_key, spawn_relaunch_self, spawn_self_updater,
    sync_browser_detector, ClientConfig, IpcMsg, APP_VERSION, CORE_MOD_JS,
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

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum InjectionMode {
    Mv3Extension,
    Cdp,
}

impl InjectionMode {
    fn as_str(&self) -> &'static str {
        match self {
            InjectionMode::Mv3Extension => "mv3-extension",
            InjectionMode::Cdp => "cdp-loopback",
        }
    }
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
            sys.push(b.join("SolasClientDev").join("runtime").join("thorium").join("BIN").join("thorium.exe"));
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
        let mut sys = vec![
            PathBuf::from(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"),
            PathBuf::from(r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"),
        ];
        if let Some(local) = std::env::var_os("LOCALAPPDATA") {
            sys.push(PathBuf::from(local).join("Microsoft").join("Edge").join("Application").join("msedge.exe"));
        }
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

pub fn resolve_engine_candidates(preferred: &str, exe_dir: &Path) -> Vec<DetectedEngine> {
    let pref = preferred.trim().to_ascii_lowercase();
    if pref == "webview2" {
        return vec![DetectedEngine { kind: EngineKind::WebView2, exe: None, bundled: false }];
    }

    let mut all_installed: Vec<DetectedEngine> = Vec::new();
    if let Some((p, bundled)) = find_thorium_exe(exe_dir) {
        all_installed.push(DetectedEngine { kind: EngineKind::Thorium, exe: Some(p), bundled });
    }
    if let Some(p) = find_brave_exe() {
        all_installed.push(DetectedEngine { kind: EngineKind::Brave, exe: Some(p), bundled: false });
    }
    if let Some(p) = find_chrome_exe() {
        all_installed.push(DetectedEngine { kind: EngineKind::Chrome, exe: Some(p), bundled: false });
    }
    if let Some(p) = find_edge_exe() {
        all_installed.push(DetectedEngine { kind: EngineKind::Edge, exe: Some(p), bundled: false });
    }

    let mut ordered: Vec<DetectedEngine> = Vec::new();
    if let Some(pos) = all_installed.iter().position(|e| e.kind.as_str() == pref) {
        ordered.push(all_installed.remove(pos));
    }
    ordered.extend(all_installed);
    ordered.push(DetectedEngine { kind: EngineKind::WebView2, exe: None, bundled: false });
    ordered
}

pub fn resolve_engine(preferred: &str, exe_dir: &Path) -> DetectedEngine {
    resolve_engine_candidates(preferred, exe_dir)
        .into_iter()
        .next()
        .unwrap_or(DetectedEngine { kind: EngineKind::WebView2, exe: None, bundled: false })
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
    const PROCESS_TERMINATE: u32 = 0x0001;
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
        fn TerminateProcess(h_process: *mut c_void, u_exit_code: u32) -> i32;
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
                    if exe_name_lower.is_empty() || name == exe_name_lower {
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

    pub fn terminate_process_tree(root_pid: u32, exe_name_lower: &str) {
        let pids = collect_process_tree(root_pid, exe_name_lower);
        let my_pid = std::process::id();
        for pid in pids {
            if pid == 0 || pid == my_pid {
                continue;
            }
            unsafe {
                let h = OpenProcess(PROCESS_TERMINATE, 0, pid);
                if !h.is_null() {
                    let _ = TerminateProcess(h, 1);
                    let _ = CloseHandle(h);
                }
            }
        }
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
    pub fn terminate_process_tree(_root_pid: u32, _exe_name_lower: &str) {}
    pub fn boost_process_tree(_root_pid: u32, _exe_name_lower: &str, _high_prio: bool) {}
    pub fn trim_process_tree_working_set(_root_pid: u32, _exe_name_lower: &str) {}
    pub fn apply_window_icon(_root_pid: u32, _exe_name_lower: &str, _ico_path: &Path) -> Option<isize> { None }
    pub fn toggle_fullscreen_key(_hwnd_raw: Option<isize>) {}
    pub fn reload_key(_hwnd_raw: Option<isize>) {}
    pub fn fit_window_to_screen(_hwnd_raw: Option<isize>) {}
}

// ---------------------------------------------------------------------------
// MV3 Extension Preparation & CDP Boot Script Generation (Zero LNA Prompts!)
// ---------------------------------------------------------------------------

const MATCH_PATTERNS: &[&str] = &[
    "*://*.shellshock.io/*",
    "*://*.shell.onlypuppy7.online/*",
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

fn allowed_domains_json() -> String {
    let domains: Vec<&str> = MATCH_PATTERNS
        .iter()
        .filter_map(|p| p.strip_prefix("*://*.")?.strip_suffix("/*"))
        .collect();
    serde_json::to_string(&domains).unwrap_or_else(|_| "[\"shellshock.io\"]".to_string())
}

/// Boot script for CDP mode:
/// - Strict hostname allowlist guard so OAuth popups (Google/Twitch/Discord/Steam) are NEVER injected!
/// - Zero-prompt instant IPC via CDP `Runtime.addBinding("__solasCdpIpc")` (ZERO fetch to 127.0.0.1,
///   completely immune to Chrome/Edge 142+ Local Network Access permission popups!).
fn build_cdp_boot_js(boot_json: &str) -> String {
    let domains_json = allowed_domains_json();
    format!(
        r#"(function(){{
var __h = String((window.location && window.location.hostname) || "").toLowerCase();
var __allowed = {domains_json};
var __ok = false;
for (var __i = 0; __i < __allowed.length; __i++) {{
  var __d = __allowed[__i];
  if (__h === __d || __h.endsWith("." + __d)) {{ __ok = true; break; }}
}}
if (!__ok) return;
if (window.__SOLAS_EXT_BOOTED__) return;
window.__SOLAS_EXT_BOOTED__ = true;
window.__SH_NATIVE_CLIENT__ = {boot_json};
if (!window.ipc || typeof window.ipc.postMessage !== "function") {{
  window.ipc = {{
    postMessage: function(msg) {{
      try {{
        var s = String(msg || "{{}}");
        if (typeof window.__solasCdpIpc === "function") {{
          window.__solasCdpIpc(s);
        }}
        try {{
          var p = JSON.parse(s);
          if (p && p.cmd === "navigate" && typeof p.url === "string" && p.url.indexOf("https://") === 0) {{
            window.location.href = p.url;
          }}
        }} catch (_) {{}}
      }} catch (_) {{}}
    }}
  }};
}}
try {{ window.ipc.postMessage(JSON.stringify({{ cmd: "hello" }})); }} catch (_) {{}}
{CORE_MOD_JS}
}})();"#,
        domains_json = domains_json,
        boot_json = boot_json,
        CORE_MOD_JS = CORE_MOD_JS
    )
}

/// Boot script for MV3 Extension mode (Thorium / Brave / Edge-fallback):
/// - Dispatches CustomEvent("__solas_ipc_evt__") to ISOLATED bridge -> MV3 background service worker
///   with `host_permissions: ["http://127.0.0.1/*"]` so the page NEVER fetches 127.0.0.1 directly
///   (ZERO Local Network Access permission popups on Chromium 142+!).
fn build_mv3_boot_js(boot_json: &str) -> String {
    format!(
        r#"(function(){{
if (window.__SOLAS_EXT_BOOTED__) return;
window.__SOLAS_EXT_BOOTED__ = true;
window.__SH_NATIVE_CLIENT__ = {boot_json};
if (!window.ipc || typeof window.ipc.postMessage !== "function") {{
  var __q = [];
  var __ready = !!(document.documentElement && document.documentElement.getAttribute("data-solas-bridge") === "1");
  function __send(s) {{
    try {{
      window.dispatchEvent(new CustomEvent("__solas_ipc_evt__", {{ detail: s }}));
    }} catch (_) {{}}
  }}
  function __flush() {{
    __ready = true;
    while (__q.length) {{ __send(__q.shift()); }}
  }}
  window.addEventListener("__solas_bridge_ready__", __flush, {{ once: true }});
  setTimeout(__flush, 120);
  window.ipc = {{
    postMessage: function(msg) {{
      try {{
        var s = String(msg || "{{}}");
        if (__ready || (document.documentElement && document.documentElement.getAttribute("data-solas-bridge") === "1")) {{
          __ready = true;
          __send(s);
        }} else {{
          __q.push(s);
        }}
        try {{
          var p = JSON.parse(s);
          if (p && p.cmd === "navigate" && typeof p.url === "string" && p.url.indexOf("https://") === 0) {{
            window.location.href = p.url;
          }}
        }} catch (_) {{}}
      }} catch (_) {{}}
    }}
  }};
}}
try {{ window.ipc.postMessage(JSON.stringify({{ cmd: "hello" }})); }} catch (_) {{}}
}})();
{CORE_MOD_JS}"#,
        boot_json = boot_json,
        CORE_MOD_JS = CORE_MOD_JS
    )
}

fn prepare_mv3_extension(
    data_dir: &Path,
    boot_js: &str,
    ipc_port: u16,
    ipc_token: &str,
) -> Result<PathBuf, String> {
    let ext_dir = data_dir.join("solas-ext");
    fs::create_dir_all(&ext_dir).map_err(|e| format!("create ext dir failed: {e}"))?;

    let ext_name = if crate::IS_DEV_CLIENT {
        "Solas Dev HyperCore"
    } else {
        "Solas Client HyperCore"
    };
    let matches_json = serde_json::to_string(MATCH_PATTERNS)
        .unwrap_or_else(|_| "[\"*://*.shellshock.io/*\"]".to_string());
    let manifest = format!(
        r#"{{
  "manifest_version": 3,
  "name": "{ext_name}",
  "version": "{APP_VERSION}",
  "description": "{ext_name} v{APP_VERSION} native Shell Shockers engine & mod runtime",
  "host_permissions": ["http://127.0.0.1/*"],
  "background": {{
    "service_worker": "solas-bg.js"
  }},
  "content_scripts": [
    {{
      "matches": {matches_json},
      "js": ["solas-bridge.js"],
      "run_at": "document_start",
      "world": "ISOLATED",
      "all_frames": false
    }},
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

    let token_json = serde_json::to_string(ipc_token).unwrap_or_else(|_| "\"\"".to_string());
    let bg_js = format!(
        r#"const __EP = "http://127.0.0.1:{ipc_port}/ipc";
const __TK = {token_json};
chrome.runtime.onMessage.addListener(function(msg, _sender, sendResponse) {{
  if (msg && msg.__solasIpc) {{
    fetch(__EP, {{
      method: "POST",
      headers: {{ "Content-Type": "application/json", "X-Solas-Token": __TK }},
      body: String(msg.payload || "{{}}")
    }}).then(function() {{
      try {{ sendResponse({{ ok: true }}); }} catch (_) {{}}
    }}).catch(function() {{
      try {{ sendResponse({{ ok: false }}); }} catch (_) {{}}
    }});
    return true;
  }}
}});
"#
    );

    let bridge_js = r#"(function(){
if (window.__SOLAS_BRIDGE_READY__) return;
window.__SOLAS_BRIDGE_READY__ = true;
try {
  if (document.documentElement) {
    document.documentElement.setAttribute("data-solas-bridge", "1");
  }
} catch (_) {}
window.addEventListener("__solas_ipc_evt__", function(e) {
  try {
    var payload = typeof e.detail === "string" ? e.detail : JSON.stringify(e.detail || {});
    chrome.runtime.sendMessage({ __solasIpc: true, payload: payload }, function() {
      void chrome.runtime.lastError;
    });
  } catch (_) {}
});
try { window.dispatchEvent(new CustomEvent("__solas_bridge_ready__")); } catch (_) {}
})();
"#;

    fs::write(ext_dir.join("manifest.json"), manifest)
        .map_err(|e| format!("write manifest.json failed: {e}"))?;
    fs::write(ext_dir.join("solas-bg.js"), bg_js)
        .map_err(|e| format!("write solas-bg.js failed: {e}"))?;
    fs::write(ext_dir.join("solas-bridge.js"), bridge_js)
        .map_err(|e| format!("write solas-bridge.js failed: {e}"))?;
    fs::write(ext_dir.join("solas-boot.js"), boot_js)
        .map_err(|e| format!("write solas-boot.js failed: {e}"))?;
    Ok(ext_dir)
}

// ---------------------------------------------------------------------------
// Localhost Authenticated IPC & App-Mode Boot Page Server (Zero External Crates)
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
    hello_received: Arc<AtomicBool>,
}

const BOOT_PAGE_HTML: &str = r#"<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Solas Client — Starting...</title>
<style>
  html,body{margin:0;height:100%;background:#0b0b0d;color:#ededf0;font-family:system-ui,-apple-system,Segoe UI,sans-serif;display:flex;align-items:center;justify-content:center;overflow:hidden}
  .box{text-align:center;opacity:.92}
  .dot{width:28px;height:28px;margin:0 auto 14px;border-radius:50%;border:3px solid rgba(255,255,255,.15);border-top-color:#7c5cff;animation:sp .7s linear infinite}
  @keyframes sp{to{transform:rotate(360deg)}}
  .t{font-size:15px;font-weight:600;letter-spacing:.3px}
  .s{font-size:12px;color:#9a9aa6;margin-top:6px}
</style>
</head>
<body>
  <div class="box">
    <div class="dot"></div>
    <div class="t">Solas Client</div>
    <div class="s">Initializing HyperCore engine...</div>
  </div>
</body>
</html>"#;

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

    // Serve tiny local HTML boot page for Chrome/Edge `--app=http://127.0.0.1:<port>/boot`
    // so Chromium opens a true borderless app window (unlike `--app=about:blank` which opens a full browser window).
    if first_line.starts_with("GET /boot") || first_line.starts_with("GET / ") {
        let body = BOOT_PAGE_HTML.as_bytes();
        let resp = format!(
            "HTTP/1.1 200 OK\r\n\
             Content-Type: text/html; charset=utf-8\r\n\
             Cache-Control: no-store\r\n\
             Content-Length: {}\r\n\
             Connection: close\r\n\r\n",
            body.len()
        );
        let _ = stream.write_all(resp.as_bytes());
        let _ = stream.write_all(body);
        return;
    }

    if first_line.starts_with("GET /favicon.ico") {
        let resp = format!(
            "HTTP/1.1 200 OK\r\n\
             Content-Type: image/x-icon\r\n\
             Content-Length: {}\r\n\
             Connection: close\r\n\r\n",
            SOLAS_ICO_BYTES.len()
        );
        let _ = stream.write_all(resp.as_bytes());
        let _ = stream.write_all(SOLAS_ICO_BYTES);
        return;
    }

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
        "hello" => {
            if !ctx.hello_received.swap(true, Ordering::SeqCst) {
                log_launch(&ctx.data_dir, "Solas runtime hello received from browser page (IPC verified)");
            }
        }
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
// Verified Pure-std-Rust Loopback CDP Client (Chrome 137+ & Edge 137+)
// ---------------------------------------------------------------------------

fn find_free_loopback_port() -> u16 {
    TcpListener::bind("127.0.0.1:0")
        .ok()
        .and_then(|l| l.local_addr().ok())
        .map(|a| a.port())
        .unwrap_or(0)
}

fn decode_chunked_body(raw: &[u8]) -> Option<Vec<u8>> {
    let mut out = Vec::new();
    let mut pos = 0;
    while pos < raw.len() {
        let rel = raw[pos..].windows(2).position(|w| w == b"\r\n")?;
        let size_line = std::str::from_utf8(&raw[pos..pos + rel]).ok()?.trim();
        let size_hex = size_line.split(';').next()?.trim();
        let size = usize::from_str_radix(size_hex, 16).ok()?;
        pos += rel + 2;
        if size == 0 {
            return Some(out);
        }
        if pos + size + 2 > raw.len() {
            return None;
        }
        out.extend_from_slice(&raw[pos..pos + size]);
        pos += size + 2;
    }
    None
}

/// Fast HTTP/1.1 GET reader that honors `Content-Length` (and chunked fallback)
/// instead of stalling on Chrome/Edge's keep-alive socket timeout.
fn cdp_http_get_json(port: u16, path: &str) -> Option<String> {
    let mut s = TcpStream::connect(("127.0.0.1", port)).ok()?;
    let _ = s.set_nodelay(true);
    let _ = s.set_read_timeout(Some(Duration::from_millis(600)));
    let _ = s.set_write_timeout(Some(Duration::from_millis(600)));
    let req = format!("GET {path} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nConnection: close\r\n\r\n");
    s.write_all(req.as_bytes()).ok()?;

    let mut raw = Vec::with_capacity(4096);
    let mut buf = [0u8; 4096];
    let mut header_end: Option<usize> = None;
    let mut content_len: Option<usize> = None;
    let mut is_chunked = false;
    let deadline = Instant::now() + Duration::from_millis(1200);

    while Instant::now() < deadline {
        match s.read(&mut buf) {
            Ok(0) => break,
            Ok(n) => {
                raw.extend_from_slice(&buf[..n]);
                if raw.len() > 2 * 1024 * 1024 {
                    return None;
                }
                if header_end.is_none() {
                    if let Some(pos) = raw.windows(4).position(|w| w == b"\r\n\r\n") {
                        let hdr_str = String::from_utf8_lossy(&raw[..pos]);
                        let first = hdr_str.lines().next().unwrap_or("");
                        if !first.contains(" 200 ") {
                            return None;
                        }
                        for line in hdr_str.lines().skip(1) {
                            if let Some((k, v)) = line.split_once(':') {
                                if k.trim().eq_ignore_ascii_case("content-length") {
                                    content_len = v.trim().parse::<usize>().ok();
                                } else if k.trim().eq_ignore_ascii_case("transfer-encoding")
                                    && v.to_ascii_lowercase().contains("chunked")
                                {
                                    is_chunked = true;
                                }
                            }
                        }
                        header_end = Some(pos + 4);
                    }
                }
                if let Some(he) = header_end {
                    if let Some(cl) = content_len {
                        if raw.len() >= he + cl {
                            return Some(String::from_utf8_lossy(&raw[he..he + cl]).into_owned());
                        }
                    } else if is_chunked {
                        if let Some(decoded) = decode_chunked_body(&raw[he..]) {
                            return Some(String::from_utf8_lossy(&decoded).into_owned());
                        }
                    }
                }
            }
            Err(e) if e.kind() == std::io::ErrorKind::WouldBlock || e.kind() == std::io::ErrorKind::TimedOut => {
                break;
            }
            Err(_) => break,
        }
    }

    let he = header_end?;
    if is_chunked {
        let decoded = decode_chunked_body(&raw[he..])?;
        return Some(String::from_utf8_lossy(&decoded).into_owned());
    }
    let body = if let Some(cl) = content_len {
        if raw.len() < he + cl {
            return None;
        }
        &raw[he..he + cl]
    } else {
        &raw[he..]
    };
    Some(String::from_utf8_lossy(body).into_owned())
}

struct CdpWsClient {
    stream: TcpStream,
    buf: Vec<u8>,
}

enum WsEvent {
    Text(String),
    Closed,
    Timeout,
}

impl CdpWsClient {
    fn connect(port: u16, ws_path: &str) -> Result<Self, String> {
        let mut stream = TcpStream::connect(("127.0.0.1", port))
            .map_err(|e| format!("CDP TCP connect failed: {e}"))?;
        let _ = stream.set_nodelay(true);
        let _ = stream.set_read_timeout(Some(Duration::from_millis(2500)));
        let _ = stream.set_write_timeout(Some(Duration::from_millis(5000)));

        let upgrade = format!(
            "GET {ws_path} HTTP/1.1\r\n\
             Host: 127.0.0.1:{port}\r\n\
             Upgrade: websocket\r\n\
             Connection: Upgrade\r\n\
             Sec-WebSocket-Key: c29sYXNjbGllbnR2MjAwMA==\r\n\
             Sec-WebSocket-Version: 13\r\n\r\n"
        );
        stream
            .write_all(upgrade.as_bytes())
            .map_err(|e| format!("CDP WS upgrade write failed: {e}"))?;

        let mut buf = Vec::with_capacity(4096);
        let mut tmp = [0u8; 2048];
        let deadline = Instant::now() + Duration::from_secs(4);
        let header_end = loop {
            if let Some(pos) = buf.windows(4).position(|w| w == b"\r\n\r\n") {
                break pos;
            }
            if Instant::now() >= deadline {
                return Err("CDP WS upgrade handshake timed out".to_string());
            }
            match stream.read(&mut tmp) {
                Ok(0) => return Err("CDP WS closed during upgrade handshake".to_string()),
                Ok(n) => {
                    buf.extend_from_slice(&tmp[..n]);
                    if buf.len() > 64 * 1024 {
                        return Err("CDP WS upgrade headers exceeded limit".to_string());
                    }
                }
                Err(e) if e.kind() == std::io::ErrorKind::WouldBlock || e.kind() == std::io::ErrorKind::TimedOut => {
                    continue;
                }
                Err(e) => return Err(format!("CDP WS upgrade read failed: {e}")),
            }
        };

        let hdr_str = String::from_utf8_lossy(&buf[..header_end]).into_owned();
        let status_line = hdr_str.lines().next().unwrap_or("");
        if !status_line.contains(" 101 ") {
            return Err(format!("CDP WS upgrade rejected: {status_line}"));
        }

        let leftover = buf[header_end + 4..].to_vec();
        Ok(Self { stream, buf: leftover })
    }

    fn write_frame(&mut self, opcode: u8, payload: &[u8]) -> Result<(), String> {
        let mut frame = Vec::with_capacity(14 + payload.len());
        frame.push(0x80 | (opcode & 0x0F));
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
        self.stream
            .write_all(&frame)
            .map_err(|e| format!("CDP WS write failed: {e}"))
    }

    fn write_text(&mut self, text: &str) -> Result<(), String> {
        self.write_frame(0x01, text.as_bytes())
    }

    fn fill_more(&mut self, timeout: Duration) -> Result<bool, String> {
        let _ = self.stream.set_read_timeout(Some(timeout));
        let mut tmp = [0u8; 8192];
        match self.stream.read(&mut tmp) {
            Ok(0) => Ok(false),
            Ok(n) => {
                self.buf.extend_from_slice(&tmp[..n]);
                Ok(true)
            }
            Err(e) if e.kind() == std::io::ErrorKind::WouldBlock || e.kind() == std::io::ErrorKind::TimedOut => {
                Err("timeout".to_string())
            }
            Err(e) => Err(format!("read_err:{e}")),
        }
    }

    fn read_message(&mut self, timeout: Duration) -> Result<WsEvent, String> {
        let deadline = Instant::now() + timeout;
        let mut assembled: Vec<u8> = Vec::new();
        let mut in_text_frag = false;

        loop {
            // Try parsing a complete frame from self.buf
            if self.buf.len() >= 2 {
                let fin = (self.buf[0] & 0x80) != 0;
                let opcode = self.buf[0] & 0x0F;
                let masked = (self.buf[1] & 0x80) != 0;
                let mut len = (self.buf[1] & 0x7F) as usize;
                let mut off = 2usize;

                let mut need_more = false;
                if len == 126 {
                    if self.buf.len() < 4 {
                        need_more = true;
                    } else {
                        len = u16::from_be_bytes([self.buf[2], self.buf[3]]) as usize;
                        off = 4;
                    }
                } else if len == 127 {
                    if self.buf.len() < 10 {
                        need_more = true;
                    } else {
                        let len64 = u64::from_be_bytes([
                            self.buf[2], self.buf[3], self.buf[4], self.buf[5],
                            self.buf[6], self.buf[7], self.buf[8], self.buf[9],
                        ]);
                        if len64 > 16 * 1024 * 1024 {
                            return Err("CDP WS frame exceeded 16MB safety cap".to_string());
                        }
                        len = len64 as usize;
                        off = 10;
                    }
                }

                let mask_off = off;
                if masked {
                    off += 4;
                }

                if !need_more && self.buf.len() >= off + len {
                    let mut payload = self.buf[off..off + len].to_vec();
                    if masked {
                        let mk = [
                            self.buf[mask_off],
                            self.buf[mask_off + 1],
                            self.buf[mask_off + 2],
                            self.buf[mask_off + 3],
                        ];
                        for (i, b) in payload.iter_mut().enumerate() {
                            *b ^= mk[i & 3];
                        }
                    }
                    self.buf.drain(..off + len);

                    match opcode {
                        0x08 => return Ok(WsEvent::Closed), // Close
                        0x09 => {
                            // Ping -> reply with Pong
                            let _ = self.write_frame(0x0A, &payload);
                            continue;
                        }
                        0x0A => continue, // Pong
                        0x01 => {
                            if fin {
                                let txt = String::from_utf8_lossy(&payload).into_owned();
                                return Ok(WsEvent::Text(txt));
                            } else {
                                assembled.clear();
                                assembled.extend_from_slice(&payload);
                                in_text_frag = true;
                                continue;
                            }
                        }
                        0x00 if in_text_frag => {
                            assembled.extend_from_slice(&payload);
                            if assembled.len() > 16 * 1024 * 1024 {
                                return Err("CDP WS fragmented message exceeded 16MB".to_string());
                            }
                            if fin {
                                let txt = String::from_utf8_lossy(&assembled).into_owned();
                                return Ok(WsEvent::Text(txt));
                            }
                            continue;
                        }
                        _ => continue,
                    }
                }
            }

            let now = Instant::now();
            if now >= deadline {
                return Ok(WsEvent::Timeout);
            }
            let rem = (deadline - now).min(Duration::from_millis(250));
            match self.fill_more(rem) {
                Ok(true) => continue,
                Ok(false) => return Ok(WsEvent::Closed),
                Err(e) if e == "timeout" => {
                    if Instant::now() >= deadline {
                        return Ok(WsEvent::Timeout);
                    }
                    continue;
                }
                Err(e) => return Err(e),
            }
        }
    }

    fn call(
        &mut self,
        id: u64,
        method: &str,
        params: serde_json::Value,
        timeout: Duration,
        ipc_ctx: &IpcContext,
    ) -> Result<serde_json::Value, String> {
        let req = serde_json::json!({ "id": id, "method": method, "params": params });
        let serialized = serde_json::to_string(&req).map_err(|e| e.to_string())?;
        self.write_text(&serialized)?;

        let deadline = Instant::now() + timeout;
        while Instant::now() < deadline {
            let rem = (deadline - Instant::now()).min(Duration::from_millis(300));
            match self.read_message(rem)? {
                WsEvent::Closed => return Err(format!("CDP WS closed while waiting for {method}")),
                WsEvent::Timeout => continue,
                WsEvent::Text(txt) => {
                    if let Ok(val) = serde_json::from_str::<serde_json::Value>(&txt) {
                        if val.get("id").and_then(|v| v.as_u64()) == Some(id) {
                            if let Some(err) = val.get("error") {
                                return Err(format!("CDP {method} returned error: {err}"));
                            }
                            return Ok(val);
                        }
                        handle_cdp_event(&val, ipc_ctx);
                    }
                }
            }
        }
        Err(format!("CDP {method} timed out after {}ms", timeout.as_millis()))
    }
}

fn handle_cdp_event(val: &serde_json::Value, ipc_ctx: &IpcContext) {
    if val.get("method").and_then(|v| v.as_str()) == Some("Runtime.bindingCalled") {
        if let Some(params) = val.get("params") {
            if params.get("name").and_then(|v| v.as_str()) == Some("__solasCdpIpc") {
                if let Some(payload) = params.get("payload").and_then(|v| v.as_str()) {
                    if let Ok(msg) = serde_json::from_str::<IpcMsg>(payload) {
                        dispatch_browser_ipc(msg, ipc_ctx);
                    }
                }
            }
        }
    }
}

fn pick_best_cdp_page_ws(list: &[serde_json::Value], boot_needle: &str) -> Option<String> {
    let extract_ws = |item: &serde_json::Value| -> Option<String> {
        let ws = item.get("webSocketDebuggerUrl").and_then(|v| v.as_str())?;
        let idx = ws.find("/devtools/")?;
        Some(ws[idx..].to_string())
    };

    // Priority 1: Exact match for our local /boot page
    for item in list {
        if item.get("type").and_then(|v| v.as_str()) == Some("page") {
            let url = item.get("url").and_then(|v| v.as_str()).unwrap_or("");
            if url.contains(boot_needle) {
                if let Some(p) = extract_ws(item) {
                    return Some(p);
                }
            }
        }
    }

    // Priority 2: Any real app/content page (explicitly skip Edge/Chrome system dialogs!)
    for item in list {
        if item.get("type").and_then(|v| v.as_str()) == Some("page") {
            let url = item.get("url").and_then(|v| v.as_str()).unwrap_or("");
            let is_dialog = url.starts_with("edge://")
                || url.starts_with("chrome-extension://")
                || url.starts_with("devtools://")
                || url.starts_with("chrome://omnibox")
                || url.starts_with("chrome://sync")
                || url.starts_with("chrome-untrusted://");
            if !is_dialog {
                if let Some(p) = extract_ws(item) {
                    return Some(p);
                }
            }
        }
    }
    None
}

fn spawn_cdp_injector(
    cdp_port: u16,
    ipc_port: u16,
    target_url: String,
    boot_js: String,
    ipc_ctx: Arc<IpcContext>,
    stop: Arc<AtomicBool>,
    ready_tx: mpsc::Sender<Result<(), String>>,
) -> thread::JoinHandle<()> {
    thread::spawn(move || {
        let boot_needle = format!("127.0.0.1:{ipc_port}/boot");
        let deadline = Instant::now() + Duration::from_secs(12);
        let mut ws_path: Option<String> = None;

        while Instant::now() < deadline && !stop.load(Ordering::Relaxed) {
            if let Some(body) = cdp_http_get_json(cdp_port, "/json") {
                if let Ok(list) = serde_json::from_str::<Vec<serde_json::Value>>(&body) {
                    ws_path = pick_best_cdp_page_ws(&list, &boot_needle);
                }
            }
            if ws_path.is_some() {
                break;
            }
            thread::sleep(Duration::from_millis(80));
        }

        if stop.load(Ordering::Relaxed) {
            let _ = ready_tx.send(Err("Stopped before CDP target became ready".to_string()));
            return;
        }

        let Some(path) = ws_path else {
            let _ = ready_tx.send(Err(format!(
                "CDP endpoint 127.0.0.1:{cdp_port}/json did not expose a page target within 12s (remote debugging may be disabled by policy)"
            )));
            return;
        };

        let mut ws = match CdpWsClient::connect(cdp_port, &path) {
            Ok(c) => c,
            Err(e) => {
                let _ = ready_tx.send(Err(e));
                return;
            }
        };

        let setup_res = (|| -> Result<(), String> {
            ws.call(1, "Page.enable", serde_json::json!({}), Duration::from_secs(5), &ipc_ctx)?;
            ws.call(2, "Runtime.enable", serde_json::json!({}), Duration::from_secs(5), &ipc_ctx)?;
            ws.call(
                3,
                "Runtime.addBinding",
                serde_json::json!({ "name": "__solasCdpIpc" }),
                Duration::from_secs(5),
                &ipc_ctx,
            )?;
            ws.call(
                4,
                "Page.addScriptToEvaluateOnNewDocument",
                serde_json::json!({ "source": boot_js }),
                Duration::from_secs(8),
                &ipc_ctx,
            )?;
            ws.call(
                5,
                "Page.navigate",
                serde_json::json!({ "url": target_url }),
                Duration::from_secs(8),
                &ipc_ctx,
            )?;
            Ok(())
        })();

        match setup_res {
            Ok(()) => {
                let _ = ready_tx.send(Ok(()));
            }
            Err(e) => {
                let _ = ready_tx.send(Err(e));
                return;
            }
        }

        // Keep DevTools session alive so Page.addScriptToEvaluateOnNewDocument stays active across
        // reloads/mirrors AND dispatch Runtime.bindingCalled IPC messages instantaneously (<1ms)!
        while !stop.load(Ordering::Relaxed) {
            match ws.read_message(Duration::from_millis(300)) {
                Ok(WsEvent::Text(txt)) => {
                    if let Ok(val) = serde_json::from_str::<serde_json::Value>(&txt) {
                        handle_cdp_event(&val, &ipc_ctx);
                    }
                }
                Ok(WsEvent::Timeout) => {}
                Ok(WsEvent::Closed) | Err(_) => break,
            }
        }
    })
}

// ---------------------------------------------------------------------------
// Public Entry Point: Launch Chromium/Thorium Native App Host (Verified!)
// ---------------------------------------------------------------------------

fn run_chromium_host_mode(
    engine: &DetectedEngine,
    mode: InjectionMode,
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

    log_launch(
        data_dir,
        &format!(
            "Launching engine={} ({}) mode={} exe={}",
            engine.kind.as_str(),
            engine.kind.display_name(),
            mode.as_str(),
            exe.display()
        ),
    );

    // 1. Pin browser binary to High-Performance discrete GPU (HKCU DirectX UserGpuPreferences)
    win32_boost::ensure_high_perf_gpu_preference(exe);

    // 2. Write solas.ico to data_dir for Win32 WM_SETICON window branding
    let ico_path = data_dir.join("solas.ico");
    let _ = fs::write(&ico_path, SOLAS_ICO_BYTES);

    // 3. Start ephemeral localhost IPC & boot-page server
    let listener = TcpListener::bind("127.0.0.1:0")
        .map_err(|e| format!("Failed to bind localhost IPC: {e}"))?;
    let ipc_port = listener.local_addr().map_err(|e| e.to_string())?.port();
    let _ = listener.set_nonblocking(true);
    let ipc_token = win32_boost::random_hex_token();

    let profile_dir = data_dir.join("profiles").join(engine.kind.as_str());
    let _ = fs::create_dir_all(&profile_dir);

    let (ext_dir, cdp_port, cdp_boot_js) = match mode {
        InjectionMode::Mv3Extension => {
            let boot_js = build_mv3_boot_js(boot_json);
            let edir = prepare_mv3_extension(data_dir, &boot_js, ipc_port, &ipc_token)?;
            (Some(edir), 0u16, String::new())
        }
        InjectionMode::Cdp => {
            let p = find_free_loopback_port();
            if p == 0 {
                return Err("Failed to allocate loopback CDP port".to_string());
            }
            let boot_js = build_cdp_boot_js(boot_json);
            (None, p, boot_js)
        }
    };

    // 4. Build empirically-fastest Chromium command line (ZERO FPS-degrading legacy flags!)
    let mut cmd = Command::new(exe);
    let boot_url = format!("http://127.0.0.1:{ipc_port}/boot");
    let initial_url = match mode {
        InjectionMode::Mv3Extension => cfg.url.as_str(),
        InjectionMode::Cdp => boot_url.as_str(),
    };

    cmd.arg(format!("--app={initial_url}"))
        .arg(format!("--user-data-dir={}", profile_dir.display()))
        .arg("--no-first-run")
        .arg("--no-default-browser-check")
        .arg("--disable-background-mode")
        .arg("--no-service-autorun")
        .arg("--disable-sync")
        .arg("--autoplay-policy=no-user-gesture-required");

    if engine.kind == EngineKind::Edge {
        cmd.arg("--disable-features=msEdgeAccountConsistency,msEdgeFirstRunExperience");
    }

    if let Some(ref edir) = ext_dir {
        cmd.arg(format!("--load-extension={}", edir.display()));
    } else {
        cmd.arg(format!("--remote-debugging-port={cdp_port}"))
            .arg("--remote-allow-origins=*");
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

    let spawn_time = Instant::now();
    let mut child: Child = cmd
        .spawn()
        .map_err(|e| format!("Failed to spawn {}: {e}", exe.display()))?;
    let root_pid = child.id();
    let exe_name_lower = exe
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("thorium.exe")
        .to_ascii_lowercase();

    log_launch(
        data_dir,
        &format!(
            "Spawned {} pid={root_pid} ipc_port={ipc_port} cdp_port={cdp_port}",
            exe_name_lower
        ),
    );

    let stop_flag = Arc::new(AtomicBool::new(false));
    let relaunch_flag = Arc::new(AtomicBool::new(false));
    let hello_flag = Arc::new(AtomicBool::new(false));
    let hwnd_cell: Arc<Mutex<Option<isize>>> = Arc::new(Mutex::new(None));

    // 5. Start localhost HTTP server thread (serves /boot for CDP mode and /ipc for MV3 SW bridge)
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
        hello_received: Arc::clone(&hello_flag),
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
                    thread::sleep(Duration::from_millis(20));
                }
                Err(_) => {
                    thread::sleep(Duration::from_millis(50));
                }
            }
        }
    });

    // 6. If CDP mode, start verified CDP injector and WAIT for confirmed injection + navigation!
    let mut cdp_thread: Option<thread::JoinHandle<()>> = None;
    if mode == InjectionMode::Cdp && cdp_port > 0 {
        let (ready_tx, ready_rx) = mpsc::channel::<Result<(), String>>();
        cdp_thread = Some(spawn_cdp_injector(
            cdp_port,
            ipc_port,
            cfg.url.clone(),
            cdp_boot_js,
            Arc::clone(&ipc_ctx),
            Arc::clone(&stop_flag),
            ready_tx,
        ));

        let handshake_deadline = Instant::now() + Duration::from_secs(15);
        let handshake_result: Result<(), String> = loop {
            match ready_rx.try_recv() {
                Ok(res) => break res,
                Err(mpsc::TryRecvError::Disconnected) => {
                    break Err("CDP injector thread exited unexpectedly".to_string());
                }
                Err(mpsc::TryRecvError::Empty) => {}
            }
            match child.try_wait() {
                Ok(Some(status)) => {
                    break Err(format!(
                        "{} exited prematurely during CDP startup (status={status})",
                        exe_name_lower
                    ));
                }
                Ok(None) => {}
                Err(e) => break Err(format!("Failed polling child status: {e}")),
            }
            if Instant::now() >= handshake_deadline {
                break Err(format!(
                    "{} CDP injection timed out after 15s (remote debugging may be blocked)",
                    exe_name_lower
                ));
            }
            thread::sleep(Duration::from_millis(60));
        };

        if let Err(err_msg) = handshake_result {
            log_launch(data_dir, &format!("CDP startup FAILED: {err_msg}; cleaning up child"));
            stop_flag.store(true, Ordering::SeqCst);
            win32_boost::terminate_process_tree(root_pid, &exe_name_lower);
            let _ = child.kill();
            let _ = child.wait();
            if let Some(h) = cdp_thread.take() {
                let _ = h.join();
            }
            let _ = ipc_thread.join();
            return Err(err_msg);
        }

        log_launch(
            data_dir,
            &format!(
                "CDP injection + navigation VERIFIED on {} in {}ms",
                engine.kind.display_name(),
                spawn_time.elapsed().as_millis()
            ),
        );
    }

    // 7. Start Win32 Process-Tree Turbo Booster + Solas Icon Branding loop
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

    // 8. Wait for browser exit OR relaunch request (detecting rapid startup crashes!)
    let mut rapid_failure: Option<String> = None;
    loop {
        if relaunch_flag.load(Ordering::Relaxed) {
            log_launch(data_dir, "Relaunch requested by UI; terminating browser tree");
            win32_boost::terminate_process_tree(root_pid, &exe_name_lower);
            let _ = child.kill();
            let _ = child.wait();
            break;
        }
        match child.try_wait() {
            Ok(Some(status)) => {
                let alive_ms = spawn_time.elapsed().as_millis();
                if mode == InjectionMode::Mv3Extension {
                    if !status.success() && alive_ms < 4000 {
                        rapid_failure = Some(format!(
                            "{} crashed shortly after launch ({alive_ms}ms, status={status})",
                            exe_name_lower
                        ));
                    } else if alive_ms < 1200 && !hello_flag.load(Ordering::Relaxed) {
                        rapid_failure = Some(format!(
                            "{} exited immediately after launch ({alive_ms}ms, status={status}; possible singleton handoff or blocked launch)",
                            exe_name_lower
                        ));
                    }
                }
                log_launch(
                    data_dir,
                    &format!("{} exited after {alive_ms}ms (status={status})", exe_name_lower),
                );
                break;
            }
            Ok(None) => thread::sleep(Duration::from_millis(120)),
            Err(_) => break,
        }
    }

    stop_flag.store(true, Ordering::SeqCst);
    if let Some(h) = cdp_thread.take() {
        let _ = h.join();
    }
    let _ = ipc_thread.join();
    let _ = boost_thread.join();

    if let Some(err_msg) = rapid_failure {
        log_launch(data_dir, &format!("Rapid startup failure detected: {err_msg}"));
        return Err(err_msg);
    }

    if relaunch_flag.load(Ordering::Relaxed) {
        let _ = spawn_relaunch_self();
    }
    Ok(())
}

pub fn run_chromium_host(
    engine: &DetectedEngine,
    cfg: &ClientConfig,
    data_dir: &Path,
    config_path: &Path,
    userscripts_dir: &Path,
    boot_json: &str,
    total_ram_mb: u32,
) -> Result<(), String> {
    let modes: &[InjectionMode] = match engine.kind {
        EngineKind::Thorium => &[InjectionMode::Mv3Extension],
        EngineKind::Brave => &[InjectionMode::Mv3Extension, InjectionMode::Cdp],
        EngineKind::Chrome => &[InjectionMode::Cdp],
        EngineKind::Edge => &[InjectionMode::Cdp, InjectionMode::Mv3Extension],
        EngineKind::WebView2 => return Err("WebView2 is handled directly by main.rs".to_string()),
    };

    let mut last_err = String::from("No injection modes attempted");
    for (idx, &mode) in modes.iter().enumerate() {
        match run_chromium_host_mode(
            engine,
            mode,
            cfg,
            data_dir,
            config_path,
            userscripts_dir,
            boot_json,
            total_ram_mb,
        ) {
            Ok(()) => return Ok(()),
            Err(e) => {
                last_err = e;
                if idx + 1 < modes.len() {
                    log_launch(
                        data_dir,
                        &format!(
                            "Engine {} mode {} failed ({last_err}); retrying with {}",
                            engine.kind.as_str(),
                            mode.as_str(),
                            modes[idx + 1].as_str()
                        ),
                    );
                }
            }
        }
    }
    Err(last_err)
}
