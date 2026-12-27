# Userscripts in Solas Dev

Solas can run compatible Tampermonkey-style HUD overlays, timers, badges and color themes. You can import the JavaScript source directly in the client. You don't need to install a browser extension or sign in to a script service.

## Try the session badge

1. Launch the dev client on `https://shellshock.io/`. On Windows, extract the entire dev ZIP to a new folder and run `SolasClient-Dev.exe` with `WebView2Loader.dll` beside it.
2. Press **Right Shift → Userscripts → Load example**. Read the [example source](examples/overlay-badge.user.js), the matching sites and the requested helpers.
3. Choose **Install & enable**. Wait for **Running** and close the menu with Right Shift. A badge in the lower left shows the run count.
4. Use **Toggle badge** on the script's card to hide or show it. **Run again** restarts the overlay. The counter survives a restart. Switching the script off removes the overlay, menu commands and projected styles.

## Import your own script

- Copy one complete script from your editor, including the `// ==UserScript==` and `// ==/UserScript==` lines. Paste it and choose **Review script**. You can also choose or drop a UTF-8 `.user.js` or `.js` file up to 512 KiB. File imports open the review automatically.
- Check the source, matching sites, exclusions, run phase, grants and dependencies. **Install disabled** saves a copy for later. **Install & enable** runs it when the current page matches. Only enable code and dependencies you trust. The existing fair-play scanner also checks required libraries. Passing this check does not establish safety.
- Use **Edit** to replace the source and review the changes. Use **Save disabled** or **Save & enable** to apply them. Editing preserves the script's saved values and key binding. A duplicate name and namespace cannot silently replace another script. **Bind** assigns a toggle key. **Remove** asks before deleting the managed copy and its GM values.
- For folder imports, put `.user.js` files in `userscripts/` beside the executable or under the profile's data directory. Restart the native app and choose **Review file**. Solas reads regular UTF-8 files, up to 64 files and 4 MiB total. The profile folder takes priority over duplicate filenames. Changes to a managed copy leave the original alone. Edit the installed copy to apply a file update.

### Where your data lives

Dev uses `%LOCALAPPDATA%\SolasClientDev` on Windows. It skips release updates, old-version cleanup and browser auto-launch registration. It does not import your normal profile or sign-in. Each game origin stores its own list and values in web storage. Other code on that origin may read them. **Never store passwords, API keys or session data here.** If an older `sh-userscripts-v1` list exists in the same profile, its copies require **Review copy** before enabling. The old list stays as a backup. New saves use `sh-userscripts-v2`.

## Compatibility

Each script gets a separate, non-interactive overlay. `document` and `window` belong to that overlay. A script can build a HUD with ordinary DOM APIs or `GM_addElement` and offer actions through menu commands. A script that expects to find existing game elements with `document.querySelector`, read game variables, replace page functions, intercept input or modify a network connection will need a different design. **Running** means startup completed. It cannot guarantee a visible effect.

| Feature | Behavior |
|---|---|
| Sites | Top-level HTTPS game domains listed in [the core header](src-js/00-header.user.js) and their `www` variants only. Other sites, embedded frames, non-default ports and recognized account or credential URLs are excluded. |
| Matching | `@match` and `@include` are alternatives. `@exclude` and `@exclude-match` win. Matching includes path and query, ignoring the fragment. Use `*` wildcards, such as `*://*.shellshock.io/*`. Patterns can narrow the built-in allowlist. No positive pattern defaults to supported game sites. Regular expression patterns are unsupported. |
| Timing | `@run-at document-start` begins when the document element exists, `document-body` when the body exists, `document-end` at DOM ready, and `document-idle` after DOM ready at idle (default). Enabling after the selected stage starts the script as soon as practical. Dependencies and frame startup are asynchronous. No guarantee of running before the game's own scripts. |
| Grants | `@grant none` exposes `GM_info` only. Otherwise use one `@grant` per API, such as `GM_getValue` or `GM.getValue`. `GM_info` and `GM.info` describe the script. Omitting grants retains the non-network helpers for earlier Solas scripts. Unknown grants block installation. |
| Values | `getValue`, `setValue`, `deleteValue`, `listValues`, `getValues`, `setValues`, `deleteValues` and local `addValueChangeListener` / `removeValueChangeListener`. JSON values up to 128 KiB per script. No cross-tab synchronization. |
| Display | `addStyle`, `addElement` for presentation elements, `registerMenuCommand`, `unregisterMenuCommand`, `notification` for in-app toasts and `log`. The legacy `GM_` functions are synchronous where possible. Modern `GM.` helpers use promises. |
| Themes | `GM_addStyle` applies to the overlay. Solas also projects simple color, border-color, outline, shadow, font weight/style and `--ss-` variable declarations onto the game. Use simple selectors such as `body`, `.class`, `#id` or `:root`. Complex selectors, imports, resource URLs and unsupported declarations are skipped. |
| Unsupported | `unsafeWindow`, page injection, arbitrary extension APIs, clipboard operations, opening tabs, downloads, direct filesystem access, cookie access, raw network hooks and script auto-updates. There is no fallback to running user code in the app's own JavaScript context. |

See Tampermonkey's documentation for the source format of [grants](https://www.tampermonkey.net/documentation.php?locale=en&q=grant) and [run phases](https://www.tampermonkey.net/documentation.php?locale=en&q=run_at). Solas implements the subset above.

## Dependencies and requests

- `@require` loads libraries in order before the script. `@resource name URL` supplies `GM_getResourceText` and `GM_getResourceURL` or their modern forms, including `GM.getResourceUrl`. The limit is 12 dependencies, each up to 512 KiB. Assets are fetched on each run. Pin immutable versions and use an optional `#sha256=` fragment with 64 hexadecimal digits to check the actual bytes.
- The supported HTTPS hosts are `cdn.jsdelivr.net`, `cdnjs.cloudflare.com`, `unpkg.com`, `code.jquery.com`, `ajax.googleapis.com`, `raw.githubusercontent.com` and `update.greasyfork.org`. These hosts serve third-party content. Review the exact URLs.
- `GM_xmlhttpRequest` (callbacks) and `GM.xmlHttpRequest` (promise) require their own grant and an exact `@connect` host from the list. Only anonymous GET requests with standard CORS checks are supported. The caller can choose the path and query. No credentials, referrer, custom headers, redirects or request body. Supported response types are text, JSON, array buffer and blob. Up to six requests can be in flight per script.

## Troubleshooting

**URL excluded** means the script is enabled outside its scope. Compare the address and the review's matching patterns. **Unsupported** means a saved script requires changes. **Error** shows a startup, dependency, site policy or script failure. Check the message before using **Run again**. A site that blocks the overlay or a required resource may prevent a script from running. Leave site protections enabled.

## Verification

Run the [build steps](README.md#build--run) first. The following optional integration checks use local fixtures and fresh profiles. The browser test needs Node.js 22+ and a locally installed Edge, Chrome or Chromium. Set `SOLAS_BROWSER` to its executable if detection fails.

```powershell
npm install --no-save --no-package-lock --ignore-scripts playwright-core@1.66.1
node scripts/verify-userscripts-browser.mjs

# On a Windows desktop with WebView2 installed
cargo test --locked --features dev-client native_overlay_smoke -- --ignored
```

The browser checks exercise the generated bundle with intercepted requests. The hidden WebView2 test uses an in-memory test hostname and custom protocol, verifies startup before the first fixture script and checks that a disk import remains pending while a saved badge runs.
