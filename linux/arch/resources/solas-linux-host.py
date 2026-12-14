#!/usr/bin/env python3
"""Solas Client — Native Linux GTK3 + WebKit2GTK Desktop Host."""
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

try:
    import gi
except ImportError:
    sys.stderr.write(
        "Missing PyGObject (gi). Run the distro install script in this folder first:\n"
        "  Ubuntu/Debian: sudo apt install -y python3-gi gir1.2-webkit2-4.1\n"
        "  Arch Linux:    sudo pacman -S --needed python-gobject gtk3 webkit2gtk-4.1\n"
    )
    sys.exit(1)

gi.require_version("Gtk", "3.0")
gi.require_version("Gdk", "3.0")
for _wk_ver in ("4.1", "4.0"):
    try:
        gi.require_version("WebKit2", _wk_ver)
        break
    except ValueError:
        continue

from gi.repository import Gdk, GLib, Gtk, WebKit2  # noqa: E402

APP_VERSION = "1.2.0"


def sanitize_filename(name: str) -> str:
    clean = re.sub(r"[^a-zA-Z0-9._-]", "-", str(name or "script"))
    return clean if clean.endswith(".user.js") else f"{clean}.user.js"


def list_userscripts(dirs):
    out = []
    seen = set()
    for d in dirs:
        p = Path(d)
        if not p.is_dir():
            continue
        for fp in sorted(p.iterdir()):
            if fp.is_file() and fp.name.endswith(".user.js") and fp.name not in seen:
                try:
                    out.append({"filename": fp.name, "code": fp.read_text("utf-8")})
                    seen.add(fp.name)
                except OSError:
                    pass
    return out


def find_browser_bin():
    for candidate in (
        "google-chrome",
        "google-chrome-stable",
        "brave",
        "brave-browser",
        "chromium",
        "chromium-browser",
        "microsoft-edge",
    ):
        found = shutil.which(candidate)
        if found:
            return found
    return None


