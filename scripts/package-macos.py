import os
import stat
import subprocess
import sys
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MACOS_DIR = ROOT / "macos"
APP_DIR = MACOS_DIR / "Solas Client.app"
CONTENTS = APP_DIR / "Contents"
RESOURCES = CONTENTS / "Resources"
MACOS_BIN = CONTENTS / "MacOS"
ZIP_OUT = ROOT / "Solas-Client-macOS.zip"

LF_ONLY_FILES = [
    MACOS_BIN / "solasclient",
    RESOURCES / "solas-macos-host.jxa",
    CONTENTS / "Info.plist",
    MACOS_DIR / "build-macos-rust.sh",
    MACOS_DIR / "README-macOS.md",
]


def enforce_lf(path: Path) -> None:
    data = path.read_bytes().replace(b"\r\n", b"\n")
    path.write_bytes(data)


def sync_bundle_resources() -> None:
    (RESOURCES / "userscripts").mkdir(parents=True, exist_ok=True)
    for src_name, dst_rel in [
        ("solascore.user.js", "solascore.user.js"),
        ("solas_photobooth.html", "solas_photobooth.html"),
        ("userscripts/README.txt", "userscripts/README.txt"),
    ]:
        src = ROOT / src_name
        if not src.is_file():
            raise FileNotFoundError(f"Missing required bundle file: {src}")
        (RESOURCES / dst_rel).write_bytes(src.read_bytes())

    for p in LF_ONLY_FILES:
        if p.is_file():
            enforce_lf(p)


def add_unix_dir(zf: zipfile.ZipFile, arc_dir: str) -> None:
    arc = arc_dir.rstrip("/") + "/"
    zi = zipfile.ZipInfo(arc)
    zi.create_system = 3  # Unix
    zi.external_attr = (stat.S_IFDIR | 0o755) << 16
    zf.writestr(zi, b"")


def add_unix_file(zf: zipfile.ZipFile, file_path: Path, arc_name: str, executable: bool = False) -> None:
    mode = 0o755 if executable else 0o644
    zi = zipfile.ZipInfo(arc_name)
    zi.create_system = 3  # Unix
    zi.external_attr = (stat.S_IFREG | mode) << 16
    zi.compress_type = zipfile.ZIP_DEFLATED
    zf.writestr(zi, file_path.read_bytes())


MACHO_MAGICS = (b"\xca\xfe\xba\xbe", b"\xcf\xfa\xed\xfe")


def existing_zip_has_native_macho() -> bool:
    if not ZIP_OUT.is_file():
        return False
    try:
        with zipfile.ZipFile(ZIP_OUT, "r") as zf:
            launcher_key = "Solas Client.app/Contents/MacOS/solasclient"
            if launcher_key not in zf.namelist():
                return False
            header = zf.open(launcher_key).read(4)
            return header in MACHO_MAGICS
    except Exception:
        return False


def build_zip() -> None:
    if existing_zip_has_native_macho() and "--force-jxa" not in sys.argv:
        print(
            f"[package-macos] Preserving existing {ZIP_OUT.name} (contains native Universal Mach-O binary; pass --force-jxa to overwrite)"
        )
        return

    if ZIP_OUT.exists():
        ZIP_OUT.unlink()

    exec_names = {"solasclient", "solasclient-rust", "build-macos-rust.sh"}
    added_dirs = set()

    with zipfile.ZipFile(ZIP_OUT, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for dirpath, dirnames, filenames in os.walk(APP_DIR):
            dirnames.sort()
            filenames.sort()
            rel_dir = Path(dirpath).relative_to(MACOS_DIR).as_posix()
            if rel_dir not in added_dirs:
                add_unix_dir(zf, rel_dir)
                added_dirs.add(rel_dir)
            for fn in filenames:
                fp = Path(dirpath) / fn
                arc = f"{rel_dir}/{fn}"
                add_unix_file(zf, fp, arc, executable=(fn in exec_names))

        add_unix_file(zf, MACOS_DIR / "README-macOS.md", "README-macOS.md", executable=False)
        add_unix_file(zf, MACOS_DIR / "build-macos-rust.sh", "build-macos-rust.sh", executable=True)
        mac_txt = ROOT / "Instructions" / "macOS-Instructions.txt"
        if mac_txt.is_file():
            add_unix_file(zf, mac_txt, "HOW-TO-LAUNCH-MACOS.txt", executable=False)


def verify_outputs() -> None:
    # 1. Valid Info.plist XML
    ET.parse(CONTENTS / "Info.plist")
    assert (RESOURCES / "AppIcon.icns").is_file(), "AppIcon.icns missing from macOS bundle"

    # 2. Valid JS syntax in solas-macos-host.jxa via node --check (stdin)
    jxa = RESOURCES / "solas-macos-host.jxa"
    subprocess.run(["node", "--check"], input=jxa.read_bytes(), check=True)

    # 3. Verify ZIP POSIX permissions & LF shebangs
    with zipfile.ZipFile(ZIP_OUT, "r") as zf:
        infos = {i.filename: i for i in zf.infolist()}
        launcher_key = "Solas Client.app/Contents/MacOS/solasclient"
        assert launcher_key in infos, "Launcher missing from macOS zip"
        info = infos[launcher_key]
        unix_mode = (info.external_attr >> 16) & 0o777
        assert info.create_system == 3, f"Expected create_system=3, got {info.create_system}"
        assert unix_mode == 0o755, f"Expected mode 0o755 on launcher, got {oct(unix_mode)}"
        raw = zf.read(launcher_key)
        if raw[:4] in MACHO_MAGICS:
            assert "Solas Client.app/Contents/_CodeSignature/CodeResources" in infos, "CodeSignature missing from native macOS zip"
            assert "Solas Client.app/Contents/Resources/AppIcon.icns" in infos, "AppIcon.icns missing from native macOS zip"
        else:
            assert raw.startswith(b"#!/bin/zsh\n") and b"\r" not in raw, "Launcher must use LF line endings"

            core_key = "Solas Client.app/Contents/Resources/solascore.user.js"
            assert core_key in infos, "solascore.user.js missing from macOS zip"
            assert zf.read(core_key) == (ROOT / "solascore.user.js").read_bytes(), "Bundle mismatch in macOS zip"

            jxa_key = "Solas Client.app/Contents/Resources/solas-macos-host.jxa"
            assert b"\r" not in zf.read(jxa_key), "JXA host must use LF line endings"

    print(f"[package-macos] Built & verified {ZIP_OUT.name} ({ZIP_OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    sync_bundle_resources()
    build_zip()
    verify_outputs()
