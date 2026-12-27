use super::*;

const HOME: &str = "https://shellshock.io/";
const PREFIX: &str = "test-only:";

#[test]
fn origin_and_protocol_are_limited_to_the_game() {
    assert!(is_game_page(HOME));
    assert!(is_game_page("https://www.shellshock.io/play?test=1"));
    for url in [
        "http://shellshock.io/",
        "https://another.shellshock.io/",
        "https://shellshock.io.example.test/",
        "https://shellshock.io:8080/",
        "https://name@shellshock.io/",
        "https://shellshock.io@example.test/",
        "file:///test",
        "blob:https://shellshock.io/fixture",
        "https://shellshock.io/\n",
    ] {
        assert!(!is_game_page(url), "{url}");
    }
    assert_eq!(
        parse_protocol_target_url("solasclient://open?url=https%3A%2F%2Fshellshock.io%2Fgame"),
        "https://shellshock.io/game"
    );
    assert_eq!(
        parse_protocol_target_url("solasclient://open?url=https%3A%2F%2Fexample.test"),
        HOME
    );
}

#[test]
fn ipc_requires_both_an_approved_source_and_the_native_capability() {
    let body = r#"{"cmd":"reload"}"#;
    let signed = format!("{PREFIX}{body}");
    assert_eq!(game_ipc(HOME, &signed, PREFIX).unwrap().cmd, "reload");
    assert!(game_ipc(HOME, body, PREFIX).is_none());
    assert!(game_ipc(HOME, body, "").is_none());
    assert!(game_ipc(HOME, &signed, "another-launch:").is_none());
    assert!(game_ipc("https://example.test/", &signed, PREFIX).is_none());
    assert!(game_ipc("about:blank", &signed, PREFIX).is_none());
    assert!(game_ipc(HOME, &format!("{signed}{}", " ".repeat(16384)), PREFIX).is_none());
    for cmd in [
        "save_userscript_file",
        "delete_userscript_file",
        "open_devtools",
        "spotify_pick_url",
    ] {
        let request = format!(r#"{PREFIX}{{"cmd":"{cmd}"}}"#);
        assert!(game_ipc(HOME, &request, PREFIX).is_none());
    }
    let update = format!(r#"{PREFIX}{{"cmd":"install_update"}}"#);
    assert_eq!(game_ipc(HOME, &update, PREFIX).is_some(), !DEV_BUILD);
    let spotify = "https://open.spotify.com/";
    let close = r#"{"cmd":"close_spotify_window"}"#;
    assert!(spotify_ipc(spotify, close).is_some());
    assert!(spotify_ipc(spotify, body).is_none());
    assert!(spotify_ipc(HOME, close).is_none());
}

// Work only in a fresh test directory under Cargo's ignored target folder.
fn fixture_dir() -> PathBuf {
    let target = Path::new(env!("CARGO_MANIFEST_DIR")).join("target");
    fs::create_dir_all(&target).unwrap();
    let mut salt = [0; 8];
    getrandom::getrandom(&mut salt).unwrap();
    let dir = target.join(format!("userscript-test-{:x}", u64::from_ne_bytes(salt)));
    fs::create_dir(&dir).unwrap();
    dir
}

#[test]
fn folder_imports_are_read_only_bounded_and_deduplicated() {
    let base = fixture_dir();
    let extra = base.join("extra");
    fs::create_dir(&extra).unwrap();
    fs::write(base.join("a.user.js"), "original").unwrap();
    fs::write(extra.join("A.USER.JS"), "duplicate").unwrap();
    fs::write(base.join("b.User.Js"), "second").unwrap();
    fs::write(base.join("invalid.user.js"), [0xff]).unwrap();
    fs::write(base.join("large.user.js"), vec![b'x'; 512 * 1024 + 1]).unwrap();
    fs::write(base.join("other.js"), "ignored").unwrap();
    fs::create_dir(base.join("dir.user.js")).unwrap();
    #[cfg(unix)]
    std::os::unix::fs::symlink(base.join("other.js"), base.join("link.user.js")).unwrap();
    let files = collect_userscripts(&[base.clone(), extra]);
    assert_eq!(files.len(), 2);
    assert_eq!(files[0].filename, "a.user.js");
    assert_eq!(files[0].code, "original");
    assert_eq!(files[1].code, "second");
    assert_eq!(
        fs::read_to_string(base.join("a.user.js")).unwrap(),
        "original"
    );
    for i in 0..70 {
        fs::write(base.join(format!("more-{i}.user.js")), "ok").unwrap();
    }
    assert_eq!(collect_userscripts(std::slice::from_ref(&base)).len(), 64);
    fs::remove_dir_all(base).unwrap();
}

// Run explicitly on a Windows desktop with WebView2. The test uses an invisible
// window, a fresh profile, and a local custom protocol, never a live game URL.
#[cfg(target_os = "windows")]
#[test]
#[ignore = "requires a desktop and WebView2"]
fn native_overlay_smoke() {
    use std::borrow::Cow;
    use std::time::{Duration, Instant};
    use tao::platform::{run_return::EventLoopExtRunReturn, windows::EventLoopBuilderExtWindows};

    let base = fixture_dir();
    let scripts = base.join("userscripts");
    fs::create_dir(&scripts).unwrap();
    let badge = include_str!("../examples/overlay-badge.user.js")
        .replace("https://shellshock.io/", "https://solasfixture.localhost/");
    let pending = badge.replace("Solas session badge", "Review me");
    fs::write(scripts.join("pending.user.js"), &pending).unwrap();
    let installed = serde_json::json!([{"id":"fixture","code":badge,"enabled":true}]);
    let init = build_init_script(
        &scripts,
        &[],
        PREFIX,
        60,
        8192,
        (false, false, 100),
        &ClientConfig::default(),
    )
    .replacen(
        "const solasGameHosts = new Set([",
        "const solasGameHosts = new Set(['solasfixture.localhost',",
        1,
    );
    let seed = format!(
        "if (location.hostname === 'solasfixture.localhost') localStorage.setItem('sh-userscripts-v2', JSON.stringify({installed}));"
    );
    let probe = r##"
        if (window === window.top && location.hostname === "solasfixture.localhost") {
          const check = () => {
            let attempts = 0;
            const poll = setInterval(() => {
              if (++attempts > 80) {
                clearInterval(poll);
                window.ipc.postMessage("fixture:timed out " + JSON.stringify([!!window.__SH_NATIVE_CLIENT__, !!window.ShellHelperRegistry, !!window.__shToggleGui, !!document.querySelector(".sh-us-status"), document.querySelectorAll("iframe[data-solas-overlay]").length, window.__shErrLog?.map(e => e.tag)]));
                return;
              }
              if (!window.__shIsGuiOpen?.()) window.__shToggleGui?.();
              const tab = document.querySelector("[data-section-tab=userscripts]");
              if (!tab) return;
              if (!document.querySelector("#sh-gm-code")) tab.click();
              const running = document.querySelector(".sh-us-status[data-state=Running]");
              const failure = document.querySelector(".sh-us-error");
              if (!running && !failure) return;
              clearInterval(poll);
              const boot = window.__SH_NATIVE_CLIENT__;
              const frames = document.querySelectorAll("iframe[data-solas-overlay]");
              const results = {
                early: window.solasReadyAtFirstScript === true,
                private: !!boot && !boot.diskScripts && !boot.userscriptsDir && !window.ShellHelperGM && !window.__solasNativeHost,
                review: !!document.querySelector(".sh-content")?.textContent.includes("pending.user.js"),
                frame: frames.length === 1 && frames[0].getAttribute("sandbox") === "allow-scripts",
                ran: JSON.parse(localStorage.getItem("sh-gm-store:fixture"))?.runs === 1 && !!running,
                menu: document.querySelector(".sh-us-item")?.textContent.includes("Toggle badge")
              };
              const detail = failure?.textContent || Object.keys(results).filter(k => !results[k]).join(", ");
              window.ipc.postMessage("fixture:" + (detail || "ok"));
            }, 100);
          };
          if (document.readyState === "loading") addEventListener("DOMContentLoaded", check, {once:true});
          else check();
        }
    "##;
    let mut events = EventLoopBuilder::<String>::with_user_event()
        .with_any_thread(true)
        .build();
    let proxy = events.create_proxy();
    let window = WindowBuilder::new()
        .with_visible(false)
        .build(&events)
        .unwrap();
    let mut ctx = WebContext::new(Some(base.join("profile")));
    let view = WebViewBuilder::with_web_context(&mut ctx)
        .with_https_scheme(true)
        .with_custom_protocol("solasfixture".into(), |_, _| {
            wry::http::Response::builder()
                .header("Content-Type", "text/html; charset=utf-8")
                .header("Content-Security-Policy", "connect-src 'none'; object-src 'none'; frame-src blob:; img-src data:; media-src 'none'; font-src 'none'; worker-src 'none'")
                .body(Cow::Borrowed(b"<!doctype html><html><head><script>window.solasReadyAtFirstScript = !!window.ShellHelperRegistry;</script></head><body>Local fixture</body></html>".as_slice()))
                .unwrap()
        })
        .with_initialization_script_for_main_only(&seed, WRY_MAIN_FRAME_ONLY)
        .with_initialization_script_for_main_only(&init, WRY_MAIN_FRAME_ONLY)
        .with_initialization_script_for_main_only(probe, WRY_MAIN_FRAME_ONLY)
        .with_ipc_handler(move |request| {
            if let Some(reply) = request.body().strip_prefix("fixture:") {
                let _ = proxy.send_event(reply.to_owned());
            }
        })
        .with_url("solasfixture://localhost/")
        .build(&window)
        .unwrap();
    let deadline = Instant::now() + Duration::from_secs(20);
    let mut result = None;
    events.run_return(|event, _, flow| {
        if let Event::UserEvent(value) = event {
            result = Some(value);
        }
        *flow = if result.is_some() || Instant::now() >= deadline {
            ControlFlow::Exit
        } else {
            ControlFlow::WaitUntil(deadline)
        };
    });
    drop(view);
    drop(ctx);
    drop(window);
    assert_eq!(
        fs::read_to_string(scripts.join("pending.user.js")).unwrap(),
        pending
    );
    // Give WebView2 a moment to release its profile files.
    for _ in 0..30 {
        if fs::remove_dir_all(&base).is_ok() {
            break;
        }
        std::thread::sleep(Duration::from_millis(100));
    }
    assert_eq!(result.as_deref(), Some("ok"));
}
