"""Test extracted Mac ZIPs in a GUI session with an isolated profile and local page."""

import os
import subprocess
import sys
import tempfile
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

MACOS = Path(__file__).resolve().parent
APP = "Solas Client.app"


class TestPage(BaseHTTPRequestHandler):
    def do_GET(self):
        # Wry needs a regular URL. Exercise both hosts without contacting the game.
        if self.path != "/":
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.end_headers()
        self.wfile.write(b"""<!doctype html><script>
            if (window.__SH_NATIVE_CLIENT__) {
                window.ipc.postMessage(JSON.stringify({cmd: "navigate", url: "about:blank"}));
            }
        </script>""")


def check_zip(archive, test, url):
    print(f"Checking {archive}", flush=True)
    with tempfile.TemporaryDirectory(prefix="Mac Preview ") as stage:
        subprocess.run(["ditto", "-x", "-k", archive, stage], check=True)
        app = Path(stage) / APP
        host = "Contents/Resources/solas-macos-host.jxa"
        if (app / host).exists():
            for file in ("Contents/MacOS/solasclient", host):
                if (app / file).read_bytes() != (MACOS / APP / file).read_bytes():
                    raise SystemExit(f"Stale {file} in {archive}")
        if subprocess.run([test, app, url], timeout=45).returncode:
            # LaunchServices hides stderr. Run directly to capture startup errors.
            with tempfile.TemporaryDirectory() as home:
                try:
                    subprocess.run([app / "Contents/MacOS/solasclient", "--url", url],
                                   env={**os.environ, "HOME": home}, timeout=10)
                except subprocess.TimeoutExpired:
                    pass
            raise SystemExit(f"Launch test failed for {archive}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit("Usage: python3 macos/test-launch.py <mac-zip> ...")
    with tempfile.TemporaryDirectory() as temp, ThreadingHTTPServer(("127.0.0.1", 0), TestPage) as server:
        test = Path(temp) / "test-launch"
        subprocess.run(["swiftc", MACOS / "test-launch.swift", "-o", test], check=True)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            for archive in sys.argv[1:]:
                check_zip(archive, test, f"http://127.0.0.1:{server.server_port}/")
        finally:
            server.shutdown()
