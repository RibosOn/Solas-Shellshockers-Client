import base64
import io
import shutil
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
MACOS_RES = ROOT / "macos" / "Solas Client.app" / "Contents" / "Resources"
DEFAULT_UPLOADED = Path(
    r"C:/Users/dylan/.gemini/antigravity/brain/bb7053ab-5520-41b1-975c-cd88b7b4f097/.user_uploaded/media_1797216088883_f8ed96bb.png"
)


def make_square_sun(src_path: Path) -> Image.Image:
    im = Image.open(src_path).convert("RGBA")
    w, h = im.size
    px = im.load()
    # Normalize very dark screenshot border tint (e.g. rgb(14,8,0)) to pure black
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a < 16 or max(r, g, b) <= 18:
                px[x, y] = (0, 0, 0, 255)
            else:
                px[x, y] = (r, g, b, 255)

    side = max(w, h)
    # Pad cleanly onto an even square canvas preserving the crisp pixel sun
    if side % 2 != 0:
        side += 1
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 255))
    ox = (side - w) // 2
    oy = (side - h) // 2
    sq.paste(im, (ox, oy))
    return sq


def main() -> None:
    ASSETS.mkdir(parents=True, exist_ok=True)
    MACOS_RES.mkdir(parents=True, exist_ok=True)

    src_arg = Path(sys.argv[1]) if len(sys.argv) > 1 else (
        ASSETS / "solas-icon-source.png" if (ASSETS / "solas-icon-source.png").is_file() else DEFAULT_UPLOADED
    )
    if not src_arg.is_file():
        raise FileNotFoundError(f"Source icon not found: {src_arg}")

    saved_src = ASSETS / "solas-icon-source.png"
    if src_arg.resolve() != saved_src.resolve():
        shutil.copyfile(src_arg, saved_src)

    sq = make_square_sun(saved_src)

    # Use nearest-neighbor for crisp pixel-art edges at >= 64px
    im256 = sq.resize((256, 256), Image.Resampling.NEAREST)
    im64 = sq.resize((64, 64), Image.Resampling.LANCZOS)
    im1024 = sq.resize((1024, 1024), Image.Resampling.NEAREST)

    ico_sizes = [(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)]
    for ico_dest in [ROOT / "solas.ico", ASSETS / "solas.ico"]:
        im256.save(ico_dest, format="ICO", sizes=ico_sizes)

    im256.save(ASSETS / "solas.png", format="PNG", optimize=True)

    rgba64 = im64.tobytes()
    assert len(rgba64) == 64 * 64 * 4, f"Expected 16384 RGBA bytes, got {len(rgba64)}"
    (ASSETS / "solas-icon-64.rgba").write_bytes(rgba64)

    png_buf = io.BytesIO()
    im64.save(png_buf, format="PNG", optimize=True)
    data_uri = "data:image/png;base64," + base64.b64encode(png_buf.getvalue()).decode("ascii")
    (ASSETS / "solas-64-datauri.txt").write_text(data_uri, encoding="utf-8")

    icns_path = MACOS_RES / "AppIcon.icns"
    im1024.save(icns_path, format="ICNS")

    print(f"[make-icons] solas.ico: {(ROOT / 'solas.ico').stat().st_size} bytes")
    print(f"[make-icons] assets/solas.png: {(ASSETS / 'solas.png').stat().st_size} bytes")
    print(f"[make-icons] assets/solas-icon-64.rgba: {(ASSETS / 'solas-icon-64.rgba').stat().st_size} bytes")
    print(f"[make-icons] AppIcon.icns: {icns_path.stat().st_size} bytes")
    print(f"[make-icons] data URI len: {len(data_uri)} chars")


if __name__ == "__main__":
    main()
