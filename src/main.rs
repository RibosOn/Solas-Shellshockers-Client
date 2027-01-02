#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod browser_host;

use serde::{Deserialize, Serialize};
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;
use tao::{
    dpi::{LogicalSize, PhysicalPosition},
    event::{Event, WindowEvent},
    event_loop::{ControlFlow, EventLoopBuilder},
    keyboard::KeyCode,
    monitor::MonitorHandle,
    window::{Fullscreen, Icon, WindowBuilder},
};
use wry::{WebContext, WebViewBuilder};

#[cfg(target_os = "windows")]
use wry::WebViewBuilderExtWindows;

#[cfg(feature = "dev-client")]
pub(crate) const CORE_MOD_JS: &str = include_str!("../solascore.dev.user.js");
#[cfg(not(feature = "dev-client"))]
pub(crate) const CORE_MOD_JS: &str = include_str!("../solascore.user.js");
const WINDOW_ICON_RGBA: &[u8] = include_bytes!("../assets/solas-icon-64.rgba");
pub(crate) const APP_VERSION: &str = env!("CARGO_PKG_VERSION");
#[cfg(feature = "dev-client")]
const APP_EDITION: &str = "dev";
#[cfg(not(feature = "dev-client"))]
const APP_EDITION: &str = "normal";
#[cfg(feature = "dev-client")]
pub(crate) const IS_DEV_CLIENT: bool = true;
#[cfg(not(feature = "dev-client"))]
pub(crate) const IS_DEV_CLIENT: bool = false;
#[cfg(feature = "dev-client")]
const APP_DATA_DIR_NAME: &str = "SolasClientDev";
#[cfg(not(feature = "dev-client"))]
const APP_DATA_DIR_NAME: &str = "SolasClient";

// Hint Windows hybrid-GPU laptops (NVIDIA Optimus / AMD Switchable Graphics) to prefer the high-performance GPU.
#[cfg(target_os = "windows")]
#[no_mangle]
pub static NvOptimusEnablement: u32 = 0x0000_0001;

#[cfg(target_os = "windows")]
#[no_mangle]
pub static AmdPowerXpressRequestHighPerformance: u32 = 0x0000_0001;

const SPOTIFY_BRIDGE_JS: &str = r#"(function(){
  if (window.__solasSpotifyBridgeInstalled) return;
  window.__solasSpotifyBridgeInstalled = true;
  function mount() {
    if (!document.body || document.getElementById('solas-sp-bridge')) return;
    var bar = document.createElement('div');
    bar.id = 'solas-sp-bridge';
    bar.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:2147483647;display:flex;align-items:center;gap:6px;padding:7px 10px;border-radius:10px;background:rgba(13,13,17,0.94);border:1px solid rgba(255,255,255,0.16);box-shadow:0 12px 32px rgba(0,0,0,0.65);font-family:system-ui,-apple-system,sans-serif;font-size:12px;color:#ededf0;';
    var msg = document.createElement('span');
    msg.style.cssText = 'color:#9a9aa6;font-size:11px;margin-right:4px;';
    msg.textContent = 'Solas';
    function mkBtn(label, bg, fn) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.style.cssText = 'padding:5px 9px;border-radius:6px;border:1px solid rgba(255,255,255,0.14);background:' + (bg || 'rgba(255,255,255,0.08)') + ';color:#fff;font-size:11.5px;font-weight:600;cursor:pointer;';
      b.onclick = fn;
      return b;
    }
    var browseBtn = mkBtn('Browse', '', function() { location.href = 'https://open.spotify.com/search'; });
    var loginBtn = mkBtn('Log In', '', function() { location.href = 'https://accounts.spotify.com/en/login?continue=' + encodeURIComponent('https://open.spotify.com/'); });
    var sendBtn = mkBtn('Send to HUD', '#1db954', function() {
      var u = String(location.href || '');
      if (!/https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:track|playlist|album|artist|episode|show)\/[A-Za-z0-9]{22}/i.test(u)) {
        msg.textContent = 'Open a track or playlist first';
        return;
      }
      try {
        window.ipc && window.ipc.postMessage(JSON.stringify({ cmd: 'spotify_pick_url', url: u, title: String(document.title || '') }));
        msg.textContent = 'Sent to Solas HUD!';
      } catch (_) {}
    });
    var syncBtn = mkBtn('Sync & Close', '', function() {
      try { window.ipc && window.ipc.postMessage(JSON.stringify({ cmd: 'close_spotify_window' })); } catch (_) {}
    });
    bar.append(msg, browseBtn, loginBtn, sendBtn, syncBtn);
    document.body.appendChild(bar);
  }
  if (document.body) mount();
  else window.addEventListener('DOMContentLoaded', mount, { once: true });
})();"#;

pub(crate) fn open_url_in_system_browser(url: &str) {
    if !(url.starts_with("https://accounts.spotify.com/") || url.starts_with("https://open.spotify.com/")) {
        return;
    }
    #[cfg(target_os = "windows")]
    {
        let _ = Command::new("cmd").args(["/C", "start", "", url]).spawn();
    }
    #[cfg(target_os = "macos")]
    {
        let _ = Command::new("open").arg(url).spawn();
    }
    #[cfg(not(any(target_os = "windows", target_os = "macos")))]
    {
        let _ = Command::new("xdg-open").arg(url).spawn();
    }
}

#[cfg(target_os = "windows")]
#[repr(C)]
struct PowerThrottlingState {
    version: u32,
    control_mask: u32,
    state_mask: u32,
}

#[cfg(target_os = "windows")]
#[repr(C)]
struct MemoryStatusEx {
    dw_length: u32,
    dw_memory_load: u32,
    ull_total_phys: u64,
    ull_avail_phys: u64,
    ull_total_page_file: u64,
    ull_avail_page_file: u64,
    ull_total_virtual: u64,
    ull_avail_virtual: u64,
    ull_avail_extended_virtual: u64,
}

#[cfg(target_os = "windows")]
#[repr(C)]
struct SystemPowerStatus {
    ac_line_status: u8,
    battery_flag: u8,
    battery_life_percent: u8,
    system_status_flag: u8,
    battery_life_time: u32,
    battery_full_life_time: u32,
}

