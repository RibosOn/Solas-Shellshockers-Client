// ==UserScript==
// @name         Solas session badge
// @namespace    https://github.com/RibosOn/Solas-Shellshockers-Client/examples
// @version      1.0
// @description  A small badge with a run counter and a menu command.
// @match        https://shellshock.io/*
// @match        https://www.shellshock.io/*
// @run-at       document-end
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @grant        GM_addElement
// @grant        GM_registerMenuCommand
// @grant        GM_notification
// ==/UserScript==

const runs = GM_getValue("runs", 0) + 1;
GM_setValue("runs", runs);
GM_addStyle(`#custom-session-badge {
  position: fixed; bottom: 18px; left: 18px; border-radius: 8px;
  padding: 8px 12px; color: #c8faff; background: #102334;
  font: 600 13px system-ui; border: 1px solid #3d8092;
}`);
const badge = GM_addElement(document.body, "div", {
  id: "custom-session-badge", textContent: "Overlay ready · Run " + runs
});
GM_registerMenuCommand("Toggle badge", () => {
  badge.hidden = !badge.hidden;
  GM_notification(badge.hidden ? "Badge hidden" : "Badge visible");
});
