// Launch the extracted .app through LaunchServices, as Finder does. A passing
// --self-test only checks resources and exits before creating the window.
import AppKit

let bundle = URL(fileURLWithPath: CommandLine.arguments[1])
let home = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
try FileManager.default.createDirectory(at: home, withIntermediateDirectories: true)
let config = NSWorkspace.OpenConfiguration()
config.createsNewApplicationInstance = true
config.addsToRecentItems = false
config.promptsUserIfNeeded = false
config.environment = ["HOME": home.path]
// Exercise WebKit and its native message handler without reaching the game.
let page = """
<script>
if (window.__SH_NATIVE_CLIENT__) {
    window.ipc.postMessage(JSON.stringify({cmd: "navigate", url: "about:blank"}));
}
</script>
"""
config.arguments = ["--url", "data:text/html;base64," + Data(page.utf8).base64EncodedString()]
let settings = home.appendingPathComponent("Library/Application Support/SolasClient/config.json")

func receivedMessage() -> Bool {
    guard let data = try? Data(contentsOf: settings),
          let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any]
    else { return false }
    return json["url"] as? String == "about:blank"
}

func hasWindow(_ pid: pid_t) -> Bool {
    let windows = CGWindowListCopyWindowInfo(.optionOnScreenOnly, kCGNullWindowID) as? [[String: Any]]
    return windows?.contains { window in
        guard window[kCGWindowOwnerPID as String] as? pid_t == pid,
              window[kCGWindowLayer as String] as? Int == 0,
              let bounds = window[kCGWindowBounds as String] as? [String: Double]
        else { return false }
        return (bounds["Width"] ?? 0) > 400 && (bounds["Height"] ?? 0) > 300
    } ?? false
}

var instance: NSRunningApplication?
var launchError: Error?
NSWorkspace.shared.openApplication(at: bundle, configuration: config) { app, error in
    instance = app
    launchError = error
}

let deadline = Date().addingTimeInterval(30)
var visibleSince: Date?
var passed = false
while Date() < deadline {
    RunLoop.current.run(until: Date().addingTimeInterval(0.25))
    if let error = launchError {
        print("LaunchServices failed: \(error)")
        break
    }
    guard let app = instance else { continue }
    if app.isTerminated {
        print("Solas exited during startup")
        break
    }
    if hasWindow(app.processIdentifier) {
        visibleSince = visibleSince ?? Date()
        if let start = visibleSince, Date().timeIntervalSince(start) >= 3, receivedMessage() {
            print("Solas window stayed on screen for three seconds and received WebKit IPC (PID \(app.processIdentifier))")
            passed = true
            break
        }
    } else {
        visibleSince = nil
    }
}
if !passed {
    print("Launch failed for \(bundle.path). Window visible: \(visibleSince != nil), WebKit IPC: \(receivedMessage())")
}
if let app = instance, !app.isTerminated { app.forceTerminate() }
try? FileManager.default.removeItem(at: home)
exit(passed ? 0 : 1)