#[cfg(target_os = "windows")]
#[repr(C)]
struct WinProcessEntry32W {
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

#[cfg(target_os = "windows")]
#[link(name = "kernel32")]
extern "system" {
    fn GetCurrentProcess() -> *mut core::ffi::c_void;
    fn GetLastError() -> u32;
    fn CloseHandle(h_object: *mut core::ffi::c_void) -> i32;
    fn CreateMutexW(
        lp_mutex_attributes: *const core::ffi::c_void,
        b_initial_owner: i32,
        lp_name: *const u16,
    ) -> *mut core::ffi::c_void;
    fn OpenMutexW(
        dw_desired_access: u32,
        b_inherit_handle: i32,
        lp_name: *const u16,
    ) -> *mut core::ffi::c_void;
    fn CreateEventW(
        lp_event_attributes: *const core::ffi::c_void,
        b_manual_reset: i32,
        b_initial_state: i32,
        lp_name: *const u16,
    ) -> *mut core::ffi::c_void;
    fn SetEvent(h_event: *mut core::ffi::c_void) -> i32;
    fn ResetEvent(h_event: *mut core::ffi::c_void) -> i32;
    fn WaitForSingleObject(h_handle: *mut core::ffi::c_void, dw_milliseconds: u32) -> u32;
    fn OpenProcess(
        dw_desired_access: u32,
        b_inherit_handle: i32,
        dw_process_id: u32,
    ) -> *mut core::ffi::c_void;
    fn TerminateProcess(h_process: *mut core::ffi::c_void, u_exit_code: u32) -> i32;
    fn CreateToolhelp32Snapshot(dw_flags: u32, th32_process_id: u32) -> *mut core::ffi::c_void;
    fn Process32FirstW(h_snapshot: *mut core::ffi::c_void, lppe: *mut WinProcessEntry32W) -> i32;
    fn Process32NextW(h_snapshot: *mut core::ffi::c_void, lppe: *mut WinProcessEntry32W) -> i32;
    fn QueryFullProcessImageNameW(
        h_process: *mut core::ffi::c_void,
        dw_flags: u32,
        lp_exe_name: *mut u16,
        lpdw_size: *mut u32,
    ) -> i32;
    fn SetPriorityClass(h_process: *mut core::ffi::c_void, dw_priority_class: u32) -> i32;
    fn SetProcessWorkingSetSize(
        h_process: *mut core::ffi::c_void,
        dw_minimum_working_set_size: usize,
        dw_maximum_working_set_size: usize,
    ) -> i32;
    fn SetProcessInformation(
        h_process: *mut core::ffi::c_void,
        process_information_class: u32,
        process_information: *const core::ffi::c_void,
        process_information_size: u32,
    ) -> i32;
    fn GlobalMemoryStatusEx(lp_buffer: *mut MemoryStatusEx) -> i32;
    fn GetSystemPowerStatus(lp_system_power_status: *mut SystemPowerStatus) -> i32;
    fn GetUserDefaultLocaleName(lp_locale_name: *mut u16, cch_locale_name: i32) -> i32;
    fn AttachConsole(dw_process_id: u32) -> i32;
}

#[cfg(target_os = "windows")]
#[link(name = "advapi32")]
extern "system" {
    fn RegCreateKeyExW(
        h_key: isize,
        lp_sub_key: *const u16,
        reserved: u32,
        lp_class: *const u16,
        dw_options: u32,
        sam_desired: u32,
        lp_security_attributes: *const core::ffi::c_void,
        phk_result: *mut isize,
        lpdw_disposition: *mut u32,
    ) -> i32;
    fn RegSetValueExW(
        h_key: isize,
        lp_value_name: *const u16,
        reserved: u32,
        dw_type: u32,
        lp_data: *const u8,
        cb_data: u32,
    ) -> i32;
    fn RegOpenKeyExW(
        h_key: isize,
        lp_sub_key: *const u16,
        ul_options: u32,
        sam_desired: u32,
        phk_result: *mut isize,
    ) -> i32;
    fn RegDeleteValueW(h_key: isize, lp_value_name: *const u16) -> i32;
    fn RegDeleteTreeW(h_key: isize, lp_sub_key: *const u16) -> i32;
    fn RegCloseKey(h_key: isize) -> i32;
}

#[cfg(target_os = "windows")]
#[link(name = "winmm")]
extern "system" {
    fn timeBeginPeriod(u_period: u32) -> u32;
    fn timeEndPeriod(u_period: u32) -> u32;
}

struct TimerResolutionGuard;

impl TimerResolutionGuard {
    fn acquire() -> Self {
        #[cfg(target_os = "windows")]
        unsafe {
            let _ = timeBeginPeriod(1);
        }
        Self
    }
}

impl Drop for TimerResolutionGuard {
    fn drop(&mut self) {
        #[cfg(target_os = "windows")]
        unsafe {
            let _ = timeEndPeriod(1);
        }
    }
}

#[cfg(target_os = "windows")]
fn query_power_status() -> (bool, bool, u8) {
    let mut sps = SystemPowerStatus {
        ac_line_status: 255,
        battery_flag: 255,
        battery_life_percent: 255,
        system_status_flag: 0,
        battery_life_time: u32::MAX,
        battery_full_life_time: u32::MAX,
    };
    unsafe {
        if GetSystemPowerStatus(&mut sps) != 0 {
            let has_battery = sps.battery_flag != 128 && sps.battery_flag != 255;
            let on_battery = has_battery && sps.ac_line_status == 0;
            let pct = if sps.battery_life_percent <= 100 {
                sps.battery_life_percent
            } else {
                255
            };
            return (has_battery, on_battery, pct);
        }
    }
    (false, false, 255)
}

#[cfg(not(target_os = "windows"))]
fn query_power_status() -> (bool, bool, u8) {
    (false, false, 255)
}

#[cfg(target_os = "windows")]
fn query_system_locale() -> String {
    const LOCALE_NAME_MAX_LENGTH: usize = 85;
    let mut buf = [0u16; LOCALE_NAME_MAX_LENGTH];
    let len = unsafe { GetUserDefaultLocaleName(buf.as_mut_ptr(), buf.len() as i32) };
    if len > 1 {
        let end = (len as usize).min(buf.len());
        let nul = buf[..end].iter().position(|&c| c == 0).unwrap_or(end);
        let tag = String::from_utf16_lossy(&buf[..nul]).trim().to_string();
        if !tag.is_empty() {
            return tag;
        }
    }
    "en-US".to_string()
}

#[cfg(not(target_os = "windows"))]
fn query_system_locale() -> String {
    for var in ["LC_ALL", "LC_MESSAGES", "LANG"] {
        if let Ok(val) = std::env::var(var) {
            let trimmed = val.trim();
            if !trimmed.is_empty() {
                let base = trimmed
                    .split(['.', '@'])
                    .next()
                    .unwrap_or("")
                    .replace('_', "-");
                if !base.is_empty()
                    && !base.eq_ignore_ascii_case("C")
                    && !base.eq_ignore_ascii_case("POSIX")
                {
                    return base;
                }
            }
        }
    }
    "en-US".to_string()
}

#[cfg(target_os = "windows")]
#[link(name = "user32")]
extern "system" {
    fn GetDC(hwnd: *mut core::ffi::c_void) -> *mut core::ffi::c_void;
    fn ReleaseDC(hwnd: *mut core::ffi::c_void, hdc: *mut core::ffi::c_void) -> i32;
    fn keybd_event(b_vk: u8, b_scan: u8, dw_flags: u32, dw_extra_info: usize);
    fn EnumWindows(
        lp_enum_func: unsafe extern "system" fn(*mut core::ffi::c_void, isize) -> i32,
        l_param: isize,
    ) -> i32;
    fn IsWindowVisible(h_wnd: *mut core::ffi::c_void) -> i32;
    fn GetWindowTextLengthW(h_wnd: *mut core::ffi::c_void) -> i32;
    fn GetWindowTextW(
        h_wnd: *mut core::ffi::c_void,
        lp_string: *mut u16,
        n_max_count: i32,
    ) -> i32;
    fn GetWindowThreadProcessId(
        h_wnd: *mut core::ffi::c_void,
        lpdw_process_id: *mut u32,
    ) -> u32;
    fn MessageBoxW(
        h_wnd: *mut core::ffi::c_void,
        lp_text: *const u16,
        lp_caption: *const u16,
        u_type: u32,
    ) -> i32;
}

pub(crate) fn send_media_key(action: &str) {
    #[cfg(target_os = "windows")]
    {
        const KEYEVENTF_KEYUP: u32 = 0x0002;
        let vk: u8 = match action {
            "play_pause" => 0xB3,
            "next" => 0xB0,
            "prev" => 0xB1,
            "vol_up" => 0xAF,
            "vol_down" => 0xAE,
            _ => return,
        };
        unsafe {
            keybd_event(vk, 0, 0, 0);
            keybd_event(vk, 0, KEYEVENTF_KEYUP, 0);
        }
    }
    #[cfg(target_os = "macos")]
    {
        let script = match action {
            "play_pause" => "if application \"Spotify\" is running then tell application \"Spotify\" to playpause",
            "next" => "if application \"Spotify\" is running then tell application \"Spotify\" to next track",
            "prev" => "if application \"Spotify\" is running then tell application \"Spotify\" to previous track",
            _ => return,
        };
        let _ = Command::new("osascript").args(["-e", script]).spawn();
    }
    #[cfg(not(any(target_os = "windows", target_os = "macos")))]
    {
        let cmd = match action {
            "play_pause" => "play-pause",
            "next" => "next",
            "prev" => "previous",
            _ => return,
        };
        let _ = Command::new("playerctl").arg(cmd).spawn();
    }
}

#[cfg(target_os = "windows")]
#[link(name = "gdi32")]
extern "system" {
    fn CreateDCW(
        pwsz_driver: *const u16,
        pwsz_device: *const u16,
        psz_port: *const u16,
        pdm: *const core::ffi::c_void,
    ) -> *mut core::ffi::c_void;
    fn DeleteDC(hdc: *mut core::ffi::c_void) -> i32;
    fn GetDeviceCaps(hdc: *mut core::ffi::c_void, index: i32) -> i32;
}

#[cfg(target_os = "windows")]
fn query_monitor_hz(monitor: Option<&MonitorHandle>) -> u32 {
    const VREFRESH: i32 = 116;
    unsafe {
        if let Some(name) = monitor.and_then(|m| m.name()) {
            let driver: Vec<u16> = "DISPLAY\0".encode_utf16().collect();
            let device: Vec<u16> = name.encode_utf16().chain(std::iter::once(0)).collect();
            let hdc = CreateDCW(driver.as_ptr(), device.as_ptr(), core::ptr::null(), core::ptr::null());
            if !hdc.is_null() {
                let hz = GetDeviceCaps(hdc, VREFRESH);
                let _ = DeleteDC(hdc);
                if hz > 1 {
                    return (hz as u32).clamp(30, 1000);
                }
            }
        }
        let hdc = GetDC(core::ptr::null_mut());
        if !hdc.is_null() {
            let hz = GetDeviceCaps(hdc, VREFRESH);
            let _ = ReleaseDC(core::ptr::null_mut(), hdc);
            if hz > 1 {
                return (hz as u32).clamp(30, 1000);
            }
        }
    }
    0
}

#[cfg(not(target_os = "windows"))]
fn query_monitor_hz(monitor: Option<&MonitorHandle>) -> u32 {
    monitor
        .and_then(|m| m.video_modes().map(|vm| vm.refresh_rate() as u32).max())
        .filter(|&hz| hz >= 30)
        .map(|hz| hz.clamp(30, 1000))
        .unwrap_or(0)
}

#[cfg(target_os = "windows")]
fn boost_process_priority() {
    const ABOVE_NORMAL_PRIORITY_CLASS: u32 = 0x0000_8000;
    const PROCESS_POWER_THROTTLING: u32 = 4;
    const EXECUTION_SPEED: u32 = 0x1;
    const IGNORE_TIMER_RESOLUTION: u32 = 0x4;
    unsafe {
        let h = GetCurrentProcess();
        if !h.is_null() {
            let _ = SetPriorityClass(h, ABOVE_NORMAL_PRIORITY_CLASS);
            // Opt out of Windows 11 EcoQoS and timer-resolution throttling on laptops
            let pts = PowerThrottlingState {
                version: 1,
                control_mask: EXECUTION_SPEED | IGNORE_TIMER_RESOLUTION,
                state_mask: 0,
            };
            let _ = SetProcessInformation(
                h,
                PROCESS_POWER_THROTTLING,
                (&pts as *const PowerThrottlingState).cast(),
                core::mem::size_of::<PowerThrottlingState>() as u32,
            );
        }
    }
}

#[cfg(not(target_os = "windows"))]
fn boost_process_priority() {}

#[cfg(target_os = "windows")]
fn trim_working_set() {
    unsafe {
        let h = GetCurrentProcess();
        if !h.is_null() {
            let _ = SetProcessWorkingSetSize(h, usize::MAX, usize::MAX);
        }
    }
}

#[cfg(not(target_os = "windows"))]
fn trim_working_set() {}

#[cfg(target_os = "windows")]
fn query_total_ram_mb() -> u32 {
    let mut ms = MemoryStatusEx {
        dw_length: core::mem::size_of::<MemoryStatusEx>() as u32,
        dw_memory_load: 0,
        ull_total_phys: 0,
        ull_avail_phys: 0,
        ull_total_page_file: 0,
        ull_avail_page_file: 0,
        ull_total_virtual: 0,
        ull_avail_virtual: 0,
        ull_avail_extended_virtual: 0,
    };
    unsafe {
        if GlobalMemoryStatusEx(&mut ms) != 0 && ms.ull_total_phys > 0 {
            let mb = ms.ull_total_phys / (1024 * 1024);
            return mb.clamp(512, 1_048_576) as u32;
        }
    }
    8192
}

#[cfg(target_os = "macos")]
fn query_total_ram_mb() -> u32 {
    if let Ok(out) = Command::new("sysctl").args(["-n", "hw.memsize"]).output() {
        if out.status.success() {
            if let Ok(s) = std::str::from_utf8(&out.stdout) {
                if let Ok(bytes) = s.trim().parse::<u64>() {
                    return (bytes / (1024 * 1024)).clamp(512, 1_048_576) as u32;
                }
            }
        }
    }
    8192
}

#[cfg(not(any(target_os = "windows", target_os = "macos")))]
fn query_total_ram_mb() -> u32 {
    if let Ok(text) = fs::read_to_string("/proc/meminfo") {
        for line in text.lines() {
            if let Some(rest) = line.strip_prefix("MemTotal:") {
                if let Some(num) = rest.split_whitespace().next() {
                    if let Ok(kb) = num.parse::<u64>() {
                        return (kb / 1024).clamp(512, 1_048_576) as u32;
                    }
                }
            }
        }
    }
    8192
}

#[cfg(target_os = "windows")]
fn apply_ram_limit(limit_mb: u32, total_ram_mb: u32) {
    if limit_mb < 300 {
        return;
    }
    let clamped = limit_mb.min(total_ram_mb.max(300));
    let max_bytes = (clamped as usize).saturating_mul(1024 * 1024);
    let min_bytes = (64usize * 1024 * 1024).min(max_bytes / 2);
    unsafe {
        let h = GetCurrentProcess();
        if !h.is_null() {
            let _ = SetProcessWorkingSetSize(h, min_bytes, max_bytes);
        }
    }
}

#[cfg(not(target_os = "windows"))]
fn apply_ram_limit(_limit_mb: u32, _total_ram_mb: u32) {}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(default)]
pub(crate) struct ClientConfig {
    pub(crate) url: String,
    pub(crate) engine: String,
    pub(crate) fullscreen: bool,
    pub(crate) maximized: bool,
    pub(crate) width: u32,
    pub(crate) height: u32,
    pub(crate) user_resized: bool,
    pub(crate) uncap_fps: bool,
    pub(crate) fps_capped_default_v2: bool,
    pub(crate) ram_limit_mb: u32,
    pub(crate) browser_detector_enabled: bool,
    pub(crate) browser_detector_auto_launch: bool,
    pub(crate) browser_detector_startup: bool,
}

impl Default for ClientConfig {
    fn default() -> Self {
        Self {
            url: "https://shellshock.io/".to_string(),
            engine: "auto".to_string(),
            fullscreen: false,
            maximized: false,
            width: 0,
            height: 0,
            user_resized: false,
            uncap_fps: true,
            fps_capped_default_v2: true,
            ram_limit_mb: 0,
            browser_detector_enabled: false,
            browser_detector_auto_launch: false,
            browser_detector_startup: false,
        }
    }
}

fn compute_window_geometry(
    monitor: Option<MonitorHandle>,
    cfg: &ClientConfig,
) -> (LogicalSize<f64>, Option<PhysicalPosition<i32>>, LogicalSize<f64>) {
    let (mon_pos, phys_w, phys_h, scale) = match monitor {
        Some(m) => {
            let s = m.size();
            (m.position(), s.width, s.height, m.scale_factor().max(0.5))
        }
        None => (PhysicalPosition::new(0, 0), 1920, 1080, 1.0),
    };

    let mon_w = (phys_w as f64 / scale).round().max(640.0);
    let mon_h = (phys_h as f64 / scale).round().max(480.0);
    let min_size = LogicalSize::new(640.0_f64.min(mon_w * 0.9), 420.0_f64.min(mon_h * 0.85));

    let (target_w, target_h) = if !cfg.user_resized || cfg.width < 400 || cfg.height < 300 {
        ((mon_w * 0.88).round(), (mon_h * 0.86).round())
    } else {
        (
            (cfg.width as f64).clamp(min_size.width, (mon_w * 0.96).round()),
            (cfg.height as f64).clamp(min_size.height, (mon_h * 0.92).round()),
        )
    };

    let win_phys_w = (target_w * scale).round() as i32;
    let win_phys_h = (target_h * scale).round() as i32;
    let cx = mon_pos.x + ((phys_w as i32 - win_phys_w).max(0) / 2);
    let cy = mon_pos.y + (((phys_h as i32 - win_phys_h).max(0) as f64 * 0.42).round() as i32);

    (
        LogicalSize::new(target_w, target_h),
        Some(PhysicalPosition::new(cx, cy)),
        min_size,
    )
}