def compute_window_geometry(cfg):
    disp = Gdk.Display.get_default()
    mon = disp.get_primary_monitor() if disp else None
    if mon:
        wa = mon.get_workarea()
        avail_w, avail_h = max(640, wa.width), max(480, wa.height)
        ox, oy = wa.x, wa.y
    else:
        avail_w, avail_h = 1920, 1080
        ox, oy = 0, 0

    if not cfg.get("user_resized") or cfg.get("width", 0) < 400 or cfg.get("height", 0) < 300:
        w = round(avail_w * 0.88)
        h = round(avail_h * 0.86)
    else:
        w = max(640, min(int(cfg["width"]), round(avail_w * 0.96)))
        h = max(420, min(int(cfg["height"]), round(avail_h * 0.92)))

    x = ox + max(0, (avail_w - w) // 2)
    y = oy + round(max(0, avail_h - h) * 0.42)
    return w, h, x, y


def main():
    resources_dir = Path(os.environ.get("SOLAS_RESOURCES_DIR", Path(__file__).resolve().parent))
    xdg_data = Path(os.environ.get("XDG_DATA_HOME", Path.home() / ".local" / "share"))
    support_dir = Path(os.environ.get("SOLAS_SUPPORT_DIR", xdg_data / "SolasClient"))
    userscripts_dir = support_dir / "userscripts"
    config_path = support_dir / "config.json"
    userscripts_dir.mkdir(parents=True, exist_ok=True)

    cfg = {
        "url": "https://shellshock.io/",
        "fullscreen": False,
        "maximized": False,
        "width": 0,
        "height": 0,
        "user_resized": False,
        "uncap_fps": False,
    }
    if config_path.is_file():
        try:
            cfg.update(json.loads(config_path.read_text("utf-8")))
        except Exception:
            pass
    if os.environ.get("SOLAS_START_URL"):
        cfg["url"] = os.environ["SOLAS_START_URL"]

    def save_cfg():
        try:
            config_path.write_text(json.dumps(cfg, indent=2), encoding="utf-8")
        except OSError:
            pass

    save_cfg()

    core_js_path = resources_dir / "solascore.user.js"
    core_js = core_js_path.read_text("utf-8") if core_js_path.is_file() else ""
    disk_scripts = list_userscripts([userscripts_dir, resources_dir / "userscripts"])
    disp = Gdk.Display.get_default()
    mon = disp.get_primary_monitor() if disp else None
    raw_hz = mon.get_refresh_rate() if mon else 0
    monitor_hz = round(raw_hz / 1000) if raw_hz and raw_hz >= 30000 else 0
    bootstrap_json = json.dumps(
        {
            "version": APP_VERSION,
            "platform": "linux-webkit2",
            "monitorHz": monitor_hz,
            "userscriptsDir": str(userscripts_dir),
            "diskScripts": disk_scripts,
        }
    )

    ipc_shim = (
        "window.ipc = window.ipc || { postMessage: function(m) { "
        "try { window.webkit.messageHandlers.ipc.postMessage(String(m)); } catch(e) {} } };\n"
    )
    init_source = f"{ipc_shim}window.__SH_NATIVE_CLIENT__ = {bootstrap_json};\n{core_js}"

    win = Gtk.Window(title=f"Solas Client v{APP_VERSION} — Shell Shockers")
    icon_path = resources_dir / "solas.png"
    if icon_path.is_file():
        try:
            win.set_icon_from_file(str(icon_path))
        except Exception:
            pass

    w, h, x, y = compute_window_geometry(cfg)
    win.set_size_request(640, 420)
    win.set_default_size(w, h)
    win.move(x, y)

    bg_rgba = Gdk.RGBA(0.043, 0.043, 0.051, 1.0)
    try:
        win.override_background_color(Gtk.StateFlags.NORMAL, bg_rgba)
    except Exception:
        pass

    ctx = WebKit2.WebContext.get_default()
    try:
        ctx.set_process_model(WebKit2.ProcessModel.SHARED_SECONDARY_PROCESS)
    except Exception:
        pass

    ucm = WebKit2.UserContentManager()
    user_script = WebKit2.UserScript(
        init_source,
        WebKit2.UserContentInjectedFrames.TOP_FRAME,
        WebKit2.UserScriptInjectionTime.START,
        None,
        None,
    )
    ucm.add_script(user_script)

    settings = WebKit2.Settings()
    settings.set_enable_webgl(True)
    settings.set_enable_javascript(True)
    settings.set_javascript_can_open_windows_automatically(True)
    try:
        settings.set_hardware_acceleration_policy(WebKit2.HardwareAccelerationPolicy.ALWAYS)
    except Exception:
        pass

    webview = WebKit2.WebView.new_with_user_content_manager(ucm)
    webview.set_settings(settings)
    try:
        webview.set_background_color(bg_rgba)
    except Exception:
        pass

    state = {"fullscreen": bool(cfg["fullscreen"]), "init_w": w, "init_h": h, "cur_w": w, "cur_h": h}

    def on_ipc(_ucm, js_result):
        try:
            if hasattr(js_result, "get_js_value"):
                raw = js_result.get_js_value().to_string()
            else:
                raw = WebKit2.javascript_result_get_global_context(js_result)
                raw = ""
            msg = json.loads(raw) if raw else {}
        except Exception:
            return
        cmd = msg.get("cmd")
        if cmd == "toggle_fullscreen":
            state["fullscreen"] = not state["fullscreen"]
            if state["fullscreen"]:
                win.fullscreen()
            else:
                win.unfullscreen()
            cfg["fullscreen"] = state["fullscreen"]
            save_cfg()
        elif cmd == "fit_screen":
            state["fullscreen"] = False
            win.unfullscreen()
            win.unmaximize()
            cfg["user_resized"] = False
            cfg["fullscreen"] = False
            cfg["maximized"] = False
            nw, nh, nx, ny = compute_window_geometry(cfg)
            win.resize(nw, nh)
            win.move(nx, ny)
            state["init_w"], state["init_h"] = nw, nh
            state["cur_w"], state["cur_h"] = nw, nh
            cfg["width"], cfg["height"] = nw, nh
            save_cfg()
        elif cmd == "navigate" and msg.get("url"):
            cfg["url"] = str(msg["url"])
            save_cfg()
            webview.load_uri(cfg["url"])
        elif cmd == "reload":
            webview.reload()
        elif cmd == "open_userscripts_folder":
            subprocess.Popen(["xdg-open", str(userscripts_dir)])
        elif cmd == "save_userscript_file" and msg.get("filename") and msg.get("code") is not None:
            (userscripts_dir / sanitize_filename(msg["filename"])).write_text(str(msg["code"]), encoding="utf-8")
        elif cmd == "delete_userscript_file" and msg.get("filename"):
            target = userscripts_dir / sanitize_filename(msg["filename"])
            if target.is_file():
                target.unlink()
        elif cmd == "set_uncap_fps":
            cfg["uncap_fps"] = bool(msg.get("enabled"))
            save_cfg()
        elif cmd == "request_photobooth":
            pb_path = resources_dir / "solas_photobooth.html"
            pb_html = pb_path.read_text("utf-8") if pb_path.is_file() else ""
            js = f"window.__shReceivePhotoboothHtml && window.__shReceivePhotoboothHtml({json.dumps(pb_html)});"
            webview.run_javascript(js, None, None, None)
        elif cmd in ("launch_browser_app", "launch_edge_app"):
            browser = find_browser_bin()
            if browser:
                bargs = [browser, f"--app={cfg['url']}"]
                if cfg.get("uncap_fps"):
                    bargs.extend(["--disable-frame-rate-limit", "--disable-gpu-vsync"])
                bargs.extend(["--enable-gpu-rasterization", "--enable-zero-copy", "--ignore-gpu-blocklist"])
                subprocess.Popen(bargs)

    ucm.connect("script-message-received::ipc", on_ipc)
    ucm.register_script_message_handler("ipc")

    def on_key_press(_w, ev):
        if ev.keyval == Gdk.KEY_F11:
            state["fullscreen"] = not state["fullscreen"]
            if state["fullscreen"]:
                win.fullscreen()
            else:
                win.unfullscreen()
            return True
        if ev.keyval == Gdk.KEY_Shift_R:
            webview.run_javascript("window.__shToggleGui && window.__shToggleGui();", None, None, None)
        return False

    def on_configure(_w, ev):
        if not state["fullscreen"] and not win.is_maximized():
            state["cur_w"] = int(ev.width)
            state["cur_h"] = int(ev.height)
            if abs(state["cur_w"] - state["init_w"]) > 12 or abs(state["cur_h"] - state["init_h"]) > 12:
                cfg["user_resized"] = True
        return False

    def on_delete(_w, _ev):
        cfg["fullscreen"] = state["fullscreen"]
        cfg["maximized"] = bool(win.is_maximized())
        cfg["width"] = state["cur_w"]
        cfg["height"] = state["cur_h"]
        save_cfg()
        Gtk.main_quit()
        return False

    win.connect("key-press-event", on_key_press)
    win.connect("configure-event", on_configure)
    win.connect("delete-event", on_delete)

    win.add(webview)
    win.show_all()
    if cfg.get("maximized") and not state["fullscreen"]:
        win.maximize()
    if state["fullscreen"]:
        win.fullscreen()

    GLib.idle_add(lambda: webview.load_uri(cfg["url"]) and False)
    Gtk.main()


if __name__ == "__main__":
    main()
