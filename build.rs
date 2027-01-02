use std::env;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

fn find_webview2_loader(dir: &Path) -> Option<PathBuf> {
    let entries = fs::read_dir(dir).ok()?;
    for entry in entries.flatten() {
        let p = entry.path();
        if p.is_dir() {
            let name = p.file_name().and_then(|n| n.to_str()).unwrap_or("");
            if name.starts_with("webview2-com-sys") {
                let dll = p.join("x64").join("WebView2Loader.dll");
                if dll.is_file() {
                    return Some(dll);
                }
            }
            if let Some(found) = find_webview2_loader(&p) {
                return Some(found);
            }
        }
    }
    None
}

fn main() {
    println!("cargo:rerun-if-changed=solascore.user.js");
    if Path::new("solascore.dev.user.js").exists() {
        println!("cargo:rerun-if-changed=solascore.dev.user.js");
    }
    println!("cargo:rerun-if-changed=solas_photobooth.html");
    println!("cargo:rerun-if-changed=assets/solas.ico");
    println!("cargo:rerun-if-changed=assets/solas-icon-64.rgba");
    println!("cargo:rerun-if-changed=build.rs");

    let target = env::var("TARGET").unwrap_or_default();
    if target.contains("windows") {
        let target_env = env::var("CARGO_CFG_TARGET_ENV").unwrap_or_default();
        if target_env == "gnu" {
            if let (Ok(manifest), Ok(out_dir)) = (env::var("CARGO_MANIFEST_DIR"), env::var("OUT_DIR")) {
                let ico = PathBuf::from(&manifest).join("assets").join("solas.ico");
                if ico.is_file() {
                    let out_path = PathBuf::from(&out_dir);
                    let rc = out_path.join("solas_icon.rc");
                    let obj = out_path.join("solas_icon.o");
                    let ico_escaped = ico.to_string_lossy().replace('\\', "/");
                    if fs::write(&rc, format!("1 ICON \"{ico_escaped}\"\n")).is_ok() {
                        let tool = env::var("WINDRES").unwrap_or_else(|_| "windres".to_string());
                        match Command::new(&tool)
                            .args(["--input", &rc.to_string_lossy(), "--output", &obj.to_string_lossy(), "--output-format=coff"])
                            .status()
                        {
                            Ok(st) if st.success() && obj.is_file() => {
                                println!("cargo:rustc-link-arg-bins={}", obj.display());
                            }
                            Ok(st) => println!("cargo:warning=windres exited with {st}; skipping embedded .ico"),
                            Err(e) => println!("cargo:warning=windres failed ({e}); skipping embedded .ico"),
                        }
                    }
                }
            }
        } else if target_env == "msvc" {
            if let (Ok(manifest), Ok(out_dir)) = (env::var("CARGO_MANIFEST_DIR"), env::var("OUT_DIR")) {
                let ico = PathBuf::from(&manifest).join("assets").join("solas.ico");
                if ico.is_file() {
                    let out_path = PathBuf::from(&out_dir);
                    let rc = out_path.join("solas_icon.rc");
                    let res = out_path.join("solas_icon.res");
                    let ico_escaped = ico.to_string_lossy().replace('\\', "/");
                    if fs::write(&rc, format!("1 ICON \"{ico_escaped}\"\n")).is_ok() {
                        let rc_exe = env::var("RC_EXE").ok().map(PathBuf::from).or_else(|| {
                            let kits = Path::new(r"C:\Program Files (x86)\Windows Kits\10\bin");
                            fs::read_dir(kits).ok().and_then(|rd| {
                                let mut vers: Vec<PathBuf> = rd
                                    .flatten()
                                    .map(|e| e.path().join("x64").join("rc.exe"))
                                    .filter(|p| p.is_file())
                                    .collect();
                                vers.sort();
                                vers.pop()
                            })
                        });
                        if let Some(rc_bin) = rc_exe {
                            match Command::new(&rc_bin)
                                .args(["/nologo", "/fo", &res.to_string_lossy(), &rc.to_string_lossy()])
                                .status()
                            {
                                Ok(st) if st.success() && res.is_file() => {
                                    println!("cargo:rustc-link-arg-bins={}", res.display());
                                }
                                Ok(st) => println!("cargo:warning=rc.exe exited with {st}; skipping embedded .ico"),
                                Err(e) => println!("cargo:warning=rc.exe failed ({e}); skipping embedded .ico"),
                            }
                        }
                    }
                }
            }
        } else {
            println!("cargo:warning=Icon resource embedding skipped on target env ({target_env})");
        }

        if let Ok(out_dir) = env::var("OUT_DIR") {
            let out_path = PathBuf::from(&out_dir);
            // target/<profile>/build/<pkg-hash>/out -> climb 3 levels to target/<profile>
            if let Some(profile_dir) = out_path.ancestors().nth(3) {
                let cargo_home = env::var("CARGO_HOME")
                    .map(PathBuf::from)
                    .or_else(|_| env::var("USERPROFILE").map(|u| PathBuf::from(u).join(".cargo")))
                    .ok();

                if let Some(home) = cargo_home {
                    let src_root = home.join("registry").join("src");
                    if let Some(dll) = find_webview2_loader(&src_root) {
                        let dest = profile_dir.join("WebView2Loader.dll");
                        if let Err(e) = fs::copy(&dll, &dest) {
                            println!("cargo:warning=Failed to copy WebView2Loader.dll: {e}");
                        }
                    } else {
                        println!("cargo:warning=WebView2Loader.dll not found under {}", src_root.display());
                    }
                }
            }
        }
    }
}