#[derive(Debug, Serialize)]
struct DiskScript {
    filename: String,
    code: String,
}

#[derive(Debug, Serialize)]
struct NativeBootstrap {
    version: String,
    edition: String,
    #[serde(rename = "devBuild")]
    dev_build: bool,
    #[serde(rename = "systemLocale")]
    system_locale: String,
    platform: String,
    engine: String,
    #[serde(rename = "engineName")]
    engine_name: String,
    #[serde(rename = "availableEngines")]
    available_engines: Vec<browser_host::EngineInfo>,
    #[serde(rename = "monitorHz")]
    monitor_hz: u32,
    #[serde(rename = "totalRamMb")]
    total_ram_mb: u32,
    #[serde(rename = "ramLimitMb")]
    ram_limit_mb: u32,
    #[serde(rename = "nativeUncapActive")]
    native_uncap_active: bool,
    #[serde(rename = "isLaptop")]
    is_laptop: bool,
    #[serde(rename = "onBattery")]
    on_battery: bool,
    #[serde(rename = "batteryPct")]
    battery_pct: u8,
    #[serde(rename = "browserDetectorEnabled")]
    browser_detector_enabled: bool,
    #[serde(rename = "browserDetectorAutoLaunch")]
    browser_detector_auto_launch: bool,
    #[serde(rename = "browserDetectorStartup")]
    browser_detector_startup: bool,
    #[serde(rename = "userscriptsDir")]
    userscripts_dir: String,
    #[serde(rename = "diskScripts")]
    disk_scripts: Vec<DiskScript>,
}

#[derive(Debug, Deserialize)]
pub(crate) struct IpcMsg {
    pub(crate) cmd: String,
    pub(crate) url: Option<String>,
    pub(crate) engine: Option<String>,
    pub(crate) filename: Option<String>,
    pub(crate) code: Option<String>,
    pub(crate) enabled: Option<bool>,
    #[serde(rename = "autoLaunch")]
    pub(crate) auto_launch: Option<bool>,
    pub(crate) startup: Option<bool>,
    pub(crate) ram_limit_mb: Option<u32>,
    pub(crate) action: Option<String>,
    pub(crate) title: Option<String>,
    #[allow(dead_code)]
    pub(crate) version: Option<String>,
    pub(crate) sha256: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
struct InstallRecord {
    version: String,
    edition: String,
    exe_path: String,
    install_dir: String,
    pid: u32,
}

fn parse_semver(v: &str) -> (u32, u32, u32) {
    let trimmed = v.trim().trim_start_matches('v').trim_start_matches('V');
    let mut parts = trimmed.split('.');
    let p0 = parts.next().and_then(|s| s.parse::<u32>().ok()).unwrap_or(0);
    let p1 = parts.next().and_then(|s| s.parse::<u32>().ok()).unwrap_or(0);
    let p2 = parts.next().and_then(|s| s.parse::<u32>().ok()).unwrap_or(0);
    (p0, p1, p2)
}

fn is_dev_checkout(dir: &Path) -> bool {
    dir.join(".git").exists() || dir.join("Cargo.toml").exists()
}

fn is_valid_release_zip_url(url: &str) -> bool {
    url.starts_with("https://github.com/RibosOn/Solas-Shellshockers-Client/releases/download/")
        && url.ends_with(".zip")
        && url.len() < 260
        && url
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'.' | b'_' | b':' | b'/' | b'-'))
}

fn init_launch_log(data_dir: &Path) {
    let log_path = data_dir.join("last-launch.log");
    let ts = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0);
    let header = format!(
        "=== Solas Client v{APP_VERSION} ({}, {}, edition={APP_EDITION}) ===\n[ts={ts}] pid={}\n",
        std::env::consts::OS,
        std::env::consts::ARCH,
        std::process::id()
    );
    let _ = fs::write(log_path, header);
}

pub(crate) fn log_launch(data_dir: &Path, msg: &str) {
    use std::io::Write;
    let log_path = data_dir.join("last-launch.log");
    let ts = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0);
    if let Ok(mut f) = fs::OpenOptions::new().create(true).append(true).open(log_path) {
        let _ = writeln!(f, "[ts={ts}] {msg}");
    }
}

#[cfg(target_os = "windows")]
fn show_fatal_error_dialog(title: &str, message: &str) {
    const MB_OK: u32 = 0x0000_0000;
    const MB_ICONERROR: u32 = 0x0000_0010;
    const MB_SETFOREGROUND: u32 = 0x0001_0000;
    let cap_w = to_wide(title);
    let body_w = to_wide(message);
    unsafe {
        let _ = MessageBoxW(
            core::ptr::null_mut(),
            body_w.as_ptr(),
            cap_w.as_ptr(),
            MB_OK | MB_ICONERROR | MB_SETFOREGROUND,
        );
    }
}

#[cfg(not(target_os = "windows"))]
fn show_fatal_error_dialog(title: &str, message: &str) {
    eprintln!("{title}: {message}");
}

#[cfg(target_os = "windows")]
fn terminate_other_solas_instances(my_pid: u32, target_exe_lower: &str) -> bool {
    const TH32CS_SNAPPROCESS: u32 = 0x0000_0002;
    const PROCESS_TERMINATE: u32 = 0x0001;
    let invalid = (-1isize) as *mut core::ffi::c_void;

    let mut all_procs: Vec<(u32, u32, String)> = Vec::new();
    unsafe {
        let snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
        if snap.is_null() || snap == invalid {
            return false;
        }
        let mut pe = WinProcessEntry32W {
            dw_size: core::mem::size_of::<WinProcessEntry32W>() as u32,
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
                all_procs.push((pe.th32_process_id, pe.th32_parent_process_id, name));
                if Process32NextW(snap, &mut pe) == 0 {
                    break;
                }
            }
        }
        let _ = CloseHandle(snap);
    }

    let mut to_kill: std::collections::HashSet<u32> = std::collections::HashSet::new();
    for (pid, _ppid, name) in &all_procs {
        if *pid != my_pid && *pid != 0 && name == target_exe_lower {
            to_kill.insert(*pid);
        }
    }
    if to_kill.is_empty() {
        return false;
    }

    // Also collect direct/descendant child processes of the older Solas Client instance
    let mut changed = true;
    while changed {
        changed = false;
        for (pid, ppid, _name) in &all_procs {
            if *pid != my_pid && to_kill.contains(ppid) && to_kill.insert(*pid) {
                changed = true;
            }
        }
    }

    for pid in to_kill {
        unsafe {
            let h = OpenProcess(PROCESS_TERMINATE, 0, pid);
            if !h.is_null() {
                let _ = TerminateProcess(h, 0);
                let _ = CloseHandle(h);
            }
        }
    }
    true
}

fn handoff_and_cleanup_old_version(data_dir: &Path) {
    let my_pid = std::process::id();
    let cur_exe = std::env::current_exe().ok();
    let cur_dir = cur_exe
        .as_ref()
        .and_then(|p| p.parent())
        .map(Path::to_path_buf);

    let install_path = data_dir.join("install.json");
    let prev: Option<InstallRecord> = fs::read_to_string(&install_path)
        .ok()
        .and_then(|s| serde_json::from_str::<InstallRecord>(&s).ok());

    #[cfg(target_os = "windows")]
    {
        let my_exe_name = cur_exe
            .as_ref()
            .and_then(|p| p.file_name())
            .and_then(|n| n.to_str())
            .unwrap_or("solasclient.exe")
            .to_ascii_lowercase();
        let mut killed = terminate_other_solas_instances(my_pid, &my_exe_name);
        if my_exe_name != "solasclient.exe" {
            killed |= terminate_other_solas_instances(my_pid, "solasclient.exe");
        }
        if killed {
            std::thread::sleep(std::time::Duration::from_millis(250));
        }
    }

    if let (Some(ref prev_rec), Some(ref cur_d)) = (&prev, &cur_dir) {
        let prev_dir = PathBuf::from(&prev_rec.install_dir);
        let canon_cur = fs::canonicalize(cur_d).unwrap_or_else(|_| cur_d.clone());
        let canon_prev = fs::canonicalize(&prev_dir).unwrap_or_else(|_| prev_dir.clone());

        #[cfg(target_os = "windows")]
        let looks_like_install = prev_dir.join("solasclient.exe").is_file();
        #[cfg(not(target_os = "windows"))]
        let looks_like_install = prev_dir.join("solasclient").is_file();

        if !prev_rec.install_dir.is_empty()
            && canon_prev != canon_cur
            && prev_dir.is_dir()
            && looks_like_install
            && !is_dev_checkout(&prev_dir)
            && parse_semver(APP_VERSION) > parse_semver(&prev_rec.version)
        {
            for fname in [
                "solasclient.exe",
                "solasclient",
                "WebView2Loader.dll",
                "solascore.user.js",
                "solas_photobooth.html",
                "solas.ico",
                "HOW-TO-LAUNCH.txt",
                "README.md",
                "CHANGELOG.md",
                "SECURITY-AND-TRANSPARENCY.md",
                "Solas-Client-Ubuntu.zip",
                "Solas-Client-Debian.zip",
                "Solas-Client-Arch.zip",
                "Solas-Client-macOS.zip",
            ] {
                let _ = fs::remove_file(prev_dir.join(fname));
            }
            let _ = fs::remove_dir_all(prev_dir.join("Instructions"));
            let _ = fs::remove_file(prev_dir.join("userscripts").join("README.txt"));
            let _ = fs::remove_dir(prev_dir.join("userscripts"));
            let _ = fs::remove_dir(&prev_dir);
        }
    }

    let next = InstallRecord {
        version: APP_VERSION.to_string(),
        edition: APP_EDITION.to_string(),
        exe_path: cur_exe
            .as_ref()
            .map(|p| p.to_string_lossy().into_owned())
            .unwrap_or_default(),
        install_dir: cur_dir
            .as_ref()
            .map(|p| p.to_string_lossy().into_owned())
            .unwrap_or_default(),
        pid: my_pid,
    };
    if let Ok(json) = serde_json::to_string_pretty(&next) {
        let _ = fs::write(install_path, json);
    }
}

fn is_valid_sha256_hex(s: &str) -> bool {
    s.len() == 64 && s.bytes().all(|b| b.is_ascii_hexdigit())
}

fn derive_sha256sums_url(zip_url: &str) -> Option<(String, String)> {
    let slash = zip_url.rfind('/')?;
    let base = &zip_url[..=slash];
    let fname = &zip_url[slash + 1..];
    if fname.is_empty() || !fname.ends_with(".zip") {
        return None;
    }
    Some((format!("{base}SHA256SUMS.txt"), fname.to_string()))
}

pub(crate) fn spawn_self_updater(
    data_dir: &Path,
    exe_dir: &Path,
    zip_url: &str,
    expected_sha256: Option<&str>,
) -> Result<(), String> {
    if !is_valid_release_zip_url(zip_url) {
        return Err("Invalid update download URL (must point to official GitHub Release ZIP).".to_string());
    }
    let clean_hash = expected_sha256
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| s.to_ascii_lowercase())
        .unwrap_or_default();
    if !clean_hash.is_empty() && !is_valid_sha256_hex(&clean_hash) {
        return Err("Invalid expected SHA-256 digest format.".to_string());
    }
    let (sums_url, zip_filename) = derive_sha256sums_url(zip_url)
        .ok_or_else(|| "Could not derive SHA256SUMS.txt URL for release.".to_string())?;
    if is_dev_checkout(exe_dir) {
        return Err("Development checkout detected; pull updates via git instead of overwriting local source.".to_string());
    }
    let stage_dir = data_dir.join("update-stage");
    let _ = fs::remove_dir_all(&stage_dir);
    fs::create_dir_all(&stage_dir).map_err(|e| e.to_string())?;
    let pid = std::process::id();

    #[cfg(target_os = "windows")]
    {
        let ps1_path = data_dir.join("solas-updater.ps1");
        let ps1 = r#"param(
  [int]$ParentPid,
  [string]$ZipUrl,
  [string]$SumsUrl,
  [string]$ZipName,
  [string]$ExpectedSha256,
  [string]$InstallDir,
  [string]$StageDir
)
$ErrorActionPreference = 'Stop'
$Host.UI.RawUI.WindowTitle = 'Solas Client Updater'
Write-Host '=== Solas Client Verified Updater ===' -ForegroundColor Cyan
Write-Host '[1/4] Waiting for Solas Client to exit...'
for ($i = 0; $i -lt 50; $i++) {
  if (-not (Get-Process -Id $ParentPid -ErrorAction SilentlyContinue)) { break }
  Start-Sleep -Milliseconds 300
}
if (Get-Process -Id $ParentPid -ErrorAction SilentlyContinue) {
  Stop-Process -Id $ParentPid -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 400
}
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
New-Item -ItemType Directory -Force -Path $StageDir | Out-Null
$zipFile = Join-Path $StageDir 'update.zip'
$extractDir = Join-Path $StageDir 'extracted'

Write-Host "[2/4] Downloading $ZipName over TLS 1.2+..."
Invoke-WebRequest -Uri $ZipUrl -OutFile $zipFile -UseBasicParsing

Write-Host '[3/4] Verifying SHA-256 integrity...'
$resolvedHash = $ExpectedSha256.Trim().ToLowerInvariant()
try {
  $sumsText = (Invoke-WebRequest -Uri $SumsUrl -UseBasicParsing).Content
  $matchedLine = $null
  foreach ($line in ($sumsText -split "`r?`n")) {
    if ($line -match '^\s*([a-fA-F0-9]{64})\s+\*?(.+?)\s*$') {
      if ($Matches[2].Trim() -eq $ZipName) {
        $matchedLine = $Matches[1].ToLowerInvariant()
        break
      }
    }
  }
  if ($matchedLine) {
    if ($resolvedHash -and ($resolvedHash -ne $matchedLine)) {
      throw "SHA-256 digest conflict between API ($resolvedHash) and SHA256SUMS.txt ($matchedLine). Update aborted."
    }
    $resolvedHash = $matchedLine
  }
} catch {
  if (-not $resolvedHash) {
    Write-Host "ERROR: Could not fetch SHA256SUMS.txt and no verified SHA-256 digest was provided: $_" -ForegroundColor Red
    Start-Sleep -Seconds 6
    exit 1
  }
}

if (-not ($resolvedHash -match '^[a-f0-9]{64}$')) {
  Write-Host 'ERROR: Refusing to install update without a verified SHA-256 checksum.' -ForegroundColor Red
  Start-Sleep -Seconds 6
  exit 1
}

$actualHash = (Get-FileHash -Path $zipFile -Algorithm SHA256).Hash.ToLowerInvariant()
if ($actualHash -ne $resolvedHash) {
  Write-Host "ERROR: SHA-256 mismatch! Expected $resolvedHash, got $actualHash. Update aborted." -ForegroundColor Red
  Remove-Item -Path $StageDir -Recurse -Force -ErrorAction SilentlyContinue
  Start-Sleep -Seconds 8
  exit 1
}
Write-Host "      SHA-256 OK: $actualHash" -ForegroundColor Green

Write-Host '[4/4] Extracting verified update and launching Solas Client...'
Expand-Archive -Path $zipFile -DestinationPath $extractDir -Force
if (-not (Test-Path (Join-Path $extractDir 'solasclient.exe'))) {
  throw 'solasclient.exe missing in update archive'
}
Copy-Item -Path (Join-Path $extractDir '*') -Destination $InstallDir -Recurse -Force
Remove-Item -Path $StageDir -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath (Join-Path $InstallDir 'solasclient.exe') -WorkingDirectory $InstallDir
"#;
        fs::write(&ps1_path, ps1).map_err(|e| e.to_string())?;
        Command::new("powershell.exe")
            .args([
                "-NoProfile",
                "-ExecutionPolicy",
                "Bypass",
                "-File",
                &ps1_path.to_string_lossy(),
                "-ParentPid",
                &pid.to_string(),
                "-ZipUrl",
                zip_url,
                "-SumsUrl",
                &sums_url,
                "-ZipName",
                &zip_filename,
                "-ExpectedSha256",
                &clean_hash,
                "-InstallDir",
                &exe_dir.to_string_lossy(),
                "-StageDir",
                &stage_dir.to_string_lossy(),
            ])
            .spawn()
            .map_err(|e| e.to_string())?;
        return Ok(());
    }

    #[cfg(not(target_os = "windows"))]
    {
        let _ = (stage_dir, pid, clean_hash, sums_url, zip_filename);
        open_url_in_system_browser("https://github.com/RibosOn/Solas-Shellshockers-Client/releases/latest");
        Ok(())
    }
}

fn app_data_dir() -> PathBuf {
    #[cfg(target_os = "windows")]
    {
        let base = std::env::var_os("LOCALAPPDATA")
            .map(PathBuf::from)
            .unwrap_or_else(|| std::env::current_dir().unwrap_or_else(|_| PathBuf::from(".")));
        return base.join(APP_DATA_DIR_NAME);
    }
    #[cfg(target_os = "macos")]
    {
        let home = std::env::var_os("HOME")
            .map(PathBuf::from)
            .unwrap_or_else(|| PathBuf::from("/tmp"));
        return home
            .join("Library")
            .join("Application Support")
            .join(APP_DATA_DIR_NAME);
    }
    #[cfg(not(any(target_os = "windows", target_os = "macos")))]
    {
        let base = std::env::var_os("XDG_DATA_HOME")
            .map(PathBuf::from)
            .or_else(|| std::env::var_os("HOME").map(|h| PathBuf::from(h).join(".local").join("share")))
            .unwrap_or_else(|| PathBuf::from("/tmp"));
        base.join(APP_DATA_DIR_NAME)
    }
}

pub(crate) fn load_config(path: &Path) -> ClientConfig {
    fs::read_to_string(path)
        .ok()
        .and_then(|s| serde_json::from_str::<ClientConfig>(&s).ok())
        .unwrap_or_default()
}

pub(crate) fn save_config(path: &Path, cfg: &ClientConfig) {
    if let Ok(json) = serde_json::to_string_pretty(cfg) {
        let _ = fs::write(path, json);
    }
}

fn collect_userscripts(dirs: &[PathBuf]) -> Vec<DiskScript> {
    let mut out = Vec::new();
    let mut seen = std::collections::HashSet::new();
    for dir in dirs {
        let Ok(entries) = fs::read_dir(dir) else { continue };
        for entry in entries.flatten() {
            let p = entry.path();
            let name = p.file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
            if p.is_file() && name.ends_with(".user.js") && seen.insert(name.clone()) {
                if let Ok(code) = fs::read_to_string(&p) {
                    out.push(DiskScript { filename: name, code });
                }
            }
        }
    }
    out
}

pub(crate) fn sanitize_filename(name: &str) -> String {
    let clean: String = name
        .chars()
        .map(|c| if c.is_ascii_alphanumeric() || c == '-' || c == '_' || c == '.' { c } else { '-' })
        .collect();
    if clean.ends_with(".user.js") {
        clean
    } else {
        format!("{clean}.user.js")
    }
}

fn find_browser_exe() -> Option<PathBuf> {
    #[cfg(target_os = "windows")]
    let candidates = [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    ];
    #[cfg(target_os = "macos")]
    let candidates = [
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
        "/Applications/Chromium.app/Contents/MacOS/Chromium",
    ];
    #[cfg(not(any(target_os = "windows", target_os = "macos")))]
    let candidates = [
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/usr/bin/brave-browser",
        "/usr/bin/microsoft-edge",
    ];
    candidates.iter().map(PathBuf::from).find(|p| p.is_file())
}

fn launch_browser_app(url: &str, uncap_fps: bool) -> Result<(), String> {
    let exe = find_browser_exe().ok_or_else(|| "No supported Chromium browser (Chrome/Brave/Edge) found".to_string())?;
    let mut cmd = Command::new(exe);
    cmd.arg(format!("--app={url}"))
        .arg("--enable-gpu-rasterization")
        .arg("--enable-zero-copy")
        .arg("--ignore-gpu-blocklist");
    if uncap_fps {
        cmd.arg("--disable-frame-rate-limit").arg("--disable-gpu-vsync");
    }
    cmd.spawn().map_err(|e| e.to_string())?;
    Ok(())
}

fn build_bootstrap_json(
    userscripts_dir: &Path,
    extra_dirs: &[PathBuf],
    engine: &browser_host::DetectedEngine,
    available_engines: Vec<browser_host::EngineInfo>,
    monitor_hz: u32,
    total_ram_mb: u32,
    ram_limit_mb: u32,
    native_uncap_active: bool,
    power_status: (bool, bool, u8),
    cfg: &ClientConfig,
) -> String {
    let mut search_dirs = vec![userscripts_dir.to_path_buf()];
    search_dirs.extend_from_slice(extra_dirs);
    let disk_scripts = collect_userscripts(&search_dirs);

    let bootstrap = NativeBootstrap {
        version: APP_VERSION.to_string(),
        edition: APP_EDITION.to_string(),
        dev_build: IS_DEV_CLIENT,
        system_locale: query_system_locale(),
        platform: format!("{}-rust", std::env::consts::OS),
        engine: engine.kind.as_str().to_string(),
        engine_name: engine.kind.display_name().to_string(),
        available_engines,
        monitor_hz,
        total_ram_mb,
        ram_limit_mb,
        native_uncap_active,
        is_laptop: power_status.0,
        on_battery: power_status.1,
        battery_pct: power_status.2,
        browser_detector_enabled: cfg.browser_detector_enabled,
        browser_detector_auto_launch: cfg.browser_detector_auto_launch,
        browser_detector_startup: cfg.browser_detector_startup,
        userscripts_dir: userscripts_dir.to_string_lossy().into_owned(),
        disk_scripts,
    };
    serde_json::to_string(&bootstrap).unwrap_or_else(|_| "{}".to_string())
}

fn build_init_script(boot_json: &str) -> String {
    format!("window.__SH_NATIVE_CLIENT__ = {boot_json};\n{CORE_MOD_JS}")
}

// ---------------------------------------------------------------------------
// Opt-in Browser Detector & solasclient:// URI Protocol Handler (OFF by default)
// ---------------------------------------------------------------------------

fn percent_decode_utf8(input: &str) -> String {
    let bytes = input.as_bytes();
    let mut out: Vec<u8> = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' && i + 2 < bytes.len() {
            if let (Some(h), Some(l)) = (
                (bytes[i + 1] as char).to_digit(16),
                (bytes[i + 2] as char).to_digit(16),
            ) {
                out.push(((h << 4) | l) as u8);
                i += 3;
                continue;
            }
        } else if bytes[i] == b'+' {
            out.push(b' ');
            i += 1;
            continue;
        }
        out.push(bytes[i]);
        i += 1;
    }
    String::from_utf8(out).unwrap_or_default()
}

pub(crate) fn is_allowed_shellshock_url(url: &str) -> bool {
    if !url.starts_with("https://") || url.len() > 512 {
        return false;
    }
    if url.bytes().any(|b| b <= 0x20 || b == b'"' || b == b'\'' || b == b'<' || b == b'>') {
        return false;
    }
    let after_scheme = &url["https://".len()..];
    let host_port = after_scheme
        .split(['/', '?', '#'])
        .next()
        .unwrap_or("");
    let host = host_port
        .split(':')
        .next()
        .unwrap_or("")
        .to_ascii_lowercase();
    if host.is_empty() {
        return false;
    }
    const ALLOWED_DOMAINS: &[&str] = &[
        "shellshock.io",
        "shell.onlypuppy7.online",
        "algebra.best",
        "algebra.vip",
        "biologyclass.club",
        "deadlyegg.com",
        "deathegg.world",
        "eggboy.club",
        "eggboy.me",
        "eggboy.xyz",
        "eggcombat.com",
        "egg.dance",
        "eggfacts.fun",
        "egghead.institute",
        "eggisthenewblack.com",
        "eggsarecool.com",
        "geometry.best",
        "geometry.monster",
        "geometry.pw",
        "geometry.report",
        "hardboiled.life",
        "hardshell.life",
        "humanorganising.org",
        "mathactivity.club",
        "mathactivity.xyz",
        "mathdrills.info",
        "mathdrills.life",
        "mathfun.rocks",
        "mathgames.world",
        "math.international",
        "mathlete.fun",
        "mathlete.pro",
        "overeasy.club",
        "risenegg.com",
        "scrambled.tech",
        "scrambled.today",
        "scrambled.us",
        "scrambled.world",
        "shellshockers.best",
        "shellshockers.club",
        "shellshockers.life",
        "shellshockers.site",
        "shellshockers.us",
        "shellshockers.world",
        "shellshockers.xyz",
        "shellshock.guru",
        "shellsocks.com",
        "softboiled.club",
        "urbanegger.com",
        "violentegg.club",
        "violentegg.fun",
        "yolk.best",
        "yolk.life",
        "yolk.quest",
        "yolk.rocks",
        "yolk.tech",
        "yolk.today",
        "zygote.cafe",
    ];
    ALLOWED_DOMAINS
        .iter()
        .any(|d| host == *d || host.ends_with(&format!(".{d}")))
}

fn parse_protocol_target_url(raw: &str) -> String {
    let trimmed = raw.trim().trim_matches('"');
    if let Some(q_idx) = trimmed.find('?') {
        let query = &trimmed[q_idx + 1..];
        for pair in query.split('&') {
            if let Some(val) = pair.strip_prefix("url=") {
                let decoded = percent_decode_utf8(val);
                if is_allowed_shellshock_url(&decoded) {
                    return decoded;
                }
            }
        }
    }
    if let Some(rest) = trimmed
        .strip_prefix("solasclient://")
        .or_else(|| trimmed.strip_prefix("SOLASCLIENT://"))
    {
        let decoded = percent_decode_utf8(rest);
        if is_allowed_shellshock_url(&decoded) {
            return decoded;
        }
    }
    "https://shellshock.io/".to_string()
}

#[cfg(target_os = "windows")]
fn to_wide(s: &str) -> Vec<u16> {
    s.encode_utf16().chain(std::iter::once(0)).collect()
}

#[cfg(target_os = "windows")]
const HKEY_CURRENT_USER: isize = 0x8000_0001u32 as i32 as isize;

#[cfg(target_os = "windows")]
pub(crate) fn reg_set_sz(subkey: &str, name: Option<&str>, val: &str) -> bool {
    const KEY_WRITE: u32 = 0x0002_0006;
    const REG_SZ: u32 = 1;
    let sk_w = to_wide(subkey);
    let mut hkey: isize = 0;
    let mut disp: u32 = 0;
    unsafe {
        let rc = RegCreateKeyExW(
            HKEY_CURRENT_USER,
            sk_w.as_ptr(),
            0,
            core::ptr::null(),
            0,
            KEY_WRITE,
            core::ptr::null(),
            &mut hkey,
            &mut disp,
        );
        if rc != 0 || hkey == 0 {
            return false;
        }
        let val_w = to_wide(val);
        let name_w = name.map(to_wide);
        let name_ptr = name_w
            .as_ref()
            .map(|v| v.as_ptr())
            .unwrap_or(core::ptr::null());
        let ok = RegSetValueExW(
            hkey,
            name_ptr,
            0,
            REG_SZ,
            val_w.as_ptr() as *const u8,
            (val_w.len() * 2) as u32,
        ) == 0;
        let _ = RegCloseKey(hkey);
        ok
    }
}

#[cfg(target_os = "windows")]
fn register_uri_protocol() {
    let exe = match std::env::current_exe() {
        Ok(p) => p.to_string_lossy().into_owned(),
        Err(_) => return,
    };
    let _ = reg_set_sz(r"Software\Classes\solasclient", None, "URL:Solas Client Protocol");
    let _ = reg_set_sz(r"Software\Classes\solasclient", Some("URL Protocol"), "");
    let _ = reg_set_sz(
        r"Software\Classes\solasclient\DefaultIcon",
        None,
        &format!("\"{exe}\",0"),
    );
    let _ = reg_set_sz(
        r"Software\Classes\solasclient\shell\open\command",
        None,
        &format!("\"{exe}\" --protocol \"%1\""),
    );
}

#[cfg(not(target_os = "windows"))]
fn register_uri_protocol() {}

#[cfg(target_os = "windows")]
fn unregister_uri_protocol() {
    let sk_w = to_wide(r"Software\Classes\solasclient");
    unsafe {
        let _ = RegDeleteTreeW(HKEY_CURRENT_USER, sk_w.as_ptr());
    }
}

#[cfg(not(target_os = "windows"))]
fn unregister_uri_protocol() {}

#[cfg(target_os = "windows")]
fn set_watcher_startup_entry(enable: bool) {
    const RUN_KEY: &str = r"Software\Microsoft\Windows\CurrentVersion\Run";
    const VALUE_NAME: &str = "SolasBrowserWatcher";
    if enable {
        if let Ok(exe) = std::env::current_exe() {
            let cmd = format!("\"{}\" --browser-watcher", exe.to_string_lossy());
            let _ = reg_set_sz(RUN_KEY, Some(VALUE_NAME), &cmd);
        }
    } else {
        const KEY_SET_VALUE: u32 = 0x0002;
        let sk_w = to_wide(RUN_KEY);
        let vn_w = to_wide(VALUE_NAME);
        let mut hkey: isize = 0;
        unsafe {
            if RegOpenKeyExW(HKEY_CURRENT_USER, sk_w.as_ptr(), 0, KEY_SET_VALUE, &mut hkey) == 0 && hkey != 0 {
                let _ = RegDeleteValueW(hkey, vn_w.as_ptr());
                let _ = RegCloseKey(hkey);
            }
        }
    }
}

#[cfg(not(target_os = "windows"))]
fn set_watcher_startup_entry(_enable: bool) {}

#[cfg(all(target_os = "windows", feature = "dev-client"))]
const MAIN_RUNNING_MUTEX_NAME: &str = r"Local\SolasClientDevMainRunning";
#[cfg(all(target_os = "windows", not(feature = "dev-client")))]
const MAIN_RUNNING_MUTEX_NAME: &str = r"Local\SolasClientMainRunning";
#[cfg(all(target_os = "windows", feature = "dev-client"))]
const WATCHER_MUTEX_NAME: &str = r"Local\SolasDevBrowserWatcherMutex";
#[cfg(all(target_os = "windows", not(feature = "dev-client")))]
const WATCHER_MUTEX_NAME: &str = r"Local\SolasBrowserWatcherMutex";
#[cfg(all(target_os = "windows", feature = "dev-client"))]
const WATCHER_STOP_EVENT_NAME: &str = r"Local\SolasDevBrowserWatcherStop";
#[cfg(all(target_os = "windows", not(feature = "dev-client")))]
const WATCHER_STOP_EVENT_NAME: &str = r"Local\SolasBrowserWatcherStop";

#[cfg(target_os = "windows")]
struct HandleGuard(*mut core::ffi::c_void);

#[cfg(target_os = "windows")]
impl Drop for HandleGuard {
    fn drop(&mut self) {
        if !self.0.is_null() {
            unsafe {
                let _ = CloseHandle(self.0);
            }
        }
    }
}

#[cfg(not(target_os = "windows"))]
struct HandleGuard;

#[cfg(target_os = "windows")]
fn acquire_main_running_guard() -> HandleGuard {
    let name_w = to_wide(MAIN_RUNNING_MUTEX_NAME);
    let h = unsafe { CreateMutexW(core::ptr::null(), 0, name_w.as_ptr()) };
    HandleGuard(h)
}

#[cfg(not(target_os = "windows"))]
fn acquire_main_running_guard() -> HandleGuard {
    HandleGuard
}

#[cfg(target_os = "windows")]
fn is_main_client_running() -> bool {
    const SYNCHRONIZE: u32 = 0x0010_0000;
    let name_w = to_wide(MAIN_RUNNING_MUTEX_NAME);
    unsafe {
        let h = OpenMutexW(SYNCHRONIZE, 0, name_w.as_ptr());
        if !h.is_null() {
            let _ = CloseHandle(h);
            true
        } else {
            false
        }
    }
}

#[cfg(target_os = "windows")]
fn set_watcher_stop_signal(stop: bool) {
    let name_w = to_wide(WATCHER_STOP_EVENT_NAME);
    unsafe {
        let ev = CreateEventW(core::ptr::null(), 1, 0, name_w.as_ptr());
        if !ev.is_null() {
            if stop {
                let _ = SetEvent(ev);
            } else {
                let _ = ResetEvent(ev);
            }
            let _ = CloseHandle(ev);
        }
    }
}

#[cfg(not(target_os = "windows"))]
fn set_watcher_stop_signal(_stop: bool) {}

pub(crate) fn sync_browser_detector(cfg: &ClientConfig) {
    if cfg.browser_detector_enabled {
        register_uri_protocol();
        set_watcher_startup_entry(cfg.browser_detector_startup);
        set_watcher_stop_signal(false);
        #[cfg(target_os = "windows")]
        if let Ok(exe) = std::env::current_exe() {
            if let Some(dir) = exe.parent() {
                let _ = Command::new(&exe)
                    .arg("--browser-watcher")
                    .current_dir(dir)
                    .spawn();
            }
        }
    } else {
        set_watcher_stop_signal(true);
        unregister_uri_protocol();
        set_watcher_startup_entry(false);
    }
}

#[cfg(target_os = "windows")]
fn friendly_browser_name(exe_lower: &str) -> Option<&'static str> {
    match exe_lower {
        "chrome.exe" => Some("Google Chrome"),
        "msedge.exe" => Some("Microsoft Edge"),
        "brave.exe" => Some("Brave"),
        "firefox.exe" => Some("Mozilla Firefox"),
        "opera.exe" | "opera_gx.exe" => Some("Opera"),
        "vivaldi.exe" => Some("Vivaldi"),
        "arc.exe" => Some("Arc"),
        "zen.exe" => Some("Zen Browser"),
        "waterfox.exe" => Some("Waterfox"),
        "librewolf.exe" => Some("LibreWolf"),
        "floorp.exe" => Some("Floorp"),
        "thorium.exe" => Some("Thorium"),
        "chromium.exe" => Some("Chromium"),
        "helium.exe" => Some("Helium"),
        "browser.exe" => Some("your browser"),
        _ => None,
    }
}

#[cfg(target_os = "windows")]
fn is_shellshock_browser_title(title: &str) -> bool {
    let lower = title.trim().to_ascii_lowercase();
    if lower.is_empty() || lower.contains("solas client") || lower.contains("solas dev") {
        return false;
    }
    // Strip optional leading unread badge like "(3) Shell Shockers - Chrome"
    let stripped = if lower.starts_with('(') {
        match lower.find(')') {
            Some(idx) if idx > 1 && idx <= 6 && lower[1..idx].bytes().all(|b| b.is_ascii_digit()) => {
                lower[idx + 1..].trim_start()
            }
            _ => lower.as_str(),
        }
    } else {
        lower.as_str()
    };
    stripped.starts_with("shell shockers")
        || stripped.starts_with("shellshock.io")
        || stripped.starts_with("play shell shockers")
}

#[cfg(target_os = "windows")]
fn query_process_basename(pid: u32) -> Option<String> {
    const PROCESS_QUERY_LIMITED_INFORMATION: u32 = 0x1000;
    unsafe {
        let h = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, 0, pid);
        if h.is_null() {
            return None;
        }
        let mut buf = vec![0u16; 512];
        let mut len = buf.len() as u32;
        let ok = QueryFullProcessImageNameW(h, 0, buf.as_mut_ptr(), &mut len) != 0;
        let _ = CloseHandle(h);
        if !ok || len == 0 {
            return None;
        }
        let full = String::from_utf16_lossy(&buf[..len as usize]);
        Path::new(&full)
            .file_name()
            .and_then(|s| s.to_str())
            .map(|s| s.to_ascii_lowercase())
    }
}

#[cfg(target_os = "windows")]
unsafe extern "system" fn enum_browser_windows_cb(hwnd: *mut core::ffi::c_void, l_param: isize) -> i32 {
    if IsWindowVisible(hwnd) == 0 {
        return 1;
    }
    let len = GetWindowTextLengthW(hwnd);
    if len <= 0 || len > 512 {
        return 1;
    }
    let mut buf = vec![0u16; (len as usize) + 1];
    let copied = GetWindowTextW(hwnd, buf.as_mut_ptr(), buf.len() as i32);
    if copied <= 0 {
        return 1;
    }
    let title = String::from_utf16_lossy(&buf[..copied as usize]);
    if !is_shellshock_browser_title(&title) {
        return 1;
    }
    let mut pid: u32 = 0;
    let _ = GetWindowThreadProcessId(hwnd, &mut pid);
    if pid == 0 || pid == std::process::id() {
        return 1;
    }
    if let Some(exe_name) = query_process_basename(pid) {
        if let Some(friendly) = friendly_browser_name(&exe_name) {
            let slot = &mut *(l_param as *mut Option<&'static str>);
            *slot = Some(friendly);
            return 0; // Found — stop enumerating
        }
    }
    1
}

#[cfg(target_os = "windows")]
fn detect_shellshock_in_browser() -> Option<&'static str> {
    let mut found: Option<&'static str> = None;
    unsafe {
        let _ = EnumWindows(
            enum_browser_windows_cb,
            (&mut found as *mut Option<&'static str>) as isize,
        );
    }
    found
}

#[cfg(target_os = "windows")]
fn run_browser_watcher(data_dir: &Path) {
    use std::time::{Duration, Instant};
    const ERROR_ALREADY_EXISTS: u32 = 183;
    const WAIT_OBJECT_0: u32 = 0;
    const MB_YESNO: u32 = 0x0000_0004;
    const MB_ICONQUESTION: u32 = 0x0000_0020;
    const MB_TOPMOST: u32 = 0x0004_0000;
    const MB_SETFOREGROUND: u32 = 0x0001_0000;
    const IDYES: i32 = 6;

    let config_path = data_dir.join("config.json");
    if !load_config(&config_path).browser_detector_enabled {
        return;
    }

    let mtx_name = to_wide(WATCHER_MUTEX_NAME);
    let mtx = unsafe { CreateMutexW(core::ptr::null(), 1, mtx_name.as_ptr()) };
    if mtx.is_null() {
        return;
    }
    let _mtx_guard = HandleGuard(mtx);
    if unsafe { GetLastError() } == ERROR_ALREADY_EXISTS {
        return;
    }

    let ev_name = to_wide(WATCHER_STOP_EVENT_NAME);
    let stop_ev = unsafe { CreateEventW(core::ptr::null(), 1, 0, ev_name.as_ptr()) };
    if stop_ev.is_null() {
        return;
    }
    let _ev_guard = HandleGuard(stop_ev);

    let mut was_detected = false;
    let mut cooldown_until = Instant::now();

    loop {
        let wait_rc = unsafe { WaitForSingleObject(stop_ev, 2000) };
        if wait_rc == WAIT_OBJECT_0 {
            break;
        }
        let cfg = load_config(&config_path);
        if !cfg.browser_detector_enabled {
            break;
        }
        if is_main_client_running() {
            was_detected = false;
            continue;
        }
        if let Some(browser) = detect_shellshock_in_browser() {
            let now = Instant::now();
            if !was_detected && now >= cooldown_until {
                was_detected = true;
                let should_launch = if cfg.browser_detector_auto_launch {
                    true
                } else {
                    let cap_w = to_wide("Solas Client — Browser Detected");
                    let body = format!(
                        "Shell Shockers was detected open in {browser}.\n\nLaunch Solas Client now?\n\n(You can disable this anytime in Right-Shift > Automation > Browser Auto-Launcher.)"
                    );
                    let body_w = to_wide(&body);
                    let resp = unsafe {
                        MessageBoxW(
                            core::ptr::null_mut(),
                            body_w.as_ptr(),
                            cap_w.as_ptr(),
                            MB_YESNO | MB_ICONQUESTION | MB_TOPMOST | MB_SETFOREGROUND,
                        )
                    };
                    resp == IDYES
                };
                if should_launch {
                    if let Ok(exe) = std::env::current_exe() {
                        if let Some(dir) = exe.parent() {
                            let _ = Command::new(&exe).current_dir(dir).spawn();
                        }
                    }
                    cooldown_until = Instant::now() + Duration::from_secs(25);
                } else {
                    cooldown_until = Instant::now() + Duration::from_secs(60);
                }
            }
        } else {
            was_detected = false;
        }
    }
}

#[cfg(not(target_os = "windows"))]
fn run_browser_watcher(_data_dir: &Path) {}

#[cfg(target_os = "windows")]
fn wait_for_parent_pid_exit(wait_pid: u32) {
    const SYNCHRONIZE: u32 = 0x0010_0000;
    if wait_pid == 0 || wait_pid == std::process::id() {
        return;
    }
    unsafe {
        let h = OpenProcess(SYNCHRONIZE, 0, wait_pid);
        if !h.is_null() {
            let _ = WaitForSingleObject(h, 4000);
            let _ = CloseHandle(h);
        }
    }
}

#[cfg(not(target_os = "windows"))]
fn wait_for_parent_pid_exit(_wait_pid: u32) {
    std::thread::sleep(std::time::Duration::from_millis(350));
}

pub(crate) fn spawn_relaunch_self() -> Result<(), String> {
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let exe_dir = exe
        .parent()
        .map(Path::to_path_buf)
        .unwrap_or_else(|| PathBuf::from("."));
    let pid = std::process::id();
    Command::new(&exe)
        .args(["--wait-pid", &pid.to_string()])
        .current_dir(&exe_dir)
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}

fn run_self_test() -> i32 {
    #[cfg(target_os = "windows")]
    unsafe {
        const ATTACH_PARENT_PROCESS: u32 = 0xFFFF_FFFF;
        let _ = AttachConsole(ATTACH_PARENT_PROCESS);
    }
    let has_core = CORE_MOD_JS.contains("ShellHelperRegistry") && CORE_MOD_JS.contains("ShellHelperGM");
    let icon_ok = WINDOW_ICON_RGBA.len() == 64 * 64 * 4;
    let (is_laptop, on_battery, battery_pct) = query_power_status();
    let exe_dir = std::env::current_exe()
        .ok()
        .and_then(|p| p.parent().map(Path::to_path_buf))
        .unwrap_or_else(|| PathBuf::from("."));
    let fastest = browser_host::resolve_engine("auto", &exe_dir);
    let avail = browser_host::list_available_engines(&exe_dir);
    println!("Solas Client v{APP_VERSION} ({}) [Edition: {APP_EDITION}]", std::env::consts::OS);
    println!("Dev build: {IS_DEV_CLIENT}");
    println!("Detected system locale: {}", query_system_locale());
    println!("Core Mod embedded bytes: {}", CORE_MOD_JS.len());
    println!("Core Mod valid markers: {has_core}");
    println!("Window icon RGBA bytes: {}", WINDOW_ICON_RGBA.len());
    println!(
        "Fastest detected engine: {} ({})",
        fastest.kind.display_name(),
        fastest.exe.as_ref().map(|p| p.display().to_string()).unwrap_or_else(|| "built-in".to_string())
    );
    for e in &avail {
        println!("  Engine {:9} available={} bundled={} ({})", e.id, e.available, e.bundled, e.name);
    }
    println!("Detected display refresh rate: {} Hz", query_monitor_hz(None));
    println!("Detected system RAM: {} MB", query_total_ram_mb());
    println!("Detected power profile: laptop={is_laptop}, onBattery={on_battery}, batteryPct={battery_pct}");

    #[cfg(all(target_os = "windows", target_env = "msvc"))]
    {
        println!("WebView2Loader: statically linked (WebView2LoaderStatic.lib)");
        if has_core && icon_ok { 0 } else { 1 }
    }
    #[cfg(all(target_os = "windows", not(target_env = "msvc")))]
    {
        let loader_dll = exe_dir.join("WebView2Loader.dll");
        let has_dll = loader_dll.is_file();
        println!("WebView2Loader.dll next to binary ({}): {has_dll}", loader_dll.display());
        if has_core && icon_ok && (fastest.exe.is_some() || has_dll) { 0 } else { 1 }
    }
    #[cfg(not(target_os = "windows"))]
    {
        if has_core && icon_ok { 0 } else { 1 }
    }
}

fn main() {
    let args: Vec<String> = std::env::args().collect();
    if args.iter().any(|a| a == "--version" || a == "--self-test") {
        std::process::exit(run_self_test());
    }

    if let Some(pos) = args.iter().position(|a| a == "--wait-pid") {
        if let Some(pid_val) = args.get(pos + 1).and_then(|s| s.parse::<u32>().ok()) {
            wait_for_parent_pid_exit(pid_val);
        }
    }

    let data_dir = app_data_dir();
    if args.iter().any(|a| a == "--browser-watcher") {
        run_browser_watcher(&data_dir);
        return;
    }

    let profile_dir = data_dir.join("profile");
    let userscripts_dir = data_dir.join("userscripts");
    let config_path = data_dir.join("config.json");
    let _ = fs::create_dir_all(&profile_dir);
    let _ = fs::create_dir_all(&userscripts_dir);
    init_launch_log(&data_dir);
    if !IS_DEV_CLIENT {
        handoff_and_cleanup_old_version(&data_dir);
    }

    let _main_running_guard = acquire_main_running_guard();

    let mut cfg = load_config(&config_path);
    let mut cli_engine_override: Option<String> = None;
    let mut i = 1;
    let mut edge_mode = false;
    while i < args.len() {
        if args[i] == "--url" && i + 1 < args.len() {
            cfg.url = args[i + 1].clone();
            i += 2;
        } else if args[i] == "--engine" && i + 1 < args.len() {
            cli_engine_override = Some(args[i + 1].clone());
            i += 2;
        } else if let Some(rest) = args[i].strip_prefix("--engine=") {
            cli_engine_override = Some(rest.to_string());
            i += 1;
        } else if args[i] == "--protocol" && i + 1 < args.len() {
            cfg.url = parse_protocol_target_url(&args[i + 1]);
            i += 2;
        } else if args[i].starts_with("solasclient://") || args[i].starts_with("SOLASCLIENT://") {
            cfg.url = parse_protocol_target_url(&args[i]);
            i += 1;
        } else if args[i] == "--edge-app" || args[i] == "--browser-app" {
            edge_mode = true;
            i += 1;
        } else {
            i += 1;
        }
    }
    if !is_allowed_shellshock_url(&cfg.url) || cfg.url.ends_with("/robots.txt") {
        cfg.url = "https://shellshock.io/".to_string();
    }
    save_config(&config_path, &cfg);
    if cfg.browser_detector_enabled {
        sync_browser_detector(&cfg);
    }

    if edge_mode {
        if let Err(e) = launch_browser_app(&cfg.url, cfg.uncap_fps) {
            eprintln!("Failed to launch Browser App Mode: {e}");
            std::process::exit(1);
        }
        return;
    }

    let _timer_guard = TimerResolutionGuard::acquire();
    boost_process_priority();

    let exe_dir = std::env::current_exe()
        .ok()
        .and_then(|p| p.parent().map(Path::to_path_buf))
        .unwrap_or_else(|| PathBuf::from("."));

    let mut extra_dirs = Vec::new();
    extra_dirs.push(exe_dir.join("userscripts"));
    if let Some(contents) = exe_dir.parent() {
        extra_dirs.push(contents.join("Resources").join("userscripts"));
    }
    if let Ok(cwd) = std::env::current_dir() {
        extra_dirs.push(cwd.join("userscripts"));
    }

    let total_ram_mb = query_total_ram_mb();
    let power_status = query_power_status();
    let engine_pref = cli_engine_override.as_deref().unwrap_or(&cfg.engine);
    let candidates = browser_host::resolve_engine_candidates(engine_pref, &exe_dir);
    let available_engines = browser_host::list_available_engines(&exe_dir);
    let cand_summary: Vec<&str> = candidates.iter().map(|c| c.kind.as_str()).collect();
    log_launch(
        &data_dir,
        &format!(
            "Engine preference='{}', fallback chain=[{}]",
            engine_pref,
            cand_summary.join(" -> ")
        ),
    );

    // Primary high-FPS path: try each available Chromium engine in priority order with verified injection.
    // If any engine crashes on startup or fails CDP/extension injection, seamlessly fall back to the next engine!
    let init_hz_chromium = query_monitor_hz(None);
    let mut engine_failures: Vec<String> = Vec::new();
    for candidate in &candidates {
        if candidate.kind == browser_host::EngineKind::WebView2 || candidate.exe.is_none() {
            continue;
        }
        let boot_json = build_bootstrap_json(
            &userscripts_dir,
            &extra_dirs,
            candidate,
            available_engines.clone(),
            init_hz_chromium,
            total_ram_mb,
            cfg.ram_limit_mb,
            cfg.uncap_fps,
            power_status,
            &cfg,
        );
        match browser_host::run_chromium_host(
            candidate,
            &cfg,
            &data_dir,
            &config_path,
            &userscripts_dir,
            &boot_json,
            total_ram_mb,
        ) {
            Ok(()) => {
                log_launch(&data_dir, &format!("Engine {} session ended cleanly", candidate.kind.as_str()));
                return;
            }
            Err(err_msg) => {
                log_launch(
                    &data_dir,
                    &format!("Engine {} failed ({err_msg}); falling back to next engine", candidate.kind.as_str()),
                );
                engine_failures.push(format!("{}: {err_msg}", candidate.kind.display_name()));
            }
        }
    }

    log_launch(&data_dir, "Launching WebView2 engine");
    let event_loop: tao::event_loop::EventLoop<IpcMsg> = EventLoopBuilder::<IpcMsg>::with_user_event().build();
    let primary_mon = event_loop
        .primary_monitor()
        .or_else(|| event_loop.available_monitors().next());
    let init_hz = query_monitor_hz(primary_mon.as_ref());
    let wv_engine = browser_host::DetectedEngine {
        kind: browser_host::EngineKind::WebView2,
        exe: None,
        bundled: false,
    };
    let boot_json = build_bootstrap_json(
        &userscripts_dir,
        &extra_dirs,
        &wv_engine,
        available_engines,
        init_hz,
        total_ram_mb,
        cfg.ram_limit_mb,
        cfg.uncap_fps,
        power_status,
        &cfg,
    );
    let init_script = build_init_script(&boot_json);
    let (init_size, init_pos, min_size) = compute_window_geometry(primary_mon, &cfg);

    let win_icon = Icon::from_rgba(WINDOW_ICON_RGBA.to_vec(), 64, 64).ok();
    let win_title = if IS_DEV_CLIENT {
        format!("Solas Dev v{APP_VERSION} — Shell Shockers")
    } else {
        format!("Solas Client v{APP_VERSION} — Shell Shockers")
    };
    let window = match WindowBuilder::new()
        .with_title(win_title)
        .with_inner_size(init_size)
        .with_min_inner_size(min_size)
        .with_window_icon(win_icon)
        .build(&event_loop)
    {
        Ok(w) => w,
        Err(e) => {
            let msg = format!(
                "Solas Client could not create a desktop window.\n\nError: {e}\n\nDiagnostic log:\n{}",
                data_dir.join("last-launch.log").display()
            );
            log_launch(&data_dir, &format!("FATAL: window creation failed: {e}"));
            show_fatal_error_dialog("Solas Client — Launch Error", &msg);
            std::process::exit(1);
        }
    };

    if let Some(pos) = init_pos {
        window.set_outer_position(pos);
    }
    if cfg.maximized && !cfg.fullscreen {
        window.set_maximized(true);
    }
    if cfg.fullscreen {
        window.set_fullscreen(Some(Fullscreen::Borderless(None)));
    }

    let mut web_ctx = WebContext::new(Some(profile_dir.clone()));
    let proxy = event_loop.create_proxy();
    let sp_proxy_src = proxy.clone();

    #[cfg(target_os = "windows")]
    let shared_browser_args: String = {
        let v8_max_mb = if cfg.ram_limit_mb >= 300 {
            cfg.ram_limit_mb.min(total_ram_mb.max(300))
        } else {
            (total_ram_mb / 2).clamp(1024, 4096).min(total_ram_mb.max(512))
        };
        let args_str = format!(
            "--disable-features=msWebOOUI,msPdfOOUI \
             --enable-features=CanvasOopRasterization,ThrottleDisplayNoneAndVisibilityHiddenCrossOriginIframes \
             --enable-gpu-rasterization \
             --enable-zero-copy \
             --ignore-gpu-blocklist \
             --js-flags=--max-old-space-size={v8_max_mb} \
             --autoplay-policy=no-user-gesture-required"
        );
        args_str
    };

    #[cfg(target_os = "windows")]
    if cfg.ram_limit_mb >= 300 {
        apply_ram_limit(cfg.ram_limit_mb, total_ram_mb);
    }

    let build_main_webview = |ctx: &mut WebContext| -> wry::Result<wry::WebView> {
        let m_proxy = proxy.clone();
        let p_proxy = proxy.clone();
        #[allow(unused_mut)]
        let mut builder = WebViewBuilder::with_web_context(ctx)
            .with_url(&cfg.url)
            .with_background_color((11, 11, 13, 255))
            .with_autoplay(true)
            .with_back_forward_navigation_gestures(false)
            .with_initialization_script(&init_script)
            .with_ipc_handler(move |req| {
                let body = req.body();
                if let Ok(msg) = serde_json::from_str::<IpcMsg>(body) {
                    let _ = m_proxy.send_event(msg);
                }
            })
            .with_new_window_req_handler(move |uri| {
                if uri.starts_with("https://accounts.spotify.com/") || uri.starts_with("https://open.spotify.com/") {
                    let _ = p_proxy.send_event(IpcMsg {
                        cmd: "open_spotify_window".to_string(),
                        url: Some(uri),
                        engine: None,
                        filename: None,
                        code: None,
                        enabled: None,
                        auto_launch: None,
                        startup: None,
                        ram_limit_mb: None,
                        action: None,
                        title: None,
                        version: None,
                        sha256: None,
                    });
                    false
                } else {
                    true
                }
            });

        #[cfg(target_os = "macos")]
        {
            builder = builder.with_download_started_handler(|_url, path| {
                let downloads_dir = std::env::var_os("HOME")
                    .map(|h| PathBuf::from(h).join("Downloads"))
                    .unwrap_or_else(|| PathBuf::from("/tmp"));
                let _ = fs::create_dir_all(&downloads_dir);
                let raw_name = path
                    .file_name()
                    .and_then(|n| n.to_str())
                    .filter(|s| !s.is_empty())
                    .unwrap_or("solas-export");
                let mut dest = downloads_dir.join(raw_name);
                if dest.exists() {
                    let stem = Path::new(raw_name)
                        .file_stem()
                        .and_then(|s| s.to_str())
                        .unwrap_or("solas-export");
                    let ext = Path::new(raw_name).extension().and_then(|e| e.to_str());
                    let mut n = 1u32;
                    while dest.exists() && n < 10000 {
                        let candidate = match ext {
                            Some(e) if !e.is_empty() => format!("{stem}-{n}.{e}"),
                            _ => format!("{stem}-{n}"),
                        };
                        dest = downloads_dir.join(candidate);
                        n += 1;
                    }
                }
                *path = dest;
                true
            });
        }

        #[cfg(target_os = "windows")]
        {
            builder = builder.with_additional_browser_args(&shared_browser_args);
        }

        builder.build(&window)
    };

    let webview = match build_main_webview(&mut web_ctx) {
        Ok(wv) => {
            log_launch(&data_dir, "WebView2 initialized cleanly");
            wv
        }
        Err(first_err) => {
            log_launch(&data_dir, &format!("WebView2 primary profile failed ({first_err}); retrying with clean profile"));
            let fallback_profile = data_dir.join(format!("profile-v{APP_VERSION}"));
            let _ = fs::create_dir_all(&fallback_profile);
            web_ctx = WebContext::new(Some(fallback_profile));
            match build_main_webview(&mut web_ctx) {
                Ok(wv) => {
                    log_launch(&data_dir, "WebView2 initialized cleanly on fallback profile");
                    wv
                }
                Err(second_err) => {
                    let prev_summary = if engine_failures.is_empty() {
                        String::new()
                    } else {
                        format!("\nPrevious engine attempts:\n- {}\n", engine_failures.join("\n- "))
                    };
                    let msg = format!(
                        "Solas Client could not start a browser engine.\n\n\
                         WebView2 error: {second_err}{prev_summary}\n\
                         How to fix:\n\
                         1. Install Google Chrome, Microsoft Edge, or Microsoft Edge WebView2 Runtime\n\
                            (https://developer.microsoft.com/en-us/microsoft-edge/webview2/)\n\
                         2. Extract the full Solas Client ZIP before launching.\n\n\
                         Diagnostic log:\n{}",
                        data_dir.join("last-launch.log").display()
                    );
                    log_launch(&data_dir, &format!("FATAL: WebView2 fallback failed: {second_err}"));
                    show_fatal_error_dialog("Solas Client — Startup Error", &msg);
                    std::process::exit(1);
                }
            }
        }
    };

    let main_win_id = window.id();
    let mut spotify_win: Option<(tao::window::Window, wry::WebView)> = None;
    let mut is_fullscreen = cfg.fullscreen;
    let current_url = cfg.url.clone();
    let mut initial_logical = (init_size.width.round() as u32, init_size.height.round() as u32);
    let mut current_logical = initial_logical;
    let mut user_resized = cfg.user_resized;
    let mut current_monitor_hz = init_hz;

    event_loop.run(move |event, elwt, control_flow| {
        *control_flow = ControlFlow::Wait;

        match event {
            Event::WindowEvent {
                window_id,
                event: WindowEvent::Resized(phys_size),
                ..
            } if window_id == main_win_id => {
                if !is_fullscreen && !window.is_maximized() && phys_size.width > 0 && phys_size.height > 0 {
                    let scale = window.scale_factor().max(0.5);
                    let lw = (phys_size.width as f64 / scale).round().max(1.0) as u32;
                    let lh = (phys_size.height as f64 / scale).round().max(1.0) as u32;
                    current_logical = (lw, lh);
                    if (lw as i32 - initial_logical.0 as i32).abs() > 12
                        || (lh as i32 - initial_logical.1 as i32).abs() > 12
                    {
                        user_resized = true;
                    }
                }
            }
            Event::WindowEvent {
                window_id,
                event: WindowEvent::Moved(_),
                ..
            }
            | Event::WindowEvent {
                window_id,
                event: WindowEvent::ScaleFactorChanged { .. },
                ..
            } if window_id == main_win_id => {
                let hz = query_monitor_hz(window.current_monitor().as_ref());
                if hz >= 30 && hz != current_monitor_hz {
                    current_monitor_hz = hz;
                    let _ = webview.evaluate_script(&format!(
                        "window.__shSetMonitorHz && window.__shSetMonitorHz({hz});"
                    ));
                }
            }
            Event::WindowEvent {
                window_id,
                event: WindowEvent::CloseRequested,
                ..
            } => {
                if window_id == main_win_id {
                    let mut next_cfg = load_config(&config_path);
                    next_cfg.fullscreen = is_fullscreen;
                    next_cfg.maximized = window.is_maximized();
                    next_cfg.width = current_logical.0;
                    next_cfg.height = current_logical.1;
                    next_cfg.user_resized = user_resized;
                    save_config(&config_path, &next_cfg);
                    spotify_win = None;
                    *control_flow = ControlFlow::Exit;
                } else {
                    spotify_win = None;
                    let _ = webview.evaluate_script(
                        "window.SolasSpotify && window.SolasSpotify.onAuthWindowClosed && window.SolasSpotify.onAuthWindowClosed();",
                    );
                }
            }
            Event::WindowEvent {
                window_id,
                event: WindowEvent::KeyboardInput { event: key_ev, .. },
                ..
            } if window_id == main_win_id => {
                if key_ev.state == tao::event::ElementState::Pressed && !key_ev.repeat {
                    if key_ev.physical_key == KeyCode::F11 {
                        is_fullscreen = !is_fullscreen;
                        window.set_fullscreen(if is_fullscreen { Some(Fullscreen::Borderless(None)) } else { None });
                    } else if key_ev.physical_key == KeyCode::ShiftRight {
                        let _ = webview.evaluate_script("window.__shToggleGui && window.__shToggleGui();");
                    }
                }
            }
            Event::UserEvent(msg) => {
                match msg.cmd.as_str() {
                    "toggle_fullscreen" => {
                        is_fullscreen = !is_fullscreen;
                        window.set_fullscreen(if is_fullscreen { Some(Fullscreen::Borderless(None)) } else { None });
                        let mut next_cfg = load_config(&config_path);
                        next_cfg.fullscreen = is_fullscreen;
                        save_config(&config_path, &next_cfg);
                    }
                    "fit_screen" => {
                        is_fullscreen = false;
                        window.set_fullscreen(None);
                        window.set_maximized(false);
                        let mon = window
                            .current_monitor()
                            .or_else(|| window.primary_monitor());
                        let mut next_cfg = load_config(&config_path);
                        next_cfg.fullscreen = false;
                        next_cfg.maximized = false;
                        next_cfg.user_resized = false;
                        let (fit_size, fit_pos, _) = compute_window_geometry(mon, &next_cfg);
                        window.set_inner_size(fit_size);
                        if let Some(pos) = fit_pos {
                            window.set_outer_position(pos);
                        }
                        initial_logical = (fit_size.width.round() as u32, fit_size.height.round() as u32);
                        current_logical = initial_logical;
                        user_resized = false;
                        next_cfg.width = current_logical.0;
                        next_cfg.height = current_logical.1;
                        save_config(&config_path, &next_cfg);
                    }
                    "navigate" => {
                        if let Some(u) = msg.url {
                            let _ = webview.load_url(&u);
                            let mut next_cfg = load_config(&config_path);
                            next_cfg.url = u;
                            save_config(&config_path, &next_cfg);
                        }
                    }
                    "reload" => {
                        let _ = webview.evaluate_script("location.reload();");
                    }
                    "open_devtools" => {
                        #[cfg(debug_assertions)]
                        webview.open_devtools();
                    }
                    "open_userscripts_folder" => {
                        #[cfg(target_os = "windows")]
                        let _ = Command::new("explorer.exe").arg(&userscripts_dir).spawn();
                        #[cfg(target_os = "macos")]
                        let _ = Command::new("open").arg(&userscripts_dir).spawn();
                        #[cfg(not(any(target_os = "windows", target_os = "macos")))]
                        let _ = Command::new("xdg-open").arg(&userscripts_dir).spawn();
                    }
                    "save_userscript_file" => {
                        if let (Some(fname), Some(code)) = (msg.filename, msg.code) {
                            let target = userscripts_dir.join(sanitize_filename(&fname));
                            let _ = fs::write(target, code);
                        }
                    }
                    "delete_userscript_file" => {
                        if let Some(fname) = msg.filename {
                            let target = userscripts_dir.join(sanitize_filename(&fname));
                            let _ = fs::remove_file(target);
                        }
                    }
                    "launch_edge_app" | "launch_browser_app" => {
                        let uncap = load_config(&config_path).uncap_fps;
                        let _ = launch_browser_app(&current_url, uncap);
                    }
                    "set_uncap_fps" => {
                        if let Some(on) = msg.enabled {
                            let mut next_cfg = load_config(&config_path);
                            if next_cfg.uncap_fps != on {
                                next_cfg.uncap_fps = on;
                                save_config(&config_path, &next_cfg);
                            }
                        }
                    }
                    "set_engine" => {
                        if let Some(eng) = msg.engine {
                            let clean = eng.trim().to_ascii_lowercase();
                            if matches!(clean.as_str(), "auto" | "thorium" | "brave" | "chrome" | "edge" | "webview2") {
                                let mut next_cfg = load_config(&config_path);
                                next_cfg.engine = clean;
                                save_config(&config_path, &next_cfg);
                            }
                        }
                    }
                    "set_browser_detector" => {
                        let mut next_cfg = load_config(&config_path);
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
                        save_config(&config_path, &next_cfg);
                        sync_browser_detector(&next_cfg);
                    }
                    "relaunch_client" => {
                        let mut next_cfg = load_config(&config_path);
                        if let Some(on) = msg.enabled {
                            next_cfg.uncap_fps = on;
                        }
                        if let Some(eng) = msg.engine {
                            let clean = eng.trim().to_ascii_lowercase();
                            if matches!(clean.as_str(), "auto" | "thorium" | "brave" | "chrome" | "edge" | "webview2") {
                                next_cfg.engine = clean;
                            }
                        }
                        next_cfg.fullscreen = is_fullscreen;
                        next_cfg.maximized = window.is_maximized();
                        next_cfg.width = current_logical.0;
                        next_cfg.height = current_logical.1;
                        next_cfg.user_resized = user_resized;
                        save_config(&config_path, &next_cfg);
                        if spawn_relaunch_self().is_ok() {
                            spotify_win = None;
                            *control_flow = ControlFlow::Exit;
                        }
                    }
                    "trim_ram" => {
                        trim_working_set();
                    }
                    "set_ram_limit" => {
                        if let Some(mb) = msg.ram_limit_mb {
                            let clamped = if mb == 0 { 0 } else { mb.clamp(300, total_ram_mb.max(300)) };
                            let mut next_cfg = load_config(&config_path);
                            if next_cfg.ram_limit_mb != clamped {
                                next_cfg.ram_limit_mb = clamped;
                                save_config(&config_path, &next_cfg);
                            }
                            apply_ram_limit(clamped, total_ram_mb);
                        }
                    }
                    "install_update" => {
                        let url_str = msg.url.unwrap_or_default();
                        let sha_opt = msg.sha256.as_deref();
                        let cur_dir = std::env::current_exe()
                            .ok()
                            .and_then(|p| p.parent().map(Path::to_path_buf))
                            .unwrap_or_else(|| PathBuf::from("."));
                        match spawn_self_updater(&data_dir, &cur_dir, &url_str, sha_opt) {
                            Ok(()) => {
                                let mut next_cfg = load_config(&config_path);
                                next_cfg.fullscreen = is_fullscreen;
                                next_cfg.maximized = window.is_maximized();
                                next_cfg.width = current_logical.0;
                                next_cfg.height = current_logical.1;
                                next_cfg.user_resized = user_resized;
                                save_config(&config_path, &next_cfg);
                                spotify_win = None;
                                *control_flow = ControlFlow::Exit;
                            }
                            Err(err_msg) => {
                                let payload = serde_json::to_string(&err_msg).unwrap_or_else(|_| "\"Update failed\"".to_string());
                                let _ = webview.evaluate_script(&format!(
                                    "window.SolasUpdater && window.SolasUpdater.onNativeStatus && window.SolasUpdater.onNativeStatus({payload}, true);"
                                ));
                            }
                        }
                    }
                    "spotify_media_key" => {
                        if let Some(act) = msg.action.as_deref() {
                            send_media_key(act);
                        }
                    }
                    "close_spotify_window" => {
                        spotify_win = None;
                        let _ = webview.evaluate_script(
                            "window.SolasSpotify && window.SolasSpotify.onAuthWindowClosed && window.SolasSpotify.onAuthWindowClosed();",
                        );
                    }
                    "spotify_pick_url" => {
                        if let Some(u) = msg.url {
                            let pu = serde_json::to_string(&u).unwrap_or_else(|_| "\"\"".to_string());
                            let pt = serde_json::to_string(msg.title.as_deref().unwrap_or("")).unwrap_or_else(|_| "\"\"".to_string());
                            let script = format!(
                                "window.SolasSpotify && window.SolasSpotify.receivePickedUrl && window.SolasSpotify.receivePickedUrl({pu}, {pt});"
                            );
                            let _ = webview.evaluate_script(&script);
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
                        if let Some((ref sw, ref swv)) = spotify_win {
                            let _ = swv.load_url(target_url);
                            sw.set_focus();
                        } else {
                            let sp_icon = Icon::from_rgba(WINDOW_ICON_RGBA.to_vec(), 64, 64).ok();
                            match WindowBuilder::new()
                                .with_title("Solas Client — Spotify")
                                .with_inner_size(LogicalSize::new(1020.0, 700.0))
                                .with_min_inner_size(LogicalSize::new(520.0, 520.0))
                                .with_visible(false)
                                .with_window_icon(sp_icon)
                                .build(elwt)
                            {
                                Ok(sw) => {
                                    let sp_proxy = sp_proxy_src.clone();
                                    #[allow(unused_mut)]
                                    let mut sp_builder = WebViewBuilder::with_web_context(&mut web_ctx)
                                        .with_url(target_url)
                                        .with_background_color((18, 18, 18, 255))
                                        .with_autoplay(true)
                                        .with_initialization_script(SPOTIFY_BRIDGE_JS)
                                        .with_ipc_handler(move |req| {
                                            if let Ok(m) = serde_json::from_str::<IpcMsg>(req.body()) {
                                                let _ = sp_proxy.send_event(m);
                                            }
                                        })
                                        .with_new_window_req_handler(|_| true);

                                    #[cfg(target_os = "windows")]
                                    {
                                        sp_builder = sp_builder.with_additional_browser_args(&shared_browser_args);
                                    }

                                    match sp_builder.build(&sw) {
                                        Ok(swv) => {
                                            sw.set_visible(true);
                                            sw.set_focus();
                                            spotify_win = Some((sw, swv));
                                        }
                                        Err(_) => {
                                            drop(sw);
                                            open_url_in_system_browser(target_url);
                                        }
                                    }
                                }
                                Err(_) => open_url_in_system_browser(target_url),
                            }
                        }
                    }
                    _ => {}
                }
            }
            _ => {}
        }
    });
}
