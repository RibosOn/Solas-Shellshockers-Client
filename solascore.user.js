// ==UserScript==
// @name         Solas Core
// @namespace    https://github.com/lanrad/solas-client
// @version      1.7.2
// @description  Solas Client core mod for Shell Shockers: Right-Shift GUI, Theme Studio & Uploader, built-in Tampermonkey userscript engine with Anti-Cheat, FPS/GPU/Audio optimizer, Lanrad Stats Mod v3.0, Crosshair Pro, Loadout Saver, Friends Chat, Motion Blur, Skin Visualizer, Item Organizer, and Fun Tools.
// @author       Lanrad
// @license      MIT
// @match        *://*.shellshock.io/*
// @match        *://*.algebra.best/*
// @match        *://*.algebra.vip/*
// @match        *://*.biologyclass.club/*
// @match        *://*.deadlyegg.com/*
// @match        *://*.deathegg.world/*
// @match        *://*.eggboy.club/*
// @match        *://*.eggboy.xyz/*
// @match        *://*.eggcombat.com/*
// @match        *://*.egg.dance/*
// @match        *://*.eggfacts.fun/*
// @match        *://*.egghead.institute/*
// @match        *://*.eggisthenewblack.com/*
// @match        *://*.eggsarecool.com/*
// @match        *://*.geometry.best/*
// @match        *://*.geometry.monster/*
// @match        *://*.geometry.pw/*
// @match        *://*.geometry.report/*
// @match        *://*.hardboiled.life/*
// @match        *://*.hardshell.life/*
// @match        *://*.humanorganising.org/*
// @match        *://*.mathactivity.xyz/*
// @match        *://*.mathactivity.club/*
// @match        *://*.mathdrills.info/*
// @match        *://*.mathdrills.life/*
// @match        *://*.mathfun.rocks/*
// @match        *://*.mathgames.world/*
// @match        *://*.math.international/*
// @match        *://*.mathlete.fun/*
// @match        *://*.mathlete.pro/*
// @match        *://*.overeasy.club/*
// @match        *://*.risenegg.com/*
// @match        *://*.scrambled.tech/*
// @match        *://*.scrambled.today/*
// @match        *://*.scrambled.us/*
// @match        *://*.scrambled.world/*
// @match        *://*.shellshockers.club/*
// @match        *://*.shellshockers.life/*
// @match        *://*.shellshockers.site/*
// @match        *://*.shellshockers.us/*
// @match        *://*.shellshockers.world/*
// @match        *://*.shellshockers.xyz/*
// @match        *://*.shellsocks.com/*
// @match        *://*.softboiled.club/*
// @match        *://*.urbanegger.com/*
// @match        *://*.violentegg.club/*
// @match        *://*.violentegg.fun/*
// @match        *://*.yolk.best/*
// @match        *://*.yolk.life/*
// @match        *://*.yolk.rocks/*
// @match        *://*.yolk.tech/*
// @match        *://*.yolk.quest/*
// @match        *://*.yolk.today/*
// @match        *://*.zygote.cafe/*
// @match        *://*.shellshockers.best/*
// @match        *://*.eggboy.me/*
// @match        *://*.algebra.monster/*
// @match        *://*.combateggs.com/*
// @match        *://*.deathegg.life/*
// @match        *://*.eggbattle.com/*
// @match        *://*.egggames.best/*
// @match        *://*.eggshock.com/*
// @match        *://*.eggshock.me/*
// @match        *://*.eggshock.net/*
// @match        *://*.eggshooter.best/*
// @match        *://*.eggshooter.com/*
// @match        *://*.eggwarfare.com/*
// @match        *://*.eggwars.io/*
// @match        *://*.scrambled.best/*
// @match        *://*.shellgame.me/*
// @match        *://*.shellplay.live/*
// @match        *://*.shellshock.guru/*
// @match        *://*.shellshockers.ca/*
// @match        *://*.shellshockers.today/*
// @match        *://*.shellshockers.website/*
// @match        *://*.shellshockers.wiki/*
// @match        *://*.yolk.monster/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAALcUlEQVR42u2be4xcdRXHP7/7mNfO7HuBtvQBpVQUYoAoVKJEBRFBSE3ECCSYCP6hIf5l1Ghi5GEMGh4xBhSIiJKg0cSoMQEUiGkbqCX4wAIVaJd22263233MzmPnPn7+ce5l7tzu7L0z2+6COMnkzuPeO+d3zvd8z+N3RgGaFXgowDCar7UGT6+MHCuigLfLw1p2jSux9po+uPUjYvWcBXuOwE92LL9FrJWC3EgRbr4YGj70ZuHZ/4gC/ucRED5cH45VwfHBdWF2/l3iAlEkmAb4wdFUb2MFmEbkzQqxdSccY0SUqTX4eokK8Px3Dqt3Gk6tJLbuy8E3LoOcLUg4UoYfPgMNV77vFgw6UGz49JeIqhCl566CL22BqgPFDGzbC4/tElQs9BuJCChk4LoLoJQF24DXJuCOJ5t+3LXvKejPCwmWMlDMLk0BIUqHe+ALFwnBDhfks8d2tZc1UQGehmMVcLyAuEx44DoYm4a7npbP0yBBEfimAhMYnYYvPi7XWgZMzLUSoSYdKkLLn7cKbtkCgwU4NAM1R+5dnl8iCRqBpXpzMFMXS33uAtgzDrd3gAQdKDPU1FQV/vDS0n0+tPxAAW66SIxVcyBvw1BB3GBJqXDOhg+dAaeW4JuXSdamgco87NoPB6bhe09JXI/fzAgYWWtY1Qdf+1hTG0rJM3wfcoIfZIa7x+H+7U0uIoaI0KfPWwVf+bAY6cK10PDESDvegF/sEqT+42D7hSYioO7A03sEAbddKVnbzDwUc/DZ8+HVcfj+nxe+1o+EINuAredG4BARKFyg1qKEUhaezMKPt7U3jwpWtKoXbrgQpmoia9YU35+swp92tyKwKxcIqzbPh1t+BaeV4FuXg23C5JxAOWoVFVjmtF5BjGmA48JQHxRXh5qJCRUqIECAbcL5Cu6+RgTImfDPg/DT55uIMBR4iMWPVmBuXoy0Yy88shMOlwN+SAiLVtpwVWlIvj6QhzuvgoItgvbmWgkzXIyp4Jr3iRCuC9kCDPTHFKBbf0j7weIMsBV8+hw5tdeGjAEPPNe8v+8FyDJhMC8KGeoRJDzxykkoh0MkZC344DpZmKFEMTtHYbgI375CoO64MFiCK7cEiPDA7IHS5sXxqP2AHwxoTMPsK3KqbcL+CfjL30WQvAUvjsFDO+V3379aOMg2JQLsHk+fsVqdJi7VBjz72sIKuvocEcJ1IJuH/oHwQqAIDCYoOUSQAVkDBnpBB0S6Abhys7hIbxb8wF2OlOGpV5e5IWIakbK2RzhhpA+uuFhQ4rtgFqB4TkR7JqieRbQbPzbAn5WXyoTGFEzvaRLqviPw/Mvw4iH42a6mPEm5/wmpBj2/GYZyNlz1XigVoX8oOKEB9AADsUX6CQqIvrfBGGoqLwMMlAQdhgEbFAwHJnzIb5/qntRy2FAi30wNtA2DDqgcsDGwuBvDWpLl/cgxqjAHlA3WJvDK4B6CegOma5Lzh9GH5VRAmP7WGgFxhb6uQA3EFkQH0G+DCGWBOShE6Xlyb6Xlta+776NZ3fb0hovw3U+K7595NthFUGeLv4aKSAX1+DFqeR37zAUzC8bZMDAlGePH83B/DnYdhId3tmaOJ0cBgTx5Gz6xWXy/NACqAPSfAMvrxb9XFqh+yPpgFGGthsFNUPe7Y3Wrmzo+9P3pmtxhyAHDDXzeSFiwjvl83OIkfB98ph3wXJh3RI56ozsusLr1/boT8f1QUNWF5XUXiKBVQYpmXtApF1gd+34P3PkpGO6DszaD3QPGZoHmcQrwY0ed4nOV8H2gcDMPubNgaFoyw8tzUgTtHIOH/5Y+LHaMgKwNl26Evl4o9YKR5Ptxq+gE1tcpzgujQgmyLlCA1QPQeybMNpaAAKWSEaA1zNbBzMCQK4xvRH1/MR+PJ0T+IohIOi9wOe1JrdFwYbYWhOUU6wl7EFbcvxfz/Xijo22So1NkfGmQsRgSYpyjIuU4pM8KrdCyvTm4Z6t0VtxoHA/q88NluPW3QjY6LF2DJ36AgHZxPMmyuk008Be5PnLOW7LopmEuOQO+fpkUb1Ek+L6s9XcvwYM7IgiwDbhovezZOV7zIq2lBB49liLG6hTsn8QBi32exC8Ru40Uhatm51vR6vnSK/z3eIwDNNJVyVnHK6BhwVxjgd0WndKn0yCg0+tDDvCb3BRtwTmecFV5AQXYRhDG4xyQteQZ9aUQARkzwdBpLJs2P0jy/RTxPmzeNLzjFZC1pRUPYIXkNlOH6x8Vf9e6lQOUkhuFZbCO8UDb+N0Nu6flCh35zTA71OLjANteh8vvD97H9gotA47MxRDg+fDyeLpaoPuNuw7OS4MA1f4npmowNdZhHmAk5AGe3+y6hCmxjpTBi/qyTunzOqEqTIgCOtKU1Uk61jEFLBY71SJb0B35Lh1EgTTltG7Kp1SL56bKBTruo9gmrOuHNf1w32egtwRrzgAjD/b6JSIgre8DTgXqEzA1A5PjsH0U7t0uHaJD5ZNYDToevD4J03WoVCSk+JVIR1eljN9JGWA7TgjDnwtuFRo1qNVlc/X1Y8vUEVLIxshbe38qwsgqRUaXNgNs5/uqiV+lJORZZjN8dzLQ0VVP0I8kHVp3Udd30iJrhwwdCX2Ro7Fcg5K2Cat74fR+uG8rlHrg9A1Sp2fXpsjpSVHtLaBcpwK1CZgqw9HDsONNuHsb1FwYn1vGrrDjw+iUkE61Knt5XjWwQJwL0uT6OuH8SPnr1pu+P1mBfdMs/5hcGHbykdRZmbIrVHlVure5dScoL1Dg1mDusMR7I9iXNA0h4W58f0kKUJEBZ19LZPCCRMT3wK+3Ib1Os0a/uVfoe2J1pSSV9X0p28PfVV3685JHcy0DTi3CugH40VZhY8+BXB42bAzSbBesHOTXpOgPRCxePhTMJSmYLcPeA/J1wRLfv+uvUHfhaHWZXEBFKq1oIjg2K9vT5aqQo9OQrWm32lSASmpwcLzFnXoQVRXU6zAb3M+3ZTjjwGzTCNEI1cn4Xvr5gKBzNFKER66XjRHLhH2TcPPjcpNTi+KPrg8bBuC+a4MJEQfyBdiwfmES9KN5vZZrynOwd7+8z9vw/H6445nA34F5Tyy/ZT384FrpZfTlZSzmtifSL8zqhPBMJVNXm0aaCtCRBsSBmdbrZiuymIYTIKIW6y8GcI8rwDdgvibXa8DNiMUXSnELGdh8imSmQwUZiLIMkdf1kpVgpbX8UB5+foP0DD0tkyGFjCw8Xk1qYKICN/46GJHx4cxBuOfqBRQQRUBAqrkMvDAG33mqmXnW3dbenmnIAn0tHWHXl1mhD6yF7V+FP+6G21MgwUqb9BSzsHFYEFB1hX0brjRK4rtGISKiFsuYMFNtVYCKKEBHFNBwxeKH55K71L6WJMjzwLBEzpEirBlrdrGiMqbmgOhO0KM3iuUHCmLlfAZGJ+Gmx8T3JuYWvkloPR0Q1WA+1jbQx7tZeN28K7CO9/EXcoG+HFx6Fty9Febqcn15Xoz0+3/JQGfXs8KWAesHpZVcc+SmNQfKdXhjcvEuURwR8VQ1Gk26nUivOdL6Pjgjx4YHGQt6MjK+M1JcXMZUY3KuLwvIWbB/Cm78pWjYVEHk0p3N8vsa3nMKPPR5uXfRhp1vwpd/E0FI2lAW9Cxf2A+X3Asf3QT3bpUdY8dPVqyVZje4Gmw9W4a0mkePySI6zaKibbSwsRJOi49ORSZGO20zaqlJKg04PCst/EpDOGDe7VIBoTBHK3DNg02Gd/1WjljKiM28KwrIGEJ8LLHhqhQ8t0+QEM4xVBuRIc5uEOBrITlO0t9bos8lN5y1hMv6iW6JxYXTb+P/DB0nrz4BecDJWvBb7XV9Yv8sqfU75G9ztin9RNtsLWh4t/xxcqoKjpZp8nJ95QyxIh5tGs1RexUkSuX5//97fNkf/wWP5Dyv0DkH3QAAAABJRU5ErkJggg==
// @grant        none
// @run-at       document-start
// ==/UserScript==
(function () {
"use strict";
if (typeof window !== "undefined" && window.top && window.self && window.self !== window.top) return;
const solasGameHosts = new Set(["shellshock.io","algebra.best","algebra.vip","biologyclass.club","deadlyegg.com","deathegg.world","eggboy.club","eggboy.xyz","eggcombat.com","egg.dance","eggfacts.fun","egghead.institute","eggisthenewblack.com","eggsarecool.com","geometry.best","geometry.monster","geometry.pw","geometry.report","hardboiled.life","hardshell.life","humanorganising.org","mathactivity.xyz","mathactivity.club","mathdrills.info","mathdrills.life","mathfun.rocks","mathgames.world","math.international","mathlete.fun","mathlete.pro","overeasy.club","risenegg.com","scrambled.tech","scrambled.today","scrambled.us","scrambled.world","shellshockers.club","shellshockers.life","shellshockers.site","shellshockers.us","shellshockers.world","shellshockers.xyz","shellsocks.com","softboiled.club","urbanegger.com","violentegg.club","violentegg.fun","yolk.best","yolk.life","yolk.rocks","yolk.tech","yolk.quest","yolk.today","zygote.cafe","shellshockers.best","eggboy.me","algebra.monster","combateggs.com","deathegg.life","eggbattle.com","egggames.best","eggshock.com","eggshock.me","eggshock.net","eggshooter.best","eggshooter.com","eggwarfare.com","eggwars.io","scrambled.best","shellgame.me","shellplay.live","shellshock.guru","shellshockers.ca","shellshockers.today","shellshockers.website","shellshockers.wiki","yolk.monster"]);
function solasGameURL(href) {
  let u; try { u = new URL(href); } catch (_) { return null; }
  if (u.protocol !== 'https:' || u.port || u.username || u.password) return null;
  return solasGameHosts.has(u.hostname.replace(/^www\./, '')) ? u : null;
}
if (!solasGameURL(location.href)) return;
const solasHost = typeof __solasNativeHost !== 'undefined' ? __solasNativeHost : window;
if (solasHost !== window) window.__SH_NATIVE_CLIENT__ = solasHost.info;
const solasUserscriptSample = "// ==UserScript==\n// @name         Solas session badge\n// @namespace    https://github.com/RibosOn/Solas-Shellshockers-Client/examples\n// @version      1.0\n// @description  A small badge with a run counter and a menu command.\n// @match        https://shellshock.io/*\n// @match        https://www.shellshock.io/*\n// @run-at       document-end\n// @noframes\n// @grant        GM_getValue\n// @grant        GM_setValue\n// @grant        GM_addStyle\n// @grant        GM_addElement\n// @grant        GM_registerMenuCommand\n// @grant        GM_notification\n// ==/UserScript==\n\nconst runs = GM_getValue(\"runs\", 0) + 1;\nGM_setValue(\"runs\", runs);\nGM_addStyle(`#custom-session-badge {\n  position: fixed; bottom: 18px; left: 18px; border-radius: 8px;\n  padding: 8px 12px; color: #c8faff; background: #102334;\n  font: 600 13px system-ui; border: 1px solid #3d8092;\n}`);\nconst badge = GM_addElement(document.body, \"div\", {\n  id: \"custom-session-badge\", textContent: \"Overlay ready · Run \" + runs\n});\nGM_registerMenuCommand(\"Toggle badge\", () => {\n  badge.hidden = !badge.hidden;\n  GM_notification(badge.hidden ? \"Badge hidden\" : \"Badge visible\");\n});\n";
const __SOLAS_SUN_ICON__ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAALcUlEQVR42u2be4xcdRXHP7/7mNfO7HuBtvQBpVQUYoAoVKJEBRFBSE3ECCSYCP6hIf5l1Ghi5GEMGh4xBhSIiJKg0cSoMQEUiGkbqCX4wAIVaJd22263233MzmPnPn7+ce5l7tzu7L0z2+6COMnkzuPeO+d3zvd8z+N3RgGaFXgowDCar7UGT6+MHCuigLfLw1p2jSux9po+uPUjYvWcBXuOwE92LL9FrJWC3EgRbr4YGj70ZuHZ/4gC/ucRED5cH45VwfHBdWF2/l3iAlEkmAb4wdFUb2MFmEbkzQqxdSccY0SUqTX4eokK8Px3Dqt3Gk6tJLbuy8E3LoOcLUg4UoYfPgMNV77vFgw6UGz49JeIqhCl566CL22BqgPFDGzbC4/tElQs9BuJCChk4LoLoJQF24DXJuCOJ5t+3LXvKejPCwmWMlDMLk0BIUqHe+ALFwnBDhfks8d2tZc1UQGehmMVcLyAuEx44DoYm4a7npbP0yBBEfimAhMYnYYvPi7XWgZMzLUSoSYdKkLLn7cKbtkCgwU4NAM1R+5dnl8iCRqBpXpzMFMXS33uAtgzDrd3gAQdKDPU1FQV/vDS0n0+tPxAAW66SIxVcyBvw1BB3GBJqXDOhg+dAaeW4JuXSdamgco87NoPB6bhe09JXI/fzAgYWWtY1Qdf+1hTG0rJM3wfcoIfZIa7x+H+7U0uIoaI0KfPWwVf+bAY6cK10PDESDvegF/sEqT+42D7hSYioO7A03sEAbddKVnbzDwUc/DZ8+HVcfj+nxe+1o+EINuAredG4BARKFyg1qKEUhaezMKPt7U3jwpWtKoXbrgQpmoia9YU35+swp92tyKwKxcIqzbPh1t+BaeV4FuXg23C5JxAOWoVFVjmtF5BjGmA48JQHxRXh5qJCRUqIECAbcL5Cu6+RgTImfDPg/DT55uIMBR4iMWPVmBuXoy0Yy88shMOlwN+SAiLVtpwVWlIvj6QhzuvgoItgvbmWgkzXIyp4Jr3iRCuC9kCDPTHFKBbf0j7weIMsBV8+hw5tdeGjAEPPNe8v+8FyDJhMC8KGeoRJDzxykkoh0MkZC344DpZmKFEMTtHYbgI375CoO64MFiCK7cEiPDA7IHS5sXxqP2AHwxoTMPsK3KqbcL+CfjL30WQvAUvjsFDO+V3379aOMg2JQLsHk+fsVqdJi7VBjz72sIKuvocEcJ1IJuH/oHwQqAIDCYoOUSQAVkDBnpBB0S6Abhys7hIbxb8wF2OlOGpV5e5IWIakbK2RzhhpA+uuFhQ4rtgFqB4TkR7JqieRbQbPzbAn5WXyoTGFEzvaRLqviPw/Mvw4iH42a6mPEm5/wmpBj2/GYZyNlz1XigVoX8oOKEB9AADsUX6CQqIvrfBGGoqLwMMlAQdhgEbFAwHJnzIb5/qntRy2FAi30wNtA2DDqgcsDGwuBvDWpLl/cgxqjAHlA3WJvDK4B6CegOma5Lzh9GH5VRAmP7WGgFxhb6uQA3EFkQH0G+DCGWBOShE6Xlyb6Xlta+776NZ3fb0hovw3U+K7595NthFUGeLv4aKSAX1+DFqeR37zAUzC8bZMDAlGePH83B/DnYdhId3tmaOJ0cBgTx5Gz6xWXy/NACqAPSfAMvrxb9XFqh+yPpgFGGthsFNUPe7Y3Wrmzo+9P3pmtxhyAHDDXzeSFiwjvl83OIkfB98ph3wXJh3RI56ozsusLr1/boT8f1QUNWF5XUXiKBVQYpmXtApF1gd+34P3PkpGO6DszaD3QPGZoHmcQrwY0ed4nOV8H2gcDMPubNgaFoyw8tzUgTtHIOH/5Y+LHaMgKwNl26Evl4o9YKR5Ptxq+gE1tcpzgujQgmyLlCA1QPQeybMNpaAAKWSEaA1zNbBzMCQK4xvRH1/MR+PJ0T+IohIOi9wOe1JrdFwYbYWhOUU6wl7EFbcvxfz/Xijo22So1NkfGmQsRgSYpyjIuU4pM8KrdCyvTm4Z6t0VtxoHA/q88NluPW3QjY6LF2DJ36AgHZxPMmyuk008Be5PnLOW7LopmEuOQO+fpkUb1Ek+L6s9XcvwYM7IgiwDbhovezZOV7zIq2lBB49liLG6hTsn8QBi32exC8Ru40Uhatm51vR6vnSK/z3eIwDNNJVyVnHK6BhwVxjgd0WndKn0yCg0+tDDvCb3BRtwTmecFV5AQXYRhDG4xyQteQZ9aUQARkzwdBpLJs2P0jy/RTxPmzeNLzjFZC1pRUPYIXkNlOH6x8Vf9e6lQOUkhuFZbCO8UDb+N0Nu6flCh35zTA71OLjANteh8vvD97H9gotA47MxRDg+fDyeLpaoPuNuw7OS4MA1f4npmowNdZhHmAk5AGe3+y6hCmxjpTBi/qyTunzOqEqTIgCOtKU1Uk61jEFLBY71SJb0B35Lh1EgTTltG7Kp1SL56bKBTruo9gmrOuHNf1w32egtwRrzgAjD/b6JSIgre8DTgXqEzA1A5PjsH0U7t0uHaJD5ZNYDToevD4J03WoVCSk+JVIR1eljN9JGWA7TgjDnwtuFRo1qNVlc/X1Y8vUEVLIxshbe38qwsgqRUaXNgNs5/uqiV+lJORZZjN8dzLQ0VVP0I8kHVp3Udd30iJrhwwdCX2Ro7Fcg5K2Cat74fR+uG8rlHrg9A1Sp2fXpsjpSVHtLaBcpwK1CZgqw9HDsONNuHsb1FwYn1vGrrDjw+iUkE61Knt5XjWwQJwL0uT6OuH8SPnr1pu+P1mBfdMs/5hcGHbykdRZmbIrVHlVure5dScoL1Dg1mDusMR7I9iXNA0h4W58f0kKUJEBZ19LZPCCRMT3wK+3Ib1Os0a/uVfoe2J1pSSV9X0p28PfVV3685JHcy0DTi3CugH40VZhY8+BXB42bAzSbBesHOTXpOgPRCxePhTMJSmYLcPeA/J1wRLfv+uvUHfhaHWZXEBFKq1oIjg2K9vT5aqQo9OQrWm32lSASmpwcLzFnXoQVRXU6zAb3M+3ZTjjwGzTCNEI1cn4Xvr5gKBzNFKER66XjRHLhH2TcPPjcpNTi+KPrg8bBuC+a4MJEQfyBdiwfmES9KN5vZZrynOwd7+8z9vw/H6445nA34F5Tyy/ZT384FrpZfTlZSzmtifSL8zqhPBMJVNXm0aaCtCRBsSBmdbrZiuymIYTIKIW6y8GcI8rwDdgvibXa8DNiMUXSnELGdh8imSmQwUZiLIMkdf1kpVgpbX8UB5+foP0DD0tkyGFjCw8Xk1qYKICN/46GJHx4cxBuOfqBRQQRUBAqrkMvDAG33mqmXnW3dbenmnIAn0tHWHXl1mhD6yF7V+FP+6G21MgwUqb9BSzsHFYEFB1hX0brjRK4rtGISKiFsuYMFNtVYCKKEBHFNBwxeKH55K71L6WJMjzwLBEzpEirBlrdrGiMqbmgOhO0KM3iuUHCmLlfAZGJ+Gmx8T3JuYWvkloPR0Q1WA+1jbQx7tZeN28K7CO9/EXcoG+HFx6Fty9Febqcn15Xoz0+3/JQGfXs8KWAesHpZVcc+SmNQfKdXhjcvEuURwR8VQ1Gk26nUivOdL6Pjgjx4YHGQt6MjK+M1JcXMZUY3KuLwvIWbB/Cm78pWjYVEHk0p3N8vsa3nMKPPR5uXfRhp1vwpd/E0FI2lAW9Cxf2A+X3Asf3QT3bpUdY8dPVqyVZje4Gmw9W4a0mkePySI6zaKibbSwsRJOi49ORSZGO20zaqlJKg04PCst/EpDOGDe7VIBoTBHK3DNg02Gd/1WjljKiM28KwrIGEJ8LLHhqhQ8t0+QEM4xVBuRIc5uEOBrITlO0t9bos8lN5y1hMv6iW6JxYXTb+P/DB0nrz4BecDJWvBb7XV9Yv8sqfU75G9ztin9RNtsLWh4t/xxcqoKjpZp8nJ95QyxIh5tGs1RexUkSuX5//97fNkf/wWP5Dyv0DkH3QAAAABJRU5ErkJggg==";

// ===== 01-engine-patches.js =====
// 01-engine-patches.js — Engine Backbone, Performance Optimizations & Rust/WASM Worker Bridge

const SH_CORE_VER = "1.7.2";
window.SH_VERSION = SH_CORE_VER;

window.__shCopyText = function (text) {
  const str = String(text ?? "");
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(str).catch(() => {
        window.__shCopyFallback(str);
      });
      return true;
    }
  } catch (_) {}
  return window.__shCopyFallback(str);
};

window.__shCopyFallback = function (str) {
  try {
    if (typeof document === "undefined" || !(document.body || document.documentElement)) return false;
    const ta = document.createElement("textarea");
    ta.value = String(str ?? "");
    ta.setAttribute("readonly", "readonly");
    ta.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0;pointer-events:none;";
    (document.body || document.documentElement).appendChild(ta);
    if (typeof ta.select === "function") ta.select();
    const ok = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
    ta.remove();
    return !!ok;
  } catch (_) {
    return false;
  }
};

const __shErrLog = (window.__shErrLog = window.__shErrLog || []);
const __shErrSeen = new Set();
window.__shErr = function (tag, err) {
  if (__shErrSeen.has(tag)) return;
  __shErrSeen.add(tag);
  if (__shErrLog.length < 60) {
    __shErrLog.push({
      tag: String(tag),
      msg: String((err && err.message) || err).slice(0, 180),
      at: Date.now()
    });
  }
  try {
    if (localStorage.getItem("sh-debug") === "1") {
      console.warn("[Solas Client] " + tag + ":", err);
    }
  } catch (_) {}
};

window.__shLSRead = function (key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch (_) {
    return fallback;
  }
};

window.__shLSWrite = function (key, value, tag) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (e) {
    window.__shErr(tag || ("ls." + key), e);
    return false;
  }
};

window.__shLSJson = function (key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (_) {
    return fallback;
  }
};

// Lightweight global toast system (queues early document-start toasts cleanly until body mounts)
(function initToast() {
  let stack = null;
  const earlyQueue = [];
  function ensureCss() {
    if (document.getElementById("sh-toast-css")) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    const s = document.createElement("style");
    s.id = "sh-toast-css";
    s.textContent = `
      #sh-toast-stack { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 2147483646; display: flex; flex-direction: column; align-items: center; gap: 7px; pointer-events: none; font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif; }
      .sh-toast { pointer-events: auto; cursor: pointer; max-width: min(500px, 92vw); padding: 9px 15px 9px 13px; border-radius: var(--solas-radius, 10px); border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.16)); border-left: 3px solid var(--solas-accent, #ededf0); background: var(--solas-bg, rgba(10, 11, 15, 0.94)); color: var(--solas-text, #ededf0); font-size: 12.5px; font-weight: 500; line-height: 1.42; text-align: left; white-space: pre-line; box-shadow: 0 16px 40px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.06); backdrop-filter: blur(var(--solas-blur, 14px)); animation: sh-toast-in 0.16s cubic-bezier(0.16, 1, 0.3, 1); transition: opacity 0.16s ease, transform 0.16s ease; }
      .sh-toast.ok { border-left-color: #34d399; }
      .sh-toast.err { border-color: rgba(248, 113, 113, 0.45); border-left-color: #f87171; background: rgba(24, 10, 13, 0.95); color: #fecaca; }
      .sh-toast.warn { border-color: rgba(251, 191, 36, 0.4); border-left-color: #fbbf24; }
      .sh-toast.out { opacity: 0; transform: translateY(-5px) scale(0.98); }
      @keyframes sh-toast-in { from { opacity: 0; transform: translateY(-10px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
    `;
    p.appendChild(s);
  }
  function showNow(msg, opts) {
    opts = opts || {};
    if (!document.body) return null;
    ensureCss();
    if (!stack || !stack.isConnected) {
      stack = document.createElement("div");
      stack.id = "sh-toast-stack";
      document.body.appendChild(stack);
    }
    const el = document.createElement("div");
    el.className = "sh-toast" + (opts.type ? " " + opts.type : "");
    el.textContent = String(msg || "");
    let gone = false;
    const close = () => {
      if (gone) return;
      gone = true;
      el.classList.add("out");
      setTimeout(() => el.remove(), 200);
    };
    el.addEventListener("click", close);
    stack.appendChild(el);
    while (stack.children.length > 4 && stack.firstElementChild) stack.firstElementChild.remove();
    setTimeout(close, opts.ms || (opts.type === "err" ? 6000 : 3000));
    return el;
  }
  window.__shToast = function (msg, opts) {
    if (!document.body) {
      if (earlyQueue.length < 8) earlyQueue.push([msg, opts]);
      return null;
    }
    return showNow(msg, opts);
  };
  if (typeof document !== "undefined" && !document.body && typeof document.addEventListener === "function") {
    document.addEventListener("DOMContentLoaded", () => {
      while (earlyQueue.length) {
        const item = earlyQueue.shift();
        showNow(item[0], item[1]);
      }
    }, { once: true });
  }
})();

// Shared engine & live game state
const __shDetectedTotalRamMb = (function () {
  const nat = window.__SH_NATIVE_CLIENT__ && Number(window.__SH_NATIVE_CLIENT__.totalRamMb);
  if (Number.isFinite(nat) && nat >= 512) return Math.min(131072, Math.max(1024, Math.round(nat)));
  const dm = typeof navigator !== "undefined" ? Number(navigator.deviceMemory) : 0;
  if (Number.isFinite(dm) && dm >= 1) return Math.min(131072, Math.max(1024, Math.round(dm * 1024)));
  return 8192;
})();
window.__shTotalRamMb = __shDetectedTotalRamMb;
const __shNativeRamLimitMb = (function () {
  const lim = window.__SH_NATIVE_CLIENT__ && Number(window.__SH_NATIVE_CLIENT__.ramLimitMb);
  return Number.isFinite(lim) && lim >= 300 ? Math.min(__shDetectedTotalRamMb, Math.round(lim)) : 0;
})();

window.__shPerfState = window.__shPerfState || {
  uncapFps: false,
  nativeUncapActive: !!(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.nativeUncapActive),
  isLaptop: !!(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.isLaptop),
  onBattery: !!(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.onBattery),
  batteryPct: Number(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.batteryPct) <= 100
    ? Number(window.__SH_NATIVE_CLIENT__.batteryPct)
    : 255,
  laptopLowLatency: true,
  laptopMenuCap: true,
  defaultFpsCap: 0,
  monitorHz: Math.round(Number(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.monitorHz) || 0),
  detectedHz: 0,
  targetFps: 0,
  menuFps: 0,
  disableAA: false,
  gpuHighPerf: true,
  fastMap: true,
  fastClear: true,
  audioOptimizer: true,
  renderScale: 1,
  renderScaleEnabled: true,
  renderScalePct: 0,
  ultrawideHud: true,
  adblock: true,
  bgGpuSaver: true,
  maxRamMb: __shNativeRamLimitMb >= 300 ? __shNativeRamLimitMb : Math.min(__shDetectedTotalRamMb, 2048),
  legacySounds: false,
  hideScopeLines: false,
  hideBulletSplats: false,
  hideExplosionFire: false,
  hideYolk: false,
  hideSplats: false,
  hideShellBurst: false,
  noBulletProjectiles: false,
  noParticles: false,
  driverVsyncBypassed: false,
  showMs: false,
  hideFps: false,
  motionBlur: false
};
window.__shSkinVisualizer = false;

// Live browser/WebView2 battery observer for laptops (keeps AC/battery state synced mid-session)
(function observeLaptopBattery() {
  if (typeof navigator === "undefined" || typeof navigator.getBattery !== "function") return;
  try {
    navigator.getBattery().then((bat) => {
      if (!bat) return;
      const sync = () => {
        const S = window.__shPerfState;
        const pct = Math.round((Number(bat.level) || 0) * 100);
        const likelyLaptop = !bat.charging || pct < 100 || (Number.isFinite(bat.dischargingTime) && bat.dischargingTime > 0 && bat.dischargingTime < Infinity);
        if (likelyLaptop) S.isLaptop = true;
        S.onBattery = !bat.charging;
        if (pct >= 0 && pct <= 100) S.batteryPct = pct;
        window.__shSyncRustWorker && window.__shSyncRustWorker();
      };
      sync();
      if (typeof bat.addEventListener === "function") {
        bat.addEventListener("chargingchange", sync);
        bat.addEventListener("levelchange", sync);
      }
    }).catch(() => {});
  } catch (_) {}
})();

// Solas Loading Splash + Required Attribution
(function initBootSplash() {
  if (typeof document === "undefined" || !document.documentElement) return;
  if (document.getElementById("solas-boot-splash")) return;

  const splash = document.createElement("div");
  splash.id = "solas-boot-splash";
  splash.style.cssText = [
    "position:fixed", "inset:0", "z-index:2147483647",
    "background:radial-gradient(circle at 50% 34%, rgba(56,189,248,0.16) 0%, #090d16 55%, #05070c 100%)", "color:#f1f5f9",
    "display:flex", "flex-direction:column", "align-items:center", "justify-content:center",
    "gap:14px", "padding:24px", "box-sizing:border-box",
    "font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",
    "transition:opacity 0.28s cubic-bezier(0.16,1,0.3,1)", "opacity:1", "pointer-events:auto"
  ].join(";");

  const solasEmblem = `<svg width="56" height="56" viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="21" stroke="rgba(56,189,248,0.28)" stroke-width="1.5"/><path d="M29.8 11.4A13.6 13.6 0 1 0 36.6 31.2A10.8 10.8 0 1 1 29.8 11.4Z" fill="#38bdf8"/><path d="M31.5 14.5L32.8 18.2L36.5 19.5L32.8 20.8L31.5 24.5L30.2 20.8L26.5 19.5L30.2 18.2L31.5 14.5Z" fill="#e0f2fe"/></svg>`;
  splash.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:30px 40px;border-radius:18px;background:rgba(12,16,26,0.78);border:1px solid rgba(148,163,184,0.16);box-shadow:0 32px 90px rgba(0,0,0,0.75),0 0 40px rgba(56,189,248,0.10),inset 0 1px 0 rgba(255,255,255,0.08);backdrop-filter:blur(20px);">
      <div style="width:68px;height:68px;border-radius:16px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%, rgba(56,189,248,0.22), rgba(15,23,42,0.85));border:1px solid rgba(56,189,248,0.38);box-shadow:0 12px 32px rgba(56,189,248,0.18);">${solasEmblem}</div>
      <div style="display:flex;align-items:center;gap:9px;">
        <span style="font-size:20px;font-weight:800;letter-spacing:0.28em;text-transform:uppercase;color:#f8fafc;">SOLAS CLIENT</span>
        <span style="font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(56,189,248,0.16);border:1px solid rgba(56,189,248,0.40);color:#7dd3fc;font-family:'JetBrains Mono',Consolas,monospace;">v${SH_CORE_VER}</span>
      </div>
      <div id="solas-splash-stage" style="font-size:11.5px;color:#94a3b8;font-family:'JetBrains Mono',Consolas,monospace;">Initializing Rust/WASM Engine, Laptop Frame Pacer &amp; Solas UI...</div>
      <div style="width:min(310px,74vw);height:5px;border-radius:999px;background:rgba(255,255,255,0.08);overflow:hidden;">
        <div id="solas-splash-bar" style="width:36%;height:100%;border-radius:999px;background:linear-gradient(90deg,#0284c7,#38bdf8,#bae6fd);transition:width 0.35s cubic-bezier(0.16,1,0.3,1);"></div>
      </div>
    </div>
    <div style="position:fixed;bottom:20px;left:16px;right:16px;text-align:center;font-size:11.5px;color:#8e95a5;letter-spacing:0.01em;">
      *Not associated with BWD, made by @drag_los on discord.
    </div>
  `;
  (document.body || document.documentElement).appendChild(splash);

  const startedAt = Date.now();
  let dismissed = false;
  function dismiss() {
    if (dismissed) return;
    const elapsed = Date.now() - startedAt;
    if (elapsed < 950) {
      setTimeout(dismiss, 950 - elapsed);
      return;
    }
    dismissed = true;
    const bar = splash.querySelector ? splash.querySelector("#solas-splash-bar") : null;
    if (bar && bar.style) bar.style.width = "100%";
    splash.style.pointerEvents = "none";
    splash.style.opacity = "0";
    setTimeout(() => { try { splash.remove(); } catch (_) {} }, 300);
  }

  setTimeout(() => {
    const st = splash.querySelector ? splash.querySelector("#solas-splash-stage") : null;
    const bar = splash.querySelector ? splash.querySelector("#solas-splash-bar") : null;
    if (st) st.textContent = "Launching Shell Shockers...";
    if (bar && bar.style) bar.style.width = "82%";
  }, 420);

  if (document.readyState === "complete") {
    setTimeout(dismiss, 1000);
  } else {
    window.addEventListener("load", () => setTimeout(dismiss, 220), { once: true });
    setTimeout(dismiss, 3600);
  }
})();

// Hydrate early boot flags from persisted config before canvas / RAF setup
(function hydrateEarlyPerfFlags() {
  try {
    const raw = localStorage.getItem("sh-mods-config-v1");
    const cfg = raw ? JSON.parse(raw) : null;
    if (localStorage.getItem("solas-fps-monitor-hz-v3") !== "1") {
      localStorage.setItem("solas-fps-monitor-hz-v3", "1");
      if (cfg && cfg.mods && cfg.mods["uncap-fps"]) {
        cfg.mods["uncap-fps"].enabled = false;
        if (cfg.mods["uncap-fps"].values && Number(cfg.mods["uncap-fps"].values.defaultFpsCap) === 60) {
          cfg.mods["uncap-fps"].values.defaultFpsCap = 0;
        }
        localStorage.setItem("sh-mods-config-v1", JSON.stringify(cfg));
      }
    }
    if (!cfg || !cfg.mods) return;
    const m = cfg.mods;
    const S = window.__shPerfState;
    if (m["uncap-fps"]) {
      S.uncapFps = !!m["uncap-fps"].enabled;
      if (m["uncap-fps"].values) {
        S.defaultFpsCap = Math.max(0, Math.min(360, Number(m["uncap-fps"].values.defaultFpsCap) || 0));
        S.targetFps = Number(m["uncap-fps"].values.targetFps) || 0;
        S.menuFps = Number(m["uncap-fps"].values.menuFps) || 0;
        S.laptopLowLatency = m["uncap-fps"].values.laptopLowLatency !== false;
        S.laptopMenuCap = m["uncap-fps"].values.laptopMenuCap !== false;
      }
    }
    if (m["builtin-adblock"]) S.adblock = m["builtin-adblock"].enabled !== false;
    if (m["ram-optimizer"]) {
      S.bgGpuSaver = m["ram-optimizer"].enabled !== false;
      if (m["ram-optimizer"].values && Number(m["ram-optimizer"].values.maxRamMb) >= 300) {
        S.maxRamMb = Math.max(300, Math.min(__shDetectedTotalRamMb, Math.round(Number(m["ram-optimizer"].values.maxRamMb))));
      }
    }
    if (m["disable-aa"]) S.disableAA = !!m["disable-aa"].enabled;
    if (m["gpu-high-perf"]) S.gpuHighPerf = m["gpu-high-perf"].enabled !== false;
    if (m["fast-map-drawing"]) S.fastMap = m["fast-map-drawing"].enabled !== false;
    if (m["fast-screen-clearing"]) S.fastClear = m["fast-screen-clearing"].enabled !== false;
    if (m["audio-optimizer"]) S.audioOptimizer = m["audio-optimizer"].enabled !== false;
    if (m["render-scale"]) {
      S.renderScaleEnabled = m["render-scale"].enabled !== false;
      if (m["render-scale"].values) {
        S.renderScalePct = Number(m["render-scale"].values.scalePct) || 0;
        S.ultrawideHud = m["render-scale"].values.ultrawideHud !== false;
        if (m["render-scale"].values.scale) S.renderScale = Number(m["render-scale"].values.scale) || 1;
      }
    }
    if (m["legacy-sounds"]) S.legacySounds = !!m["legacy-sounds"].enabled;
    if (m["hide-scope-lines"]) S.hideScopeLines = !!m["hide-scope-lines"].enabled;
    if (m["hide-bullet-splats"]) S.hideBulletSplats = !!m["hide-bullet-splats"].enabled;
    if (m["hide-explosion-fire"]) S.hideExplosionFire = !!m["hide-explosion-fire"].enabled;
    if (m["hide-yolk-burst"]) S.hideYolk = !!m["hide-yolk-burst"].enabled;
    if (m["hide-damage-splats"]) S.hideSplats = !!m["hide-damage-splats"].enabled;
    if (m["hide-shell-burst"]) S.hideShellBurst = !!m["hide-shell-burst"].enabled;
    if (m["hide-bullets"]) S.noBulletProjectiles = !!m["hide-bullets"].enabled;
    if (m["disable-particles"]) S.noParticles = !!m["disable-particles"].enabled;
    if (m["motion-blur"]) S.motionBlur = !!m["motion-blur"].enabled;
    if (m["skin-visualizer"]) window.__shSkinVisualizer = !!m["skin-visualizer"].enabled;
    window.__shHideBulletSplats = !!(S.hideBulletSplats || S.noParticles);
  } catch (e) {
    window.__shErr("boot.hydrate", e);
  }
})();

// 0. Built-In In-Game AdBlocker (network + DOM + CSS layout cleanup)
(function installBuiltInAdBlock() {
  const AD_HOST_RE = /(?:^|[./])(adinplay\.com|googlesyndication\.com|doubleclick\.net|googleadservices\.com|imasdk\.googleapis\.com|googletagservices\.com|cpmstar\.com|rubiconproject\.com|pubmatic\.com|openx\.net|criteo\.com|criteo\.net|amazon-adsystem\.com|taboola\.com|outbrain\.com|moatads\.com|scorecardresearch\.com|quantserve\.com|adsafeprotected\.com|casalemedia\.com|3lift\.com|bidswitch\.net|smartadserver\.com)(?:[/:?#]|$)/i;

  function isBlockedAdUrl(url) {
    if (!url || !window.__shPerfState.adblock) return false;
    return AD_HOST_RE.test(String(url));
  }
  window.__shIsBlockedAdUrl = isBlockedAdUrl;

  if (typeof window.fetch === "function" && !window.fetch.__shAdWrapped) {
    const origFetch = window.fetch.bind(window);
    const wrappedFetch = function (input, init) {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      if (isBlockedAdUrl(url)) {
        if (typeof Response === "function") return Promise.resolve(new Response("", { status: 204 }));
        return Promise.resolve({ ok: false, status: 204, text: () => Promise.resolve(""), json: () => Promise.resolve({}) });
      }
      return origFetch(input, init);
    };
    wrappedFetch.__shAdWrapped = true;
    window.fetch = wrappedFetch;
  }

  if (typeof XMLHttpRequest !== "undefined" && XMLHttpRequest.prototype && !XMLHttpRequest.prototype.open.__shAdWrapped) {
    const origOpen = XMLHttpRequest.prototype.open;
    const origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url) {
      this.__shAdBlocked = isBlockedAdUrl(url);
      return origOpen.apply(this, arguments);
    };
    XMLHttpRequest.prototype.open.__shAdWrapped = true;
    XMLHttpRequest.prototype.send = function () {
      if (this.__shAdBlocked) return;
      return origSend.apply(this, arguments);
    };
  }

  if (!window.aiptag) {
    const cmd = [];
    cmd.display = [];
    cmd.player = [];
    window.aiptag = { cmd, subid: "" };
  } else {
    if (!Array.isArray(window.aiptag.cmd)) {
      const cmd = [];
      cmd.display = (window.aiptag.cmd && window.aiptag.cmd.display) || [];
      cmd.player = (window.aiptag.cmd && window.aiptag.cmd.player) || [];
      window.aiptag.cmd = cmd;
    }
    if (!window.aiptag.cmd.display) window.aiptag.cmd.display = [];
    if (!window.aiptag.cmd.player) window.aiptag.cmd.player = [];
  }

  window.__shApplyAdBlock = function (on) {
    window.__shPerfState.adblock = !!on;
    if (typeof document === "undefined") return;
    let cssEl = document.getElementById("solas-adblock-css");
    if (window.__shPerfState.adblock) {
      if (!cssEl) {
        const p = document.head || document.documentElement;
        if (p) {
          cssEl = document.createElement("style");
          cssEl.id = "solas-adblock-css";
          cssEl.textContent = `
            #respawn-ad-one,
            #respawn-ad-two,
            #respawn-ad-three,
            #shellshock-io_respawn_three,
            #shellshock-io_728x90_HP_wrap,
            #shellshock-io_728x90_HP,
            #shellshockers_respawn_banner-new,
            #shellshockers_respawn_banner-new_ad,
            #shellshockers_respawn_banner_2_ad,
            #shellshockers_respawn_banner_spinner,
            #ShellShockers_LoadingScreen_HouseAds,
            #videoAdContainer,
            #preroll,
            #aipPreroll,
            #big-house-ad,
            #house-ad,
            .display-ad-header,
            .display-ad-container,
            .house-ad-wrapper,
            [id^="div-gpt-ad"],
            [id^="adinplay"],
            [id^="shellshock-io_"] {
              display: none !important;
              visibility: hidden !important;
              width: 0 !important;
              height: 0 !important;
              pointer-events: none !important;
            }
            #pausePopupWrap #respawn-group {
              grid-template-columns: auto !important;
              min-width: 0 !important;
            }
            #respawn-menu > .display-grid > .player-challenges-aside {
              align-self: start;
            }
          `;
          p.appendChild(cssEl);
        }
      }
      try {
        document.querySelectorAll("iframe[src], script[src]").forEach((el) => {
          const s = el.getAttribute("src") || el.src;
          if (s && isBlockedAdUrl(s)) el.remove();
        });
      } catch (_) {}
    } else if (cssEl) {
      cssEl.remove();
    }
  };

  if (document.head || document.documentElement) window.__shApplyAdBlock(window.__shPerfState.adblock);
  else document.addEventListener("DOMContentLoaded", () => window.__shApplyAdBlock(window.__shPerfState.adblock), { once: true });
})();

// 0b. Universal Smart Resolution / DPI Scaler for 3D Canvas & Ultrawide HUD
const NATIVE_DPR = Number(window.devicePixelRatio) || 1;
window.__shNativeDpr = NATIVE_DPR;

function computeEffectiveGameDpr() {
  const S = window.__shPerfState;
  const native = Number(window.__shNativeDpr) || 1;
  if (!S.renderScaleEnabled) return native;
  const pct = Number(S.renderScalePct) || 0;
  if (pct > 0) {
    const clampedPct = Math.max(50, Math.min(100, pct));
    return Math.max(0.45, +(native * (clampedPct / 100)).toFixed(3));
  }
  const vw = Number(window.innerWidth) || 1920;
  const maxDpr = vw >= 2500 ? 1.0 : 1.15;
  return Math.min(native, maxDpr);
}
window.__shEffectiveGameDpr = computeEffectiveGameDpr;

try {
  Object.defineProperty(window, "devicePixelRatio", {
    configurable: true,
    enumerable: true,
    get() { return computeEffectiveGameDpr(); }
  });
} catch (_) {}

// 1. WebGL & OffscreenCanvas High-Performance + Anti-Aliasing Hook
(function hookWebGLContexts() {
  function wrapGetContext(proto) {
    if (!proto || !proto.getContext || proto.getContext.__shWrapped) return;
    const orig = proto.getContext;
    const wrapped = function (type, attrs) {
      if (typeof type === "string" && type.indexOf("webgl") >= 0) {
        const next = Object.assign({}, attrs || {});
        if (window.__shPerfState.gpuHighPerf) {
          next.powerPreference = "high-performance";
        }
        if (window.__shPerfState.disableAA) {
          next.antialias = false;
        }
        if (window.__shPerfState.motionBlur) {
          next.preserveDrawingBuffer = true;
        }
        return orig.call(this, type, next);
      }
      return orig.apply(this, arguments);
    };
    wrapped.__shWrapped = true;
    proto.getContext = wrapped;
  }
  if (typeof HTMLCanvasElement !== "undefined") wrapGetContext(HTMLCanvasElement.prototype);
  if (typeof OffscreenCanvas !== "undefined") wrapGetContext(OffscreenCanvas.prototype);
})();

window.__shSetMonitorHz = function (hz) {
  const n = Math.round(Number(hz) || 0);
  if (n >= 30 && n <= 1000) {
    window.__shPerfState.monitorHz = n;
    window.__shSyncRustWorker && window.__shSyncRustWorker();
  }
};

window.__shEffectiveMonitorHz = function () {
  const S = window.__shPerfState;
  return S.monitorHz >= 30 ? S.monitorHz : (S.detectedHz >= 30 ? S.detectedHz : 0);
};

// 2. Precision Uncap FPS & Monitor-Hz Frame Pacer (installed before shellshock.js caches requestAnimationFrame)
(function installFramePacer() {
  const nativeRAF = window.requestAnimationFrame.bind(window);
  const nativeCAF = window.cancelAnimationFrame.bind(window);
  window.__shNativeRAF = { request: nativeRAF, cancel: nativeCAF };

  let nextId = 1000000;
  const pending = new Map();
  const hiddenTimers = new Set();
  let rafScheduled = false;
  let nextCappedFrameAt = 0;

  const COMMON_HZ = [60, 75, 90, 100, 120, 144, 165, 180, 200, 240, 280, 300, 360, 480, 540];
  let lastVsyncTick = 0;
  const vsyncDts = [];
  let driverVsyncBypassed = false;

  // Lightweight zero-GC circular frametime ring for FPS Graph & Laptop Thermal diagnostics
  const FRAME_RING_LEN = 120;
  const frameRing = typeof Float32Array === "function" ? new Float32Array(FRAME_RING_LEN) : new Array(FRAME_RING_LEN).fill(0);
  let frameRingIdx = 0;
  let frameRingCount = 0;
  window.__shFrameMetrics = {
    ring: frameRing,
    len: FRAME_RING_LEN,
    getIndex: () => frameRingIdx,
    getCount: () => frameRingCount,
    getStats() {
      const n = frameRingCount;
      if (n < 2) return { fps: 0, onePctLow: 0, avgMs: 0, p99Ms: 0 };
      let sum = 0;
      const arr = new Array(n);
      for (let i = 0; i < n; i++) {
        const v = frameRing[i];
        arr[i] = v;
        sum += v;
      }
      arr.sort((a, b) => a - b);
      const avgMs = sum / n;
      const p99Ms = arr[Math.min(n - 1, Math.floor(n * 0.99))] || avgMs;
      return {
        fps: avgMs > 0 ? 1000 / avgMs : 0,
        onePctLow: p99Ms > 0 ? 1000 / p99Ms : 0,
        avgMs,
        p99Ms
      };
    }
  };

  function recordVSyncTick(ts) {
    if (document.hidden || typeof ts !== "number" || ts <= 0) {
      lastVsyncTick = 0;
      return;
    }
    if (lastVsyncTick > 0) {
      const dt = ts - lastVsyncTick;
      if (dt < 1.5) return; // same frame batch
      if (dt <= 200) {
        frameRing[frameRingIdx] = dt;
        frameRingIdx = (frameRingIdx + 1) % FRAME_RING_LEN;
        if (frameRingCount < FRAME_RING_LEN) frameRingCount++;
      }
      if (dt <= 60) {
        vsyncDts.push(dt);
        if (vsyncDts.length > 24) vsyncDts.shift();
        if (vsyncDts.length >= 12) {
          const sorted = vsyncDts.slice().sort((a, b) => a - b);
          const median = sorted[sorted.length >> 1];
          if (median > 0) {
            const rawHz = 1000 / median;
            let snapped = Math.round(rawHz);
            for (let i = 0; i < COMMON_HZ.length; i++) {
              if (Math.abs(rawHz - COMMON_HZ[i]) / COMMON_HZ[i] <= 0.05) {
                snapped = COMMON_HZ[i];
                break;
              }
            }
            const S = window.__shPerfState;
            const prevBypass = driverVsyncBypassed;
            const prevHz = S.detectedHz;
            S.detectedHz = snapped;
            driverVsyncBypassed = S.monitorHz >= 30 && rawHz > S.monitorHz * 1.15;
            S.driverVsyncBypassed = driverVsyncBypassed;
            if ((driverVsyncBypassed !== prevBypass || snapped !== prevHz) && window.__shSyncRustWorker) {
              window.__shSyncRustWorker();
            }
          }
        }
      }
    }
    lastVsyncTick = ts;
  }

  function activeCappedLimit() {
    const S = window.__shPerfState;
    const manual = Math.max(0, Math.min(360, Number(S.defaultFpsCap) || 0));
    if (manual >= 30) return manual;
    if (driverVsyncBypassed && S.monitorHz >= 30) return S.monitorHz;
    return 0; // 0 = pure 1:1 hardware VSync (matches 60Hz, 144Hz, 240Hz, 360Hz, etc.)
  }

  function flushPending(now) {
    const batch = Array.from(pending.entries());
    pending.clear();
    for (let i = 0; i < batch.length; i++) {
      const fn = batch[i][1];
      if (typeof fn === "function") {
        try {
          fn(now);
        } catch (e) {
          console.error("[Shell Helper] Frame callback error:", e);
        }
      }
    }
  }

  function scheduleCappedNativePump() {
    if (rafScheduled || !pending.size) return;
    rafScheduled = true;
    nativeRAF((rafNow) => {
      rafScheduled = false;
      if (!pending.size) return;
      const now = typeof rafNow === "number" && rafNow > 0 ? rafNow : performance.now();
      recordVSyncTick(now);
      if (window.__shPerfState.uncapFps) {
        nextCappedFrameAt = 0;
        flushPending(now);
        return;
      }
      const limit = activeCappedLimit();
      if (limit > 0) {
        const interval = 1000 / limit;
        const jitter = Math.min(1.6, interval * 0.22);
        if (nextCappedFrameAt <= 0 || (now - nextCappedFrameAt) > interval * 2) {
          nextCappedFrameAt = now + interval;
        } else if (now + jitter < nextCappedFrameAt) {
          scheduleCappedNativePump();
          return;
        } else {
          nextCappedFrameAt += interval;
        }
      }
      flushPending(now);
    });
  }

  window.requestAnimationFrame = function (cb) {
    if (document.hidden && window.__shPerfState.bgGpuSaver !== false) {
      const tid = setTimeout(() => {
        hiddenTimers.delete(tid);
        if (typeof cb === "function") cb(performance.now());
      }, 500);
      hiddenTimers.add(tid);
      return tid;
    }
    if (window.__shPerfState.uncapFps || activeCappedLimit() === 0) {
      return nativeRAF((ts) => {
        recordVSyncTick(ts);
        if (typeof cb === "function") cb(ts);
      });
    }
    const id = nextId++;
    pending.set(id, cb);
    scheduleCappedNativePump();
    return id;
  };

  window.cancelAnimationFrame = function (id) {
    if (hiddenTimers.has(id)) {
      hiddenTimers.delete(id);
      clearTimeout(id);
      return;
    }
    if (pending.has(id)) {
      pending.delete(id);
      return;
    }
    return nativeCAF(id);
  };
})();

// 3. Engine Detection & Poll Scheduler
window.__shEngine = "rust";
window.__shRustGame = function () {
  return true;
};

window.__shPoll = (function () {
  const jobs = new Map();
  let timer = null;
  function gate() {
    return document.hidden ? 0 : document.pointerLockElement ? 1 : 2;
  }
  function runnable(job, g) {
    return g === 2 || (g === 1 && job.inMatch);
  }
  function stop() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  }
  function run() {
    timer = null;
    const now = performance.now();
    const g = gate();
    jobs.forEach((job, fn) => {
      if (job.due > now + 1 || !runnable(job, g)) return;
      job.due = (Math.round(now / job.period) + 1) * job.period;
      try {
        fn();
      } catch (e) {
        window.__shErr("poll.task", e);
      }
    });
    schedule();
  }
  function schedule() {
    stop();
    let due = Infinity;
    const g = gate();
    jobs.forEach((job) => {
      if (job.due < due && runnable(job, g)) due = job.due;
    });
    if (due !== Infinity) {
      timer = setTimeout(run, Math.max(0, Math.ceil(due - performance.now())));
    }
  }
  function reconcile() {
    jobs.forEach((job) => { job.due = 0; });
    schedule();
  }
  document.addEventListener("visibilitychange", reconcile);
  document.addEventListener("pointerlockchange", reconcile);
  window.addEventListener("pageshow", reconcile);
  window.addEventListener("pagehide", stop);

  function register(fn, period, opts) {
    if (!jobs.has(fn)) {
      jobs.set(fn, { period: Math.max(100, period || 1200), due: 0, inMatch: !!(opts && opts.inMatch) });
    }
    schedule();
    return () => { jobs.delete(fn); schedule(); };
  }
  register.reconcile = reconcile;
  return register;
})();

// 4. Async /js/shellshock.js Patcher (Zero Cheats — Only Fair-Play HUD/Stats/VFX Hooks)
window.__shPatches = (function () {
  const patches = [];
  const originals = new WeakMap();
  const nodeText = typeof Node !== "undefined" ? Object.getOwnPropertyDescriptor(Node.prototype, "textContent") : null;
  const nativeAppend = typeof HTMLElement !== "undefined" ? HTMLElement.prototype.appendChild : null;
  const GAME_URL = /\/js\/shellshock\.js(?:[?#]|$)/;
  let gameSeen = false;

  function looksLikeGame(src) {
    return !!src && src.length > 100000 && src.startsWith("(()=>{");
  }

  function runPatches(src) {
    const orig = src;
    const applied = [];
    const missed = [];
    const skipped = [];
    const t0 = performance.now();
    window.__shEngine = "rust";

    for (let i = 0; i < patches.length; i++) {
      try {
        const out = patches[i].fn(src);
        if (out === null) skipped.push(patches[i].name);
        else if (typeof out === "string" && out !== src) {
          src = out;
          applied.push(patches[i].name);
        } else missed.push(patches[i].name);
      } catch (e) {
        missed.push(patches[i].name + " (error)");
        window.__shErr("patch." + patches[i].name, e);
      }
    }
    window.__shPatchReport = {
      applied,
      missed,
      skipped,
      engine: window.__shEngine,
      ms: +(performance.now() - t0).toFixed(1),
      len: orig.length
    };
    return src;
  }

  function holdGameScript(parent, node, url) {
    const put = () => {
      if (originals.has(node) && typeof HTMLElement !== "undefined" && HTMLElement.prototype && typeof HTMLElement.prototype.appendChild === "function") {
        return HTMLElement.prototype.appendChild.call(parent, node);
      }
      return nativeAppend.call(parent, node);
    };
    const fallback = () => {
      originals.delete(node);
      if (!node.hasAttribute("src")) {
        nodeText.set.call(node, "");
        node.setAttribute("src", url);
      }
      nativeAppend.call(parent, node);
    };
    fetch(url, { credentials: "same-origin" })
      .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then((src) => {
        if (!looksLikeGame(src)) return fallback();
        const out = runPatches(src);
        originals.set(node, src);
        node.removeAttribute("src");
        nodeText.set.call(node, out);
        put();
        setTimeout(() => node.dispatchEvent(new Event("load")), 0);
      })
      .catch(() => { if (!node.isConnected) fallback(); });
  }

  if (nativeAppend && nodeText) {
    HTMLElement.prototype.appendChild = function (node) {
      if (node && (node.tagName === "SCRIPT" || node.tagName === "IFRAME") && node.src && window.__shIsBlockedAdUrl && window.__shIsBlockedAdUrl(node.src)) {
        try { node.removeAttribute && node.removeAttribute("src"); } catch (_) {}
        return node;
      }
      if (node && node.tagName === "SCRIPT" && node.src && !gameSeen && patches.length && !originals.has(node) && GAME_URL.test(String(node.src))) {
        gameSeen = true;
        holdGameScript(this, node, String(node.src));
        return node;
      }
      if (node && node.tagName === "SCRIPT" && !node.src && !originals.has(node) && !gameSeen) {
        const src = nodeText.get.call(node);
        if (looksLikeGame(src)) {
          gameSeen = true;
          const out = runPatches(src);
          originals.set(node, src);
          if (out !== src) nodeText.set.call(node, out);
        }
      }
      return nativeAppend.call(this, node);
    };
    const scriptText = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, "textContent") || nodeText;
    Object.defineProperty(HTMLScriptElement.prototype, "textContent", {
      get() { const o = originals.get(this); return o !== undefined ? o : scriptText.get.call(this); },
      set: scriptText.set,
      configurable: true,
      enumerable: true
    });
  }

  return {
    add(name, fn) {
      patches.push({ name, fn });
    },
    apply: runPatches
  };
})();

// Live state & event buses consumed by Lanrad Stats, Crosshair Pro, and Comic Popups
window.__shState = {
  players: [],
  myPlayerIdx: null,
  myName: "",
  gunClass: "",
  weaponName: "",
  scoped: false,
  inPlay: false,
  mapName: "",
  serverUrl: "",
  liveFps: 0,
  lastFpsAt: 0,
  killListeners: new Set(),
  weaponListeners: new Set()
};

window.__shOnKillEvent = function (fn) {
  window.__shState.killListeners.add(fn);
  return () => window.__shState.killListeners.delete(fn);
};

window.__shOnWeaponChange = function (fn) {
  window.__shState.weaponListeners.add(fn);
  return () => window.__shState.weaponListeners.delete(fn);
};

window.__shKill = function (killer, victim, weaponName) {
  window.__shState.killListeners.forEach((fn) => {
    try { fn(killer, victim, weaponName); } catch (e) { window.__shErr("kill.listener", e); }
  });
};

// Fair-play shellshock.js patches (Rust/WASM engine)
(function registerGamePatches() {
  const W = window.__shPatches;
  const once = (s, t) => { const a = s.indexOf(t); return a >= 0 && s.indexOf(t, a + t.length) < 0 ? a : -1; };
  const put = (s, at, t) => s.slice(0, at) + t + s.slice(at);

  window.__shFormatFps = function (val) {
    const rawNum = parseFloat(val);
    if (rawNum > 0 && rawNum < 5000) {
      window.__shState.liveFps = rawNum;
      window.__shState.lastFpsAt = Date.now();
    }
    const S = window.__shPerfState;
    if (S.hideFps) return "";
    if (S.showMs && rawNum > 0) return (1000 / rawNum).toFixed(1);
    return val;
  };

  W.add("fps-display", (i) => {
    const k = once(i, 'this.text("FPS",');
    if (k < 0) return null;
    const s = k + 16;
    let depth = 1, j = s;
    for (; j < i.length && depth && j - s < 300; j++) {
      if (i[j] === "(") depth++;
      else if (i[j] === ")") depth--;
    }
    return !depth ? put(put(i, j - 1, ")"), s, "window.__shFormatFps(") : i;
  });

  W.add("players", (i) => {
    const r = /([\w$]+)&&\(this\.slow=JSON\.parse\(\1\),this\.rosterDirty=!0[,)]/.exec(i);
    if (r && once(i, r[0]) >= 0) {
      return put(i, r.index + r[0].length - 1, ",window.__shRoster&&window.__shRoster(this)");
    }
    return null;
  });

  W.add("trade-kills", (i) => {
    if (i.includes("__shRosterKill") || i.includes("__shKill")) return i;
    const o = /onKilled\(([\w$]+),([\w$]+)\)\{/.exec(i);
    if (!o || once(i, o[0]) < 0) return null;
    let out = put(i, o.index + o[0].length, `window.__shRosterKill&&window.__shRosterKill(this,${o[1]});`);
    const c = /countKill:([\w$]+)=>\{const ([\w$]+)=([\w$]+)\[\1\.dmgType\]\?\3\[\1\.dmgType\]\.name:"";/.exec(out);
    return c && once(out, c[0]) >= 0 ? put(out, c.index + c[0].length, `window.__shDmgTypes=${c[3]};`) : out;
  });
})();

// 5. Rust Engine Web Worker Telemetry Wrapper (read-only observation for live stats & HUD)
(function installRustWorkerObserver() {
  const byId = new Map();
  let curClient = null;

  function makePlayer(r) {
    return {
      id: r.id,
      uid: r.uid,
      name: r.name || "",
      safeName: r.safeName || "",
      team: r.team | 0,
      charClass: r.charClass,
      points: r.points | 0,
      streak: r.streak | 0,
      inPlay: !!r.inPlay,
      isMe: false,
      stats: { kills: r.kills | 0, deaths: r.deaths | 0 },
      isDead() { return !this.inPlay; }
    };
  }

  window.__shRoster = function (client) {
    try {
      const roster = client && client.slow && client.slow.roster;
      if (!Array.isArray(roster)) return;
      if (client !== curClient) {
        curClient = client;
        byId.clear();
      }
      try {
        const hm = client && client.host && typeof client.host.map === "function" ? client.host.map() : null;
        if (hm && typeof hm.name === "string" && hm.name.trim()) {
          window.__shState.mapName = hm.name.trim();
        }
      } catch (_) {}
      const hud = client.hud;
      const me = hud && typeof hud.me === "number" ? hud.me : null;
      const list = [];
      const seen = new Set();
      for (const r of roster) {
        if (!r || typeof r.id !== "number" || r.id < 0 || r.id > 255) continue;
        let p = byId.get(r.id);
        if (!p || p.uid !== r.uid) {
          p = makePlayer(r);
          byId.set(r.id, p);
        }
        p.name = typeof r.name === "string" ? r.name : "";
        p.safeName = typeof r.safeName === "string" ? r.safeName : "";
        p.team = r.team | 0;
        p.charClass = r.charClass;
        p.points = r.points | 0;
        p.streak = r.streak | 0;
        p.inPlay = !!r.inPlay;
        p.isMe = r.id === me;
        if (typeof r.kills === "number") p.stats.kills = r.kills;
        if (typeof r.deaths === "number") p.stats.deaths = r.deaths;
        seen.add(r.id);
        list[r.id] = p;
        if (p.isMe) window.__shState.myName = p.name;
      }
      for (const id of Array.from(byId.keys())) {
        if (!seen.has(id)) byId.delete(id);
      }
      window.__shState.players = list;
      window.players = list;
      if (me !== null) {
        window.__shState.myPlayerIdx = me;
        window.myPlayerIdx = me;
      }
    } catch (e) {
      window.__shErr("rust.roster", e);
    }
  };

  window.__shRosterKill = function (client, ev) {
    queueMicrotask(() => {
      try {
        if (!ev || client !== curClient) return;
        const killer = byId.get(ev.killer) || null;
        const victim = byId.get(ev.killed) || null;
        const t = window.__shDmgTypes;
        const w = t && t[ev.victimDmgType] && t[ev.victimDmgType].name;
        if (victim) window.__shKill(killer, victim, typeof w === "string" ? w : undefined);
      } catch (e) {
        window.__shErr("rust.kill", e);
      }
    });
  };

  window.__shPatches.add("skin-visualizer", (src) => {
    const rx = /if\(this\.inventory\[(\w+)\]&&this\.inventory\[\1\]\.id===(\w+)\.id\)return!0;return!1/g;
    return src.replace(rx, "if(window.__shSkinVisualizer||(this.inventory[$1]&&this.inventory[$1].id===$2.id))return!0;return!!window.__shSkinVisualizer");
  });

  window.__shPatchRustWorker = function (code) {
    let out = String(code || "");
    if (out.includes("self.__shOnCfg")) return out;
    out = out.replace(
      'GL_OPTIONS={antialias:!1,alpha:!0,premultipliedAlpha:!0,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"}',
      'GL_OPTIONS={antialias:!1,alpha:!0,premultipliedAlpha:!0,stencil:!1,preserveDrawingBuffer:!!(self.__shCfg&&self.__shCfg.motionBlur),powerPreference:(self.__shCfg&&self.__shCfg.gpuHighPerf?"high-performance":"default")}'
    );
    out = out.replace(
      'nextFrame="function"==typeof requestAnimationFrame?t=>requestAnimationFrame(t):t=>setTimeout((()=>t(performance.now())),16)',
      'nextFrame=t=>(self.__shNextFrame?self.__shNextFrame(t):requestAnimationFrame(t))'
    );
    out = out.replace(
      'fit(t){const e=this.canvas,s=Math.max(1,Math.round(this.cssW*t)),i=Math.max(1,Math.round(this.cssH*t));',
      'fit(t){const e=this.canvas,m=self.__shResScale?self.__shResScale(this.cssW,this.cssH):1,s=Math.max(1,Math.round(this.cssW*t*m)),i=Math.max(1,Math.round(this.cssH*t*m));'
    );
    out = out.replace(
      'v.add_props(y,"bullet","glow",!1)',
      '(d._shMunitions=y,!(self.__shCfg&&self.__shCfg.noBulletProjectiles)&&(v.add_props(y,"bullet","glow",!1),d._shBulletsAdded=!0))'
    );
    out = out.replace(
      'v.set_particle_atlas(R),v.set_skybox(...M);for(const t of[R,...M])t.close();',
      '(this._shSaveParticles&&this._shSaveParticles(R),v.set_particle_atlas(R),v.set_skybox(...M));for(const t of M)t.close();this._shApplyParticles&&this._shApplyParticles(v);'
    );
    out = out.replace(
      'self.onmessage=t=>engine.receive(t.data)',
      'self.onmessage=t=>engine.receive(t.data);engine._shLastParticleKey=0;engine._shSaveParticles=function(R){try{this._shRawParticles&&this._shRawParticles!==R&&this._shRawParticles.close()}catch(_){}this._shRawParticles=R};engine._shApplyParticles=function(g){self.__shApplyParticlesToEngine&&self.__shApplyParticlesToEngine(this,g)};self.__shOnCfg=function(cfg){try{if(cfg.hidden!==undefined&&typeof engine.setVisible==="function")engine.setVisible(!(cfg.hidden&&cfg.bgGpuSaver));engine._shApplyParticles();if(engine.match&&engine.match.game&&engine.match._shMunitions&&!engine.match._shBulletsAdded&&!cfg.noBulletProjectiles){engine.match.game.add_props(engine.match._shMunitions,"bullet","glow",!1);engine.match._shBulletsAdded=!0}if(engine.match&&engine.match.running)engine.wake()}catch(_){}}'
    );
    return out;
  };

  function buildWorkerCfgSnapshot() {
    const S = window.__shPerfState;
    return {
      uncapFps: !!S.uncapFps,
      nativeUncapActive: !!S.nativeUncapActive,
      isLaptop: !!S.isLaptop,
      onBattery: !!S.onBattery,
      laptopLowLatency: S.laptopLowLatency !== false,
      laptopMenuCap: S.laptopMenuCap !== false,
      defaultFpsCap: Number(S.defaultFpsCap) || 0,
      monitorHz: Number(S.monitorHz) || 0,
      driverVsyncBypassed: !!S.driverVsyncBypassed,
      targetFps: Number(S.targetFps) || 0,
      menuFps: Number(S.menuFps) || 0,
      gpuHighPerf: S.gpuHighPerf !== false,
      fastMap: S.fastMap !== false,
      fastClear: S.fastClear !== false,
      bgGpuSaver: S.bgGpuSaver !== false,
      renderScaleEnabled: S.renderScaleEnabled !== false,
      renderScalePct: Number(S.renderScalePct) || 0,
      hideBulletSplats: !!S.hideBulletSplats,
      hideExplosionFire: !!S.hideExplosionFire,
      hideYolk: !!S.hideYolk,
      hideSplats: !!S.hideSplats,
      hideShellBurst: !!S.hideShellBurst,
      noBulletProjectiles: !!S.noBulletProjectiles,
      noParticles: !!S.noParticles,
      motionBlur: !!S.motionBlur,
      hidden: typeof document !== "undefined" ? !!document.hidden : false,
      pointerLocked: typeof document !== "undefined" ? !!document.pointerLockElement : false
    };
  }

  function installWorkerGlOptimizations() {
    const W2 = typeof WebGL2RenderingContext !== "undefined" && WebGL2RenderingContext.prototype;
    if (!W2 || W2.__shGlOptInstalled) return;
    W2.__shGlOptInstalled = true;

    const wrap = (name, make) => {
      const orig = W2[name];
      if (typeof orig === "function") W2[name] = make(orig);
    };

    let glMain = null;
    let current = null;
    let gpuName = "";
    const sources = new WeakMap();
    const attached = new WeakMap();
    const mapProgs = new WeakMap();
    const mapViews = new WeakMap();
    const maps = new WeakMap();
    const mapBuffers = new WeakMap();

    const readGpuName = (gl) => {
      try {
        const ext = typeof gl.getExtension === "function" ? gl.getExtension("WEBGL_debug_renderer_info") : null;
        const ren = typeof gl.getParameter === "function" ? gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) : "";
        if (ren) gpuName = String(ren);
      } catch (_) {}
    };

    const OC = typeof OffscreenCanvas !== "undefined" && OffscreenCanvas.prototype;
    if (OC && typeof OC.getContext === "function" && !OC.getContext.__shGlOptCtx) {
      const origGetCtx = OC.getContext;
      const wrappedGetCtx = function (type) {
        const c = origGetCtx.apply(this, arguments);
        if (c && type === "webgl2" && c !== glMain) {
          glMain = c;
          current = null;
          readGpuName(c);
        }
        return c;
      };
      wrappedGetCtx.__shGlOptCtx = true;
      OC.getContext = wrappedGetCtx;
    }

    const MAP_PART = 2000;
    const mapEdges = new Float64Array(20);
    let mapCounts = new Int32Array(64);
    let mapOffsets = new Int32Array(64);
    let mapNear = new Float64Array(64);
    let uploadedVertices = null;
    let uploadedIndices = null;
    let expireUploads = 0;

    const isMapShader = (all) =>
      /\bin\s+vec3\s+position\s*;/.test(all) &&
      /\buniform\s+mat4\s+shadowMat\s*;/.test(all) &&
      /\buniform\s+mat4\s+viewProjection\s*;/.test(all) &&
      /\bvec4\s+p\s*=\s*vec4\(\s*position\s*,\s*1\.0?\s*\)\s*;/.test(all) &&
      /\bgl_Position\s*=\s*viewProjection\s*\*\s*p\s*;/.test(all) &&
      all.split("gl_Position").length === 2 &&
      !/\bp(?:\.\w+)?\s*[-+*/]?=[^=]/.test(all.replace(/\bvec4\s+p\s*=/, ""));

    function* splitMap(f, first, step, idx) {
      const n = idx.length / 3;
      if (!Number.isInteger(n) || !n) return null;
      const blocks = new Map();
      const coords = [[], [], []];
      const weights = [];
      const owner = new Uint32Array(n);
      let prev = NaN;
      let id = 0;
      for (let t = 0; t < n; t++) {
        const a = first + idx[3 * t] * step;
        const b = first + idx[3 * t + 1] * step;
        const c = first + idx[3 * t + 2] * step;
        const x1 = f[b] - f[a], y1 = f[b + 1] - f[a + 1], z1 = f[b + 2] - f[a + 2];
        const x2 = f[c] - f[a], y2 = f[c + 1] - f[a + 1], z2 = f[c + 2] - f[a + 2];
        const nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2;
        const sc = 0.02 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
        const x = Math.floor((f[a] + f[b] + f[c]) / 3 - nx * sc);
        const y = Math.floor((f[a + 1] + f[b + 1] + f[c + 1]) / 3 - ny * sc);
        const z = Math.floor((f[a + 2] + f[b + 2] + f[c + 2]) / 3 - nz * sc);
        if (!(x >= -32768 && x < 32768 && y >= -32768 && y < 32768 && z >= -32768 && z < 32768)) return null;
        const key = x + 65536 * (y + 65536 * z);
        if (key !== prev) {
          id = blocks.get(key);
          if (id === undefined) {
            id = weights.length;
            blocks.set(key, id);
            coords[0].push(x);
            coords[1].push(y);
            coords[2].push(z);
            weights.push(0);
          }
          prev = key;
        }
        weights[id]++;
        owner[t] = id;
        if ((t & 1023) === 1023) yield;
      }
      const len = weights.length;
      const order = new Uint32Array(len);
      const part = new Uint32Array(len);
      for (let i = 0; i < len; i++) order[i] = i;
      const todo = [0, len, n];
      const sizes = [];
      let hist = new Uint32Array(128);
      let work = 0;
      while (todo.length) {
        const total = todo.pop(), hi = todo.pop(), lo = todo.pop();
        let axis = null, span = 0, base = 0;
        if (total > MAP_PART && hi - lo > 1) {
          for (const values of coords) {
            let min = Infinity, max = -Infinity;
            for (let i = lo; i < hi; i++) {
              const val = values[order[i]];
              if (val < min) min = val;
              if (val > max) max = val;
              if (!(++work & 4095)) yield;
            }
            if (max - min > span) {
              span = max - min;
              base = min;
              axis = values;
            }
          }
        }
        if (!axis) {
          for (let i = lo; i < hi; i++) part[order[i]] = sizes.length;
          sizes.push(total);
          continue;
        }
        if (span >= hist.length) hist = new Uint32Array(span + 1);
        else hist.fill(0, 0, span + 1);
        for (let i = lo; i < hi; i++) {
          const k = order[i];
          hist[axis[k] - base] += weights[k];
          if (!(++work & 4095)) yield;
        }
        let mid = 0, left = 0;
        while (left + hist[mid] <= (total >> 1)) left += hist[mid++];
        if (!left) left = hist[mid++];
        let cut = lo;
        for (let i = lo; i < hi; i++) {
          const k = order[i];
          if (axis[k] - base < mid) {
            order[i] = order[cut];
            order[cut++] = k;
          }
          if (!(++work & 4095)) yield;
        }
        todo.push(cut, hi, total - left, lo, cut, left);
      }
      yield;
      const parts = sizes.length;
      const from = new Int32Array(parts);
      const count = new Int32Array(parts);
      const box = new Float32Array(6 * parts);
      const cursor = new Int32Array(parts);
      const out = new Uint32Array(idx.length);
      for (let i = 0, at = 0; i < parts; i++) {
        from[i] = at * 4;
        cursor[i] = at;
        count[i] = sizes[i] * 3;
        at += count[i];
        const b = 6 * i;
        box[b] = box[b + 1] = box[b + 2] = Infinity;
        box[b + 3] = box[b + 4] = box[b + 5] = -Infinity;
      }
      for (let t = 0; t < n; t++) {
        const p = part[owner[t]], b = 6 * p;
        for (let j = t * 3; j < t * 3 + 3; j++) {
          const v = idx[j], q = first + v * step;
          out[cursor[p]++] = v;
          for (let k = 0; k < 3; k++) {
            const x = f[q + k];
            if (x < box[b + k]) box[b + k] = x;
            if (x > box[b + 3 + k]) box[b + 3 + k] = x;
          }
        }
        if ((t & 1023) === 1023) yield;
      }
      idx.set(out);
      return { parts, from, count, box };
    }

    function forgetUploads() {
      uploadedVertices = uploadedIndices = null;
      expireUploads = 0;
    }

    function uploadedMap(target, buffer, data) {
      const n = data.byteLength;
      if (n <= 120000 || n > 32 * 1024 * 1024 || n % (target === 34962 ? 20 : 12)) return;
      const copy = { buffer, bytes: new Uint8Array(data).buffer };
      if (target === 34962) uploadedVertices = copy;
      else uploadedIndices = copy;
      if (!expireUploads && typeof setTimeout === "function") expireUploads = setTimeout(forgetUploads, 3000);
    }

    function dropMap(gl, vao, left) {
      const map = maps.get(vao);
      if (map) {
        if (mapBuffers.get(map.ib) === vao) mapBuffers.delete(map.ib);
        if (mapBuffers.get(map.vb) === vao) mapBuffers.delete(map.vb);
        if (map.vao) gl.deleteVertexArray(map.vao);
        if (map.own) gl.deleteBuffer(map.own);
      }
      if (left) maps.set(vao, null);
      else maps.delete(vao);
    }

    function changedMap(gl, target) {
      const b = gl.getParameter(target === 34962 ? 34964 : target === 34963 ? 34965 : target);
      if (!b) return null;
      if (uploadedVertices && uploadedVertices.buffer === b) uploadedVertices = null;
      if (uploadedIndices && uploadedIndices.buffer === b) uploadedIndices = null;
      const vao = mapBuffers.get(b);
      const map = vao && maps.get(vao);
      if (map) dropMap(gl, vao, !!map.job);
      return b;
    }

    function readMap(gl, count, ib) {
      const loc = gl.getAttribLocation(current, "position");
      const attribs = [];
      let f, idx;
      if (loc < 0 || gl.getBufferParameter(gl.ELEMENT_ARRAY_BUFFER, gl.BUFFER_SIZE) !== count * 4) return null;
      for (let l = gl.getParameter(gl.MAX_VERTEX_ATTRIBS) - 1; l >= 0; l--) {
        const at = (k) => gl.getVertexAttrib(l, k);
        if (!at(gl.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
        if (at(gl.VERTEX_ATTRIB_ARRAY_INTEGER) || at(gl.VERTEX_ATTRIB_ARRAY_DIVISOR)) return null;
        attribs.push([
          l,
          at(gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
          at(gl.VERTEX_ATTRIB_ARRAY_SIZE),
          at(gl.VERTEX_ATTRIB_ARRAY_TYPE),
          at(gl.VERTEX_ATTRIB_ARRAY_NORMALIZED),
          at(gl.VERTEX_ATTRIB_ARRAY_STRIDE),
          gl.getVertexAttribOffset(l, gl.VERTEX_ATTRIB_ARRAY_POINTER)
        ]);
      }
      const pos = attribs.find((a) => a[0] === loc);
      if (!pos) return null;
      const vb = pos[1];
      const stride = pos[5] || 12;
      const first = pos[6];
      if (!vb || pos[2] !== 3 || pos[3] !== gl.FLOAT || (stride & 3) || (first & 3)) return null;
      const was = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      gl.bindBuffer(gl.ARRAY_BUFFER, vb);
      try {
        const size = gl.getBufferParameter(gl.ARRAY_BUFFER, gl.BUFFER_SIZE);
        if (
          uploadedVertices && uploadedVertices.buffer === vb && uploadedVertices.bytes.byteLength === size &&
          uploadedIndices && uploadedIndices.buffer === ib && uploadedIndices.bytes.byteLength === count * 4
        ) {
          f = new Float32Array(uploadedVertices.bytes);
          idx = new Uint32Array(uploadedIndices.bytes);
          if (expireUploads && typeof clearTimeout === "function") clearTimeout(expireUploads);
          forgetUploads();
        } else {
          f = new Float32Array(size >> 2);
          gl.getBufferSubData(gl.ARRAY_BUFFER, 0, f);
        }
      } finally {
        gl.bindBuffer(gl.ARRAY_BUFFER, was);
      }
      if (!idx) {
        idx = new Uint32Array(count);
        gl.getBufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, idx);
      }
      return { total: count, ib, vb, loc, attribs, idx, job: splitMap(f, first >> 2, stride >> 2, idx), vao: null, own: null };
    }

    function buildMap(gl, map, split, engineVao) {
      const was = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      map.engineVao = engineVao;
      map.vao = gl.createVertexArray();
      map.own = gl.createBuffer();
      if (!map.vao || !map.own) throw new Error("Map allocation failed");
      try {
        gl.bindVertexArray(map.vao);
        for (const [l, buffer, size, type, norm, stride, offset] of map.attribs) {
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.enableVertexAttribArray(l);
          gl.vertexAttribPointer(l, size, type, norm, stride, offset);
        }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, map.own);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, map.idx, gl.STATIC_DRAW);
        if (gl.getBufferParameter(gl.ELEMENT_ARRAY_BUFFER, gl.BUFFER_SIZE) !== map.idx.byteLength) {
          throw new Error("Map upload failed");
        }
      } finally {
        gl.bindVertexArray(engineVao);
        gl.bindBuffer(gl.ARRAY_BUFFER, was);
      }
      Object.assign(map, split, { multi: gl.getExtension("WEBGL_multi_draw") });
      map.idx = map.attribs = map.job = null;
      if (mapCounts.length < map.parts) {
        mapCounts = new Int32Array(map.parts);
        mapOffsets = new Int32Array(map.parts);
        mapNear = new Float64Array(map.parts);
      }
    }

    function mapOf(gl, count) {
      const vao = gl.getParameter(gl.VERTEX_ARRAY_BINDING);
      let map = vao ? maps.get(vao) : null;
      if (map === null) return null;
      const ib = gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING);
      if (map && (map.total !== count || map.ib !== ib || map.vb !== gl.getVertexAttrib(map.loc, gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING))) {
        dropMap(gl, vao);
        map = undefined;
      }
      if (map && !map.job) return map;
      let step = null;
      try {
        if (!map) {
          map = readMap(gl, count, ib);
          if (map) {
            mapBuffers.set(map.ib, vao);
            mapBuffers.set(map.vb, vao);
          }
        } else {
          const end = performance.now() + 0.6;
          do step = map.job.next(); while (!step.done && performance.now() < end);
          if (step.done && !step.value) map = null;
          else if (step.done) buildMap(gl, map, step.value, vao);
        }
      } catch (_) {
        map = null;
      }
      if (!map) dropMap(gl, vao, true);
      else if (!step) maps.set(vao, map);
      return map && !map.job ? map : null;
    }

    function drawMap(gl, draw, map, m, engineVao) {
      const { box, from, count } = map;
      const xa = m[0], xb = m[4], xc = m[8], xd = m[12];
      const ya = m[1], yb = m[5], yc = m[9], yd = m[13];
      const wa = m[3], wb = m[7], wc = m[11], wd = m[15];
      const ea = yb * wc - yc * wb, eb = yc * wa - ya * wc, ec = ya * wb - yb * wa;
      const det = xa * ea + xb * eb + xc * ec;
      const eye = Math.abs(det) > 1e-6;
      const ex = eye ? -(xd * ea + yd * (wb * xc - wc * xb) + wd * (xb * yc - xc * yb)) / det : 0;
      const ey = eye ? -(xd * eb + yd * (wc * xa - wa * xc) + wd * (xc * ya - xa * yc)) / det : 0;
      const ez = eye ? -(xd * ec + yd * (wa * xb - wb * xa) + wd * (xa * yb - xb * ya)) / det : 0;
      const E = mapEdges;
      for (let k = 0; k < 5; k++) {
        for (let c = 0; c < 4; c++) E[4 * k + c] = m[4 * c + 3] + ((k & 1) ? -1 : 1) * m[4 * c + (k >> 1)];
      }
      let n = 0;
      for (let p = 0, b = 0; p < map.parts; p++, b += 6) {
        const x0 = box[b], y0 = box[b + 1], z0 = box[b + 2];
        const x1 = box[b + 3], y1 = box[b + 4], z1 = box[b + 5];
        let out = false;
        for (let k = 0; k < 20 && !out; k += 4) {
          const A = E[k], B = E[k + 1], C = E[k + 2], D = E[k + 3];
          out = A * (A > 0 ? x1 : x0) + B * (B > 0 ? y1 : y0) + C * (C > 0 ? z1 : z0) + D < -1e-3 * (1 + Math.abs(D));
        }
        if (out) continue;
        let near = 0;
        let i = n++;
        if (eye) {
          const dx = Math.max(x0 - ex, 0, ex - x1);
          const dy = Math.max(y0 - ey, 0, ey - y1);
          const dz = Math.max(z0 - ez, 0, ez - z1);
          near = dx * dx + dy * dy + dz * dz;
          for (; i > 0 && mapNear[i - 1] > near; i--) {
            mapNear[i] = mapNear[i - 1];
            mapCounts[i] = mapCounts[i - 1];
            mapOffsets[i] = mapOffsets[i - 1];
          }
        }
        mapNear[i] = near;
        mapCounts[i] = count[p];
        mapOffsets[i] = from[p];
      }
      if (!n) return;
      try {
        gl.bindVertexArray(map.vao);
        if (map.multi) {
          try {
            return map.multi.multiDrawElementsWEBGL(gl.TRIANGLES, mapCounts, 0, gl.UNSIGNED_INT, mapOffsets, 0, n);
          } catch (_) {
            map.multi = null;
          }
        }
        for (let i = 0; i < n; i++) draw.call(gl, gl.TRIANGLES, mapCounts[i], gl.UNSIGNED_INT, mapOffsets[i]);
      } finally {
        gl.bindVertexArray(engineVao);
      }
    }

    wrap("shaderSource", (f0) => function (sh, text) {
      try { sources.set(sh, String(text)); } catch (_) {}
      return f0.apply(this, arguments);
    });
    wrap("attachShader", (f0) => function (p, sh) {
      try {
        if (!attached.has(p)) attached.set(p, []);
        attached.get(p).push(sh);
      } catch (_) {}
      return f0.apply(this, arguments);
    });
    wrap("linkProgram", (f0) => function (p) {
      try {
        const list = attached.get(p) || [];
        const all = list.map((sh) => sources.get(sh) || "").join("\n");
        if (isMapShader(all)) mapProgs.set(p, { view: new Float32Array(16), known: false });
      } catch (_) {}
      return f0.apply(this, arguments);
    });
    wrap("useProgram", (f0) => function (p) {
      current = p;
      return f0.apply(this, arguments);
    });
    wrap("getUniformLocation", (f0) => function (p, name) {
      const loc = f0.apply(this, arguments);
      if (loc && name === "viewProjection") {
        const rec = mapProgs.get(p);
        if (rec) mapViews.set(loc, rec);
      }
      return loc;
    });
    wrap("uniformMatrix4fv", (f0) => function (loc, flip, m) {
      const rec = loc && mapViews.get(loc);
      if (rec) {
        rec.known = !flip && !!m && m.length === 16 && !arguments[3] && (!arguments[4] || arguments[4] === 16);
        if (rec.known) rec.view.set(m);
      }
      return f0.apply(this, arguments);
    });
    for (const name of ["bufferData", "bufferSubData"]) {
      wrap(name, (f0) => function (target, data, usage) {
        const r = f0.apply(this, arguments);
        if (this === glMain && (target === 34962 || target === 34963 || target === 36663 || target === 36662)) {
          try {
            const b = changedMap(this, target);
            if (b && self.__shCfg && self.__shCfg.fastMap !== false && name === "bufferData" && arguments.length === 3 && usage === 35044 && (target === 34962 || target === 34963) && data instanceof Uint8Array) {
              uploadedMap(target, b, data);
            }
          } catch (_) {}
        }
        return r;
      });
    }
    wrap("copyBufferSubData", (f0) => function (src, dest) {
      const r = f0.apply(this, arguments);
      if (this === glMain && (dest === 34962 || dest === 34963 || dest === 36662 || dest === 36663)) {
        try { changedMap(this, dest); } catch (_) {}
      }
      return r;
    });
    wrap("deleteVertexArray", (f0) => function (vao) {
      try { if (vao && maps.get(vao)) dropMap(this, vao); } catch (_) {}
      return f0.apply(this, arguments);
    });
    wrap("drawElements", (f0) => function (mode, count, type, offset) {
      if (count > 3e4 && count % 3 === 0 && self.__shCfg && self.__shCfg.fastMap !== false && mode === 4 && type === 5125 && offset === 0 && this === glMain) {
        const rec = current && mapProgs.get(current);
        let map = null;
        if (rec && rec.known) {
          try { map = mapOf(this, count); } catch (_) {}
        }
        if (map) return drawMap(this, f0, map, rec.view, map.engineVao);
      }
      return f0.apply(this, arguments);
    });

    // Faster Screen Clearing (NVIDIA Direct3D11)
    const NEAR = 1 / 8;
    const target = (gl) => gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING);
    const quick = () => !!(self.__shCfg && self.__shCfg.fastClear !== false) && /nvidia.*direct3d ?11/i.test(gpuName);
    let drawing = null;
    let sky = false;
    let covered = null;
    let split = 0;

    wrap("clear", (f0) => function (bits) {
      if (bits === 16640) {
        if (!gpuName) readGpuName(this);
        drawing = quick() ? target(this) : null;
        split = drawing && drawing === covered ? 1 : 0;
        sky = false;
        if (split) {
          this.depthRange(NEAR, 1);
          return f0.call(this, 256);
        }
      } else if (bits === 256 && split === 1 && target(this) === drawing) {
        split = 2;
        return this.depthRange(0, NEAR);
      }
      return f0.apply(this, arguments);
    });
    wrap("bindTexture", (f0) => function (kind) {
      if (kind === 34067) sky = true;
      return f0.apply(this, arguments);
    });
    wrap("blitFramebuffer", (f0) => function () {
      if (split) this.depthRange(0, 1);
      covered = sky ? drawing : null;
      split = 0;
      return f0.apply(this, arguments);
    });
    wrap("invalidateFramebuffer", (f0) => function (kind) {
      if (kind === 36008 && quick()) return;
      return f0.apply(this, arguments);
    });
  }
  window.__shInstallWorkerGlOptimizations = installWorkerGlOptimizations;

  function buildRustBootstrapSource(absWorkerUrl, initCfg) {
    return `(async function(){
self.__shCfg=${JSON.stringify(initCfg)};
const nRAF="function"==typeof requestAnimationFrame?requestAnimationFrame.bind(self):cb=>setTimeout(()=>cb(performance.now()),16);
let mc=null,mcQ=[],lastAt=0,nextCapAt=0,lastAckAt=performance.now(),framesSinceAck=0,ewmaWorkMs=2.5;
self.__shResScale=function(w,h){
  const c=self.__shCfg;
  if(!c.renderScaleEnabled)return 1;
  if(c.renderScalePct>0)return Math.max(0.5,Math.min(1,c.renderScalePct/100));
  return w*h>2600000?Math.max(0.65,Math.min(1,Math.sqrt(2073600/(w*h)))):1;
};
function scheduleFast(cb){
  if(typeof MessageChannel==="function"){
    if(!mc){
      mc=new MessageChannel();
      mc.port1.onmessage=()=>{const fn=mcQ.shift();if(fn)fn(performance.now());};
    }
    mcQ.push(cb);
    mc.port2.postMessage(null);
  }else setTimeout(()=>cb(performance.now()),0);
}
function runMeasured(cb,t){
  const ts=t>0?t:performance.now();
  const t0=performance.now();
  try{cb(ts);}finally{
    const work=Math.max(0,Math.min(40,performance.now()-t0));
    ewmaWorkMs=ewmaWorkMs*0.86+work*0.14;
  }
}
function paceOnRaf(cb,cap){
  const interval=1000/cap,jitter=Math.min(1.6,interval*0.22);
  const tick=now=>{
    const t=now>0?now:performance.now();
    if(nextCapAt<=0||t-nextCapAt>interval*2)nextCapAt=t+interval;
    else if(t+jitter<nextCapAt)return nRAF(tick);
    else nextCapAt+=interval;
    runMeasured(cb,t);
  };
  return nRAF(tick);
}
self.__shNextFrame=function(cb){
  const c=self.__shCfg;
  if(c.hidden&&c.bgGpuSaver){nextCapAt=0;return setTimeout(()=>cb(performance.now()),500);}
  const laptopMode=!!(c.laptopLowLatency!==false&&(c.isLaptop||c.onBattery));
  if(!c.uncapFps){
    const cap=c.defaultFpsCap>=30?c.defaultFpsCap:(c.driverVsyncBypassed&&c.monitorHz>=30?c.monitorHz:0);
    if(cap<=0){nextCapAt=0;return nRAF(t=>runMeasured(cb,t));}
    return paceOnRaf(cb,cap);
  }
  const autoMenuCap=(!c.pointerLocked&&c.menuFps<=0&&laptopMode&&c.laptopMenuCap!==false)?Math.min(Math.max(c.monitorHz||60,60),90):0;
  const cap=(!c.pointerLocked&&c.menuFps>0)?c.menuFps:(autoMenuCap>0?autoMenuCap:(c.targetFps>0?c.targetFps:0));
  if(c.nativeUncapActive||c.driverVsyncBypassed){
    if(cap>0)return paceOnRaf(cb,cap);
    if(laptopMode){
      if(c.onBattery){
        const batCap=Math.max(c.monitorHz||60,120);
        return paceOnRaf(cb,batCap);
      }
      if(ewmaWorkMs>4.2){
        const safeCap=Math.max(c.monitorHz||60,Math.min(240,Math.floor(850/ewmaWorkMs)));
        return paceOnRaf(cb,safeCap);
      }
    }
    nextCapAt=0;
    return nRAF(t=>runMeasured(cb,t));
  }
  nextCapAt=0;
  const now=performance.now();
  if(framesSinceAck>=8&&now-lastAckAt>250){
    return nRAF(t=>{lastAt=t>0?t:performance.now();runMeasured(cb,lastAt);});
  }
  if(laptopMode&&(c.onBattery||ewmaWorkMs>5.0)){
    const lapCap=c.onBattery?Math.min(cap||120,Math.max(c.monitorHz||60,120)):Math.min(cap||240,Math.max(c.monitorHz||60,Math.floor(850/Math.max(ewmaWorkMs,3.5))));
    if(lapCap<=Math.max(c.monitorHz||60,60))return nRAF(t=>{lastAt=t>0?t:performance.now();runMeasured(cb,lastAt);});
    return paceOnRaf(t=>{lastAt=t;cb(t);},lapCap);
  }
  const maxSoft=laptopMode?240:360;
  const softCap=cap>0?Math.min(cap,maxSoft):maxSoft;
  const interval=1000/softCap;
  const rem=interval-(now-lastAt);
  const run=t=>{lastAt=t>0?t:performance.now();framesSinceAck++;runMeasured(cb,lastAt);};
  if(rem>=2.5){
    return setTimeout(()=>run(performance.now()),Math.max(1,Math.floor(rem-0.5)));
  }
  return scheduleFast(run);
};
const GROUPS=[
  ["hideShellBurst",[[0,0],[3,0],[4,0],[5,0],[6,0]]],
  ["hideYolk",[[2,0],[7,0]]],
  ["hideExplosionFire",[[1,0],[0,1],[8,1],[10,1],[14,1],[15,1],[0,2],[8,2]]],
  ["hideSplats",[[1,2],[4,3]]],
  ["hideBulletSplats",[[3,2],[8,0],[9,0],[10,0],[11,0],[12,0],[13,0],[14,0],[15,0]]]
];
self.__shApplyParticlesToEngine=function(eng,gameOver){
  const g=gameOver||(eng.match&&eng.match.game),raw=eng._shRawParticles;
  if(!g||!raw)return;
  const c=self.__shCfg;
  let key=c.noParticles?1:0;
  for(let i=0;i<GROUPS.length;i++)if(c[GROUPS[i][0]])key|=(1<<(i+1));
  if(key===eng._shLastParticleKey&&!gameOver)return;
  eng._shLastParticleKey=key;
  if(key===0){try{g.set_particle_atlas(raw);}catch(_){}return;}
  if(typeof OffscreenCanvas!=="function"||typeof createImageBitmap!=="function")return;
  if(c.noParticles){
    const oc=new OffscreenCanvas(16,16);
    createImageBitmap(oc).then(b=>{try{if(eng.match&&(!eng.match.game||eng.match.game===g))g.set_particle_atlas(b);}finally{b.close();}}).catch(()=>{});
    return;
  }
  const oc=eng._shPCanvas||(eng._shPCanvas=new OffscreenCanvas(raw.width,raw.height));
  if(oc.width!==raw.width||oc.height!==raw.height){oc.width=raw.width;oc.height=raw.height;}
  const ctx=oc.getContext("2d");
  if(!ctx)return;
  ctx.clearRect(0,0,oc.width,oc.height);
  ctx.drawImage(raw,0,0);
  for(const [flag,cells] of GROUPS){
    if(!c[flag])continue;
    for(const [cx,cy] of cells)ctx.clearRect(cx*128,cy*128,128,128);
  }
  createImageBitmap(oc).then(b=>{try{if(eng.match&&(!eng.match.game||eng.match.game===g))g.set_particle_atlas(b);}finally{b.close();}}).catch(()=>{});
};
(${installWorkerGlOptimizations.toString()})();
const patchFn=${window.__shPatchRustWorker.toString()};
const q=[];
self.onmessage=ev=>q.push(ev);
const workerUrl=${JSON.stringify(absWorkerUrl)};
try{
  const r=await fetch(workerUrl);
  if(!r.ok)throw new Error("HTTP "+r.status);
  const patched=patchFn(await r.text());
  const b=URL.createObjectURL(new Blob([patched],{type:"text/javascript"}));
  try{await import(b);}finally{URL.revokeObjectURL(b);}
}catch(_){
  await import(workerUrl);
}
const realOnMsg=self.onmessage;
self.onmessage=ev=>{
  const d=ev&&ev.data;
  if(Array.isArray(d)&&d[0]==="__shAck"){
    lastAckAt=performance.now();
    framesSinceAck=0;
    return;
  }
  if(Array.isArray(d)&&d[0]==="__shCfg"){
    Object.assign(self.__shCfg,d[1]||{});
    lastAckAt=performance.now();
    framesSinceAck=0;
    self.__shOnCfg&&self.__shOnCfg(self.__shCfg);
    return;
  }
  return realOnMsg&&realOnMsg.call(self,ev);
};
self.__shOnCfg&&self.__shOnCfg(self.__shCfg);
while(q.length)self.onmessage(q.shift());
})();`;
  }
  window.__shBuildRustBootstrap = buildRustBootstrapSource;

  let activeRust = null;
  window.__shSyncRustWorker = function () {
    if (!activeRust || !activeRust.post) return;
    try { activeRust.post(["__shCfg", buildWorkerCfgSnapshot()]); } catch (_) {}
  };
  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => window.__shSyncRustWorker());
    document.addEventListener("pointerlockchange", () => window.__shSyncRustWorker());
  }
  if (typeof window.addEventListener === "function") {
    window.addEventListener("focus", () => window.__shSyncRustWorker());
    window.addEventListener("pageshow", () => window.__shSyncRustWorker());
  }
  const boundContexts = typeof WeakSet === "function" ? new WeakSet() : null;
  window.__shPoll(() => {
    if (!boundContexts || typeof document === "undefined" || !document.querySelector) return;
    const c = document.querySelector("#rustCanvas, #canvas");
    if (!c || boundContexts.has(c) || typeof c.addEventListener !== "function") return;
    boundContexts.add(c);
    c.addEventListener("webglcontextlost", (e) => {
      try { if (e && typeof e.preventDefault === "function") e.preventDefault(); } catch (_) {}
      window.__shToast && window.__shToast("Graphics context reset — recovering...", { type: "warn", ms: 4000 });
    });
    c.addEventListener("webglcontextrestored", () => {
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    });
  }, 1500, { inMatch: true });

  function resolveAbsUrl(href) {
    try {
      if (typeof URL === "function") {
        return new URL(href, (window.location && window.location.href) || (typeof document !== "undefined" && document.baseURI) || "https://shellshock.io/").href;
      }
    } catch (_) {}
    return String(href || "");
  }

  if (typeof window.Worker === "function" && !window.Worker.__shWrapped) {
    const NativeWorker = window.Worker;
    const WORKER_RX = /(?:^|\/)rust\/worker\.js(?:[?#]|$)/;
    const SsbWorker = function (url, opts) {
      const href = String(url || "");
      const isRust = WORKER_RX.test(href);
      if (isRust) window.__shEngine = "rust";
      let w;
      if (isRust && typeof Blob === "function" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
        try {
          const absUrl = resolveAbsUrl(href);
          const boot = buildRustBootstrapSource(absUrl, buildWorkerCfgSnapshot());
          const blobUrl = URL.createObjectURL(new Blob([boot], { type: "text/javascript" }));
          w = new NativeWorker(blobUrl, Object.assign({}, opts || {}, { type: "module" }));
          setTimeout(() => { try { URL.revokeObjectURL(blobUrl); } catch (_) {} }, 15000);
        } catch (_) {
          w = arguments.length > 1 ? new NativeWorker(url, opts) : new NativeWorker(url);
        }
      } else {
        w = arguments.length > 1 ? new NativeWorker(url, opts) : new NativeWorker(url);
      }
      if (!isRust) return w;

      try {
        const clients = new Map();
        const nativePost = w.postMessage.bind(w);
        activeRust = { worker: w, post: nativePost, lastW: 0, lastH: 0 };
        window.__shActiveRustWorker = activeRust;
        const getClient = (id) => {
          let c = clients.get(id);
          if (!c) clients.set(id, (c = { slow: { roster: [] }, hud: null, lastHudStr: "", lastSlowStr: "" }));
          return c;
        };
        let ackPending = false;
        let lastAckSentAt = 0;
        const scheduleAck = () => {
          if (ackPending) return;
          const now = performance.now();
          if (now - lastAckSentAt < 100) return;
          ackPending = true;
          const raf = (window.__shNativeRAF && window.__shNativeRAF.request) || window.requestAnimationFrame;
          const send = () => {
            ackPending = false;
            lastAckSentAt = performance.now();
            try { nativePost(["__shAck"]); } catch (_) {}
          };
          if (typeof raf === "function") raf(send);
          else setTimeout(send, 16);
        };
        w.postMessage = function (msg) {
          try {
            if (Array.isArray(msg)) {
              if (msg[0] === "size") {
                activeRust.lastW = Number(msg[1]) || 0;
                activeRust.lastH = Number(msg[2]) || 0;
              } else if (msg[0] === "wsOpen" && typeof msg[2] === "string") window.__shState.serverUrl = msg[2];
              else if (msg[0] === "match" && typeof msg[3] === "string") {
                const m = /"name"\s*:\s*"([^"]+)"/.exec(msg[3]);
                if (m) window.__shState.mapName = m[1];
              } else if (msg[0] === "matchEnd") {
                clients.delete(msg[1]);
              }
            }
          } catch (_) {}
          return nativePost.apply(w, arguments);
        };
        w.addEventListener("message", (ev) => {
          const msg = ev && ev.data;
          if (!Array.isArray(msg) || msg[0] !== "frame") return;
          scheduleAck();
          try {
            const c = getClient(msg[1]);
            if (typeof msg[4] === "string" && msg[4] && msg[4] !== c.lastHudStr) {
              c.lastHudStr = msg[4];
              c.hud = JSON.parse(msg[4]);
              if (c.hud && typeof c.hud === "object") {
                const prevGun = window.__shState.gunClass;
                const prevWep = window.__shState.weaponName;
                const prevScoped = window.__shState.scoped;
                if (typeof c.hud.gunClass === "string") window.__shState.gunClass = c.hud.gunClass;
                if (typeof c.hud.weaponName === "string") window.__shState.weaponName = c.hud.weaponName;
                window.__shState.scoped = !!c.hud.scoped;
                if (window.__shState.scoped !== prevScoped && document.documentElement && document.documentElement.classList) {
                  document.documentElement.classList.toggle("solas-scoped", window.__shState.scoped);
                }
                window.__shState.inPlay = !!c.hud.inPlay;
                if (window.__shState.gunClass !== prevGun || window.__shState.weaponName !== prevWep) {
                  window.__shState.weaponListeners.forEach((fn) => {
                    try { fn(window.__shState.gunClass, window.__shState.weaponName); } catch (_) {}
                  });
                }
              }
            }
            if (typeof msg[5] === "string" && msg[5] && msg[5] !== c.lastSlowStr) {
              c.lastSlowStr = msg[5];
              c.slow = JSON.parse(msg[5]);
              window.__shRoster(c);
            }
            if (typeof msg[3] === "string" && msg[3] !== "[]" && msg[3].indexOf('"killed"') >= 0) {
              const events = JSON.parse(msg[3]);
              if (Array.isArray(events)) {
                for (const e of events) {
                  if (e && e.t === "killed") window.__shRosterKill(c, e);
                }
              }
            }
          } catch (_) {}
        });
      } catch (e) {
        window.__shErr("rust.worker", e);
      }
      return w;
    };
    SsbWorker.prototype = NativeWorker.prototype;
    SsbWorker.__shWrapped = true;
    try { window.Worker = SsbWorker; } catch (_) {}
  }
})();

// 6. BAWK Audio CPU Optimizer & Legacy Sound Engine
(function installBawkHook() {
  let bawkRef = window.BAWK;
  const LEGACY_SFX = [
    "ammo", "grenade", "grenade_beep", "grenade_pin", "gun_cluck9mm_fire", "gun_cluck9mm_insert_mag",
    "gun_cluck9mm_remove_mag", "gun_csg1_fire", "gun_csg1_pull_action", "gun_csg1_release_action",
    "gun_dozenGauge_close", "gun_dozenGauge_fire", "gun_dozenGauge_load", "gun_dozenGauge_open",
    "gun_eggk47_dry_fire", "gun_eggk47_fire", "gun_eggk47_full_cycle", "gun_eggk47_insert_mag",
    "gun_eggk47_remove_mag", "gun_m24_bolt_close", "gun_m24_bolt_open", "gun_m24_fire",
    "gun_rpegg_load", "gun_rpegg_rocket_fly", "gun_rpegg_rocket_hit", "gun_smg_cycle",
    "gun_smg_fire", "pickup", "weapon_swap"
  ];
  const LEGACY_BASE = "https://raw.githubusercontent.com/InfiniteSmasher/The-MegaMod/3e0a59fb6fec64f1a91e8a23adff38ccea7eac41/sfx/legacy/";
  let legacyPromise = null;

  function hookBawk(val) {
    if (!val || val.__shHooked) return;
    val.__shHooked = true;
    try {
      const origAddChild = val.addChild;
      if (origAddChild && !origAddChild._shHooked) {
        val.addChild = function (child) {
          if (child && child.constructor && !child.constructor._shHooked) {
            const Tc = child.constructor;
            Tc._shHooked = true;
            const origSetPos = Tc.setNodePosition;
            if (origSetPos) {
              Tc.setNodePosition = function (node, t) {
                if (window.__shPerfState.audioOptimizer && node && t) {
                  const ly = bawkRef && bawkRef.position ? bawkRef.position.y : 0;
                  const py = ly + 4 * (t.y - ly);
                  if (typeof node._shLastX === "number") {
                    const dx = t.x - node._shLastX;
                    const dy = py - node._shLastY;
                    const dz = t.z - node._shLastZ;
                    if (dx * dx + dy * dy + dz * dz < 0.0025) return;
                  }
                  node._shLastX = t.x;
                  node._shLastY = py;
                  node._shLastZ = t.z;
                }
                return origSetPos.apply(this, arguments);
              };
            }
            const origUpd = Tc.prototype.update;
            if (origUpd) {
              Tc.prototype.update = function () {
                if (!window.__shPerfState.audioOptimizer) return origUpd.apply(this, arguments);
                const listenerPos = bawkRef && bawkRef.position;
                this._shFrame = ((this._shFrame || 0) + 1) % 4;
                for (const ch of this.channels || []) {
                  if (ch && ch.source && ch.follow) {
                    const pos = ch.position;
                    let distant = false;
                    if (listenerPos && pos) {
                      const dx = pos.x - listenerPos.x;
                      const dy = pos.y - listenerPos.y;
                      const dz = pos.z - listenerPos.z;
                      if (dx * dx + dy * dy + dz * dz > 225) distant = true;
                    }
                    if (distant && this._shFrame !== 0) continue;
                    Tc.setNodePosition(ch.node, pos);
                  }
                }
              };
            }
          }
          return origAddChild.apply(this, arguments);
        };
        val.addChild._shHooked = true;
      }

      const origPlay = val.play;
      if (typeof origPlay === "function" && !origPlay._shUiHook) {
        val.play = function (name) {
          const ctx = val && val.audioCtx;
          if (typeof name === "string" && /^(?:ui_|challenge_notify)/.test(name) && ctx && (ctx.state === "suspended" || ctx.state === "interrupted")) {
            const self = this, args = arguments;
            try {
              if (typeof val.resume === "function") val.resume();
              Promise.resolve(ctx.resume()).then(() => {
                if (ctx.state === "running") origPlay.apply(self, args);
              }).catch(() => {});
              return null;
            } catch (_) {}
          }
          return origPlay.apply(this, arguments);
        };
        val.play._shUiHook = true;
      }
    } catch (e) {
      window.__shErr("audio.hook", e);
    }
  }

  if (bawkRef) hookBawk(bawkRef);
  try {
    Object.defineProperty(window, "BAWK", {
      configurable: true,
      enumerable: true,
      get() { return bawkRef; },
      set(v) { bawkRef = v; hookBawk(v); }
    });
  } catch (_) {}

  window.__shSetLegacySounds = function (on) {
    const B = window.BAWK;
    if (!B || !B.sounds) return;
    if (!on) {
      LEGACY_SFX.forEach((s) => { if (B.sounds[s + "_Default"]) B.sounds[s] = B.sounds[s + "_Default"]; });
      return;
    }
    if (!legacyPromise && typeof B.loadSound === "function") {
      legacyPromise = Promise.all(LEGACY_SFX.map((s) => {
        if (B.sounds[s] && !B.sounds[s + "_Default"]) B.sounds[s + "_Default"] = B.sounds[s];
        return Promise.resolve(B.loadSound(LEGACY_BASE + s + ".mp3", s + "_Legacy")).catch(() => {});
      }));
    }
    if (legacyPromise) {
      legacyPromise.then(() => {
        if (!window.__shPerfState.legacySounds) return;
        LEGACY_SFX.forEach((s) => { if (B.sounds[s + "_Legacy"]) B.sounds[s] = B.sounds[s + "_Legacy"]; });
      });
    }
  };
})();

// 7. Rust/WASM Renderer Optimization, Render Scale, & Particle Sync
(function installRustRendererSync() {
  function applyUltrawideCss() {
    if (typeof document === "undefined") return;
    const on = !!(window.__shPerfState.renderScaleEnabled && window.__shPerfState.ultrawideHud !== false);
    let cssEl = document.getElementById("solas-ultrawide-css");
    if (on) {
      if (!cssEl) {
        const p = document.head || document.documentElement;
        if (p) {
          cssEl = document.createElement("style");
          cssEl.id = "solas-ultrawide-css";
          cssEl.textContent = `
            #rustCanvas, #canvas { width: 100vw !important; height: 100vh !important; }
            @media (min-aspect-ratio: 20/9) {
              #inGameUI, #pausePopupWrap, .home-screen-ui {
                max-width: min(100vw, calc(100vh * 1.9)) !important;
                margin-left: auto !important;
                margin-right: auto !important;
              }
            }
          `;
          p.appendChild(cssEl);
        }
      }
    } else if (cssEl) {
      cssEl.remove();
    }
  }
  if (document.head || document.documentElement) applyUltrawideCss();
  else document.addEventListener("DOMContentLoaded", applyUltrawideCss, { once: true });

  window.__shApplyRenderScale = function () {
    applyUltrawideCss();
    window.__shSyncRustWorker && window.__shSyncRustWorker();
    const ar = window.__shActiveRustWorker;
    if (ar && ar.post && ar.lastW > 0 && ar.lastH > 0) {
      try { ar.post(["size", ar.lastW, ar.lastH]); } catch (_) {}
    }
  };

  window.__shSyncCanvasResolution = function () {
    window.__shApplyRenderScale();
  };

  window.__shApplyParticles = function () {
    const S = window.__shPerfState;
    window.__shHideBulletSplats = !!(S.hideBulletSplats || S.noParticles);
    window.__shSyncRustWorker && window.__shSyncRustWorker();
  };

  window.__shPoll(() => {
    if (window.__shPerfState.legacySounds) window.__shSetLegacySounds(true);
  }, 2000, { inMatch: true });
})();

// 8. Live GPU & FPS Diagnostic Tool
window.__shFpsDiagnostic = async function () {
  const raf = (window.__shNativeRAF && window.__shNativeRAF.request) || requestAnimationFrame;
  const times = [];
  await new Promise((resolve) => {
    const t0 = performance.now();
    function step() {
      const now = performance.now();
      times.push(now);
      if (now - t0 < 1000 && times.length < 300) raf(step);
      else resolve();
    }
    raf(step);
  });
  let fps = 0;
  if (times.length >= 2) {
    fps = Math.round(((times.length - 1) * 1000) / Math.max(1, times[times.length - 1] - times[0]));
  }
  let renderer = "Unknown";
  let aa = "Unknown";
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (gl) {
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      renderer = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || "Unknown");
      const attrs = gl.getContextAttributes();
      aa = attrs ? (attrs.antialias ? "Enabled" : "Disabled") : "Unknown";
      const lose = gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
    }
  } catch (_) {}
  const S = window.__shPerfState;
  return {
    fps,
    renderer,
    aa,
    engine: "rust-wasm",
    uncapFps: S.uncapFps,
    targetFps: S.targetFps,
    renderScale: S.renderScale,
    nativeClient: !!window.__SH_NATIVE_CLIENT__
  };
};

// 7. Passive Services WebSocket Observer (captures firebaseId, sessionId & loadout for Loadout Saver)
(function installServicesWsObserver() {
  if (typeof window.WebSocket !== "function" || window.WebSocket.prototype.__shSvcObserved) return;
  const origSend = window.WebSocket.prototype.send;
  if (typeof origSend !== "function") return;
  const observed = new WeakSet();

  function captureAuthAndLoadout(obj) {
    if (!obj || typeof obj !== "object") return;
    window.__shLoadoutAuth = window.__shLoadoutAuth || { firebaseId: "", sessionId: "" };
    if (typeof obj.firebaseId === "string" && obj.firebaseId) {
      window.__shLoadoutAuth.firebaseId = obj.firebaseId;
    }
    if (typeof obj.sessionId === "string" && obj.sessionId) {
      window.__shLoadoutAuth.sessionId = obj.sessionId;
    }
    if (obj.loadout && typeof obj.loadout === "object") {
      try {
        window.__shLastLoadout = JSON.parse(JSON.stringify(obj.loadout));
      } catch (_) {}
    } else if (obj.data && typeof obj.data === "object" && obj.data.loadout && typeof obj.data.loadout === "object") {
      try {
        window.__shLastLoadout = JSON.parse(JSON.stringify(obj.data.loadout));
      } catch (_) {}
    }
    if (obj.data && typeof obj.data === "object") {
      if (typeof obj.data.firebaseId === "string" && obj.data.firebaseId) window.__shLoadoutAuth.firebaseId = obj.data.firebaseId;
      if (typeof obj.data.sessionId === "string" && obj.data.sessionId) window.__shLoadoutAuth.sessionId = obj.data.sessionId;
    }
  }

  function attachMsgListener(ws) {
    if (!ws || observed.has(ws)) return;
    observed.add(ws);
    try {
      ws.addEventListener("message", (ev) => {
        if (!ev || typeof ev.data !== "string" || ev.data[0] !== "{") return;
        try {
          const parsed = JSON.parse(ev.data);
          captureAuthAndLoadout(parsed);
        } catch (_) {}
      });
    } catch (_) {}
  }

  const wrappedSend = function (data) {
    try {
      if (typeof data === "string" && data[0] === "{") {
        const parsed = JSON.parse(data);
        if (parsed && typeof parsed.cmd === "string") {
          window.__shServicesWs = this;
          attachMsgListener(this);
          captureAuthAndLoadout(parsed);
        }
      }
    } catch (_) {}
    return origSend.apply(this, arguments);
  };
  wrappedSend.__shSvcObserved = true;
  window.WebSocket.prototype.send = wrappedSend;
  window.WebSocket.prototype.__shSvcObserved = true;
})();

// ===== 01b-userscript-policy.js =====
// Metadata shared by the editor, the disk import list and every execution.
// Matching narrows the built-in HTTPS game allowlist. No directive can expand it.
const solasScriptPolicy = (() => {
  const maxBytes = 512 * 1024;
  const phases = new Set(["document-start", "document-body", "document-end", "document-idle"]);
  const assetHosts = new Set([
    "cdn.jsdelivr.net", "cdnjs.cloudflare.com", "unpkg.com", "code.jquery.com",
    "ajax.googleapis.com", "raw.githubusercontent.com", "update.greasyfork.org"
  ]);
  const apiNames = [
    "getValue", "setValue", "deleteValue", "listValues", "getValues", "setValues", "deleteValues",
    "addValueChangeListener", "removeValueChangeListener", "addStyle", "addElement",
    "registerMenuCommand", "unregisterMenuCommand", "notification", "log",
    "getResourceText", "getResourceURL", "xmlhttpRequest"
  ];
  const supported = new Set(["GM_info", "GM.info", "GM.getResourceUrl", "GM.xmlHttpRequest",
    ...apiNames.flatMap(key => ["GM_" + key, "GM." + key])]);

  function parseMetaBlock(text) {
    const meta = {
      name: "", namespace: "", version: "", description: "", author: "", supportUrl: "", icon: "",
      matches: [], includes: [], excludes: [], excludeMatches: [], requires: [],
      resources: Object.create(null), grants: [], connects: [], noframes: false,
      runAt: "document-idle", problems: []
    };
    const multi = new Map([
      ["match", "matches"], ["include", "includes"], ["exclude", "excludes"],
      ["exclude-match", "excludeMatches"], ["grant", "grants"], ["require", "requires"],
      ["connect", "connects"]
    ]);
    const names = new Map([
      ["name", "name"], ["description", "description"], ["namespace", "namespace"],
      ["version", "version"], ["author", "author"], ["icon", "icon"], ["icon64", "icon"],
      ["supporturl", "supportUrl"], ["homepage", "supportUrl"], ["homepageurl", "supportUrl"]
    ]);
    let count = 0;
    for (const line of String(text).split(/\r\n?|\n/)) {
      const match = /^\s*\/\/\s*@([^\s]+)(?:\s+(.+?))?\s*$/.exec(line);
      if (!match) continue;
      if (++count > 256 || line.length > 8192) {
        meta.problems.push("Use up to 256 metadata entries of at most 8,192 characters each.");
        break;
      }
      const key = match[1].toLowerCase(), value = (match[2] || "").trim();
      if (names.has(key)) meta[names.get(key)] = value;
      else if (/^(name|description):[a-z-]+$/.test(key)) {
        const field = key.split(":")[0];
        if (!meta[field]) meta[field] = value;
      } else if (multi.has(key)) {
        const list = meta[multi.get(key)];
        if (!value) meta.problems.push("Missing @" + key + " value.");
        else if (!list.includes(value)) list.push(value);
      } else if (key === "run-at") meta.runAt = value.toLowerCase();
      else if (key === "noframes") meta.noframes = true;
      else if (key === "resource") {
        const parts = /^(\S+)\s+(\S+)$/.exec(value);
        if (!parts || Object.hasOwn(meta.resources, parts[1])) meta.problems.push("Invalid or duplicate @resource name.");
        else meta.resources[parts[1]] = parts[2];
      } else if (["unwrap", "webrequest", "run-in"].includes(key)
        || (key === "inject-into" && !["auto", "content"].includes(value.toLowerCase()))
        || (key === "sandbox" && !/^(?:DOM|JavaScript)$/i.test(value))) {
        meta.problems.push("Unsupported @" + key + ". Scripts run in the Solas overlay only.");
      }
    }
    return meta;
  }

  function headers(code) {
    return String(code).matchAll(/^[\t \uFEFF]*\/\/\s*==UserScript==[ \t]*\r?$([\s\S]*?)^[ \t]*\/\/\s*==\/UserScript==[ \t]*\r?$/gmi);
  }
  function parseAllMetas(code) {
    return Array.from(headers(code), m => parseMetaBlock(m[1]));
  }
  function parseMeta(code) {
    const first = headers(code).next().value;
    return parseMetaBlock(first ? first[1] : "");
  }

  // Literal text plus '*' globs. Do not compile user-controlled regular expressions
  // on the client UI thread. A wildcard in the host never consumes path characters.
  function glob(pattern, input) {
    let p = 0, i = 0, star = -1, mark = 0;
    while (i < input.length) {
      if (pattern[p] === "*") { star = p++; mark = i; }
      else if (pattern[p] === input[i]) { ++p; ++i; }
      else if (star !== -1) { p = star + 1; i = ++mark; }
      else return false;
    }
    while (pattern[p] === "*") ++p;
    return p === pattern.length;
  }

  function splitPattern(pattern, include) {
    if (pattern.length > 1024 || /[\s\\#]/.test(pattern)) return null;
    if (pattern === "<all_urls>" || pattern === "*") return { any: true };
    if (pattern.startsWith("/")) return null;
    if (include) pattern = pattern.replace(/^http\*:\/\//i, "*://");
    const parts = /^(\*|https?):\/\/([^/]+)(\/.*)?$/i.exec(pattern);
    if (!parts) return include && !pattern.includes("://") ? { glob: pattern } : null;
    const [, scheme, rawHost, path] = parts;
    const host = rawHost.toLowerCase();
    if (!path && !include) return null;
    if (include ? !/^[a-z0-9*.-]+$/.test(host) :
      host !== "*" && !/^(?:\*\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*$/.test(host)) return null;
    return { scheme: scheme.toLowerCase(), host, path: path || "/*" };
  }
  function matches(pattern, u, include) {
    const parsed = splitPattern(pattern, include);
    if (!parsed) return false;
    if (parsed.any) return true;
    if (parsed.glob) return glob(parsed.glob, u.origin + u.pathname + u.search);
    if (parsed.scheme !== "*" && parsed.scheme + ":" !== u.protocol) return false;
    const h = parsed.host;
    const hostOK = h === "*" || h === u.hostname ||
      (!include && h.startsWith("*.") && (u.hostname === h.slice(2) || u.hostname.endsWith(h.slice(1)))) ||
      (include && glob(h, u.hostname));
    return hostOK && glob(parsed.path, u.pathname + u.search);
  }
  function sensitiveURL(u) {
    // Account callbacks may carry encoded paths or credentials in the fragment.
    let path, params;
    try {
      path = decodeURIComponent(u.pathname);
      params = decodeURIComponent(u.search + u.hash);
    } catch (_) { return true; }
    return /(?:^|\/)(?:auth|oauth2?|login|sign-?in|account|password|reset|payment|checkout|__)(?:\/|$)/i.test(path)
      || /(?:[?#&]|^)(?:code|(?:access_|id_|refresh_|auth_)?token|password|secret|api_?key)=/i.test(params);
  }
  function urlMatches(meta, href = location.href) {
    const u = solasGameURL(href);
    if (!u || (window.top && window.self !== window.top) || sensitiveURL(u)) return false;
    if (meta.excludes.some(p => matches(p, u, true)) || meta.excludeMatches.some(p => matches(p, u, false))) return false;
    return (!meta.matches.length && !meta.includes.length) ||
      meta.matches.some(p => matches(p, u, false)) || meta.includes.some(p => matches(p, u, true));
  }

  function assetURL(input) {
    let url;
    try { url = new URL(input); } catch (_) { throw new Error("Expected an absolute HTTPS asset URL."); }
    if (url.protocol !== "https:" || url.username || url.password || url.port || !assetHosts.has(url.hostname)) {
      throw new Error("Only supported public HTTPS asset hosts are allowed.");
    }
    if (sensitiveURL(url)) throw new Error("Do not use account or credential URLs for assets.");
    if (url.hash && !/^#sha256=[a-f\d]{64}$/i.test(url.hash)) throw new Error("Use a SHA-256 hex digest for asset integrity.");
    return url;
  }

  function check(code, meta) {
    const first = headers(code).next().value;
    const errors = [...meta.problems];
    if (!first || code.slice(0, first.index).trim()) {
      errors.push("Paste a complete // ==UserScript== header followed by the script.");
    } else if (headers(code.slice(first.index + first[0].length)).next().value) {
      errors.push("Import one userscript at a time.");
    } else if (!code.slice(first.index + first[0].length).trim()) errors.push("The script has no code below its header.");
    if (!meta.name) errors.push("Add a nonempty @name.");
    if (!phases.has(meta.runAt)) errors.push("Unsupported @run-at " + meta.runAt + ".");
    for (const [directive, list, include] of [
      ["match", meta.matches, false], ["exclude-match", meta.excludeMatches, false],
      ["include", meta.includes, true], ["exclude", meta.excludes, true]
    ]) {
      if (list.some(p => !splitPattern(p, include))) errors.push("Invalid @" + directive + ". Use an HTTP(S) wildcard pattern without a fragment or regular expression.");
    }
    if (meta.grants.includes("none") && meta.grants.length !== 1) errors.push("Use @grant none on its own.");
    for (const g of meta.grants) {
      if (g !== "none" && !supported.has(g)) errors.push("Unsupported @grant " + g + ". No privileged or page access.");
    }
    if (meta.connects.some(h => !assetHosts.has(h.toLowerCase()))) {
      errors.push("@connect must name a supported public asset host. Wildcards are disabled.");
    }
    if (meta.grants.some(g => /^GM[._]xmlhttprequest$/i.test(g)) && !meta.connects.length) {
      errors.push("Add an explicit @connect for the public asset host.");
    }
    const urls = [...meta.requires, ...Object.values(meta.resources)];
    if (urls.length > 12) errors.push("Use at most 12 dependencies.");
    for (const raw of urls) {
      try { assetURL(raw); } catch (e) { errors.push(e.message); }
    }
    return [...new Set(errors)];
  }
  function allowed(meta, grant) {
    // Existing header-only Solas scripts keep the non-network GM helpers.
    if (!meta.grants.length) return !/xmlhttprequest/i.test(grant);
    return meta.grants.includes(grant);
  }
  return { maxBytes, parseMeta, parseAllMetas, check, urlMatches, assetURL, allowed, apiNames };
})();

// ===== 01c-userscript-guest.js =====
// This function is serialized as the trusted bootstrap of a sandboxed, opaque
// document. No userscript source ever runs in Solas' own JavaScript realm.
function solasOverlayGuest() {
  "use strict";
  const nonce = document.currentScript.nonce;
  const channel = new MessageChannel();
  const port = channel.port1;
  const send = port.postMessage.bind(port);
  const commands = new Map(), listeners = new Map(), requests = new Map();
  let seq = 1;
  let domReady = false, loaded = false;
  document.addEventListener("DOMContentLoaded", () => { domReady = true; }, { once: true });
  window.addEventListener("load", () => { loaded = true; }, { once: true });

  const fail = reason => send({ type: "error", message: String(reason?.message || reason || "Script failed").slice(0, 320) });
  window.addEventListener("error", e => { e.preventDefault(); fail(e.error || e.message); });
  window.addEventListener("unhandledrejection", e => { e.preventDefault(); fail(e.reason); });
  port.onmessage = event => {
    const payload = event.data;
    if (payload.type !== "init") return;

    const { info, resources, source, grants } = payload;
    const store = Object.assign(Object.create(null), payload.values);
    const clone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
    const get = (key, fallback) => Object.hasOwn(store, key) ? clone(store[key]) : fallback;
    function put(key, value, remove = false) {
      key = String(key);
      const oldValue = get(key);
      if (remove) delete store[key];
      else {
        if (value === undefined) throw new TypeError("GM values must be JSON data.");
        store[key] = clone(value);
      }
      const json = JSON.stringify(store);
      if (json.length > 131072 || new TextEncoder().encode(json).length > 131072) {
        if (oldValue === undefined) delete store[key];
        else store[key] = oldValue;
        throw new Error("Script storage exceeds 128 KiB.");
      }
      send({ type: "store", json, remove });
      for (const listener of listeners.values()) {
        if (listener.key === key && oldValue !== value) listener.fn(key, oldValue, get(key), false);
      }
    }

    function addStyle(css) {
      const el = document.createElement("style");
      el.textContent = String(css);
      document.head.appendChild(el);
      const id = seq++;
      let last;
      const sync = () => {
        const current = el.isConnected && !el.disabled ? el.textContent : "";
        if (last !== current) send({ type: "style", id, css: current });
        last = current;
      };
      sync();
      const observer = new MutationObserver(sync);
      observer.observe(el, { childList: true, characterData: true, subtree: true });
      observer.observe(document.head, { childList: true });
      return el;
    }
    function addElement(parent, tag, attrs) {
      if (typeof parent === "string") {
        attrs = tag;
        tag = parent;
        parent = tag.toLowerCase() === "style" ? document.head : document.body;
      }
      if (!/^(?:div|span|p|b|strong|i|em|small|section|aside|header|footer|h[1-6]|ul|li|ol|br|pre|code|canvas|img|style)$/i.test(tag)) {
        throw new Error("GM_addElement only supports presentation elements in the overlay.");
      }
      const el = document.createElement(tag);
      for (const [key, value] of Object.entries(attrs || {})) {
        if (key === "textContent") el.textContent = String(value);
        else if (/^(?:id|class|style|title|alt|width|height|role|data-[\w-]+|aria-[\w-]+)$/i.test(key)
          || (key === "src" && /^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(value))) el.setAttribute(key, String(value));
        else throw new Error("Unsupported GM_addElement attribute: " + key);
      }
      (parent || document.body).appendChild(el);
      return el;
    }

    function request(details, modern) {
      const id = seq++;
      const d = details || {};
      let resolve, reject;
      const result = modern ? new Promise((ok, err) => { resolve = ok; reject = err; }) : {};
      requests.set(id, { d, resolve, reject });
      result.abort = () => send({ type: "abort", id });
      if (d.data != null || d.headers || d.user || d.password || d.cookie || d.anonymous === false) {
        requests.delete(id);
        throw new Error("Only anonymous GET without custom headers is supported.");
      }
      send({ type: "get", id, url: String(d.url || ""), method: String(d.method || "GET").toUpperCase(),
        responseType: d.responseType || "text", timeout: Number(d.timeout || 0) });
      return result;
    }

    const api = {
      getValue: get,
      setValue: (key, value) => put(key, value),
      deleteValue: key => put(key, undefined, true),
      listValues: () => Object.keys(store),
      getValues(keys) {
        if (keys == null) return clone(store);
        const pairs = Array.isArray(keys) ? keys.map(k => [k, undefined]) : Object.entries(keys);
        return Object.fromEntries(pairs.map(([k, fallback]) => [k, get(k, fallback)]));
      },
      setValues: values => { for (const [k, v] of Object.entries(values)) put(k, v); },
      deleteValues: keys => { for (const k of keys) put(k, undefined, true); },
      addValueChangeListener(key, fn) {
        const id = seq++;
        listeners.set(id, { key: String(key), fn });
        return id;
      },
      removeValueChangeListener: id => listeners.delete(Number(id)),
      addStyle, addElement,
      getResourceText: name => Object.hasOwn(resources, name) ? resources[name].text : undefined,
      getResourceURL: name => Object.hasOwn(resources, name) ? resources[name].url : undefined,
      registerMenuCommand(caption, fn) {
        if (typeof fn !== "function") throw new TypeError("Menu commands need a callback.");
        const id = seq++;
        commands.set(id, fn);
        send({ type: "menu", id, caption: String(caption) });
        return id;
      },
      unregisterMenuCommand(id) {
        commands.delete(Number(id));
        send({ type: "unmenu", id: Number(id) });
      },
      notification(value, title) {
        const msg = typeof value === "string" ? [title, value] : [value?.title, value?.text];
        send({ type: "toast", text: msg.filter(Boolean).join(" · ") });
      },
      log: (...args) => console.log("[" + info.script.name + "]", ...args),
      xmlhttpRequest: d => request(d, false)
    };

    const modern = { info };
    Object.defineProperty(window, "GM_info", { value: info });
    for (const grant of grants) {
      const key = grant.slice(3);
      const fn = api[key === "getResourceUrl" ? "getResourceURL" : key];
      if (grant.startsWith("GM_")) Object.defineProperty(window, grant, { value: fn });
      else if (key === "xmlHttpRequest" || key === "xmlhttpRequest") modern[key] = d => request(d, true);
      else modern[key] = async (...args) => fn(...args);
    }
    if (!info.script.grant.includes("none")) Object.defineProperty(window, "GM", { value: Object.freeze(modern) });

    port.onmessage = ({ data }) => {
      if (data.type === "command") {
        const fn = commands.get(data.id);
        if (fn) Promise.resolve().then(() => fn()).catch(fail);
      } else if (data.type === "response") {
        const pending = requests.get(data.id);
        if (!pending) return;
        requests.delete(data.id);
        const { d, resolve, reject } = pending;
        if (data.error) {
          const err = new Error(data.error);
          if (reject) reject(err);
          const handler = d[data.event] || d.onerror;
          if (handler) handler(err);
          else if (!reject) fail(err);
        } else {
          if (resolve) resolve(data.result);
          if (d.onload) d.onload(data.result);
        }
      }
    };

    // Never concatenate user text into the host document or into srcdoc markup.
    // The nonce is valid only in this opaque, network-restricted frame.
    const script = document.createElement("script");
    script.nonce = nonce;
    script.textContent = "(async function () {\n" + source + "\n}).call(window)";
    const report = result => {
      Promise.resolve(result).then(() => send({ type: "running" }), fail);
    };
    Object.defineProperty(window, "__solasReport", { value: report, configurable: true });
    script.textContent = "window.__solasReport(" + script.textContent + ");";
    document.head.appendChild(script);
    script.remove();
    delete window.__solasReport;
    // Frame creation can finish after early scripts' DOM-ready events.
    if (["document-start", "document-body"].includes(info.script["run-at"])) {
      if (domReady) document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
      if (loaded) window.dispatchEvent(new Event("load"));
    }
  };
  window.parent.postMessage("solas:overlay-ready", "*", [channel.port2]);
}

// ===== 02-userscript-runtime.js =====
// 02-userscript-runtime.js — private controller for the Right Shift Userscripts tab.
const ShellHelperGM = (function () {
  const { parseMeta, parseAllMetas, urlMatches, assetURL, maxBytes, allowed } = solasScriptPolicy;
  const STORE_KEY = "sh-userscripts-v2";
  const GM_PREFIX = "sh-gm-store:";
  const runs = new Map();
  const failures = new Map();
  const disk = solasHost === window ? [] : (solasHost.diskScripts || []);
  const changed = () => document.dispatchEvent(new Event("sh:userscripts-updated"));
  const notify = (text, type = "err") => window.__shToast?.(text, { type });

  // ---------------------------------------------------------------------------
  // Function & Call-Site Anti-Cheat Scanner
  //    Strips JS comments & CSS/HTML template blobs first so words in comments
  //    or theme CSS never trigger false positives, while accurately detecting
  //    scripts that implement or invoke Aimbot, ESP/Wallhack, Silent-Aim,
  //    Anti-Bloom, Hitbox scaling, WASM aim hooks, or packet tampering.
  // ---------------------------------------------------------------------------
  function extractExecutableCode(raw) {
    const s = String(raw || "");
    const n = s.length;
    const codeParts = [];
    const shortStrings = [];
    let i = 0;

    const looksLikeCssOrMarkup = (lit) => {
      if (lit.length < 48) return false;
      if (/<\/?(?:div|span|style|section|button|input|label|svg|table)\b/i.test(lit)) return true;
      if (/[:;][^{}]{1,140}\{[^}]*:[^}]*;/.test(lit) || /:root\s*\{/.test(lit) || /!important/.test(lit)) return true;
      return false;
    };

    function scanRange(endAtTemplateBrace) {
      while (i < n) {
        const ch = s[i];
        const next = i + 1 < n ? s[i + 1] : "";

        if (endAtTemplateBrace && ch === "}") {
          i++;
          return;
        }
        // Single-line comment
        if (ch === "/" && next === "/") {
          i += 2;
          while (i < n && s[i] !== "\n" && s[i] !== "\r") i++;
          codeParts.push("\n");
          continue;
        }
        // Multi-line comment
        if (ch === "/" && next === "*") {
          i += 2;
          while (i < n && !(s[i] === "*" && s[i + 1] === "/")) i++;
          i += 2;
          codeParts.push(" ");
          continue;
        }
        // Single or double quoted string
        if (ch === "'" || ch === '"') {
          const quote = ch;
          i++;
          const start = i;
          while (i < n && s[i] !== quote) {
            if (s[i] === "\\") i += 2;
            else i++;
          }
          const lit = s.slice(start, i);
          if (i < n) i++;
          if (!looksLikeCssOrMarkup(lit)) {
            if (lit.length <= 96) shortStrings.push(lit);
            codeParts.push('"' + (lit.length <= 64 ? lit.replace(/["\\\r\n]/g, " ") : "") + '"');
          } else {
            codeParts.push('""');
          }
          continue;
        }
        // Template literal (preserve ${...} executable expressions, strip CSS/HTML body)
        if (ch === "`") {
          i++;
          let chunk = "";
          while (i < n && s[i] !== "`") {
            if (s[i] === "\\") {
              chunk += s.slice(i, i + 2);
              i += 2;
            } else if (s[i] === "$" && s[i + 1] === "{") {
              if (chunk && !looksLikeCssOrMarkup(chunk) && chunk.length <= 96) shortStrings.push(chunk);
              chunk = "";
              i += 2;
              codeParts.push(" (");
              scanRange(true);
              codeParts.push(") ");
            } else {
              chunk += s[i++];
            }
          }
          if (i < n) i++;
          if (chunk && !looksLikeCssOrMarkup(chunk) && chunk.length <= 96) {
            shortStrings.push(chunk);
            codeParts.push('"' + chunk.replace(/["\\\r\n]/g, " ") + '"');
          } else {
            codeParts.push('""');
          }
          continue;
        }

        codeParts.push(ch);
        i++;
      }
    }

    scanRange(false);
    return {
      execCode: codeParts.join(""),
      shortStringsText: shortStrings.join("\n")
    };
  }

  const CHEAT_META_SIGNATURES = [
    { rx: /\b(shellhax|libertymutual|statefarm\s*client|statefarmclient)\b/i, category: "Cheat Client", label: "Known cheat client signature" },
    { rx: /\b(caringjellyemu|onlypuppy7\/libertymutual|hydroflame52\d*\/statefarm)\b/i, category: "Cheat Client", label: "Known cheat client repository/author" },
    { rx: /\b(aimbot|aimlock|silent[\s_-]*aim|semi[\s_-]*silent|wallhack|triggerbot|spinbot)\b/i, category: "Aimbot / Wallhack", label: "Aimbot / Wallhack metadata declaration" },
    { rx: /\b(anti[\s_-]*bloom|no[\s_-]*spread|esp\s*\+\s*aim|aimbot\s*\+\s*esp|see\s+through\s+walls)\b/i, category: "Aimbot / ESP", label: "Cheat overlay metadata declaration" }
  ];

  // Function & call-site rules evaluated strictly on comment/CSS-stripped executable JS
  const CHEAT_FUNCTION_RULES = [
    {
      category: "Aimbot",
      label: "Aimbot / Silent-Aim function call or hook",
      rx: /\b(calcAimAngles|computeSilentAngles|dirToYawPitch|setToYawPitch|coordsForYawPitch|predictPositionSF|predictBloom|predictBloomSmooth|rayCollidesWithPlayer|getLineOfSightNative|set_mouse_params|beforeFiring|SSH_SERVERSYNC|realPointerListener|updateAimbot|_aimMouse|_aimTraceFlush|aimbotAntiSnap|enableAimbot)\b/
    },
    {
      category: "Aimbot",
      label: "Aimbot / Silent-Aim / Triggerbot module logic",
      rx: /\b(aimbot|aimlock|silentAim|semiSilent|silentSync|autoAim|triggerbot|spinbot)\s*(?:[:=(.\[]|\?\.)/i
    },
    {
      category: "Aimbot",
      label: "Aimbot / Silent-Aim symbol definition",
      rx: /\b(?:function|const|let|var)\s+(aimbot|aimlock|silentAim|semiSilent|silentSync|autoAim|triggerbot|spinbot)\b/i
    },
    {
      category: "ESP / Wallhack",
      label: "ESP / Wallhack rendering function",
      rx: /\b(playerESP|ammoESP|grenadeESP|itemEsp|enableESP|enableTracers|renderESP|drawEsp|clearESP|disposeEspFor|ensureEspBox|ensureEspTracer|updateEspTracer|pierceWalls|_espLoop|_espSurface)\b/
    },
    {
      category: "Exploit",
      label: "Anti-bloom / No-spread / Packet cheat function",
      rx: /\b(antiBloom|bloomSmooth|noSpread|grenadeMax|antiSneak|forceMainThreadEngine)\b/
    }
  ];

  function scanScriptForCheats(code, meta) {
    const src = String(code || "");
    const primaryMeta = meta || parseMeta(src);
    const allMetas = parseAllMetas(src);
    if (!allMetas.length) allMetas.push(primaryMeta);

    const reasons = [];
    const categories = [];
    const pushHit = (category, label) => {
      if (!reasons.includes(label)) reasons.push(label);
      if (category && !categories.includes(category)) categories.push(category);
    };

    // 1. Metadata scan across ALL ==UserScript== blocks in the payload
    for (const m of allMetas) {
      const metaText = [m.name, m.namespace, m.author, m.description, m.supportUrl].filter(Boolean).join(" \n ");
      for (const rule of CHEAT_META_SIGNATURES) {
        if (rule.rx.test(metaText)) pushHit(rule.category, rule.label);
      }
    }

    // 2. Strip comments and CSS/HTML blobs so only actual JS code & short tokens are inspected
    const { execCode, shortStringsText } = extractExecutableCode(src);

    for (const rule of CHEAT_FUNCTION_RULES) {
      if (rule.rx.test(execCode)) pushHit(rule.category, rule.label);
    }

    // 3. Engine & network call-site exploit checks
    if (/WebAssembly\s*\.\s*instantiate(?:Streaming)?\b/.test(execCode) && /\b(game_mouse_move|game_frame)\b/.test(execCode + "\n" + shortStringsText)) {
      pushHit("Exploit", "WASM engine aim/frame export hooking");
    }
    if (/Worker\s*\.\s*prototype\s*\.\s*postMessage\b/.test(execCode) && /\b(set_look|mouse_move)\b/.test(shortStringsText)) {
      pushHit("Aimbot", "Worker camera/mouse look injection");
    }
    if (/\bWorker unavailable\b/.test(shortStringsText) && /\bError\s*\(/.test(execCode)) {
      pushHit("Exploit", "Rust worker downgrade exploit");
    }
    if (/arr\s*\[\s*0\s*\]\s*===?\s*49\b/.test(execCode) && /arr\s*\[\s*1\s*\]\s*=\s*255\b/.test(execCode)) {
      pushHit("Exploit", "Binary grenade packet tampering");
    }
    if (/arr\s*\[\s*0\s*\]\s*===?\s*39\b/.test(execCode) && /\bconstructChatPacket\b/.test(execCode)) {
      pushHit("Exploit", "Binary WebSocket packet spam exploit");
    }
    if (/\b(?:bodyMesh\s*\.\s*scaling\s*\.\s*(?:set|x|y|z)|eggSize\s*=)\b/.test(execCode) && /\b(?:players|roster|enemy)\b/i.test(execCode)) {
      pushHit("Exploit", "Enemy hitbox / model scaling");
    }

    // 4. Multi-signal behavioral call-site detection (requires concrete enemy enumeration + aim/ESP calls)
    const hasEnemyEnum = /\b(hud\s*\.\s*positions|hud\s*\.\s*roster|extractEnemies|ss\s*\.\s*players|yourPlayer)\b/.test(execCode);
    const hasEspRenderCall = /\b(worldToScreen|BOX_EDGES|CreateLineSystem|setDepthFunction|forceWireframe|alwaysSelectAsActiveMesh)\b/.test(execCode)
      || /\brenderingGroupId\s*=\s*[123]\b/.test(execCode);
    const hasAimSolverCall = /\b(radianDiff|radianAngleDiff|calcYaw|calculateYaw|calculatePitch)\b/.test(execCode)
      || (/Math\s*\.\s*atan2\s*\(/.test(execCode) && /\b(targetYaw|targetPitch)\b/.test(execCode));
    const hasSyntheticLookCall = (/\bMouseEvent\s*\(\s*["']mousemove["']/.test(execCode) && /\bmovementX\b/.test(execCode))
      || /\b(set_look|mouse_move)\b/.test(shortStringsText);

    if (hasEnemyEnum && hasEspRenderCall) {
      pushHit("ESP / Wallhack", "ESP entity projection & overlay rendering calls");
    }
    if (hasAimSolverCall && hasSyntheticLookCall) {
      pushHit("Aimbot", "Automated yaw/pitch solver & synthetic mouse look dispatch");
    }

    return {
      blocked: reasons.length > 0,
      name: primaryMeta.name || "Untitled Userscript",
      reasons,
      categories
    };
  }

  // Always parse the actual source again. Never trust serialized metadata, status
  // flags or a previous scan result when deciding which permissions to grant.
  function inspect(raw) {
    const code = String(raw ?? "").trim();
    if (!code || code.length > maxBytes || new TextEncoder().encode(code).length > maxBytes) {
      return { blocked: true, reasons: [code ? "Scripts are limited to 512 KiB." : "Paste or choose a userscript first."] };
    }
    const meta = parseMeta(code);
    try {
      const scan = scanScriptForCheats(code, meta);
      const reasons = [...scan.reasons, ...solasScriptPolicy.check(code, meta)];
      return { meta, name: meta.name, reasons, categories: scan.categories, blocked: reasons.length > 0,
        matchesPage: !reasons.length && urlMatches(meta) };
    } catch (_) {
      return { blocked: true, reasons: ["Could not safely inspect this script. Check the source and metadata."] };
    }
  }

  function loadScripts() {
    const current = window.__shLSJson(STORE_KEY, null);
    const saved = current ?? window.__shLSJson("sh-userscripts-v1", []);
    const list = [];
    if (!Array.isArray(saved)) return list;
    for (const item of saved) {
      if (!item || typeof item.code !== "string" || typeof item.id !== "string" || !item.id) continue;
      const code = item.code.replace(/\r\n?/g, "\n").trim();
      if (list.some(x => x.id === item.id || x.code === code)) continue;
      const check = inspect(code);
      // Old versions silently enabled disk imports. Retain the code and keybinds,
      // but require one explicit approval under the new permission model.
      const reviewRequired = !current || item.reviewRequired === true;
      list.push({ id: item.id, code, filename: String(item.filename || ""), bind: String(item.bind || ""),
        reviewRequired, enabled: !reviewRequired && item.enabled === true && !check.blocked, meta: check.meta || parseMeta(""),
        issues: check.reasons });
    }
    return list;
  }
  let entries = loadScripts();
  function commit(next) {
    const data = next.map(({ id, code, filename, bind, enabled, reviewRequired }) =>
      ({ id, code, filename, bind, enabled, reviewRequired }));
    if (!window.__shLSWrite(STORE_KEY, JSON.stringify(data), "gm.list")) {
      notify("Could not save userscripts. Check site storage or free some space.");
      return false;
    }
    entries = next;
    return true;
  }
  const get = id => entries.find(s => s.id === id);
  const sameScript = (a, b) => a.name === b.name && a.namespace === b.namespace;

  function saveScript(raw, opts = {}) {
    const review = inspect(raw);
    if (review.blocked) return review;
    const { meta } = review;
    const previous = opts.id && get(opts.id);
    if (opts.id && !previous) return { blocked: true, reasons: ["This script is no longer installed."] };
    if (entries.some(s => s !== previous && sameScript(s.meta, meta))) {
      return { blocked: true, reasons: ["Already installed. Use Edit on the existing script to update it."] };
    }
    const entry = {
      id: previous?.id || "usr:" + crypto.randomUUID(),
      filename: String(opts.filename || previous?.filename || ""),
      code: String(raw).replace(/\r\n?/g, "\n").trim(), bind: previous?.bind || "", enabled: opts.enabled === true, meta, issues: []
    };
    const next = previous ? entries.map(s => s === previous ? entry : s) : [...entries, entry];
    if (!commit(next)) return { blocked: true, reasons: ["Storage failed. The script was not saved."] };
    stop(entry.id);
    failures.delete(entry.id);
    if (entry.enabled) schedule(entry);
    changed();
    return entry;
  }

  function setEnabled(id, enabled) {
    const entry = get(id);
    if (!entry) return false;
    if (enabled && entry.reviewRequired) { notify("Review this imported script in Userscripts before enabling it."); return false; }
    if (enabled && entry.issues.length) { notify(entry.issues.join(" ")); return false; }
    const next = { ...entry, enabled: !!enabled };
    if (!commit(entries.map(s => s === entry ? next : s))) {
      if (!enabled) {
        entry.enabled = false;
        stop(id);
        notify("Stopped for this page only. Storage failed, so it may run again after reload.");
        changed();
      }
      return false;
    }
    stop(id);
    failures.delete(id);
    if (next.enabled) schedule(next);
    changed();
    return true;
  }
  function setBind(id, bind) {
    const entry = get(id);
    if (!entry) return false;
    const old = entry.bind;
    entry.bind = String(bind || "");
    if (!commit(entries)) { entry.bind = old; return false; }
    changed();
    return true;
  }
  function remove(id) {
    if (!get(id) || !commit(entries.filter(s => s.id !== id))) return false;
    stop(id);
    failures.delete(id);
    try { localStorage.removeItem(GM_PREFIX + id); } catch (_) { notify("Could not clear this script's saved values."); }
    changed();
    return true;
  }

  function stop(id) {
    const run = runs.get(id);
    if (!run) return;
    runs.delete(id);
    run.controller.abort();
    run.observer?.disconnect();
    clearTimeout(run.timeout);
    clearTimeout(run.idleTimer);
    if (run.idle != null) window.cancelIdleCallback?.(run.idle);
    run.port?.close();
    run.frame?.remove();
    if (run.blob) URL.revokeObjectURL(run.blob);
    for (const el of run.styles.values()) el.remove();
    run.commands.clear();
  }
  function active(run) {
    return runs.get(run.entry.id) === run && run.entry.enabled && urlMatches(run.entry.meta);
  }
  function fail(run, error) {
    if (runs.get(run.entry.id) !== run) return;
    const text = String(error?.message || error || "Execution failed").slice(0, 320);
    stop(run.entry.id);
    failures.set(run.entry.id, text);
    notify(run.entry.meta.name + " · " + text);
    changed();
  }
  function status(entry) {
    const run = runs.get(entry.id);
    if (entry.issues.length) return "Unsupported";
    if (!entry.enabled) return "Disabled";
    if (!urlMatches(entry.meta)) return "URL excluded";
    if (failures.has(entry.id)) return "Error";
    return run?.state || "Waiting";
  }

  // One generation owns every listener, fetch, frame and style for a script.
  // A removed or replaced generation must never start after a delayed callback.
  function schedule(entry) {
    if (!entry.enabled || entry.issues.length || !urlMatches(entry.meta) || runs.has(entry.id)) return false;
    const run = { entry, controller: new AbortController(), styles: new Map(), commands: new Map(),
      requests: new Map(), state: "Waiting" };
    runs.set(entry.id, run);
    const { signal } = run.controller;
    const phase = entry.meta.runAt;
    const begin = () => {
      if (!active(run)) return;
      run.state = "Loading";
      changed();
      start(run).catch(e => fail(run, e));
    };
    const afterDOM = () => {
      if (!active(run)) return;
      if (phase !== "document-idle") return begin();
      if (window.requestIdleCallback) run.idle = window.requestIdleCallback(begin, { timeout: 750 });
      else run.idleTimer = setTimeout(begin, 0);
    };
    if (phase === "document-start" || phase === "document-body") {
      const ready = () => phase === "document-start" ? document.documentElement : document.body;
      if (ready()) begin();
      else {
        run.observer = new MutationObserver(() => {
          if (ready()) { run.observer.disconnect(); begin(); }
        });
        run.observer.observe(document, { childList: true, subtree: true });
      }
    } else if (document.readyState === "complete" ||
      (document.readyState === "interactive" && performance.getEntriesByType?.("navigation")[0]?.domContentLoadedEventStart)) {
      afterDOM();
    } else document.addEventListener("DOMContentLoaded", afterDOM, { once: true, signal });
    return true;
  }

  // Use the web platform's normal CORS policy. No cookies, custom headers,
  // redirects, local URLs, or native network/file bridge.
  async function readAsset(input, signal, timeout = 12000) {
    const url = assetURL(input);
    const expected = url.hash.slice(8).toLowerCase();
    url.hash = "";
    const ctrl = new AbortController();
    const abort = () => ctrl.abort();
    if (signal.aborted) throw new Error("Cancelled.");
    signal.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(abort, Math.max(1, Math.min(timeout || 12000, 15000)));
    try {
      const response = await fetch(url.href, {
        method: "GET", mode: "cors", credentials: "omit", redirect: "error",
        referrerPolicy: "no-referrer", signal: ctrl.signal
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      if (!response.body) throw new Error("Missing response.");
      if (Number(response.headers.get("content-length")) > maxBytes) {
        await response.body.cancel();
        throw new Error("Asset exceeds 512 KiB.");
      }
      const reader = response.body.getReader();
      const chunks = [];
      let size = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > maxBytes) { await reader.cancel(); throw new Error("Asset exceeds 512 KiB."); }
        chunks.push(value);
      }
      const bytes = new Uint8Array(size);
      let offset = 0;
      for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
      if (expected) {
        const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
        const hex = Array.from(hash, n => n.toString(16).padStart(2, "0")).join("");
        if (hex !== expected) throw new Error("SHA-256 mismatch.");
      }
      return { response, bytes, text: new TextDecoder().decode(bytes) };
    } catch (e) {
      if (ctrl.signal.aborted) throw new Error(signal.aborted ? "Request cancelled." : "Request timed out.");
      throw new Error(url.hostname + " · " + (e.message === "Failed to fetch" ? "Network or CORS rejected the request." : e.message));
    } finally {
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
    }
  }
  function resourceData(asset) {
    const mime = (asset.response.headers.get("content-type") || "").split(";")[0].toLowerCase();
    const type = /^(?:image\/(?:png|webp|jpeg|gif)|text\/(?:css|plain)|application\/json)$/.test(mime) ? mime : "text/plain";
    let binary = "";
    for (let i = 0; i < asset.bytes.length; i += 8192) binary += String.fromCharCode(...asset.bytes.subarray(i, i + 8192));
    return { text: asset.text, url: "data:" + type + ";base64," + btoa(binary) };
  }
  async function handleGet(run, msg) {
    const { id, method, responseType, url } = msg;
    const { meta } = run.entry;
    const controller = new AbortController();
    const cancel = () => controller.abort();
    const signal = run.controller.signal;
    signal.addEventListener("abort", cancel, { once: true });
    run.requests.set(id, controller);
    try {
      if (method !== "GET" || !["json", "text", "arraybuffer", "blob"].includes(responseType)) {
        throw new Error("Use an anonymous GET with text, json, blob or arraybuffer.");
      }
      if (!meta.connects.some(h => h.toLowerCase() === assetURL(url).hostname)) {
        throw new Error("This host was not approved by @connect.");
      }
      const asset = await readAsset(url, controller.signal, msg.timeout);
      if (!active(run)) return;
      const response = responseType === "json" ? JSON.parse(asset.text)
        : responseType === "arraybuffer" ? asset.bytes.buffer
        : responseType === "blob" ? new Blob([asset.bytes], { type: "application/octet-stream" }) : asset.text;
      run.port.postMessage({ type: "response", id, result: { status: asset.response.status,
        statusText: asset.response.statusText, readyState: 4, finalUrl: asset.response.url,
        responseText: asset.text, response, responseHeaders: "content-type: " + (asset.response.headers.get("content-type") || "") } });
    } catch (e) {
      if (active(run)) run.port.postMessage({ type: "response", id, error: e.message,
        event: controller.signal.aborted ? "onabort" : e.message === "Request timed out." ? "ontimeout" : "onerror" });
    } finally {
      signal.removeEventListener("abort", cancel);
      run.requests.delete(id);
    }
  }

  // The overlay owns its full CSS. Project only a narrow presentation subset
  // onto game elements. Never pass raw selectors or declarations to the page.
  function themeCSS(css) {
    if (!css || typeof CSSStyleSheet !== "function" || !CSSStyleSheet.prototype.replaceSync) return "";
    const sheet = new CSSStyleSheet();
    if (/[\\@]/.test(css)) return "";
    sheet.replaceSync(css);
    const output = [];
    for (const rule of sheet.cssRules) {
      if (rule.type !== 1 || rule.cssRules?.length) continue;
      const selector = rule.selectorText;
      if (!/^[a-zA-Z0-9_.#, >*-]+$/.test(selector) && selector !== ":root") continue;
      const declarations = [];
      for (const property of rule.style) {
        if (!/^(?:color|background-color|border(?:-(?:top|bottom|left|right))?-color|outline(?:-color)?|text-shadow|box-shadow|font-weight|font-style|--ss-[a-zA-Z0-9_-]+)$/.test(property)) continue;
        const value = rule.style.getPropertyValue(property).trim();
        if (!/^[\w#%.,() +\-]+$/.test(value) || /(?:url|image|attr|paint|element|expression|src|var|env)\s*\(/i.test(value)) continue;
        declarations.push(property + ":" + value + (rule.style.getPropertyPriority(property) ? " !important" : ""));
      }
      if (declarations.length) {
        const scope = ":not(#sh-client-root, #sh-client-root *, #sh-toast-stack, #sh-toast-stack *, iframe, input, textarea, select, form, form *)";
        output.push(":is(" + selector + ")" + scope + "{" + declarations.join(";") + "}");
      }
    }
    return output.join("\n");
  }
  function applyStyle(run, id, css) {
    if (typeof css !== "string" || css.length > 131072 || (!run.styles.has(id) && run.styles.size >= 32)) {
      throw new Error("Too many styles or style exceeds 128 KiB.");
    }
    const text = themeCSS(css);
    let el = run.styles.get(id);
    if (!text) {
      el?.remove();
      run.styles.delete(id);
      return;
    }
    if (!el) {
      el = document.createElement("style");
      el.setAttribute("data-sh-userscript", run.entry.id);
      (document.head || document.documentElement).appendChild(el);
      run.styles.set(id, el);
    }
    el.textContent = text;
  }

  function handleMessage(run, msg) {
    if (!active(run) || !msg || typeof msg !== "object") return;
    const { entry } = run;
    const { meta } = entry;
    const can = name => allowed(meta, "GM_" + name) || allowed(meta, "GM." + name);
    const id = msg.id;
    const validId = Number.isSafeInteger(id) && id > 0;
    switch (msg.type) {
      case "running":
        clearTimeout(run.timeout);
        run.state = "Running";
        changed();
        return;
      case "error":
        throw new Error(typeof msg.message === "string" ? msg.message : "Script failed.");
      case "store": {
        const op = msg.remove ? "deleteValue" : "setValue";
        if (!can(op) && !can(op + "s")) break;
        if (typeof msg.json !== "string" || msg.json.length > 131072 || new TextEncoder().encode(msg.json).length > 131072) break;
        const value = JSON.parse(msg.json);
        if (!value || typeof value !== "object" || Array.isArray(value)) break;
        if (!window.__shLSWrite(GM_PREFIX + entry.id, msg.json, "gm.store")) throw new Error("Could not save script values.");
        return;
      }
      case "style":
        if (!can("addStyle") || !validId) break;
        applyStyle(run, id, msg.css);
        return;
      case "menu":
        if (!can("registerMenuCommand") || !validId || typeof msg.caption !== "string" || run.commands.size >= 40) break;
        run.commands.set(id, { id, caption: msg.caption.slice(0, 100),
          fn: () => { if (active(run)) run.port.postMessage({ type: "command", id }); } });
        changed();
        return;
      case "unmenu":
        if (!can("unregisterMenuCommand") || !validId) break;
        run.commands.delete(id);
        changed();
        return;
      case "toast":
        if (!can("notification") || typeof msg.text !== "string") break;
        notify(meta.name + " · " + msg.text.slice(0, 240), "ok");
        return;
      case "get":
        if ((!can("xmlhttpRequest") && !allowed(meta, "GM.xmlHttpRequest")) || !validId ||
          run.requests.has(id) || run.requests.size >= 6 || typeof msg.url !== "string") break;
        handleGet(run, msg);
        return;
      case "abort":
        run.requests.get(id)?.abort();
        return;
    }
    throw new Error("Unsupported or unauthorized overlay request.");
  }

  function mountOverlay(run, payload) {
    const frame = document.createElement("iframe");
    if (!("sandbox" in frame) || typeof MessageChannel !== "function") throw new Error("This WebView cannot isolate userscripts.");
    run.frame = frame;
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.setAttribute("inert", "");
    frame.setAttribute("tabindex", "-1");
    frame.setAttribute("referrerpolicy", "no-referrer");
    frame.setAttribute("data-solas-overlay", run.entry.id);
    frame.title = "Solas overlay · " + run.entry.meta.name;
    frame.style.cssText = "position:fixed!important;inset:0!important;width:100%!important;height:100%!important;border:0!important;pointer-events:none!important;background:transparent!important;z-index:2147480000!important;";
    const nonce = crypto.randomUUID().replaceAll("-", "");
    const csp = "default-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; worker-src 'none'; connect-src 'none'; " +
      "img-src data:; style-src 'unsafe-inline'; script-src 'nonce-" + nonce + "'";
    const html = '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + csp +
      '"><meta name="referrer" content="no-referrer"><style>body{margin:0;color:white;font:14px system-ui}</style>' +
      '<body><script nonce="' + nonce + '">(' + solasOverlayGuest.toString() + ')();<\/script>';
    run.blob = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    const { signal } = run.controller;
    const ready = event => {
      if (!event.isTrusted || event.source !== frame.contentWindow || event.origin !== "null" || event.data !== "solas:overlay-ready" ||
          event.ports?.length !== 1 || !active(run) || run.port) return;
      window.removeEventListener("message", ready);
      URL.revokeObjectURL(run.blob);
      run.blob = null;
      run.port = event.ports[0];
      run.port.onmessage = e => {
        try { handleMessage(run, e.data); } catch (err) { fail(run, err); }
      };
      run.port.onmessageerror = () => fail(run, "Invalid overlay message.");
      run.port.postMessage(payload);
    };
    window.addEventListener("message", ready, { signal });
    let loaded = false;
    frame.addEventListener("load", () => {
      if (loaded) fail(run, "Overlay navigation is not supported.");
      loaded = true;
    }, { signal });
    frame.addEventListener("error", () => fail(run, "The site blocked the isolated overlay."), { signal });
    run.timeout = setTimeout(() => fail(run, run.port
      ? "The script did not finish starting within 15 seconds."
      : "The site or WebView blocked the isolated overlay. No page fallback was used."), 15000);
    frame.src = run.blob;
    (document.body || document.documentElement).appendChild(frame);
  }

  async function start(run) {
    const { entry } = run;
    const { meta, code } = entry;
    const { signal } = run.controller;
    const requirements = [], resources = Object.create(null);
    for (const url of meta.requires) {
      const { text } = await readAsset(url, signal);
      if (!active(run)) return;
      const scan = scanScriptForCheats(text);
      if (scan.blocked) throw new Error("Blocked @require · " + scan.reasons.join(", "));
      requirements.push(text);
    }
    for (const [name, url] of Object.entries(meta.resources)) {
      const asset = await readAsset(url, signal);
      if (!active(run)) return;
      resources[name] = resourceData(asset);
    }
    if (!active(run)) return;
    const source = [...requirements, code].join("\n;\n");
    if (requirements.length) {
      const scan = scanScriptForCheats(source);
      if (scan.blocked) throw new Error("Blocked dependency combination · " + scan.reasons.join(", "));
    }
    const info = {
      scriptHandler: "Solas", version: window.SH_VERSION,
      scriptMetaStr: code.slice(0, code.search(/==\/UserScript==/i) + "==/UserScript==".length),
      script: { ...meta, grant: meta.grants, "run-at": meta.runAt }
    };
    const grants = solasScriptPolicy.apiNames.flatMap(k => ["GM_" + k, "GM." + k])
      .concat("GM.getResourceUrl", "GM.xmlHttpRequest").filter(g => allowed(meta, g));
    const values = window.__shLSJson(GM_PREFIX + entry.id, {});
    mountOverlay(run, { type: "init", source, info, grants, values, resources });
  }

  function reconcile() {
    for (const entry of entries) {
      if (!urlMatches(entry.meta)) stop(entry.id);
      else if (!failures.has(entry.id)) schedule(entry);
    }
    changed();
  }
  window.addEventListener("pagehide", () => { for (const id of runs.keys()) stop(id); });
  window.addEventListener("pageshow", e => { if (e.persisted) reconcile(); });
  window.addEventListener("popstate", reconcile);
  window.addEventListener("hashchange", reconcile);
  window.navigation?.addEventListener("currententrychange", reconcile);
  for (const entry of entries) schedule(entry);

  return {
    parseMeta, parseAllMetas, inspect, urlMatches, scanScript: scanScriptForCheats, maxBytes,
    list: () => entries.map(s => ({ ...s, status: status(s), lastError: failures.get(s.id) || s.issues.join(" ") })),
    diskImports: () => disk.filter(f => f?.filename && f?.code && !entries.some(s => s.code === f.code.replace(/\r\n?/g, "\n").trim())),
    install: (code, opts = {}) => saveScript(code, { filename: opts.filename, enabled: opts.enabled }),
    updateCode: (id, code, enabled = false) => get(id) ? saveScript(code, { id, enabled }) : null,
    setEnabled, setBind, remove,
    runNow(id) {
      const entry = get(id);
      if (!entry?.enabled || !urlMatches(entry.meta)) return false;
      stop(id);
      failures.delete(id);
      return schedule(entry);
    },
    getMenuCommands: id => Array.from(runs.get(id)?.commands.values() || []),
    isRunning: id => runs.get(id)?.state === "Running",
    isLoading: id => runs.get(id)?.state === "Loading"
  };
})();

// ===== 03-mod-registry.js =====
// 03-mod-registry.js — Unified Mod Registry, Keybind Engine, & Right-Shift Solo-Tap Guard

window.ShellHelperRegistry = (function () {
  const CONFIG_KEY = "sh-mods-config-v1";
  const SECTIONS = [
    { id: "combat", group: "GAMEPLAY", label: "Combat", desc: "Crosshairs, weapon reticles, scope & FOV" },
    { id: "world", group: "GAMEPLAY", label: "World", desc: "Atmosphere shaders, particles & legacy weapon SFX" },
    { id: "hud_stats", group: "GAMEPLAY", label: "HUD & Stats", desc: "Lanrad Stats v3.0, Discord sync, PNG reports & HUD" },
    { id: "automation", group: "GAMEPLAY", label: "Automation", desc: "Fair-play QoL: auto server pick, ?STATS, quick maps" },
    { id: "fun", group: "GAMEPLAY", label: "Fun", desc: "Item Popup Redeemer, rare sets & comic kill popups" },
    { id: "shell_helper", group: "UTILITY", label: "Shell Helper", desc: "Item Organizer, Loadout Saver & Population Info" },
    { id: "friends", group: "SOCIAL", label: "Friends", desc: "Direct friend chat & messaging — credits to saad" },
    { id: "spotify", group: "STUDIO", label: "Spotify", desc: "Link Spotify playlists/tracks, in-game mini-player & media keys" },
    { id: "themes", group: "STUDIO", label: "Themes", desc: "Minimal presets, custom .css/.json themes & wallpapers" },
    { id: "userscripts", group: "STUDIO", label: "Userscripts", desc: "Import Tampermonkey scripts for themes and HUD overlays" },
    { id: "performance", group: "SYSTEM", label: "Performance", desc: "FPS uncap, GPU/WebGL, audio optimizer & Rust client" }
  ];

  const mods = [];
  const byId = new Map();
  let config = loadConfig();
  let recordingBindCallback = null;

  function loadConfig() {
    const raw = window.__shLSJson(CONFIG_KEY, null);
    if (raw && typeof raw === "object" && raw.mods) {
      raw.ui = Object.assign({ showHintPill: true, activeHud: true, pinnedMods: [] }, raw.ui || {});
      if (!Array.isArray(raw.ui.pinnedMods)) raw.ui.pinnedMods = [];
      return raw;
    }
    return { mods: {}, ui: { showHintPill: true, activeHud: true, pinnedMods: [] } };
  }

  function saveConfig() {
    window.__shLSWrite(CONFIG_KEY, JSON.stringify(config), "registry.save");
    document.dispatchEvent(new Event("sh:config-updated"));
  }

  function ensureModState(def) {
    if (!config.mods[def.id]) {
      config.mods[def.id] = {
        enabled: !!def.defaultEnabled,
        bind: def.defaultBind || "",
        values: {}
      };
    }
    const st = config.mods[def.id];
    if (!st.values || typeof st.values !== "object") st.values = {};
    if (Array.isArray(def.settings)) {
      for (const s of def.settings) {
        if (!Object.prototype.hasOwnProperty.call(st.values, s.key)) {
          st.values[s.key] = s.def;
        }
      }
    }
    return st;
  }

  function registerMod(def) {
    if (!def || !def.id || byId.has(def.id)) return byId.get(def && def.id);
    const st = ensureModState(def);
    const mod = Object.assign({}, def);
    Object.defineProperties(mod, {
      enabled: { get: () => !!(config.mods[def.id] && config.mods[def.id].enabled), enumerable: true },
      bind: { get: () => (config.mods[def.id] && config.mods[def.id].bind) || "", enumerable: true },
      values: { get: () => (config.mods[def.id] && config.mods[def.id].values) || {}, enumerable: true }
    });
    mods.push(mod);
    byId.set(def.id, mod);

    // Apply initial enabled state
    try {
      if (st.enabled && typeof def.onEnable === "function") def.onEnable(st.values, mod);
      if (typeof def.onInit === "function") def.onInit(st.values, mod);
    } catch (e) {
      window.__shErr("mod.init." + def.id, e);
    }
    document.dispatchEvent(new Event("sh:mods-changed"));
    return mod;
  }

  function setEnabled(id, next, silent) {
    const mod = byId.get(id);
    if (!mod) return false;
    const st = config.mods[id];
    const want = !!next;
    if (mod.kind === "action") {
      try { if (typeof mod.onEnable === "function") mod.onEnable(st.values, mod); } catch (e) { window.__shErr("mod.action." + id, e); }
      return true;
    }
    if (st.enabled === want) return want;
    st.enabled = want;
    saveConfig();
    try {
      if (want && typeof mod.onEnable === "function") mod.onEnable(st.values, mod);
      else if (!want && typeof mod.onDisable === "function") mod.onDisable(st.values, mod);
    } catch (e) {
      window.__shErr("mod.toggle." + id, e);
    }
    if (!silent && window.__shToast && !document.pointerLockElement) {
      window.__shToast(`${mod.name}: ${want ? "ON" : "OFF"}`, { type: want ? "ok" : "", ms: 1600 });
    }
    try { if (window.BAWK && window.BAWK.play) window.BAWK.play("ui_onchange"); } catch (_) {}
    document.dispatchEvent(new Event("sh:mods-changed"));
    return want;
  }

  function toggle(id, silent) {
    const mod = byId.get(id);
    if (!mod) return false;
    return setEnabled(id, !mod.enabled, silent);
  }

  function setValue(id, key, value) {
    const mod = byId.get(id);
    if (!mod) return;
    const st = config.mods[id];
    st.values[key] = value;
    saveConfig();
    try {
      if (typeof mod.onSettingChange === "function") mod.onSettingChange(key, value, st.values, mod);
    } catch (e) {
      window.__shErr("mod.set." + id + "." + key, e);
    }
    document.dispatchEvent(new Event("sh:mod-value-changed"));
  }

  function getValue(id, key, fallback) {
    const st = config.mods[id];
    if (st && st.values && Object.prototype.hasOwnProperty.call(st.values, key)) return st.values[key];
    return fallback;
  }

  function setBind(id, code) {
    const mod = byId.get(id);
    if (!mod) return false;
    config.mods[id].bind = String(code || "");
    saveConfig();
    document.dispatchEvent(new Event("sh:mods-changed"));
    return true;
  }

  function getPinnedIds() {
    config.ui = config.ui || {};
    if (!Array.isArray(config.ui.pinnedMods)) config.ui.pinnedMods = [];
    return config.ui.pinnedMods.slice();
  }

  function isPinned(id) {
    return getPinnedIds().includes(id);
  }

  function togglePin(id) {
    if (!byId.has(id)) return false;
    config.ui = config.ui || {};
    const list = Array.isArray(config.ui.pinnedMods) ? config.ui.pinnedMods : (config.ui.pinnedMods = []);
    const idx = list.indexOf(id);
    let pinned = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(id);
      pinned = true;
    }
    saveConfig();
    document.dispatchEvent(new Event("sh:mods-changed"));
    return pinned;
  }

  function resetMod(id) {
    const mod = byId.get(id);
    if (!mod) return false;
    const st = ensureModState(mod);
    st.bind = mod.defaultBind || "";
    if (Array.isArray(mod.settings)) {
      for (const s of mod.settings) {
        st.values[s.key] = s.def;
        try {
          if (typeof mod.onSettingChange === "function") mod.onSettingChange(s.key, s.def, st.values, mod);
        } catch (e) {
          window.__shErr("mod.reset." + id + "." + s.key, e);
        }
      }
    }
    saveConfig();
    document.dispatchEvent(new Event("sh:mods-changed"));
    return true;
  }

  function formatKeyCode(code) {
    if (!code) return "Unbound";
    return String(code)
      .replace(/^Key/, "")
      .replace(/^Digit/, "")
      .replace("BracketRight", "]")
      .replace("BracketLeft", "[")
      .replace("Backslash", "\\")
      .replace("Semicolon", ";")
      .replace("Quote", "'")
      .replace("Comma", ",")
      .replace("Period", ".")
      .replace("Slash", "/")
      .replace("ShiftRight", "R-Shift")
      .replace("ShiftLeft", "L-Shift")
      .replace("ControlLeft", "L-Ctrl")
      .replace("ControlRight", "R-Ctrl");
  }

  function isEditable(el) {
    if (!el) return false;
    const tag = el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    return !!el.isContentEditable;
  }

  // Global Keyboard Engine:
  // 1) Right Shift directly toggles the GUI on keydown (works anywhere, even if home inputs are focused)
  // 2) Bound hotkeys toggle mods or userscripts cleanly
  document.addEventListener("keydown", (e) => {
    if (recordingBindCallback) {
      e.preventDefault();
      e.stopPropagation();
      if (e.code === "Escape" || e.code === "Backspace") {
        recordingBindCallback("");
      } else if (e.code && e.code !== "ShiftRight") {
        recordingBindCallback(e.code);
      }
      recordingBindCallback = null;
      return;
    }

    if (e.code === "ShiftRight" || (e.key === "Shift" && e.location === 2)) {
      if (!e.repeat) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof window.__shToggleGui === "function") window.__shToggleGui();
      }
      return;
    }

    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (isEditable(e.target) || isEditable(document.activeElement)) return;
    const code = e.code;
    if (!code) return;

    // Match registered mods
    for (const mod of mods) {
      if (mod.bind === code) {
        e.preventDefault();
        toggle(mod.id);
        return;
      }
    }

    // Match installed userscripts with a keybind
    if (e.isTrusted) {
      const scripts = ShellHelperGM.list();
      for (const s of scripts) {
        if (s.bind === code) {
          e.preventDefault();
          if (!ShellHelperGM.setEnabled(s.id, !s.enabled)) return;
          if (window.__shToast) window.__shToast(`${s.meta.name}: ${!s.enabled ? "ON" : "OFF"}`);
          return;
        }
      }
    }
  }, true);

  // Active Mods HUD ArrayList (top-left tactical frosted pill list)
  let hudEl = null;
  function renderActiveHud() {
    if (!document.body) return;
    const show = !!(config.ui && config.ui.activeHud);
    if (!show) {
      if (hudEl) hudEl.style.display = "none";
      return;
    }
    if (!hudEl || !hudEl.isConnected) {
      hudEl = document.createElement("div");
      hudEl.id = "sh-active-arraylist";
      hudEl.style.cssText = "position:fixed;top:12px;left:12px;z-index:2147483000;display:flex;flex-direction:column;align-items:flex-start;gap:4px;pointer-events:none;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;";
      document.body.appendChild(hudEl);
    }
    const active = mods
      .filter((m) => m.enabled && m.kind !== "action" && m.showInArray !== false)
      .sort((a, b) => b.name.length - a.name.length);
    hudEl.style.display = document.pointerLockElement && active.length ? "flex" : "none";
    if (hudEl.style.display === "none") return;
    hudEl.innerHTML = active.slice(0, 12).map((m) => {
      const bindTag = m.bind ? `<span style="margin-left:6px;padding:1px 4px;border-radius:3px;background:rgba(255,255,255,0.07);color:var(--solas-muted,#9a9aa6);font-family:'JetBrains Mono',Consolas,monospace;font-size:9.5px;font-weight:500;">${formatKeyCode(m.bind)}</span>` : "";
      return `<div style="display:inline-flex;align-items:center;background:var(--solas-bg,rgba(10,11,15,0.82));border:1px solid var(--solas-border,rgba(255,255,255,0.09));border-left:2.5px solid var(--solas-accent,#ededf0);color:var(--solas-text,#ededf0);padding:3px 9px 3px 8px;border-radius:3px 7px 7px 3px;font-size:11px;font-weight:600;letter-spacing:0.01em;box-shadow:0 6px 18px rgba(0,0,0,0.34);backdrop-filter:blur(10px);width:fit-content;"><span>${m.name}</span>${bindTag}</div>`;
    }).join("");
  }

  document.addEventListener("pointerlockchange", renderActiveHud);
  document.addEventListener("sh:mods-changed", renderActiveHud);
  document.addEventListener("DOMContentLoaded", renderActiveHud, { once: true });

  return {
    SECTIONS,
    registerMod,
    getMods: () => mods.slice(),
    getBySection: (secId) => mods.filter((m) => m.section === secId),
    getMod: (id) => byId.get(id),
    setEnabled,
    toggle,
    setValue,
    getValue,
    setBind,
    isPinned,
    togglePin,
    getPinnedIds,
    resetMod,
    formatKeyCode,
    startBindCapture: (cb) => { recordingBindCallback = cb; },
    cancelBindCapture: () => { recordingBindCallback = null; },
    getUiConfig: () => config.ui || { showHintPill: true, activeHud: true },
    setUiConfig: (k, v) => { config.ui = config.ui || {}; config.ui[k] = v; saveConfig(); renderActiveHud(); },
    exportJson: () => JSON.stringify(config, null, 2),
    importJson: (txt) => {
      const parsed = JSON.parse(txt);
      if (!parsed || !parsed.mods) throw new Error("Invalid Solas Client profile JSON");
      config = parsed;
      saveConfig();
      mods.forEach((m) => {
        const st = ensureModState(m);
        if (m.kind !== "action") {
          try {
            if (st.enabled && m.onEnable) m.onEnable(st.values, m);
            else if (!st.enabled && m.onDisable) m.onDisable(st.values, m);
          } catch (_) {}
        }
      });
      document.dispatchEvent(new Event("sh:mods-changed"));
    },
    resetAll: () => {
      config = { mods: {}, ui: { showHintPill: true, activeHud: true } };
      mods.forEach((m) => {
        const st = ensureModState(m);
        if (m.kind !== "action") {
          try {
            if (st.enabled && m.onEnable) m.onEnable(st.values, m);
            else if (!st.enabled && m.onDisable) m.onDisable(st.values, m);
          } catch (_) {}
        }
      });
      saveConfig();
      document.dispatchEvent(new Event("sh:mods-changed"));
    }
  };
})();

// ===== 04-mods-combat.js =====
// 04-mods-combat.js — Combat Section (Crosshair Pro, Per-Weapon, Scope & FOV)

(function () {
  const R = window.ShellHelperRegistry;

  function setStyleTag(id, css) {
    const p = document.head || document.documentElement;
    if (!p) return;
    let s = document.getElementById(id);
    if (!css) {
      if (s) s.remove();
      return;
    }
    if (!s) {
      s = document.createElement("style");
      s.id = id;
      p.appendChild(s);
    }
    if (s.textContent !== css) s.textContent = css;
  }

  // ---------------------------------------------------------------------------
  // 1. Custom Crosshair Pro (Dynamic Arms + Dot / Plus / Static 4-Arm)
  // ---------------------------------------------------------------------------
  const CROSSHAIR_PRESETS = {
    "Default": { armColor: "#ffffff", armBorder: "#000000", armLength: 0.75, armWidth: 0.3, armOpacity: 1, armGap: 0, armScale: 1, dotShape: "dot", dotColor: "#ffffff", dotScale: 1, hideCrosshair: false, hideDot: false },
    "Crisp Cyan Dot": { armColor: "#00e5ff", armBorder: "#000000", armLength: 0.55, armWidth: 0.2, armOpacity: 0.9, armGap: 4, armScale: 0.85, dotShape: "dot", dotColor: "#00ffff", dotScale: 1.15, hideCrosshair: true, hideDot: false },
    "Competitive Plus": { armColor: "#00ff88", armBorder: "#000000", armLength: 0.65, armWidth: 0.22, armOpacity: 1, armGap: 2, armScale: 1, dotShape: "plus", dotColor: "#00ff88", dotPlusLen: 10, dotPlusWidth: 2, plusScale: 1, hideCrosshair: true, hideDot: false },
    "Static Box": { armColor: "#ffeb3b", armBorder: "#000000", armLength: 0.7, armWidth: 0.25, armOpacity: 1, armGap: 2, armScale: 1, dotShape: "still", staticColor: "#ffeb3b", staticBorder: "#000000", staticLength: 0.65, staticWidth: 0.22, staticGap: 4, stillScale: 1, hideCrosshair: true, hideDot: false },
    "Pro Yellow": { armColor: "#ffd000", armBorder: "#000000", armLength: 0.65, armWidth: 0.24, armOpacity: 1, armGap: 2, armScale: 0.95, dotShape: "dot", dotColor: "#ffd000", dotScale: 1, hideCrosshair: false, hideDot: false }
  };

  function getProfiles() {
    const p = window.__shLSJson("sh-ch-profiles", null);
    return p && typeof p === "object" ? p : Object.assign({}, CROSSHAIR_PRESETS);
  }
  function saveProfiles(p) {
    window.__shLSWrite("sh-ch-profiles", JSON.stringify(p), "ch.profiles");
  }

  let activeWeaponOverride = null;

  function getChConfig() {
    const mod = R.getMod("custom-crosshair");
    const base = (mod && mod.values) || {};
    return activeWeaponOverride ? Object.assign({}, base, activeWeaponOverride) : base;
  }

  function applyCrosshair() {
    const mod = R.getMod("custom-crosshair");
    if (!mod || !mod.enabled) {
      setStyleTag("sh-ch-arms", "");
      setStyleTag("sh-ch-dot", "");
      setStyleTag("sh-ch-static", "");
      setStyleTag("sh-ch-hide", "");
      const sc = document.getElementById("sh-ch-static-cont");
      if (sc) sc.remove();
      return;
    }

    const A = getChConfig();
    const scale = Number(A.armScale) || 1;
    const len = (Number(A.armLength) || 0.75) * scale;
    const wid = (Number(A.armWidth) || 0.3) * scale;
    const gap = Number(A.armGap) || 0;
    const border = A.armOutline ? `solid ${Math.min(0.05 * scale, 0.3 * wid).toFixed(4)}em ${A.armBorder || "#000"}` : "0px solid transparent";

    setStyleTag("sh-ch-hide", A.hideCrosshair ? "#crosshairContainer{display:none!important}" : "");

    setStyleTag("sh-ch-arms", `
      .crosshair {
        position: absolute !important;
        transform-origin: 50% calc(-1 * ${gap}px) !important;
        top: calc(50% + ${gap}px) !important;
        box-sizing: border-box !important;
        border: ${border} !important;
        height: ${len}em !important;
        opacity: ${A.armOpacity ?? 1} !important;
      }
      .crosshair.normal {
        left: calc(50% - ${wid / 2}em) !important;
        background: ${A.armColor || "#ffffff"} !important;
        width: ${wid}em !important;
      }
      .crosshair.powerful {
        left: calc(50% - ${wid / 2}em) !important;
        background: #ff3030 !important;
        width: ${wid}em !important;
      }
    `);

    const dotEl = document.getElementById("reticleDot");
    const locked = !!document.pointerLockElement;
    if (!locked) {
      setStyleTag("sh-ch-dot", "");
      const sc = document.getElementById("sh-ch-static-cont");
      if (sc) sc.style.display = "none";
    } else if (A.hideDot || A.dotShape === "still") {
      setStyleTag("sh-ch-dot", "#reticleDot { display: none !important; visibility: hidden !important; }");
      if (dotEl) dotEl.innerHTML = "";
    } else if (A.dotShape === "plus") {
      const pLen = Number(A.dotPlusLen) || 8;
      const pWid = Number(A.dotPlusWidth) || 2;
      setStyleTag("sh-ch-dot", `
        #reticleDot {
          display: block !important; visibility: visible !important;
          position: absolute !important; top: 50% !important; left: 50% !important;
          transform: translate(-50%, -50%) scale(${Number(A.plusScale) || 1}) !important;
          width: 0 !important; height: 0 !important; background: none !important; border: none !important;
          opacity: ${A.dotOpacity ?? 1} !important;
        }
        #reticleDot .sh-ch-bar { position: absolute !important; top: 50% !important; left: 50% !important; background: ${A.dotColor || "#ffffff"} !important; width: ${pWid}px !important; height: ${pLen}px !important; }
        #reticleDot .sh-ch-bar.h { transform: translate(-50%, -50%) rotate(90deg) !important; }
        #reticleDot .sh-ch-bar.v { transform: translate(-50%, -50%) !important; }
      `);
      if (dotEl && !dotEl.querySelector(".sh-ch-bar")) {
        dotEl.innerHTML = '<div class="sh-ch-bar h"></div><div class="sh-ch-bar v"></div>';
      }
    } else {
      const dSize = (Math.max(0.08, (Number(A.armWidth) || 0.3) - 0.1) + 0.1).toFixed(3);
      setStyleTag("sh-ch-dot", `
        #reticleDot {
          display: block !important; visibility: visible !important;
          position: absolute !important; top: 50% !important; left: 50% !important;
          transform: translate(-50%, -50%) scale(${Number(A.dotScale) || 1}) !important;
          background-color: ${A.dotColor || "#ffffff"} !important;
          border: solid 0.05em ${A.armBorder || "#000000"} !important;
          width: ${dSize}em !important; height: ${dSize}em !important;
          opacity: ${A.dotOpacity ?? 1} !important;
          border-radius: ${A.dotRound ? "100%" : "0"} !important;
        }
      `);
      if (dotEl) dotEl.innerHTML = "";
    }

    // Static 4-arm center overlay
    let sc = document.getElementById("sh-ch-static-cont");
    if (A.dotShape === "still" && !A.hideDot && locked) {
      if (!sc && document.body) {
        sc = document.createElement("div");
        sc.id = "sh-ch-static-cont";
        sc.innerHTML = '<div class="sh-sa"></div><div class="sh-sa"></div><div class="sh-sa"></div><div class="sh-sa"></div>';
        document.body.appendChild(sc);
      }
      if (sc) {
        sc.style.display = "";
        const k = Number(A.stillScale) || 1;
        const sl = Math.round((Number(A.staticLength) || 0.65) * 32 * k);
        const sw = Math.max(2, Math.round((Number(A.staticWidth) || 0.22) * 32 * k));
        const sg = Math.round((Number(A.staticGap) || 4) * k);
        setStyleTag("sh-ch-static", `
          #sh-ch-static-cont { position: fixed; top: 50%; left: 50%; width: 0; height: 0; pointer-events: none; z-index: 99998; }
          #sh-ch-static-cont .sh-sa { position: absolute; background: ${A.staticColor || "#ffeb3b"}; border: 1px solid ${A.staticBorder || "#000"}; opacity: ${A.armOpacity ?? 1}; box-sizing: border-box; }
          #sh-ch-static-cont .sh-sa:nth-child(1) { left: ${-sw / 2}px; top: ${sg}px; width: ${sw}px; height: ${sl}px; }
          #sh-ch-static-cont .sh-sa:nth-child(2) { left: ${-sw / 2}px; top: ${-sg - sl}px; width: ${sw}px; height: ${sl}px; }
          #sh-ch-static-cont .sh-sa:nth-child(3) { top: ${-sw / 2}px; left: ${sg}px; width: ${sl}px; height: ${sw}px; }
          #sh-ch-static-cont .sh-sa:nth-child(4) { top: ${-sw / 2}px; left: ${-sg - sl}px; width: ${sl}px; height: ${sw}px; }
        `);
      }
    } else if (sc) {
      sc.style.display = "none";
      setStyleTag("sh-ch-static", "");
    }

    const preview = document.getElementById("sh-ch-preview");
    if (preview) renderCrosshairPreview(preview);
  }

  function renderCrosshairPreview(box) {
    const A = getChConfig();
    const gap = Number(A.armGap) || 0;
    const len = (Number(A.armLength) || 0.75) * (Number(A.armScale) || 1) * 18;
    const wid = Math.max(2, (Number(A.armWidth) || 0.3) * (Number(A.armScale) || 1) * 18);
    const armHtml = A.hideCrosshair ? "" : [0, 90, 180, 270].map((deg) =>
      `<div style="position:absolute;left:${-wid / 2}px;top:${gap}px;width:${wid}px;height:${len}px;background:${A.armColor || "#fff"};border:${A.armOutline ? "1px solid " + (A.armBorder || "#000") : "none"};opacity:${A.armOpacity ?? 1};transform-origin:50% ${-gap}px;transform:rotate(${deg}deg);box-sizing:border-box;"></div>`
    ).join("");
    let centerHtml = "";
    if (!A.hideDot) {
      if (A.dotShape === "plus") {
        const pl = Number(A.dotPlusLen) || 8, pw = Number(A.dotPlusWidth) || 2;
        centerHtml = `<div style="position:absolute;left:${-pw / 2}px;top:${-pl / 2}px;width:${pw}px;height:${pl}px;background:${A.dotColor || "#fff"};"></div><div style="position:absolute;left:${-pl / 2}px;top:${-pw / 2}px;width:${pl}px;height:${pw}px;background:${A.dotColor || "#fff"};"></div>`;
      } else if (A.dotShape === "still") {
        const sl = (Number(A.staticLength) || 0.65) * 16, sw = Math.max(2, (Number(A.staticWidth) || 0.22) * 16), sg = Number(A.staticGap) || 4;
        centerHtml = [
          `left:${-sw / 2}px;top:${sg}px;width:${sw}px;height:${sl}px;`,
          `left:${-sw / 2}px;top:${-sg - sl}px;width:${sw}px;height:${sl}px;`,
          `top:${-sw / 2}px;left:${sg}px;width:${sl}px;height:${sw}px;`,
          `top:${-sw / 2}px;left:${-sg - sl}px;width:${sl}px;height:${sw}px;`
        ].map((st) => `<div style="position:absolute;${st}background:${A.staticColor || "#ffeb3b"};border:1px solid ${A.staticBorder || "#000"};"></div>`).join("");
      } else {
        const ds = Math.max(4, (Number(A.dotScale) || 1) * 6);
        centerHtml = `<div style="position:absolute;left:${-ds / 2}px;top:${-ds / 2}px;width:${ds}px;height:${ds}px;background:${A.dotColor || "#fff"};border:1px solid ${A.armBorder || "#000"};border-radius:${A.dotRound ? "50%" : "0"};"></div>`;
      }
    }
    box.innerHTML = `<div style="position:relative;width:0;height:0;">${armHtml}${centerHtml}</div>`;
  }

  document.addEventListener("pointerlockchange", applyCrosshair);

  // ---------------------------------------------------------------------------
  // 1b. Crosshair Code Decoder / Encoder (Valorant, CS2 & Solas codes)
  // ---------------------------------------------------------------------------
  const CS2_DICT = "ABCDEFGHJKLMNOPQRSTUVWXYZabcdefhijkmnopqrstuvwxyz23456789";
  const CS2_RX = new RegExp("^(?:CSGO(?:-?[" + CS2_DICT + "]{5}){5}|CS[" + CS2_DICT + "]{44})$");
  const HEX_RX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
  const SOLAS_CH_PREFIX = "SOLAS-CH-";

  function clampNum(v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
  }
  function round2(v) {
    return Math.round(v * 100) / 100;
  }
  function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map((x) => clampNum(x | 0, 0, 255).toString(16).padStart(2, "0")).join("");
  }

  function isValorantCode(code) {
    return /^\s*0\s*;/.test(String(code || ""));
  }
  function isCs2Code(code) {
    return CS2_RX.test(String(code || "").trim());
  }
  function isSolasCode(code) {
    return String(code || "").trim().startsWith(SOLAS_CH_PREFIX);
  }
  function isAnyCrosshairCode(code) {
    return isValorantCode(code) || isCs2Code(code) || isSolasCode(code);
  }

  function parseValorantCode(code) {
    const bad = () => new Error("Invalid Valorant crosshair code");
    const tokens = String(code || "").trim().replace(/;+$/, "").split(";").map((x) => x.trim());
    if (tokens[0] !== "0") throw bad();
    const sections = { "0": {} };
    let cur = "0";
    for (let i = 1; i < tokens.length; ) {
      if (/^[A-Z]$/.test(tokens[i])) {
        cur = tokens[i];
        sections[cur] = sections[cur] || {};
        i++;
        continue;
      }
      if (i + 1 >= tokens.length) throw bad();
      sections[cur][tokens[i]] = tokens[i + 1];
      i += 2;
    }
    const P = sections.P;
    if (!P) throw bad();
    const num = (k, def) => {
      if (!(k in P)) return def;
      const v = parseFloat(P[k]);
      if (!Number.isFinite(v)) throw bad();
      return v;
    };
    const height = (typeof window !== "undefined" && window.innerHeight > 0) ? window.innerHeight : 1080;
    const scaleK = height / 1080;
    const em = (px) => px / 21.06;

    const PRESETS = ["#ffffff", "#00ff00", "#7fff00", "#dfff00", "#ffff00", "#00ffff", "#ff00ff", "#ff0000"];
    const ci = Math.round(num("c", 0));
    let color = PRESETS[ci] || "#ffffff";
    if (ci === 8 && /^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(P.u || "")) {
      color = "#" + P.u.slice(0, 6).toLowerCase();
    }
    const outline = num("h", 1) !== 0 && num("t", 1) > 0 && num("o", 0.5) >= 0.2;
    const ob = outline ? 1.053 : 0;

    const iT = num("0t", 2);
    const iA = num("0a", 0.8);
    const iO = num("0o", 3);
    let iL = num("0l", 6);
    if (iL <= 0 && "0v" in P) iL = Math.max(0, num("0v", 0));
    const inner = num("0b", 1) !== 0 && iT > 0 && iL > 0 && iA > 0.02;

    const oT = num("1t", 2);
    const oA = num("1a", 0.35);
    const oO = num("1o", 10);
    let oL = num("1l", 2);
    if (oL <= 0 && "1v" in P) oL = Math.max(0, num("1v", 0));
    const outer = num("1b", 1) !== 0 && oT > 0 && oL > 0 && oA > 0.02;

    const dZ = num("z", 2);
    const dA = num("a", 1);
    const dot = num("d", 0) !== 0 && dZ > 0 && dA > 0.02;

    const out = Object.assign({}, CROSSHAIR_PRESETS.Default, {
      armColor: color,
      armBorder: "#000000",
      armOutline: outline,
      hideCrosshair: !inner,
      dotColor: color,
      staticColor: color,
      armScale: 1
    });

    if (inner) {
      out.armOpacity = round2(clampNum(iA, 0.1, 1));
      out.armLength = round2(clampNum(em(iL + 2 * ob), 0.2, 2.0));
      out.armWidth = round2(clampNum(em(iT + 2 * ob), 0.1, 1.0));
      out.armGap = Math.round(clampNum((iO - ob) * scaleK, 0, 24));
    }
    if (dot) {
      out.hideDot = false;
      out.dotShape = "dot";
      out.dotRound = true;
      out.dotOpacity = round2(clampNum(dA, 0.1, 1));
      out.dotScale = round2(clampNum(dZ / 2, 0.5, 3));
    } else if (outer) {
      out.hideDot = false;
      out.dotShape = "still";
      out.staticLength = round2(clampNum(em(oL + 2 * ob), 0.2, 2.0));
      out.staticWidth = round2(clampNum(em(oT + 2 * ob), 0.1, 1.0));
      out.staticGap = Math.round(clampNum((oO - ob) * scaleK, 0, 20));
    } else {
      out.hideDot = true;
    }
    return out;
  }

  function decodeCs2ShareBytes(code) {
    const trimmed = String(code || "").trim();
    if (!CS2_RX.test(trimmed)) throw new Error("Invalid CS2 crosshair code");
    const legacy = trimmed.startsWith("CSGO");
    const chars = legacy ? trimmed.slice(4).replace(/-/g, "") : trimmed.slice(2);
    const n = legacy ? 18 : 32;
    const bytes = new Array(n).fill(0);
    for (const ch of Array.from(chars).reverse()) {
      let carry = CS2_DICT.indexOf(ch);
      for (let i = n - 1; i >= 0; i--) {
        const v = bytes[i] * 57 + carry;
        bytes[i] = v & 255;
        carry = v >> 8;
      }
      if (carry) throw new Error("Corrupted CS2 crosshair code");
    }
    let sum = 0;
    for (let i = 1; i < n; i++) sum = (sum + bytes[i]) % 256;
    if (bytes[0] !== sum) throw new Error("CS2 crosshair checksum mismatch");
    const i8 = (x) => (x << 24) >> 24;
    if (!legacy) {
      if (bytes[1] !== 1) throw new Error("Unsupported CS2 crosshair code version " + bytes[1]);
      const screenHeight = bytes[2] | (bytes[3] << 8);
      if (!screenHeight) throw new Error("Missing screen height in CS2 code");
      return {
        format: "cs2-v1",
        centerDot: !!(bytes[4] & 64),
        outlineMode: Math.min(bytes[13] >>> 6, 2),
        red: bytes[5],
        green: bytes[6],
        blue: bytes[7],
        alpha: bytes[8],
        outlineRed: bytes[9],
        outlineGreen: bytes[10],
        outlineBlue: bytes[11],
        outlineAlpha: bytes[12],
        gap: clampNum(((bytes[14] | (bytes[15] << 8)) << 16) >> 16, -3840, 3840),
        length: bytes[16],
        thickness: Math.min(bytes[13] & 63, 32),
        screenHeight: Math.max(screenHeight, 240)
      };
    }
    if (bytes[1] === 1) {
      return {
        format: "legacy-v1",
        gap: i8(bytes[2]) / 10,
        red: bytes[4],
        green: bytes[5],
        blue: bytes[6],
        alpha: bytes[7],
        colorIdx: bytes[10] & 7,
        outlineEnabled: (bytes[10] & 8) === 8,
        thickness: bytes[12] / 10,
        centerDot: ((bytes[13] >> 4) & 1) === 1,
        alphaEnabled: ((bytes[13] >> 4) & 4) === 4,
        length: bytes[14] / 10
      };
    }
    if (bytes[1] !== 3 && bytes[1] !== 4) {
      throw new Error("Unsupported CS2 crosshair code version " + bytes[1]);
    }
    const bits = (bytes[10] | (bytes[11] << 8) | (bytes[12] << 16) | (bytes[13] << 24)) >>> 0;
    return {
      format: "legacy-v" + bytes[1],
      centerDot: !!(bytes[2] & 64),
      outlineEnabled: bytes[1] === 3 ? !!(bytes[2] & 32) : ((bytes[13] >> 4) & 3) > 0,
      red: bytes[3],
      green: bytes[4],
      blue: bytes[5],
      alpha: bytes[6],
      gap: bytes[7],
      length: bytes[8],
      thickness: (bits >> 23) & 31,
      screenHeight: bytes[14] | (bytes[15] << 8)
    };
  }

  function parseCs2Code(code) {
    const c = decodeCs2ShareBytes(code);
    let rgb = [c.red, c.green, c.blue];
    let alpha = clampNum(c.alpha / 255, 0.1, 1);
    let outline = false;
    let outlineHex = "#000000";
    let thick = 2;
    let len = 6;
    let gap = 2;

    if (c.format === "legacy-v1") {
      const PRE = [[250, 50, 50], [50, 250, 50], [250, 250, 50], [50, 50, 250], [50, 250, 250]];
      if (c.colorIdx < 5) rgb = PRE[c.colorIdx] || PRE[1];
      if (!c.alphaEnabled) alpha = 1;
      outline = !!c.outlineEnabled;
      thick = Math.max(1, Math.round((c.thickness * 1080) / 480));
      len = Math.round((c.length * 1080) / 480);
      gap = Math.ceil((4 * 1080) / 1200 + c.gap);
    } else {
      const s = 1080 / (c.screenHeight || 1080);
      outline = c.format === "cs2-v1" ? c.outlineMode > 0 && c.outlineAlpha >= 51 : !!c.outlineEnabled;
      if (c.format === "cs2-v1") outlineHex = rgbToHex(c.outlineRed, c.outlineGreen, c.outlineBlue);
      thick = Math.max(1, round2(c.thickness * s));
      len = round2(c.length * s);
      gap = round2(c.gap * s);
    }
    const hexBody = rgbToHex(rgb[0], rgb[1], rgb[2]).slice(1).toUpperCase();
    const val = `0;P;c;8;u;${hexBody}FF;h;${outline ? 1 : 0};t;1;o;1;d;${c.centerDot ? 1 : 0};z;${thick};a;${round2(alpha)};0t;${thick};0l;${len};0o;${gap};0a;${round2(alpha)};0b;${len > 0 ? 1 : 0};1b;0`;
    const parsed = parseValorantCode(val);
    if (outline) parsed.armBorder = outlineHex;
    return parsed;
  }

  function sanitizeCrosshairObject(obj) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw new Error("Invalid crosshair object");
    const allowed = {
      hideCrosshair: "bool",
      armColor: "hex",
      armBorder: "hex",
      armOutline: "bool",
      armLength: [0.2, 2.0],
      armWidth: [0.1, 1.0],
      armGap: [0, 24],
      armScale: [0.4, 2.5],
      armOpacity: [0.1, 1.0],
      hideDot: "bool",
      dotShape: "shape",
      dotColor: "hex",
      dotRound: "bool",
      dotScale: [0.5, 3.0],
      dotPlusLen: [4, 24],
      dotPlusWidth: [1, 6],
      staticColor: "hex",
      staticGap: [0, 20]
    };
    const out = {};
    let count = 0;
    for (const k of Object.keys(allowed)) {
      if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
      const spec = allowed[k];
      const v = obj[k];
      if (spec === "bool") {
        out[k] = !!v;
        count++;
      } else if (spec === "hex") {
        if (typeof v === "string" && HEX_RX.test(v)) {
          out[k] = v.toLowerCase();
          count++;
        }
      } else if (spec === "shape") {
        if (v === "dot" || v === "plus" || v === "still") {
          out[k] = v;
          count++;
        }
      } else if (Array.isArray(spec)) {
        const n = Number(v);
        if (Number.isFinite(n)) {
          out[k] = round2(clampNum(n, spec[0], spec[1]));
          count++;
        }
      }
    }
    if (!count) throw new Error("No valid crosshair fields found");
    return out;
  }

  function decodeCrosshairCode(raw) {
    const code = String(raw || "").trim();
    if (!code) throw new Error("Paste a crosshair code first");
    if (isSolasCode(code)) {
      const json = JSON.parse(atob(code.slice(SOLAS_CH_PREFIX.length)));
      return Object.assign({}, CROSSHAIR_PRESETS.Default, sanitizeCrosshairObject(json));
    }
    if (isValorantCode(code)) return parseValorantCode(code);
    if (isCs2Code(code)) return parseCs2Code(code);
    throw new Error("Unsupported code (use Valorant 0;P;..., CS2 CSGO-..., or Solas SOLAS-CH-...)");
  }

  function encodeSolasCode(cfg) {
    const clean = sanitizeCrosshairObject(cfg || getChConfig());
    return SOLAS_CH_PREFIX + btoa(JSON.stringify(clean));
  }

  function applyCrosshairCode(raw) {
    const parsed = decodeCrosshairCode(raw);
    const mod = R.getMod("custom-crosshair");
    if (!mod) throw new Error("Custom Crosshair Pro unavailable");
    Object.keys(parsed).forEach((k) => R.setValue(mod.id, k, parsed[k]));
    if (!mod.enabled) R.setEnabled(mod.id, true, true);
    applyCrosshair();
    document.dispatchEvent(new Event("sh:mods-changed"));
    return parsed;
  }

  function saveCrosshairProfileFromCode(name, raw) {
    const parsed = decodeCrosshairCode(raw);
    const cleanName = String(name || "").trim().slice(0, 36);
    if (!cleanName) throw new Error("Profile name required");
    const profiles = getProfiles();
    profiles[cleanName] = parsed;
    saveProfiles(profiles);
    return parsed;
  }

  window.__shCrosshairCodes = {
    decode: decodeCrosshairCode,
    encode: encodeSolasCode,
    isCode: isAnyCrosshairCode,
    applyCode: applyCrosshairCode,
    saveProfile: saveCrosshairProfileFromCode
  };

  R.registerMod({
    id: "custom-crosshair",
    section: "combat",
    name: "Custom Crosshair Pro",
    description: "Dynamic arms, dot/plus/static overlays, presets, Valorant/CS2 code import & live preview.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "hideCrosshair", label: "Hide Dynamic Arms", type: "bool", def: false },
      { key: "armColor", label: "Arm Color", type: "color", def: "#ffffff" },
      { key: "armBorder", label: "Outline Color", type: "color", def: "#000000" },
      { key: "armOutline", label: "Arm Outline", type: "bool", def: true },
      { key: "armLength", label: "Arm Length", type: "range", min: 0.2, max: 2.0, step: 0.05, def: 0.75 },
      { key: "armWidth", label: "Arm Width", type: "range", min: 0.1, max: 1.0, step: 0.02, def: 0.3 },
      { key: "armGap", label: "Arm Gap (px)", type: "range", min: 0, max: 24, step: 1, def: 0 },
      { key: "armScale", label: "Arm Scale", type: "range", min: 0.4, max: 2.5, step: 0.05, def: 1 },
      { key: "armOpacity", label: "Arm Opacity", type: "range", min: 0.1, max: 1, step: 0.05, def: 1 },
      { key: "hideDot", label: "Hide Center Reticle", type: "bool", def: false },
      { key: "dotShape", label: "Center Shape", type: "select", options: [{ v: "dot", l: "Dot" }, { v: "plus", l: "Plus (+)" }, { v: "still", l: "Static 4-Arm" }], def: "dot" },
      { key: "dotColor", label: "Center Color", type: "color", def: "#ffffff" },
      { key: "dotRound", label: "Round Dot", type: "bool", def: true },
      { key: "dotScale", label: "Dot Scale", type: "range", min: 0.5, max: 3, step: 0.1, def: 1 },
      { key: "dotPlusLen", label: "Plus Length", type: "range", min: 4, max: 24, step: 1, def: 8 },
      { key: "dotPlusWidth", label: "Plus Thickness", type: "range", min: 1, max: 6, step: 1, def: 2 },
      { key: "staticColor", label: "Static Color", type: "color", def: "#ffeb3b" },
      { key: "staticGap", label: "Static Gap", type: "range", min: 0, max: 20, step: 1, def: 4 }
    ],
    onEnable: applyCrosshair,
    onDisable: applyCrosshair,
    onSettingChange: applyCrosshair,
    renderCustomPanel(container, mod) {
      const profiles = getProfiles();
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
          <div id="sh-ch-preview" style="width:92px;height:74px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#1b2838;display:flex;align-items:center;justify-content:center;flex:none;"></div>
          <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
            <div style="font-size:11px;font-weight:800;color:#9cb3cc;text-transform:uppercase;">Presets & Saved Profiles</div>
            <div style="display:flex;gap:6px;">
              <select id="sh-ch-prof-sel" class="sh-input" style="flex:1;"></select>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-ch-load-btn">Load</button>
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-ch-save-btn">Save As</button>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <input id="sh-ch-code-inp" class="sh-input" type="text" placeholder="Paste Valorant (0;P;...), CS2 (CSGO-...), or Solas code..." style="flex:1;min-width:0;">
          <button type="button" class="sh-btn sh-btn-sm" id="sh-ch-import-btn">Import</button>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-ch-copy-btn">Copy Code</button>
        </div>
      `;
      container.appendChild(wrap);
      const sel = wrap.querySelector("#sh-ch-prof-sel");
      Object.keys(profiles).forEach((n) => {
        const opt = document.createElement("option");
        opt.value = n;
        opt.textContent = n;
        sel.appendChild(opt);
      });
      renderCrosshairPreview(wrap.querySelector("#sh-ch-preview"));
      wrap.querySelector("#sh-ch-load-btn").onclick = () => {
        const chosen = getProfiles()[sel.value];
        if (!chosen) return;
        Object.keys(chosen).forEach((k) => R.setValue(mod.id, k, chosen[k]));
        applyCrosshair();
        document.dispatchEvent(new Event("sh:mods-changed"));
        if (window.__shToast) window.__shToast(`Crosshair loaded: ${sel.value}`, { type: "ok" });
      };
      wrap.querySelector("#sh-ch-save-btn").onclick = () => {
        const name = prompt("Save current crosshair profile as:");
        if (!name || !name.trim()) return;
        const p = getProfiles();
        p[name.trim()] = Object.assign({}, mod.values);
        saveProfiles(p);
        if (window.__shToast) window.__shToast(`Saved crosshair "${name.trim()}"`, { type: "ok" });
      };
      wrap.querySelector("#sh-ch-import-btn").onclick = () => {
        const inp = wrap.querySelector("#sh-ch-code-inp");
        try {
          applyCrosshairCode(inp.value);
          inp.value = "";
          if (window.__shToast) window.__shToast("Crosshair code imported!", { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast(String(err.message || err), { type: "err" });
        }
      };
      wrap.querySelector("#sh-ch-copy-btn").onclick = () => {
        try {
          const code = encodeSolasCode(mod.values);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).catch(() => {});
          }
          const inp = wrap.querySelector("#sh-ch-code-inp");
          if (inp) inp.value = code;
          if (window.__shToast) window.__shToast("Copied Solas crosshair code.", { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast("Could not export code.", { type: "err" });
        }
      };
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Per-Weapon Crosshair Switcher
  // ---------------------------------------------------------------------------
  const WEAPONS = ["EggK-47", "Dozen Gauge", "CSG-1", "RPEGG", "SMEGG", "M2DZ", "TriHard", "Cluck 9mm"];
  const GUN_CLASS_MAP = {
    EggK47: "EggK-47",
    DozenGauge: "Dozen Gauge",
    CSG1: "CSG-1",
    Cluck9mm: "Cluck 9mm",
    RPEGG: "RPEGG",
    SMG: "SMEGG",
    M24: "M2DZ",
    AUG: "TriHard"
  };
  let weaponPollStop = null;

  function detectActiveWeaponName() {
    const S = window.__shState;
    if (S) {
      if (S.gunClass && GUN_CLASS_MAP[S.gunClass]) return GUN_CLASS_MAP[S.gunClass];
      if (S.weaponName) return String(S.weaponName).trim();
    }
    const wEl = document.getElementById("weaponName");
    return wEl && document.pointerLockElement ? String(wEl.textContent || "").trim() : "";
  }

  function syncPerWeapon() {
    const pw = R.getMod("per-weapon-crosshair");
    const sg = R.getMod("shotgun-hide-dot");
    const wName = document.pointerLockElement ? detectActiveWeaponName() : "";

    if (pw && pw.enabled && wName) {
      const map = window.__shLSJson("sh-ch-weapon-map", {});
      const profName = map[wName];
      const prof = profName && getProfiles()[profName];
      activeWeaponOverride = prof || null;
    } else {
      activeWeaponOverride = null;
    }
    applyCrosshair();

    const hideSg = !!(sg && sg.enabled && ((window.__shState && window.__shState.gunClass === "DozenGauge") || /^\s*Dozen Gauge\s*$/i.test(wName)) && document.pointerLockElement);
    setStyleTag("sh-sg-hide-dot", hideSg ? "#reticleDot, #sh-ch-static-cont { display: none !important; visibility: hidden !important; }" : "");
  }

  if (window.__shOnWeaponChange) {
    window.__shOnWeaponChange(() => {
      const pw = R.getMod("per-weapon-crosshair");
      const sg = R.getMod("shotgun-hide-dot");
      if ((pw && pw.enabled) || (sg && sg.enabled)) syncPerWeapon();
    });
  }

  R.registerMod({
    id: "per-weapon-crosshair",
    section: "combat",
    name: "Per-Weapon Crosshair",
    description: "Automatically switches crosshair profiles based on equipped weapon.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      if (!weaponPollStop) weaponPollStop = window.__shPoll(syncPerWeapon, 500, { inMatch: true });
      syncPerWeapon();
    },
    onDisable() {
      activeWeaponOverride = null;
      applyCrosshair();
    },
    renderCustomPanel(container) {
      const profiles = Object.keys(getProfiles());
      const map = window.__shLSJson("sh-ch-weapon-map", {});
      const grid = document.createElement("div");
      grid.className = "sh-subpanel";
      grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:6px;";
      WEAPONS.forEach((w) => {
        const row = document.createElement("div");
        row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px;";
        row.innerHTML = `<span style="color:#d6e3f3;font-weight:700;">${w}</span>`;
        const sel = document.createElement("select");
        sel.className = "sh-input";
        sel.style.width = "125px";
        sel.innerHTML = `<option value="">(Global)</option>` + profiles.map((p) => `<option value="${p}">${p}</option>`).join("");
        sel.value = map[w] || "";
        sel.onchange = () => {
          const cur = window.__shLSJson("sh-ch-weapon-map", {});
          cur[w] = sel.value;
          window.__shLSWrite("sh-ch-weapon-map", JSON.stringify(cur), "ch.wmap");
          syncPerWeapon();
        };
        row.appendChild(sel);
        grid.appendChild(row);
      });
      container.appendChild(grid);
    }
  });

  // ---------------------------------------------------------------------------
  // 3. Hide Dot on Shotgun
  // ---------------------------------------------------------------------------
  R.registerMod({
    id: "shotgun-hide-dot",
    section: "combat",
    name: "Hide Dot on Shotgun",
    description: "Hides center reticle dot while wielding Dozen Gauge.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      if (!weaponPollStop) weaponPollStop = window.__shPoll(syncPerWeapon, 500, { inMatch: true });
      syncPerWeapon();
    },
    onDisable: syncPerWeapon
  });

  // ---------------------------------------------------------------------------
  // 4. Hide Sniper Scope Lines
  // ---------------------------------------------------------------------------
  // Solid black outer mask with a clean transparent circular lens cutout (zero lines inside)
  const CLEAN_SCOPE_MASK_SVG = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">' +
    '<defs><mask id="lens"><rect width="1000" height="1000" fill="#fff"/>' +
    '<circle cx="500" cy="500" r="468" fill="#000"/></mask></defs>' +
    '<rect width="1000" height="1000" fill="#000" mask="url(#lens)"/>' +
    '<circle cx="500" cy="500" r="468" fill="none" stroke="#000" stroke-width="6"/></svg>'
  );

  // Lightweight #scopeBorder style observer avoids global body:has() style-recalc stutter
  let scopeObserver = null;
  let observedScopeEl = null;

  function syncScopeBorderClass() {
    const el = document.getElementById("scopeBorder");
    if (!el || !document.documentElement) return;
    const vis = el.style && (el.style.display === "flex" || el.style.display === "block");
    if (vis) document.documentElement.classList.add("solas-scoped");
    else if (!(window.__shState && window.__shState.scoped)) {
      document.documentElement.classList.remove("solas-scoped");
    }
  }

  function ensureScopeObserver() {
    const mod = R.getMod("hide-scope-lines");
    if (!mod || !mod.enabled) {
      if (scopeObserver) {
        scopeObserver.disconnect();
        scopeObserver = null;
      }
      observedScopeEl = null;
      return;
    }
    const el = document.getElementById("scopeBorder");
    if (!el || el === observedScopeEl) return;
    if (scopeObserver) scopeObserver.disconnect();
    observedScopeEl = el;
    if (typeof MutationObserver === "function") {
      scopeObserver = new MutationObserver(syncScopeBorderClass);
      scopeObserver.observe(el, { attributes: true, attributeFilter: ["style"] });
    }
    syncScopeBorderClass();
  }

  window.__shPoll(ensureScopeObserver, 1500, { inMatch: true });

  function applyScopeLinesCss() {
    const mod = R.getMod("hide-scope-lines");
    if (!mod || !mod.enabled) {
      window.__shPerfState.hideScopeLines = false;
      setStyleTag("sh-scope-css", "");
      ensureScopeObserver();
      return;
    }
    window.__shPerfState.hideScopeLines = true;
    ensureScopeObserver();
    const v = mod.values || {};
    const rules = [];
    if (v.hideScopeGraphicLines !== false) {
      // Keep the black outer scope circle intact while stripping the crosshair lines baked into #maskmiddle
      rules.push(`#maskmiddle { background: url("${CLEAN_SCOPE_MASK_SVG}") center center / contain no-repeat !important; }`);
    }
    if (v.hideCrosshairLines !== false) {
      rules.push("html.solas-scoped #crosshairContainer, html.solas-scoped .crosshair { display: none !important; visibility: hidden !important; opacity: 0 !important; }");
    }
    if (v.hideRedDot !== false) {
      rules.push("#redDotReticle { display: none !important; visibility: hidden !important; }");
    }
    if (v.hideCenterDot === true) {
      rules.push("html.solas-scoped #reticleDot { display: none !important; visibility: hidden !important; }");
    }
    setStyleTag("sh-scope-css", rules.join("\n"));
  }

  R.registerMod({
    id: "hide-scope-lines",
    section: "combat",
    name: "Hide Sniper Scope Lines",
    description: "Removes the crosshair lines inside the sniper scope lens while keeping the black outer circle intact (plus optional AUG red-dot / center dot hide).",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "hideScopeGraphicLines", label: "Remove Scope Crosshair Lines (Keep Black Circle)", type: "bool", def: true },
      { key: "hideCrosshairLines", label: "Hide Dynamic Crosshair Lines While Scoped", type: "bool", def: true },
      { key: "hideRedDot", label: "Hide Tri-Hard (AUG) Red-Dot Reticle", type: "bool", def: true },
      { key: "hideCenterDot", label: "Hide Center Dot While Scoped", type: "bool", def: false }
    ],
    onEnable: applyScopeLinesCss,
    onDisable: applyScopeLinesCss,
    onSettingChange: applyScopeLinesCss
  });

  // ---------------------------------------------------------------------------
  // 5. FOV Controller & Legal Quick Zoom (60°–90°)
  // ---------------------------------------------------------------------------
  let savedBaseFov = null;

  function applyFov(deg) {
    const clamped = Math.max(60, Math.min(90, Math.round(Number(deg) || 72)));
    try {
      if (window.extern && typeof window.extern.previewFieldOfView === "function") {
        window.extern.previewFieldOfView(clamped);
      }
      const vd = window.vueApp && (window.vueApp.$data || window.vueApp);
      if (vd && vd.settingsUi && vd.settingsUi.settings) {
        vd.settingsUi.settings.fieldOfView = clamped;
      }
    } catch (_) {}
  }

  R.registerMod({
    id: "fov-controller",
    section: "combat",
    name: "Quick Zoom & FOV Lock",
    description: "Toggles legal zoom FOV (60°–90°) with a keybind and restores base FOV.",
    defaultEnabled: false,
    defaultBind: "KeyZ",
    settings: [
      { key: "zoomFov", label: "Zoom FOV (°)", type: "range", min: 60, max: 90, step: 1, def: 60 },
      { key: "baseFov", label: "Normal FOV (°)", type: "range", min: 60, max: 90, step: 1, def: 78 }
    ],
    onEnable(vals) {
      if (savedBaseFov === null) {
        const stored = Number(window.__shLSRead("fieldOfView", vals.baseFov || 78));
        savedBaseFov = Number.isFinite(stored) ? stored : 78;
      }
      applyFov(vals.zoomFov || 60);
    },
    onDisable(vals) {
      applyFov(vals.baseFov || savedBaseFov || 72);
      savedBaseFov = null;
    },
    onSettingChange(k, v, vals) {
      if (R.getMod("fov-controller").enabled && k === "zoomFov") applyFov(v);
      else if (!R.getMod("fov-controller").enabled && k === "baseFov") {
        window.__shLSWrite("fieldOfView", String(v), "fov.base");
        applyFov(v);
      }
    }
  });
})();

// ===== 05-mods-world.js =====
// 05-mods-world.js — World & Visuals (Skin Visualizer, Atmosphere Shaders, Particles, Legacy SFX)

(function () {
  const R = window.ShellHelperRegistry;

  function setStyleTag(id, css) {
    const p = document.head || document.documentElement;
    if (!p) return;
    let s = document.getElementById(id);
    if (!css) {
      if (s) s.remove();
      return;
    }
    if (!s) {
      s = document.createElement("style");
      s.id = id;
      p.appendChild(s);
    }
    if (s.textContent !== css) s.textContent = css;
  }

  // ---------------------------------------------------------------------------
  // 1. Skin Visualizer (Visual Only)
  // ---------------------------------------------------------------------------
  function refreshInventoryGrid() {
    try {
      const es = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.equipScreen;
      if (es && es.equip && typeof es.populateItemGridWithType === "function") {
        es.populateItemGridWithType(es.equip.selectedItemType);
      }
    } catch (_) {}
  }

  R.registerMod({
    id: "skin-visualizer",
    section: "world",
    name: "Skin Visualizer",
    description: "Unlock and preview all skins visually in-game (visual only).",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      window.__shSkinVisualizer = true;
      refreshInventoryGrid();
    },
    onDisable() {
      window.__shSkinVisualizer = false;
      refreshInventoryGrid();
    }
  });

  // ---------------------------------------------------------------------------
  // 2. World Shader & Atmosphere Themes (GPU CSS Canvas Filter + Optional CRT)
  // ---------------------------------------------------------------------------
  function applyAtmosphere() {
    const mod = R.getMod("world-atmosphere");
    const crtEl = document.getElementById("sh-crt-overlay");
    if (!mod || !mod.enabled) {
      setStyleTag("sh-atmosphere-css", "");
      if (crtEl) crtEl.remove();
      return;
    }
    const theme = (mod.values && mod.values.theme) || "crisp";
    const strength = Number(mod.values && mod.values.intensity) || 1;
    let filter = "none";
    let showCrt = false;

    if (theme === "crisp") {
      filter = `contrast(${(1 + 0.14 * strength).toFixed(2)}) saturate(${(1 + 0.18 * strength).toFixed(2)})`;
    } else if (theme === "synthwave") {
      filter = `contrast(${(1 + 0.18 * strength).toFixed(2)}) saturate(${(1 + 0.55 * strength).toFixed(2)}) hue-rotate(-14deg)`;
    } else if (theme === "comic") {
      filter = `contrast(${(1 + 0.32 * strength).toFixed(2)}) saturate(${(1 + 0.45 * strength).toFixed(2)}) brightness(1.05)`;
    } else if (theme === "crt") {
      filter = `contrast(1.18) saturate(1.22)`;
      showCrt = true;
    } else if (theme === "cyberpunk") {
      filter = `contrast(1.16) saturate(1.45) hue-rotate(18deg) brightness(0.96)`;
    }

    setStyleTag("sh-atmosphere-css", `
      #rustCanvas, #canvas, #game_screen canvas {
        filter: ${filter} !important;
      }
    `);

    if (showCrt && document.body) {
      if (!crtEl) {
        const ov = document.createElement("div");
        ov.id = "sh-crt-overlay";
        ov.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147482900;background:repeating-linear-gradient(0deg,rgba(0,0,0,0.16) 0px,rgba(0,0,0,0.16) 1px,transparent 1px,transparent 3px);mix-blend-mode:multiply;";
        document.body.appendChild(ov);
      }
    } else if (crtEl) {
      crtEl.remove();
    }
  }

  R.registerMod({
    id: "world-atmosphere",
    section: "world",
    name: "World Atmosphere & Shaders",
    description: "Real-time GPU color grading, Synthwave, Comic Pop & Retro CRT.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      {
        key: "theme",
        label: "Preset",
        type: "select",
        options: [
          { v: "crisp", l: "Competitive Crisp" },
          { v: "synthwave", l: "Synthwave Outrun" },
          { v: "comic", l: "Comic Cel-Pop" },
          { v: "crt", l: "Retro CRT Scanlines" },
          { v: "cyberpunk", l: "Midnight Cyberpunk" }
        ],
        def: "crisp"
      },
      { key: "intensity", label: "Intensity", type: "range", min: 0.4, max: 1.6, step: 0.1, def: 1.0 }
    ],
    onEnable: applyAtmosphere,
    onDisable: applyAtmosphere,
    onSettingChange: applyAtmosphere
  });

  // ---------------------------------------------------------------------------
  // 3. Particle & Visual Effect Toggles
  // ---------------------------------------------------------------------------
  function registerEffectToggle(id, name, desc, prop, defaultEnabled) {
    R.registerMod({
      id,
      section: "world",
      name,
      description: desc,
      defaultEnabled: !!defaultEnabled,
      defaultBind: "",
      onEnable() {
        window.__shPerfState[prop] = true;
        window.__shApplyParticles && window.__shApplyParticles();
      },
      onDisable() {
        window.__shPerfState[prop] = false;
        window.__shApplyParticles && window.__shApplyParticles();
      }
    });
  }

  registerEffectToggle("hide-bullet-splats", "Hide Bullet Splats", "Stops map hit decal/spark sprites on walls.", "hideBulletSplats", false);
  registerEffectToggle("hide-explosion-fire", "Hide Explosion Fire", "Removes grenade/RPEGG fire sprite bursts for clearer vision.", "hideExplosionFire", false);
  registerEffectToggle("hide-yolk-burst", "Hide Yolk Burst", "Hides yolk splash particles on egg hits & kills.", "hideYolk", false);
  registerEffectToggle("hide-damage-splats", "Hide Damage Splats", "Hides damage hit particle splats.", "hideSplats", false);
  registerEffectToggle("hide-shell-burst", "Hide Shell Burst", "Hides flying broken shell fragments on egg shatter.", "hideShellBurst", false);
  registerEffectToggle("hide-bullets", "Hide Bullet Projectiles", "Hides 3D tracer meshes for cleaner long-range sightlines (takes effect on match join).", "noBulletProjectiles", false);
  registerEffectToggle("disable-particles", "Disable All Particles", "Turns off scene particle emitters for maximum FPS.", "noParticles", false);

  // ---------------------------------------------------------------------------
  // 4. Legacy Weapon & Foley Sounds
  // ---------------------------------------------------------------------------
  R.registerMod({
    id: "legacy-sounds",
    section: "world",
    name: "Legacy Weapon Sounds",
    description: "Replaces modern weapon & reload audio with classic Shell Shockers SFX.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.legacySounds = true;
      window.__shSetLegacySounds && window.__shSetLegacySounds(true);
    },
    onDisable() {
      window.__shPerfState.legacySounds = false;
      window.__shSetLegacySounds && window.__shSetLegacySounds(false);
    }
  });
})();

// ===== 05b-mods-motion-blur.js =====
// 05b-mods-motion-blur.js — Customizable Motion Blur

(function () {
  "use strict";

  const R = window.ShellHelperRegistry;

  const _getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, attrs) {
    if (typeof type === "string" && type.indexOf("webgl") === 0 && window.__shPerfState && window.__shPerfState.motionBlur) {
      attrs = Object.assign({}, attrs || {}, { preserveDrawingBuffer: true });
    }
    return _getContext.call(this, type, attrs);
  };

  const STORE = "mb_settings_v1";
  const PRESET_STORE = "mb_custom_presets_v1";

  const DEFAULTS = {
    enabled: false,
    toggleKey: "F8",
    menuKey: "KeyM",
    trailStrength: 0.55,
    intensity: 1,
    smearStrength: 0.6,
    smearSamples: 6,
    maxSmearPx: 60,
    horizontalWeight: 1,
    verticalWeight: 1,
    invertSmear: false,
    motionOnly: true,
    motionThreshold: 2,
    motionRamp: 12,
    mouseGain: 1,
    velocitySmoothing: 0.25,
    fadeSpeed: 0.12,
    lockedOnly: false,
    resolutionScale: 0.75,
    autoPerformance: true,
    minResolutionScale: 0.4,
    perfThresholdMs: 22,
    skipTransparent: true,
    gameplayOnly: true
  };

  const PRESETS = {
    Off:          { trailStrength: 0, smearStrength: 0 },
    Subtle:       { trailStrength: 0.3, smearStrength: 0.25, smearSamples: 4, intensity: 0.8 },
    Cinematic:    { trailStrength: 0.6, smearStrength: 0.6, smearSamples: 6, maxSmearPx: 60, intensity: 1 },
    Extreme:      { trailStrength: 0.85, smearStrength: 1.2, smearSamples: 10, maxSmearPx: 120, intensity: 1 },
    "Ghost only": { trailStrength: 0.8, smearStrength: 0 },
    "Smear only": { trailStrength: 0, smearStrength: 1, smearSamples: 8 }
  };

  const CONTROLS = {
    Blur: [
      { key: "trailStrength", label: "Trail strength", min: 0, max: 0.95, step: 0.01 },
      { key: "intensity", label: "Overlay opacity", min: 0, max: 1, step: 0.01 }
    ],
    Smear: [
      { key: "smearStrength", label: "Smear strength", min: 0, max: 3, step: 0.05 },
      { key: "smearSamples", label: "Smear samples", min: 1, max: 16, step: 1 },
      { key: "maxSmearPx", label: "Max smear (px)", min: 0, max: 300, step: 1 },
      { key: "horizontalWeight", label: "Horizontal weight", min: 0, max: 3, step: 0.05 },
      { key: "verticalWeight", label: "Vertical weight", min: 0, max: 3, step: 0.05 },
      { key: "invertSmear", label: "Invert smear direction", type: "bool" }
    ],
    Motion: [
      { key: "mouseGain", label: "Mouse gain", min: 0, max: 5, step: 0.05 },
      { key: "velocitySmoothing", label: "Velocity smoothing", min: 0.02, max: 1, step: 0.01 },
      { key: "motionOnly", label: "Only blur while moving", type: "bool" },
      { key: "motionThreshold", label: "Motion threshold (px/frame)", min: 0, max: 50, step: 0.5 },
      { key: "motionRamp", label: "Full-blur ramp (px/frame)", min: 0.5, max: 100, step: 0.5 },
      { key: "fadeSpeed", label: "Fade speed", min: 0.01, max: 1, step: 0.01 },
      { key: "lockedOnly", label: "Only when pointer is locked", type: "bool" }
    ],
    Output: [
      { key: "enabled", label: "Motion blur enabled", type: "bool" },
      { key: "resolutionScale", label: "Blur resolution", min: 0.2, max: 1, step: 0.05 },
      { key: "autoPerformance", label: "Auto-lower resolution when slow", type: "bool" },
      { key: "minResolutionScale", label: "Min auto resolution", min: 0.1, max: 1, step: 0.05 },
      { key: "perfThresholdMs", label: "Slow-frame threshold (ms)", min: 10, max: 50, step: 1 },
      { key: "skipTransparent", label: "Skip blur on transparent canvas (menus)", type: "bool" },
      { key: "gameplayOnly", label: "Only blur in gameplay (off in menus)", type: "bool" }
    ]
  };

  const TAB_NAMES = [...Object.keys(CONTROLS), "Keys", "Presets"];

  function loadKey(k, fallback) {
    try {
      const raw = localStorage.getItem(k);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }
  function saveKey(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (_) {}
  }

  const saved = loadKey(STORE, {});
  if (saved.menuKey === "F9") saved.menuKey = "KeyM";
  const cfg = Object.assign({}, DEFAULTS, saved);
  if (R) {
    const regMod = R.getMod("motion-blur");
    if (regMod) cfg.enabled = !!regMod.enabled;
  }
  let customPresets = loadKey(PRESET_STORE, {});

  function syncPerfFlag() {
    if (window.__shPerfState) window.__shPerfState.motionBlur = !!cfg.enabled;
    if (window.__shSyncRustWorker) window.__shSyncRustWorker();
  }
  syncPerfFlag();

  const persist = () => {
    saveKey(STORE, cfg);
    syncPerfFlag();
  };

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const fmt = (v) => (typeof v === "number" ? (Number.isInteger(v) ? String(v) : v.toFixed(2)) : String(v));

  let canvas = null;
  let overlay = null;
  let octx = null;
  let work = null;
  let wctx = null;

  let runScale = cfg.resolutionScale;
  let pendingDX = 0, pendingDY = 0;
  let vx = 0, vy = 0;
  let speed = 0;
  let motionLevel = 0;
  let lastNow = performance.now();
  let frameMs = 16.7;
  let wasEnabled = cfg.enabled;
  let perfCooldown = 0;
  let lastStatus = 0;
  let overlayTimer = null;

  let opaqueCache = true;
  let lastOpaqueCheckAt = 0;
  const PW = 48, PH = 27;
  let probe = null;
  let pctx = null;

  const reqFrame = (cb) => ((window.__shNativeRAF && window.__shNativeRAF.request) || window.requestAnimationFrame)(cb);

  let panel = null;
  let statusEl = null;
  let currentTab = "Blur";
  let syncers = [];
  let listeningKey = null;
  let flashMsg = "";
  let flashUntil = 0;
  let rafId = null;

  function flash(msg) {
    flashMsg = msg;
    flashUntil = performance.now() + 1500;
  }

  const isMenuOpen = () => !!(panel && panel.classList.contains("open"));

  document.addEventListener("mousemove", (e) => {
    if (!cfg.enabled || isMenuOpen()) return;
    pendingDX += e.movementX || 0;
    pendingDY += e.movementY || 0;
  }, { passive: true });

  function findGameCanvas() {
    let best = null, bestArea = 0;
    const list = document.querySelectorAll("canvas");
    for (const c of list) {
      if (c.dataset && c.dataset.mbOverlay) continue;
      const r = c.getBoundingClientRect();
      const area = r.width * r.height;
      if (area > bestArea && c.width > 0 && c.height > 0) {
        best = c;
        bestArea = area;
      }
    }
    return best;
  }

  function attach(c) {
    if (overlay) overlay.remove();
    canvas = c;
    overlay = document.createElement("canvas");
    overlay.dataset.mbOverlay = "1";
    overlay.style.position = "fixed";
    overlay.style.pointerEvents = "none";
    overlay.style.visibility = "hidden";
    const z = parseInt(getComputedStyle(c).zIndex, 10);
    overlay.style.zIndex = Number.isNaN(z) ? 0 : z;
    c.insertAdjacentElement("afterend", overlay);
    octx = overlay.getContext("2d");
    work = document.createElement("canvas");
    wctx = work.getContext("2d");
    wasEnabled = false;
  }

  function ensureOverlay() {
    if (!cfg.enabled) return;
    const c = findGameCanvas();
    if (!c) return;
    if (c === canvas && overlay && overlay.isConnected) return;
    attach(c);
  }

  function canvasOpaque(now) {
    if (document.pointerLockElement) return true;
    const t = typeof now === "number" ? now : performance.now();
    if (lastOpaqueCheckAt > 0 && (t - lastOpaqueCheckAt) < 500) return opaqueCache;
    lastOpaqueCheckAt = t;
    try {
      if (!probe) {
        probe = document.createElement("canvas");
        probe.width = PW;
        probe.height = PH;
        pctx = probe.getContext("2d", { willReadFrequently: true });
      }
      if (!pctx) return true;
      pctx.clearRect(0, 0, PW, PH);
      pctx.drawImage(canvas, 0, 0, PW, PH);
      const d = pctx.getImageData(0, 0, PW, PH).data;
      let clear = 0;
      for (let i = 3; i < d.length; i += 4) {
        if (d[i] < 250) clear++;
      }
      opaqueCache = clear === 0;
    } catch (_) {
      opaqueCache = true;
    }
    return opaqueCache;
  }

  function adaptResolution() {
    if (!cfg.autoPerformance) {
      runScale = cfg.resolutionScale;
      return;
    }
    runScale = Math.min(runScale, cfg.resolutionScale);
    if (--perfCooldown > 0) return;
    perfCooldown = 45;
    const minS = Math.min(cfg.minResolutionScale, cfg.resolutionScale);
    if (frameMs > cfg.perfThresholdMs && runScale > minS) {
      runScale = Math.max(minS, +(runScale - 0.05).toFixed(2));
    } else if (frameMs < cfg.perfThresholdMs * 0.7 && runScale < cfg.resolutionScale) {
      runScale = Math.min(cfg.resolutionScale, +(runScale + 0.05).toFixed(2));
    }
  }

  function tick(now) {
    rafId = null;
    if (!cfg.enabled && !isMenuOpen()) {
      if (overlay) overlay.style.visibility = "hidden";
      wasEnabled = false;
      pendingDX = 0;
      pendingDY = 0;
      return;
    }
    rafId = reqFrame(tick);

    const dt = clamp(now - lastNow, 0, 250);
    lastNow = now;
    frameMs += (dt - frameMs) * 0.05;

    const dx = pendingDX, dy = pendingDY;
    pendingDX = 0;
    pendingDY = 0;

    updateStatus(now);

    if (!cfg.enabled || !canvas || !overlay || !overlay.isConnected || !octx) {
      if (overlay) overlay.style.visibility = "hidden";
      wasEnabled = false;
      return;
    }
    if (!wasEnabled) {
      wasEnabled = true;
      octx.clearRect(0, 0, overlay.width, overlay.height);
    }

    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2 || canvas.width < 2) {
      overlay.style.visibility = "hidden";
      return;
    }

    adaptResolution();

    const w = Math.max(2, Math.round(canvas.width * runScale));
    const h = Math.max(2, Math.round(canvas.height * runScale));
    if (overlay.width !== w || overlay.height !== h) {
      overlay.width = w;
      overlay.height = h;
      work.width = w;
      work.height = h;
    }

    const st = overlay.style;
    st.left = rect.left + "px";
    st.top = rect.top + "px";
    st.width = rect.width + "px";
    st.height = rect.height + "px";
    st.opacity = String(cfg.intensity);

    const sm = clamp(cfg.velocitySmoothing, 0.01, 1);
    vx += (dx * cfg.mouseGain - vx) * sm;
    vy += (dy * cfg.mouseGain - vy) * sm;
    speed = Math.hypot(vx, vy);

    let target = 1;
    if (cfg.motionOnly) {
      target = clamp((speed - cfg.motionThreshold) / Math.max(0.01, cfg.motionRamp), 0, 1);
    }
    if (cfg.lockedOnly && !document.pointerLockElement) target = 0;
    motionLevel += (target - motionLevel) * clamp(cfg.fadeSpeed, 0.01, 1);

    if (cfg.gameplayOnly && !document.pointerLockElement) {
      motionLevel = 0;
      vx = 0;
      vy = 0;
      st.visibility = "hidden";
      octx.clearRect(0, 0, overlay.width, overlay.height);
      return;
    }

    if (cfg.skipTransparent && !canvasOpaque(now)) {
      st.visibility = "hidden";
      octx.clearRect(0, 0, overlay.width, overlay.height);
      return;
    }

    const visible = motionLevel > 0.003;
    st.visibility = visible ? "visible" : "hidden";
    if (!visible) return;

    const k = w / Math.max(1, rect.width);
    const amp = cfg.smearStrength * motionLevel * k;
    const lim = cfg.maxSmearPx * k;
    const flip = cfg.invertSmear ? -1 : 1;
    const ox = clamp(vx * amp * cfg.horizontalWeight, -lim, lim) * flip;
    const oy = clamp(vy * amp * cfg.verticalWeight, -lim, lim) * flip;

    wctx.globalAlpha = 1;
    wctx.drawImage(canvas, 0, 0, w, h);
    const n = clamp(Math.round(cfg.smearSamples), 1, 16);
    if (n > 1 && (Math.abs(ox) > 0.5 || Math.abs(oy) > 0.5)) {
      for (let i = 1; i < n; i++) {
        const t = i / (n - 1);
        wctx.globalAlpha = 1 / (i + 1);
        wctx.drawImage(canvas, ox * t, oy * t, w, h);
      }
      wctx.globalAlpha = 1;
    }

    const trail = clamp(1 - cfg.trailStrength * motionLevel, 0.02, 1);
    octx.globalAlpha = trail;
    octx.drawImage(work, 0, 0);
    octx.globalAlpha = 1;
  }

  function ensureLoop() {
    if ((cfg.enabled || isMenuOpen()) && rafId === null && (typeof window.requestAnimationFrame === "function" || (window.__shNativeRAF && window.__shNativeRAF.request))) {
      lastNow = performance.now();
      rafId = reqFrame(tick);
    }
    if (cfg.enabled && !overlayTimer) {
      ensureOverlay();
      overlayTimer = setInterval(ensureOverlay, 500);
    } else if (!cfg.enabled && overlayTimer) {
      clearInterval(overlayTimer);
      overlayTimer = null;
    }
  }

  const CSS = `
    #mb-panel{position:fixed;top:60px;right:20px;width:340px;max-height:80vh;background:#14161c;color:#e7e9ee;
      font:13px/1.35 system-ui,Segoe UI,Roboto,sans-serif;border:1px solid #3a3f4b;border-radius:10px;
      box-shadow:0 10px 40px rgba(0,0,0,.55);z-index:2147483647;display:none;flex-direction:column;overflow:hidden}
    #mb-panel.open{display:flex}
    #mb-head{padding:10px 12px;background:#1d2030;cursor:move;display:flex;justify-content:space-between;
      align-items:center;font-weight:600;user-select:none}
    #mb-head button{background:none;border:0;color:#aab;cursor:pointer;font-size:18px;line-height:1}
    #mb-tabs{display:flex;flex-wrap:wrap;gap:4px;padding:6px;background:#181b24}
    .mb-tab{background:#222736;color:#aab;border:0;border-radius:5px;padding:4px 8px;cursor:pointer;font:inherit}
    .mb-tab.active{background:#3b6cf0;color:#fff}
    #mb-body{padding:8px 12px 12px;overflow:auto;flex:1}
    .mb-row{margin:9px 0}
    .mb-row label{display:flex;justify-content:space-between;align-items:center;gap:8px}
    .mb-row input[type=range]{width:100%;accent-color:#3b6cf0}
    .mb-val{color:#8fb0ff;font-variant-numeric:tabular-nums}
    .mb-btn{background:#2a3044;color:#e7e9ee;border:1px solid #3d4560;border-radius:6px;padding:5px 9px;
      cursor:pointer;margin:3px 3px 3px 0;font:inherit}
    .mb-btn:hover{background:#343c55}
    .mb-btn.danger{color:#ff8a8a}
    .mb-sub{margin:12px 0 4px;color:#8a92a6;font-size:11px;text-transform:uppercase;letter-spacing:.04em}
    .mb-note{color:#8a92a6;font-size:11px;margin-top:8px}
    #mb-status{font-size:11px;color:#8a92a6;padding:6px 12px;border-top:1px solid #2a2e3a;font-variant-numeric:tabular-nums}
    #mb-panel textarea{width:100%;height:110px;box-sizing:border-box;background:#0e1016;color:#cfd6e6;
      border:1px solid #333a4d;border-radius:6px;font:11px/1.3 monospace;padding:6px}
  `;

  function makeControl(def) {
    const row = document.createElement("div");
    row.className = "mb-row";
    if (def.type === "bool") {
      row.innerHTML = `<label><span>${def.label}</span><input type="checkbox"></label>`;
      const inp = row.querySelector("input");
      inp.addEventListener("input", () => {
        cfg[def.key] = inp.checked;
        persist();
        if (def.key === "enabled" && R) R.setEnabled("motion-blur", cfg.enabled, true);
        ensureLoop();
      });
      syncers.push(() => { inp.checked = !!cfg[def.key]; });
    } else {
      row.innerHTML = `<label><span>${def.label}</span><span class="mb-val"></span></label>
        <input type="range" min="${def.min}" max="${def.max}" step="${def.step}">`;
      const inp = row.querySelector("input");
      const val = row.querySelector(".mb-val");
      inp.addEventListener("input", () => {
        cfg[def.key] = Number(inp.value);
        persist();
        val.textContent = fmt(cfg[def.key]);
      });
      syncers.push(() => {
        inp.value = cfg[def.key];
        val.textContent = fmt(cfg[def.key]);
      });
    }
    return row;
  }

  function makeKeysTab() {
    const wrap = document.createElement("div");
    [["toggleKey", "Toggle motion blur"], ["menuKey", "Open / close menu"]].forEach(([key, label]) => {
      const row = document.createElement("div");
      row.className = "mb-row";
      row.innerHTML = `<label><span>${label}</span></label>`;
      const btn = document.createElement("button");
      btn.className = "mb-btn";
      btn.textContent = listeningKey === key ? "Press a key… (Esc cancels)" : cfg[key].replace(/^Key/, "");
      btn.addEventListener("click", () => { listeningKey = key; renderTab(); });
      row.appendChild(btn);
      wrap.appendChild(row);
    });
    const note = document.createElement("div");
    note.className = "mb-note";
    note.textContent = "Hotkeys are ignored while typing in a text box.";
    wrap.appendChild(note);
    return wrap;
  }

  function applyPreset(p) {
    Object.assign(cfg, p);
    persist();
    renderTab();
    flash("Preset applied");
  }

  function importSettings(obj) {
    Object.keys(obj).forEach((k) => {
      if (k in DEFAULTS) cfg[k] = obj[k];
    });
    persist();
    ensureLoop();
  }

  function makePresetsTab() {
    const wrap = document.createElement("div");
    const addBtn = (text, fn, cls) => {
      const b = document.createElement("button");
      b.className = "mb-btn" + (cls ? " " + cls : "");
      b.textContent = text;
      b.addEventListener("click", fn);
      wrap.appendChild(b);
    };
    const heading = (t) => {
      const d = document.createElement("div");
      d.className = "mb-sub";
      d.textContent = t;
      wrap.appendChild(d);
    };

    heading("Built-in presets");
    Object.keys(PRESETS).forEach((name) => addBtn(name, () => applyPreset(PRESETS[name])));

    heading("Your presets");
    const names = Object.keys(customPresets);
    if (!names.length) {
      const n = document.createElement("div");
      n.className = "mb-note";
      n.textContent = "None saved yet.";
      wrap.appendChild(n);
    }
    names.forEach((name) => {
      addBtn(name, () => applyPreset(customPresets[name]));
      addBtn("×", () => {
        delete customPresets[name];
        saveKey(PRESET_STORE, customPresets);
        renderTab();
      }, "danger");
    });
    addBtn("Save current as preset", () => {
      const name = (prompt("Name for this preset?") || "").trim();
      if (!name) return;
      const { enabled, toggleKey, menuKey, ...rest } = cfg;
      customPresets[name] = rest;
      saveKey(PRESET_STORE, customPresets);
      renderTab();
      flash('Saved "' + name + '"');
    });

    heading("Backup / restore");
    const ta = document.createElement("textarea");
    ta.value = JSON.stringify(cfg, null, 2);
    wrap.appendChild(ta);
    addBtn("Refresh export", () => { ta.value = JSON.stringify(cfg, null, 2); });
    addBtn("Import from box", () => {
      try {
        importSettings(JSON.parse(ta.value));
        renderTab();
        flash("Imported");
      } catch (_) {
        flash("Invalid JSON");
      }
    });
    addBtn("Reset to defaults", () => {
      if (!confirm("Reset all motion blur settings to defaults?")) return;
      Object.assign(cfg, DEFAULTS);
      persist();
      renderTab();
      flash("Defaults restored");
    }, "danger");

    return wrap;
  }

  function renderTab() {
    if (!panel) return;
    syncers = [];
    panel.querySelectorAll(".mb-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === currentTab);
    });
    const body = panel.querySelector("#mb-body");
    body.innerHTML = "";
    if (CONTROLS[currentTab]) {
      CONTROLS[currentTab].forEach((def) => body.appendChild(makeControl(def)));
    } else if (currentTab === "Keys") {
      body.appendChild(makeKeysTab());
    } else {
      body.appendChild(makePresetsTab());
    }
    syncMenu();
  }

  function syncMenu() {
    syncers.forEach((fn) => fn());
  }

  function buildMenu() {
    if (panel || !document.body) return;
    const style = document.createElement("style");
    style.id = "mb-panel-css";
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);

    panel = document.createElement("div");
    panel.id = "mb-panel";
    panel.innerHTML = `
      <div id="mb-head"><span>Motion Blur</span><button id="mb-close" title="Close">×</button></div>
      <div id="mb-tabs"></div>
      <div id="mb-body"></div>
      <div id="mb-status"></div>`;
    document.body.appendChild(panel);

    const tabs = panel.querySelector("#mb-tabs");
    TAB_NAMES.forEach((name) => {
      const b = document.createElement("button");
      b.className = "mb-tab";
      b.dataset.tab = name;
      b.textContent = name;
      b.addEventListener("click", () => {
        currentTab = name;
        renderTab();
      });
      tabs.appendChild(b);
    });

    panel.querySelector("#mb-close").addEventListener("click", () => toggleMenu(false));
    statusEl = panel.querySelector("#mb-status");

    const head = panel.querySelector("#mb-head");
    let drag = null;
    head.addEventListener("mousedown", (e) => {
      if (e.target.tagName === "BUTTON") return;
      drag = { x: e.clientX - panel.offsetLeft, y: e.clientY - panel.offsetTop };
    });
    document.addEventListener("mousemove", (e) => {
      if (!drag) return;
      panel.style.left = (e.clientX - drag.x) + "px";
      panel.style.top = (e.clientY - drag.y) + "px";
      panel.style.right = "auto";
    });
    document.addEventListener("mouseup", () => { drag = null; });
  }

  function toggleMenu(force) {
    if (!panel) buildMenu();
    if (!panel) return;
    const open = typeof force === "boolean" ? force : !panel.classList.contains("open");
    panel.classList.toggle("open", open);
    if (open) {
      if (document.pointerLockElement && document.exitPointerLock) {
        try { document.exitPointerLock(); } catch (_) {}
      }
      renderTab();
      ensureLoop();
    }
  }

  function updateStatus(now) {
    if (!statusEl || !isMenuOpen() || now - lastStatus < 250) return;
    lastStatus = now;
    if (flashUntil > performance.now()) {
      statusEl.textContent = flashMsg;
      return;
    }
    const fps = frameMs > 0 ? (1000 / frameMs).toFixed(0) : "-";
    statusEl.textContent =
      `${fps} fps · blur res ${runScale.toFixed(2)} · speed ${speed.toFixed(1)} px/frame · blur ${(motionLevel * 100).toFixed(0)}%`;
  }

  function isTyping(t) {
    return !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
  }

  document.addEventListener("keydown", (e) => {
    if (listeningKey) {
      e.preventDefault();
      e.stopPropagation();
      if (e.code !== "Escape") {
        cfg[listeningKey] = e.code;
        persist();
      }
      listeningKey = null;
      renderTab();
      return;
    }
    if (isTyping(e.target)) return;

    if (e.code === cfg.toggleKey) {
      cfg.enabled = !cfg.enabled;
      persist();
      if (R) R.setEnabled("motion-blur", cfg.enabled, true);
      ensureLoop();
      syncMenu();
      flash(cfg.enabled ? "Motion blur ON" : "Motion blur OFF");
    } else if (e.code === cfg.menuKey) {
      toggleMenu();
    } else if (e.code === "Escape" && isMenuOpen()) {
      toggleMenu(false);
    }
  }, true);

  function init() {
    buildMenu();
    ensureLoop();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__shMotionBlur = {
    toggleMenu,
    applyPreset: (name) => {
      if (PRESETS[name]) applyPreset(PRESETS[name]);
    },
    setEnabled: (on) => {
      cfg.enabled = !!on;
      persist();
      ensureLoop();
      syncMenu();
    },
    getConfig: () => Object.assign({}, cfg)
  };

  if (R) {
    R.registerMod({
      id: "motion-blur",
      section: "world",
      name: "Motion Blur",
      description: "Customizable motion blur with frame trails, mouse-driven directional smear, auto performance scaling, and presets (F8 toggle, M menu).",
      defaultEnabled: false,
      defaultBind: "",
      onEnable() {
        cfg.enabled = true;
        persist();
        ensureLoop();
        syncMenu();
      },
      onDisable() {
        cfg.enabled = false;
        persist();
        ensureLoop();
        syncMenu();
      },
      renderCustomPanel(container) {
        const wrap = document.createElement("div");
        wrap.className = "sh-subpanel";
        wrap.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" id="sh-mb-presets"></div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-mb-open">Open Motion Blur Menu (M)</button>
            <span style="font-size:11px;color:var(--solas-muted);">F8 toggles on/off · Rebind keys inside menu</span>
          </div>
        `;
        container.appendChild(wrap);
        const pBox = wrap.querySelector("#sh-mb-presets");
        Object.keys(PRESETS).filter((n) => n !== "Off").forEach((name) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "sh-btn sh-btn-xs";
          btn.textContent = name;
          btn.onclick = () => {
            applyPreset(PRESETS[name]);
            if (window.__shToast) window.__shToast(`Motion Blur preset: ${name}`, { type: "ok" });
          };
          pBox.appendChild(btn);
        });
        wrap.querySelector("#sh-mb-open").onclick = () => {
          if (typeof window.__shCloseGui === "function") window.__shCloseGui();
          toggleMenu(true);
        };
      }
    });
  }
})();

// ===== 06-mods-hud-stats.js =====
// 06-mods-hud-stats.js — HUD & Stats (Lanrad's Stats Mod v3.0 Basis, Visual HUD Editor & Personal Records)

(function () {
  const R = window.ShellHelperRegistry;

  function setStyleTag(id, css) {
    const p = document.head || document.documentElement;
    if (!p) return;
    let s = document.getElementById(id);
    if (!css) {
      if (s) s.remove();
      return;
    }
    if (!s) {
      s = document.createElement("style");
      s.id = id;
      p.appendChild(s);
    }
    if (s.textContent !== css) s.textContent = css;
  }

  // ===========================================================================
  // PART A: LANRAD'S STATS MOD v3.0 ENGINE (Basis for all Match Stats)
  // ===========================================================================
  const matchStats = {}; // name -> { kills, deaths, team, color }
  let gameFeed = [];
  let matchStartTime = null;
  let finalLocked = false;
  let recording = false;
  let killObserver = null;
  let leaderboardEl = null;
  let leaderboardInterval = null;
  let liveEmbedInterval = null;
  let liveEmbedMessageId = window.__shLSRead("lanradEmbedMsgId", "") || null;
  let lastEmbedOkAt = Date.now();
  let consecutiveErrors = 0;
  let recentKillSigs = new Map(); // dedupe between #killTicker and Rust worker stream

  function ensurePlayer(name) {
    if (!name) return;
    if (!matchStats[name]) matchStats[name] = { kills: 0, deaths: 0, team: "NONE", color: "" };
  }

  function teamFromColor(color) {
    if (color === "rgb(0, 255, 255)") return "BLUE";
    if (color === "rgb(245, 62, 64)") return "RED";
    return "NONE";
  }

  function getMatchDuration() {
    if (!matchStartTime) return "00:00";
    const s = Math.floor((Date.now() - matchStartTime) / 1000);
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function logFeed(msg) {
    gameFeed.push(`[${new Date().toISOString()}] ${msg}`);
    if (gameFeed.length > 2500) gameFeed.shift();
  }

  function sortedPlayers() {
    return Object.entries(matchStats)
      .map(([name, s]) => {
        const kdr = s.deaths === 0 ? s.kills : s.kills / s.deaths;
        return { name, ...s, kdr };
      })
      .sort((a, b) => {
        if (b.kills !== a.kills) return b.kills - a.kills;
        if (a.deaths !== b.deaths) return a.deaths - b.deaths;
        if (b.kdr !== a.kdr) return b.kdr - a.kdr;
        return a.name.localeCompare(b.name);
      });
  }

  function recordKillEvent(killer, killed, killerColor, killedColor, killerTeam, killedTeam) {
    if (!recording || finalLocked || !killed) return;
    const sig = `${killer || ""}>${killed}`;
    const now = Date.now();
    const prevAt = recentKillSigs.get(sig) || 0;
    if (now - prevAt < 350) return;
    recentKillSigs.set(sig, now);

    ensurePlayer(killed);
    if (killedColor) matchStats[killed].color = killedColor;
    matchStats[killed].team = killedTeam || teamFromColor(killedColor);

    if (!killer || killer === killed) {
      matchStats[killed].deaths++;
      logFeed(`${killed} eliminated themselves`);
    } else {
      ensurePlayer(killer);
      if (killerColor) matchStats[killer].color = killerColor;
      matchStats[killer].team = killerTeam || teamFromColor(killerColor);
      matchStats[killer].kills++;
      matchStats[killed].deaths++;
      logFeed(`${killer} killed ${killed}`);
    }

    const lbMod = R.getMod("lanrad-leaderboard");
    if (lbMod && lbMod.enabled) renderLeaderboard();
  }

  function handleTickerMutation() {
    const killerEl = document.querySelector("#killTicker > *:nth-last-child(3)");
    const killedEl = document.querySelector("#killTicker > *:nth-last-child(2)");
    if (!killedEl || finalLocked) return;
    const killer = killerEl?.innerText?.trim() || "";
    const killed = killedEl.innerText.trim();
    const killerColor = killerEl ? getComputedStyle(killerEl).color : "";
    const killedColor = getComputedStyle(killedEl).color;
    recordKillEvent(killer, killed, killerColor, killedColor);
  }

  // Backup feed from Rust/Babylon engine kill stream (works even if Kill Feed is hidden!)
  window.__shOnKillEvent((killerObj, victimObj) => {
    if (!recording || finalLocked || !victimObj) return;
    const mapTeam = (t) => (t === 1 ? "BLUE" : t === 2 ? "RED" : "NONE");
    recordKillEvent(
      killerObj ? (killerObj.name || "") : "",
      victimObj.name || "",
      "",
      "",
      killerObj ? mapTeam(killerObj.team) : "NONE",
      mapTeam(victimObj.team)
    );
  });

  function attachKillObserver() {
    if (killObserver) return;
    const ticker = document.querySelector("#killTicker");
    if (!ticker) return;
    killObserver = new MutationObserver(handleTickerMutation);
    killObserver.observe(ticker, { childList: true });
    logFeed("Kill observer attached");
  }

  function detachKillObserver() {
    if (killObserver) killObserver.disconnect();
    killObserver = null;
  }

  window.__shPoll(() => {
    if (!recording) return;
    const ticker = document.querySelector("#killTicker");
    if (!ticker && killObserver) detachKillObserver();
    if (ticker && !killObserver) attachKillObserver();
  }, 2000, { inMatch: true });

  // Discord Live Rich Embed & Log Export
  function getWebhookUrl() {
    return (window.__shLSRead("lanradWebhook", "") || "").trim();
  }

  function buildDiscordEmbed() {
    const players = sortedPlayers();
    const medals = ["🥇", "🥈", "🥉"];
    const teamIcon = (t) => (t === "BLUE" ? "🔵" : t === "RED" ? "🔴" : "⚪");
    return {
      embeds: [{
        title: finalLocked ? "Final Match Results — Solas Client" : "Live Leaderboard — Solas Client",
        description: players.slice(0, 10).map((p, i) =>
          `${medals[i] || "▫️"} ${teamIcon(p.team)} **${p.name}** — ${p.kills}K / ${p.deaths}D (KDR ${p.kdr.toFixed(2)})`
        ).join("\n") || "No stats yet",
        color: finalLocked ? 0x2ecc71 : 0xf1c40f,
        footer: { text: `Solas Client • Lanrad Stats Engine • Duration ${getMatchDuration()}` },
        timestamp: new Date().toISOString()
      }]
    };
  }

  function safePatch(url, body) {
    return fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then((r) => {
      if (!r.ok) {
        consecutiveErrors++;
        if (r.status === 404 || r.status === 401 || r.status === 403) {
          liveEmbedMessageId = null;
          localStorage.removeItem("lanradEmbedMsgId");
        }
        if (consecutiveErrors >= 10) {
          clearInterval(liveEmbedInterval);
          liveEmbedInterval = null;
        }
      } else {
        consecutiveErrors = 0;
        lastEmbedOkAt = Date.now();
      }
      return r;
    }).catch(() => { consecutiveErrors++; });
  }

  function safePost(url, body) {
    return fetch(url + "?wait=true", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    })
      .then((r) => r.json())
      .then((d) => {
        if (d && d.id) {
          liveEmbedMessageId = d.id;
          window.__shLSWrite("lanradEmbedMsgId", liveEmbedMessageId, "stats.embedId");
          lastEmbedOkAt = Date.now();
          consecutiveErrors = 0;
        }
        return d;
      })
      .catch(() => { consecutiveErrors++; });
  }

  function startEmbedUpdates() {
    if (liveEmbedInterval || finalLocked) return;
    const mod = R.getMod("lanrad-discord-sync");
    if (!mod || !mod.enabled) return;
    liveEmbedInterval = setInterval(() => {
      if (finalLocked || !recording) return;
      const urlBase = getWebhookUrl();
      if (!urlBase) return;
      if (!liveEmbedMessageId || Date.now() - lastEmbedOkAt > 15 * 60 * 1000) {
        liveEmbedMessageId = null;
        localStorage.removeItem("lanradEmbedMsgId");
        safePost(urlBase, buildDiscordEmbed());
        return;
      }
      safePatch(`${urlBase}/messages/${liveEmbedMessageId}`, buildDiscordEmbed());
    }, 10000);
  }

  async function shareLogToDiscord() {
    const webhookURL = getWebhookUrl();
    if (!webhookURL) {
      if (window.__shToast) window.__shToast("Enter a Discord Webhook URL in HUD & Stats ▸ Discord Live Sync first.", { type: "warn" });
      return;
    }
    const players = sortedPlayers();
    if (!players.length) {
      if (window.__shToast) window.__shToast("No stats recorded yet.", { type: "warn" });
      return;
    }
    let table = "PLAYER".padEnd(16) + "K".padStart(4) + "D".padStart(4) + "KDR".padStart(7) + "TEAM".padStart(7) + "\n";
    table += "-".repeat(38) + "\n";
    players.forEach((p) => {
      table += p.name.slice(0, 15).padEnd(16) + String(p.kills).padStart(4) + String(p.deaths).padStart(4) + p.kdr.toFixed(2).padStart(7) + p.team.padStart(7) + "\n";
    });
    const content = `📊 **Shell Helper — Match Log**\nDuration: ${getMatchDuration()}\n\`\`\`\n${table}\`\`\``;
    const form = new FormData();
    form.append("payload_json", JSON.stringify({ content }));
    form.append("files[0]", new Blob([gameFeed.join("\n") || "No events logged."], { type: "text/plain" }), "gameFeed.txt");
    try {
      await fetch(webhookURL, { method: "POST", body: form });
      if (window.__shToast) window.__shToast("Match log shared to Discord!", { type: "ok" });
    } catch (_) {
      if (window.__shToast) window.__shToast("Failed to share log — check webhook URL.", { type: "err" });
    }
  }

  function newMatch() {
    for (const p in matchStats) delete matchStats[p];
    gameFeed = [];
    recentKillSigs.clear();
    matchStartTime = Date.now();
    finalLocked = false;
    logFeed("Match reset / new match started");
    liveEmbedMessageId = null;
    localStorage.removeItem("lanradEmbedMsgId");
    const url = getWebhookUrl();
    const syncMod = R.getMod("lanrad-discord-sync");
    if (url && syncMod && syncMod.enabled) {
      safePost(url, buildDiscordEmbed()).then(() => {
        if (recording && liveEmbedMessageId) {
          clearInterval(liveEmbedInterval);
          liveEmbedInterval = null;
          startEmbedUpdates();
        }
      });
    }
    const lbMod = R.getMod("lanrad-leaderboard");
    if (lbMod && lbMod.enabled) renderLeaderboard();
    if (window.__shToast) window.__shToast("Match stats reset.", { type: "ok" });
  }

  function finalLock() {
    if (finalLocked) {
      if (window.__shToast) window.__shToast("Final stats are already locked.");
      return;
    }
    finalLocked = true;
    clearInterval(liveEmbedInterval);
    liveEmbedInterval = null;
    logFeed("Final stats locked");
    const url = getWebhookUrl();
    if (url && liveEmbedMessageId) {
      safePatch(`${url}/messages/${liveEmbedMessageId}`, buildDiscordEmbed());
    }
    if (window.__shToast) window.__shToast("Final stats locked!", { type: "ok" });
  }

  // Expose stats API for Automation tab (?STATS / ?SAVE / Auto-Record)
  window.__shLanradStats = {
    isRecording: () => recording,
    setRecording: (on) => R.setEnabled("lanrad-stats-recorder", !!on),
    newMatch,
    finalLock,
    ensurePlayer,
    getStats: () => matchStats,
    sortedPlayers,
    shareLogToDiscord,
    logFeed
  };

  // 1. Lanrad Match Stats Recorder
  R.registerMod({
    id: "lanrad-stats-recorder",
    section: "hud_stats",
    name: "Lanrad Match Stats Recorder",
    description: "Live K/D/KDR & team tracker (Lanrad v3.0 basis + Rust Worker fallback).",
    defaultEnabled: false,
    defaultBind: "Backslash",
    onEnable() {
      if (!matchStartTime) matchStartTime = Date.now();
      recording = true;
      logFeed("Recording started");
      attachKillObserver();
      startEmbedUpdates();
    },
    onDisable() {
      recording = false;
      detachKillObserver();
      clearInterval(liveEmbedInterval);
      liveEmbedInterval = null;
      logFeed("Recording stopped");
    },
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      const count = sortedPlayers().length;
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#b8cbe0;margin-bottom:8px;">
          <span>Tracked Players: <b style="color:#fff;">${count}</b></span>
          <span>Duration: <b style="color:var(--solas-accent,#ededf0);">${getMatchDuration()}</b> ${finalLocked ? "(Locked)" : ""}</span>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-lr-new">New Match / Reset</button>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-lr-lock" style="background:#b91c1c;border-color:#ef4444;color:#fff;">Lock Final Stats</button>
        </div>
      `;
      container.appendChild(box);
      box.querySelector("#sh-lr-new").onclick = () => newMatch();
      box.querySelector("#sh-lr-lock").onclick = () => finalLock();
    }
  });

  // 2. Live Ranked Leaderboard Overlay (Draggable)
  function clampLeaderboardPosition() {
    if (!leaderboardEl || !leaderboardEl.style.left) return;
    const rect = leaderboardEl.getBoundingClientRect ? leaderboardEl.getBoundingClientRect() : { width: 330, height: 180 };
    const maxL = Math.max(4, (window.innerWidth || 1280) - (rect.width || 330) - 4);
    const maxT = Math.max(4, (window.innerHeight || 760) - (rect.height || 120) - 4);
    const curL = parseFloat(leaderboardEl.style.left) || 4;
    const curT = parseFloat(leaderboardEl.style.top) || 4;
    leaderboardEl.style.left = Math.max(4, Math.min(maxL, curL)) + "px";
    leaderboardEl.style.top = Math.max(4, Math.min(maxT, curT)) + "px";
  }

  document.addEventListener("solas:resolution-change", clampLeaderboardPosition);

  function renderLeaderboard() {
    if (!document.body) return;
    if (!leaderboardEl || !leaderboardEl.isConnected) {
      leaderboardEl = document.createElement("div");
      leaderboardEl.id = "lanradLeaderboard";
      leaderboardEl.style.cssText = "position:fixed;top:84px;right:18px;width:min(330px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow-y:auto;z-index:2147483001;background:var(--solas-bg,rgba(11,11,13,0.92));color:var(--solas-text,#ededf0);padding:10px 12px;border-radius:var(--solas-radius,10px);border:1px solid var(--solas-border-hi,rgba(255,255,255,0.14));font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;box-shadow:0 16px 40px rgba(0,0,0,0.52);backdrop-filter:blur(12px);cursor:move;";
      let drag = null;
      leaderboardEl.addEventListener("mousedown", (e) => {
        if (e.target.closest("button")) return;
        const r = leaderboardEl.getBoundingClientRect();
        drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      });
      window.addEventListener("mousemove", (e) => {
        if (!drag || !leaderboardEl) return;
        leaderboardEl.style.left = Math.max(4, e.clientX - drag.dx) + "px";
        leaderboardEl.style.top = Math.max(4, e.clientY - drag.dy) + "px";
        leaderboardEl.style.right = "auto";
        clampLeaderboardPosition();
      });
      window.addEventListener("mouseup", () => { drag = null; });
      document.body.appendChild(leaderboardEl);
    }

    const players = sortedPlayers();
    const medals = ["🥇", "🥈", "🥉"];
    const teamColor = (t) => (t === "BLUE" ? "#6fb1f0" : t === "RED" ? "#ff7a7a" : "#eef4ff");
    leaderboardEl.style.display = "block";
    leaderboardEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <b style="font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--solas-accent,#ededf0);">Live Leaderboard</b>
        <span style="font-size:11px;color:#93a9c4;">${getMatchDuration()}</span>
      </div>
      <table style="width:100%;font-size:12px;border-collapse:collapse;">
        <tr style="color:#8ea4bf;border-bottom:1px solid rgba(255,255,255,0.1);"><th align="left">Player</th><th>K</th><th>D</th><th>KDR</th></tr>
        ${players.length ? players.slice(0, 14).map((p, i) => `
          <tr style="${i === 0 ? "background:rgba(255,179,26,0.12);" : ""}">
            <td style="padding:3px 2px;color:${teamColor(p.team)};font-weight:700;">${medals[i] || ""} ${p.name}</td>
            <td align="center">${p.kills}</td>
            <td align="center">${p.deaths}</td>
            <td align="center" style="font-weight:800;">${p.kdr.toFixed(2)}</td>
          </tr>
        `).join("") : `<tr><td colspan="4" style="padding:8px 0;text-align:center;color:#7e93ad;">Turn on Stats Recorder (\\) to track kills</td></tr>`}
      </table>
    `;
  }

  R.registerMod({
    id: "lanrad-leaderboard",
    section: "hud_stats",
    name: "Live Ranked Leaderboard",
    description: "Draggable EggStats-style ranked K / D / KDR overlay.",
    defaultEnabled: false,
    defaultBind: "BracketRight",
    onEnable() {
      renderLeaderboard();
      clearInterval(leaderboardInterval);
      leaderboardInterval = setInterval(renderLeaderboard, 1000);
    },
    onDisable() {
      clearInterval(leaderboardInterval);
      leaderboardInterval = null;
      if (leaderboardEl) leaderboardEl.style.display = "none";
    }
  });

  // 3. 2-Team Match Report PNG Generator
  function fillSpacedText(ctx, text, cx, y, spacing) {
    const chars = text.split("");
    const widths = chars.map((c) => ctx.measureText(c).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1);
    let x = cx - total / 2;
    chars.forEach((c, i) => {
      ctx.textAlign = "left";
      ctx.fillText(c, x, y);
      x += widths[i] + spacing;
    });
  }

  function drawTeamTable(ctx, x, y, w, rowH, headerH, players, teamName, teamColor, highlight) {
    const rows = players.length || 1;
    const h = headerH + rows * rowH;
    const cols = [
      { key: "name", label: "Player", w: w * 0.46 },
      { key: "kills", label: "K", w: w * 0.18 },
      { key: "deaths", label: "D", w: w * 0.18 },
      { key: "kdr", label: "KDR", w: w * 0.18 }
    ];
    ctx.fillStyle = teamColor;
    ctx.font = "bold 20px Segoe UI, Arial";
    ctx.textAlign = "left";
    ctx.fillText(teamName, x, y - 14);
    ctx.strokeStyle = "#2a3f5f";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = "#12203a";
    ctx.fillRect(x, y, w, headerH);
    let cx = x;
    cols.forEach((col) => {
      ctx.strokeRect(cx, y, col.w, headerH);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 13px Segoe UI, Arial";
      ctx.textAlign = col.key === "name" ? "left" : "center";
      ctx.fillText(col.label, col.key === "name" ? cx + 14 : cx + col.w / 2, y + headerH / 2 + 5);
      cx += col.w;
    });
    players.forEach((p, i) => {
      const ry = y + headerH + i * rowH;
      const isHighlight = highlight && p.name.toLowerCase() === highlight.toLowerCase();
      if (isHighlight) {
        ctx.fillStyle = "rgba(241,196,15,0.16)";
        ctx.fillRect(x, ry, w, rowH);
      }
      let cx2 = x;
      cols.forEach((col) => {
        ctx.strokeStyle = "#26374f";
        ctx.strokeRect(cx2, ry, col.w, rowH);
        ctx.textAlign = col.key === "name" ? "left" : "center";
        const tx = col.key === "name" ? cx2 + 14 : cx2 + col.w / 2;
        const ty = ry + rowH / 2 + 5;
        if (col.key === "name") {
          if (isHighlight) {
            ctx.fillStyle = "#ffd54a";
            ctx.font = "bold 14px Segoe UI, Arial";
            fillSpacedText(ctx, p.name.toUpperCase(), cx2 + col.w / 2, ty, 6);
          } else {
            ctx.fillStyle = teamColor;
            ctx.font = "14px Segoe UI, Arial";
            ctx.fillText(p.name, tx, ty);
          }
        } else {
          ctx.fillStyle = isHighlight ? "#ffd54a" : "#d7dde5";
          ctx.font = "13px Segoe UI, Arial";
          ctx.fillText(col.key === "kdr" ? p.kdr.toFixed(2) : String(p[col.key]), tx, ty);
        }
        cx2 += col.w;
      });
    });
  }

  function downloadMatchReportPNG(meta) {
    const players = sortedPlayers();
    const blue = players.filter((p) => p.team === "BLUE");
    const red = players.filter((p) => p.team === "RED");
    const other = players.filter((p) => p.team === "NONE");
    other.forEach((p) => (blue.length <= red.length ? blue : red).push(p));

    const rowH = 42, headerRowH = 40, tableTop = 130, marginX = 50, gap = 40, tableW = 320;
    const W = marginX * 2 + tableW * 2 + gap;
    const H = tableTop + headerRowH + Math.max(blue.length, red.length, 1) * rowH + 60;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0b1626";
    ctx.fillRect(0, 0, W, H);

    const titleParts = [meta.season, meta.blueName && meta.redName ? `${meta.blueName} vs ${meta.redName}` : "", meta.server, meta.map].filter(Boolean).join(" // ").toUpperCase();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px Segoe UI, Arial";
    ctx.textAlign = "left";
    ctx.fillText(titleParts || "MATCH REPORT", marginX, 46);
    drawTeamTable(ctx, marginX, tableTop, tableW, rowH, headerRowH, blue, `${meta.blueName} TEAM`, "#6fb1f0", meta.highlight);
    drawTeamTable(ctx, marginX + tableW + gap, tableTop, tableW, rowH, headerRowH, red, `${meta.redName} TEAM`, "#ff7a7a", meta.highlight);
    ctx.fillStyle = "#5a6b82";
    ctx.font = "11px Segoe UI, Arial";
    ctx.textAlign = "center";
    ctx.fillText(`Solas Client • Lanrad Stats Engine • ${new Date().toLocaleString()} • Duration ${getMatchDuration()}`, W / 2, H - 20);

    const link = document.createElement("a");
    link.download = `solas_stats_${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  R.registerMod({
    id: "lanrad-match-report",
    section: "hud_stats",
    name: "Match Report PNG Export",
    description: "Generates high-DPI two-team match report PNGs (Lanrad v3.0).",
    kind: "action",
    defaultBind: "KeyC",
    onEnable() {
      const players = sortedPlayers();
      if (!players.length) {
        if (window.__shToast) window.__shToast("No stats recorded yet to generate a PNG report.", { type: "warn" });
        return;
      }
      const mapEl = document.querySelector("#serverAndMapInfo > :nth-child(2)");
      const serverEl = document.querySelector("#serverAndMapInfo > :nth-child(4)");
      downloadMatchReportPNG({
        blueName: R.getValue("lanrad-match-report", "blueName", "BLUE") || "BLUE",
        redName: R.getValue("lanrad-match-report", "redName", "RED") || "RED",
        season: R.getValue("lanrad-match-report", "season", "") || "",
        server: serverEl?.innerText?.trim() || R.getValue("lanrad-match-report", "server", "") || "",
        map: mapEl?.innerText?.trim() || window.__shState.mapName || R.getValue("lanrad-match-report", "map", "") || "",
        highlight: R.getValue("lanrad-match-report", "highlight", "") || ""
      });
      if (window.__shToast) window.__shToast("Match Report PNG downloaded!", { type: "ok" });
    },
    settings: [
      { key: "blueName", label: "Blue Team Name", type: "text", def: "BLUE" },
      { key: "redName", label: "Red Team Name", type: "text", def: "RED" },
      { key: "season", label: "Season / Week", type: "text", def: "" },
      { key: "highlight", label: "Highlight Player", type: "text", def: "" }
    ]
  });

  // 4. Discord Live Rich Embed & Log Sync (User-Configured Webhook Slots)
  R.registerMod({
    id: "lanrad-discord-sync",
    section: "hud_stats",
    name: "Discord Live Embed & Log Sync",
    description: "Auto-updates a live Discord leaderboard embed & exports gameFeed.txt.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      if (recording) startEmbedUpdates();
    },
    onDisable() {
      clearInterval(liveEmbedInterval);
      liveEmbedInterval = null;
    },
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const cur = getWebhookUrl();
      wrap.innerHTML = `
        <input id="sh-wh-input" class="sh-input" type="text" placeholder="Paste Discord Webhook URL..." value="${cur.replace(/"/g, "&quot;")}" style="width:100%;margin-bottom:6px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
          ${["NA", "EU", "CS"].map((slot) => `<button type="button" class="sh-btn sh-btn-sm sh-wh-slot" data-slot="${slot}">Slot ${slot}</button>`).join("")}
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-wh-save-slot">Save Current to Slot</button>
        </div>
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-wh-share" style="width:100%;">Share Match Table + gameFeed.txt Now</button>
      `;
      container.appendChild(wrap);
      const inp = wrap.querySelector("#sh-wh-input");
      let activeSlot = "NA";
      inp.addEventListener("change", () => {
        window.__shLSWrite("lanradWebhook", inp.value.trim(), "stats.wh");
        liveEmbedMessageId = null;
        localStorage.removeItem("lanradEmbedMsgId");
      });
      wrap.querySelectorAll(".sh-wh-slot").forEach((btn) => {
        btn.onclick = () => {
          activeSlot = btn.dataset.slot;
          const saved = window.__shLSRead("sh-wh-slot-" + activeSlot, "");
          if (saved) {
            inp.value = saved;
            window.__shLSWrite("lanradWebhook", saved, "stats.wh");
            liveEmbedMessageId = null;
            if (window.__shToast) window.__shToast(`Loaded Webhook Slot ${activeSlot}`, { type: "ok" });
          } else if (window.__shToast) {
            window.__shToast(`Slot ${activeSlot} is empty. Paste URL and click "Save Current to Slot".`);
          }
        };
      });
      wrap.querySelector("#sh-wh-save-slot").onclick = () => {
        const u = inp.value.trim();
        if (!u) return;
        window.__shLSWrite("sh-wh-slot-" + activeSlot, u, "stats.wh.slot");
        window.__shLSWrite("lanradWebhook", u, "stats.wh");
        if (window.__shToast) window.__shToast(`Saved Webhook to Slot ${activeSlot}`, { type: "ok" });
      };
      wrap.querySelector("#sh-wh-share").onclick = () => shareLogToDiscord();
    }
  });

  // 5. Streaming Layout Mode
  let streamMode = 0;
  function applyStreamLayout(mode) {
    streamMode = mode % 3;
    const gameUI = document.querySelector("#inGameUI");
    const account = document.querySelector("#account_panel");
    if (streamMode === 0) {
      if (gameUI) gameUI.style.display = "";
      if (account) account.style.display = "";
    } else if (streamMode === 1) {
      if (gameUI) gameUI.style.display = "";
      if (account) account.style.display = "none";
    } else {
      if (gameUI) gameUI.style.display = "none";
      if (account) account.style.display = "none";
    }
  }

  R.registerMod({
    id: "streaming-layout",
    section: "hud_stats",
    name: "Streaming Layout Mode",
    description: "Cycles Normal / Hide Account Panel / Minimal Clean Stream layout.",
    kind: "action",
    defaultBind: "KeyY",
    onEnable() {
      applyStreamLayout(streamMode + 1);
      const names = ["Normal", "Clean (Account Hidden)", "Minimal Stream"];
      if (window.__shToast) window.__shToast(`Streaming Layout: ${names[streamMode]}`, { type: "ok" });
    }
  });

  // ===========================================================================
  // PART B: HUD READOUTS, VISUAL LAYOUT EDITOR, SCREENSHOT MODE & PAUSE STATS
  // ===========================================================================
  // Center the pause/respawn menu cleanly and collapse empty ad columns (no html/body :has())
  setStyleTag(
    "sh-pause-layout-fix",
    "#respawn-menu > .display-grid > .player-challenges-aside { align-self: start; }\n" +
    "#respawn-menu .pause-ad-wrap { width: 20em; }\n" +
    "#pausePopupWrap > .pause-container { margin-left: calc(var(--ss-aside-panel-width, 20em) / -2); }\n" +
    "#pausePopupWrap #respawn-group { grid-template-columns: auto auto; }\n" +
    "#pausePopupWrap #respawn-group:not(:has(> .display-ad-header .display-ad-container:not([style*=\"display: none\"]))) > .display-ad-header { display: none; }\n" +
    "#pausePopupWrap #respawn-group:not(:has(#respawn-ad-two .display-ad-container:not([style*=\"display: none\"]))) { grid-template-columns: auto; min-width: 0; }\n" +
    "#pausePopupWrap #respawn-group:not(:has(#respawn-ad-two .display-ad-container:not([style*=\"display: none\"]))) > #respawn-ad-two { display: none; }\n" +
    "#pausePopupWrap #respawn-group:not(:has(#respawn-ad-one .display-ad-container:not([style*=\"display: none\"]))) > #respawn-ad-one { display: none; }\n" +
    "#pausePopupWrap > .pause-container:not(:has(.display-ad-container:not([style*=\"display: none\"]))) { top: 50%; transform: translate(-50%, -50%); }"
  );
  const sessionStartMs = Date.now();
  function fmtTime(ms) {
    const t = Math.floor(ms / 1000);
    const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function syncFpsHud() {
    const mod = R.getMod("hud-fps-readout");
    const on = !!(mod && mod.enabled);
    const v = (mod && mod.values) || {};
    window.__shPerfState.showMs = on && !!v.showMs;
    window.__shPerfState.hideFps = on && !!v.hideFps;

    setStyleTag("sh-hide-fps-box", on && v.hideBox ? "#inGameUI { background: none !important; border: none !important; box-shadow: none !important; backdrop-filter: none !important; }" : "");
    setStyleTag("sh-stack-fps-ping", on && v.stackFpsPing ? "html #game_screen:not(.is-paused) #readouts { display: block !important; text-align: right !important; }" : "");

    const fpsEl = document.getElementById("FPS");
    if (fpsEl) {
      const lbl = fpsEl.previousElementSibling;
      if (lbl) {
        if (!("_shOrig" in lbl)) lbl._shOrig = lbl.textContent;
        lbl.textContent = window.__shPerfState.showMs ? "MS" : lbl._shOrig;
      }
    }
    const readouts = document.getElementById("readouts");
    if (readouts) {
      let lbl = document.getElementById("sh-session-time-lbl");
      let val = document.getElementById("sh-session-time-val");
      if (on && v.showSessionTime) {
        if (!lbl) {
          lbl = document.createElement("h5");
          lbl.id = "sh-session-time-lbl";
          lbl.className = "nospace title";
          lbl.textContent = "TIME";
          readouts.appendChild(lbl);
        }
        if (!val) {
          val = document.createElement("p");
          val.id = "sh-session-time-val";
          val.className = "name";
          val.style.color = "#fff";
          readouts.appendChild(val);
        }
        val.textContent = fmtTime(Date.now() - sessionStartMs);
      } else {
        if (lbl) lbl.remove();
        if (val) val.remove();
      }
    }
  }

  window.__shPoll(syncFpsHud, 1000, { inMatch: true });

  R.registerMod({
    id: "hud-fps-readout",
    section: "hud_stats",
    name: "FPS, Frametime & Timer HUD",
    description: "Show frametime (ms), session timer, stack FPS/Ping, or hide box background.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "hideBox", label: "Hide Box Background", type: "bool", def: true },
      { key: "showMs", label: "Show Frametime (ms)", type: "bool", def: false },
      { key: "showSessionTime", label: "Show Session Timer", type: "bool", def: false },
      { key: "stackFpsPing", label: "Stack FPS & Ping", type: "bool", def: false },
      { key: "hideFps", label: "Hide FPS Value", type: "bool", def: false }
    ],
    onEnable: syncFpsHud,
    onDisable: syncFpsHud,
    onSettingChange: syncFpsHud
  });

  // 7. Pause-Menu Volume & FOV Sliders
  function syncPauseSliders() {
    const mod = R.getMod("pause-sliders");
    const host = document.getElementsByClassName("pause-game-weapon-select")[0];
    if (!mod || !mod.enabled) {
      const ex = document.getElementById("sh-pause-sliders");
      if (ex) ex.remove();
      return;
    }
    if (!host || document.getElementById("sh-pause-sliders")) return;
    const div = document.createElement("div");
    div.id = "sh-pause-sliders";
    div.style.cssText = "padding:8px 10px;margin-top:8px;border-radius:10px;background:rgba(12,87,111,0.14);font-family:'Nunito',sans-serif;";
    const curVol = Math.round((parseFloat(window.__shLSRead("volume", "0.6")) || 0.6) * 100);
    const curFov = Math.round(parseFloat(window.__shLSRead("fieldOfView", "72")) || 72);
    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
        <span style="font-size:12px;font-weight:800;min-width:68px;">Vol: <b id="sh-pvol-txt">${curVol}%</b></span>
        <input id="sh-pvol-inp" type="range" min="0" max="100" value="${curVol}" style="flex:1;">
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <span style="font-size:12px;font-weight:800;min-width:68px;">FOV: <b id="sh-pfov-txt">${curFov}°</b></span>
        <input id="sh-pfov-inp" type="range" min="60" max="90" value="${curFov}" style="flex:1;">
      </div>
    `;
    host.appendChild(div);
    div.querySelector("#sh-pvol-inp").oninput = function () {
      const v = Number(this.value) / 100;
      div.querySelector("#sh-pvol-txt").textContent = `${this.value}%`;
      try { if (window.BAWK && window.BAWK.setVolume) window.BAWK.setVolume(v); } catch (_) {}
      window.__shLSWrite("volume", String(v), "pause.vol");
    };
    div.querySelector("#sh-pfov-inp").oninput = function () {
      const f = Number(this.value);
      div.querySelector("#sh-pfov-txt").textContent = `${f}°`;
      try { if (window.extern && window.extern.previewFieldOfView) window.extern.previewFieldOfView(f); } catch (_) {}
      window.__shLSWrite("fieldOfView", String(f), "pause.fov");
    };
  }
  window.__shPoll(syncPauseSliders, 1000);

  R.registerMod({
    id: "pause-sliders",
    section: "hud_stats",
    name: "Pause-Menu Volume & FOV Sliders",
    description: "Adds instant Volume and FOV sliders directly inside the in-game pause menu.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable: syncPauseSliders,
    onDisable: syncPauseSliders
  });

  // 8. HUD Element Hider, Streamer Privacy & Visual HUD Layout Editor
  const HUD_LAYOUT_KEY = "sh-hud-layout-v1";
  const HUD_FIELDS = {
    readouts: { target: "#inGameUI", label: "FPS, Ping & Server", sample: "240 FPS | 28 ms", home: [98, 11, 100] },
    feed: { target: "#killTicker", label: "Kill Feed", sample: "Player 1 > Player 2", home: [98, 30, 100] },
    health: { target: "#healthContainer", label: "Health", sample: "100 HP", home: [50, 98, 100] },
    weapon: { target: "#weaponBox", label: "Weapon & Ammo", sample: "EGG-K47 | 24 / 96", home: [98, 98, 100] },
    teams: { target: "#teamScores", label: "Team Score", sample: "BLUE 12 - 10 RED", home: [50, 2, 100] },
    coop: { target: "#captureContainer", label: "Coop Status", sample: "CAPTURING", home: [50, 15, 100] }
  };
  const HUD_FIELD_KEYS = Object.keys(HUD_FIELDS);
  const HUD_BOUNDS = [[2, 98], [2, 98], [65, 150]];

  function clampHudVal(v, idx) {
    const [lo, hi] = HUD_BOUNDS[idx];
    const n = Math.round(Number(v));
    if (!Number.isFinite(n)) return lo;
    return Math.max(lo, Math.min(hi, n));
  }

  function cleanHudLayout(raw) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    for (const k of HUD_FIELD_KEYS) {
      const arr = raw[k];
      if (!Array.isArray(arr) || arr.length !== 3) continue;
      if (!arr.every((x) => Number.isFinite(Number(x)))) continue;
      out[k] = [clampHudVal(arr[0], 0), clampHudVal(arr[1], 1), clampHudVal(arr[2], 2)];
    }
    return out;
  }

  function getHudLayout() {
    return cleanHudLayout(window.__shLSJson(HUD_LAYOUT_KEY, {}));
  }

  function applyHudLayoutCss(layoutObj) {
    const layout = cleanHudLayout(layoutObj || getHudLayout());
    const entries = Object.entries(layout);
    if (!entries.length) {
      setStyleTag("sh-hud-layout-css", "");
      return;
    }
    const css = entries.map(([name, [x, y, size]]) => {
      const scale = (size / 100).toFixed(2);
      const maxSize = (96 / (size / 100)).toFixed(1);
      return `#game_screen ${HUD_FIELDS[name].target} { position: fixed !important; inset: auto !important; left: ${x}vw !important; top: ${y}vh !important; margin: 0 !important; transform: none !important; translate: -${x}% -${y}%; transform-origin: ${x}% ${y}%; scale: ${scale}; max-inline-size: ${maxSize}vw !important; max-block-size: ${maxSize}vh !important; }`;
    }).join("\n");
    setStyleTag("sh-hud-layout-css", css);
  }

  function setHudLayout(layoutObj) {
    const clean = cleanHudLayout(layoutObj);
    window.__shLSWrite(HUD_LAYOUT_KEY, JSON.stringify(clean), "hud.layout");
    applyHudLayoutCss(clean);
    return clean;
  }

  function resetHudLayout() {
    return setHudLayout({});
  }

  function openHudEditorModal() {
    if (typeof window.__shCloseGui === "function") window.__shCloseGui();
    if (!document.body) return;
    const old = document.getElementById("sh-hud-editor-modal");
    if (old) old.remove();

    setStyleTag(
      "sh-hud-editor-css",
      "#sh-hud-editor-modal{position:fixed;inset:0;z-index:2147483500;display:flex;align-items:center;justify-content:center;background:rgba(5,9,16,0.78);font-family:'Inter',system-ui,sans-serif;padding:20px;box-sizing:border-box;}" +
      "#sh-hud-editor-card{width:min(900px,96vw);background:#0f141c;color:#e6edf5;border:1px solid rgba(255,255,255,0.14);border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,0.65);display:flex;flex-direction:column;gap:14px;padding:18px;box-sizing:border-box;}" +
      "#sh-hud-editor-stage{position:relative;width:100%;aspect-ratio:2/1;max-height:48vh;min-height:200px;background:radial-gradient(circle at 50% 50%,rgba(56,189,248,0.12),rgba(10,14,20,0.96));border:1px solid rgba(255,255,255,0.16);border-radius:10px;overflow:hidden;user-select:none;}" +
      "#sh-hud-editor-stage::after{content:'';position:absolute;left:50%;top:50%;width:16px;height:16px;transform:translate(-50%,-50%);background:linear-gradient(rgba(255,255,255,0.4),rgba(255,255,255,0.4)) center/1px 100% no-repeat,linear-gradient(rgba(255,255,255,0.4),rgba(255,255,255,0.4)) center/100% 1px no-repeat;pointer-events:none;}" +
      ".sh-he-item{position:absolute;display:flex;align-items:center;gap:4px;padding:4px 8px;border:1px solid rgba(255,255,255,0.28);border-radius:7px;background:rgba(15,23,42,0.86);color:#f1f5f9;font-size:12px;font-weight:700;cursor:grab;white-space:nowrap;touch-action:none;}" +
      ".sh-he-item.selected{border-color:#f59e0b;box-shadow:0 0 0 1px #f59e0b;z-index:2;}" +
      ".sh-he-item:active{cursor:grabbing;}" +
      ".sh-he-resize{width:16px;height:16px;border:0;border-radius:4px;background:rgba(255,255,255,0.16);color:#fff;font-size:10px;line-height:1;cursor:nwse-resize;padding:0;}" +
      "#sh-hud-editor-controls{display:grid;grid-template-columns:1.2fr repeat(3,minmax(0,1fr));gap:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:12px;}" +
      ".sh-he-ctrl{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:700;color:#94a3b8;}" +
      ".sh-he-ctrl input[type=range]{width:100%;accent-color:#f59e0b;cursor:pointer;}" +
      ".sh-he-ctrl select{background:#18202c;color:#e6edf5;border:1px solid rgba(255,255,255,0.14);border-radius:6px;padding:6px 8px;font-size:12px;}" +
      "#sh-hud-editor-foot{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;}"
    );

    const draft = getHudLayout();
    const posOf = (k) => (draft[k] ? draft[k].slice() : HUD_FIELDS[k].home.slice());
    let selected = HUD_FIELD_KEYS[0];

    const modal = document.createElement("div");
    modal.id = "sh-hud-editor-modal";
    modal.innerHTML = `
      <div id="sh-hud-editor-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:15px;font-weight:800;">Visual HUD Editor</div>
            <div style="font-size:11.5px;color:#94a3b8;">Drag widgets to reposition, use the handle or sliders to resize, then click Save Layout.</div>
          </div>
          <button type="button" id="sh-he-close" class="sh-btn sh-btn-sm">Close</button>
        </div>
        <div id="sh-hud-editor-stage"></div>
        <div id="sh-hud-editor-controls">
          <label class="sh-he-ctrl">HUD Widget<select id="sh-he-sel"></select></label>
          <label class="sh-he-ctrl"><span id="sh-he-xlbl">Horizontal</span><input id="sh-he-x" type="range" min="2" max="98" step="1"></label>
          <label class="sh-he-ctrl"><span id="sh-he-ylbl">Vertical</span><input id="sh-he-y" type="range" min="2" max="98" step="1"></label>
          <label class="sh-he-ctrl"><span id="sh-he-slbl">Scale</span><input id="sh-he-s" type="range" min="65" max="150" step="1"></label>
        </div>
        <div id="sh-hud-editor-foot">
          <button type="button" id="sh-he-reset-one" class="sh-btn sh-btn-sm">Reset Selected</button>
          <button type="button" id="sh-he-reset-all" class="sh-btn sh-btn-sm">Reset All</button>
          <button type="button" id="sh-he-cancel" class="sh-btn sh-btn-sm">Cancel</button>
          <button type="button" id="sh-he-save" class="sh-btn sh-btn-sm sh-btn-gold">Save Layout</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const stage = modal.querySelector("#sh-hud-editor-stage");
    const sel = modal.querySelector("#sh-he-sel");
    const xInp = modal.querySelector("#sh-he-x");
    const yInp = modal.querySelector("#sh-he-y");
    const sInp = modal.querySelector("#sh-he-s");
    const xLbl = modal.querySelector("#sh-he-xlbl");
    const yLbl = modal.querySelector("#sh-he-ylbl");
    const sLbl = modal.querySelector("#sh-he-slbl");
    const widgets = {};

    function render() {
      for (const k of HUD_FIELD_KEYS) {
        const [x, y, s] = posOf(k);
        const box = widgets[k];
        if (!box) continue;
        box.classList.toggle("selected", k === selected);
        box.style.left = `${x}%`;
        box.style.top = `${y}%`;
        box.style.translate = `-${x}% -${y}%`;
        box.style.transformOrigin = `${x}% ${y}%`;
        box.style.scale = String(s / 100);
      }
      const [cx, cy, cs] = posOf(selected);
      if (sel.value !== selected) sel.value = selected;
      xInp.value = String(cx);
      yInp.value = String(cy);
      sInp.value = String(cs);
      xLbl.textContent = `Horizontal (${cx}%)`;
      yLbl.textContent = `Vertical (${cy}%)`;
      sLbl.textContent = `Scale (${cs}%)`;
    }

    function updateAxis(k, axis, val) {
      const next = posOf(k);
      next[axis] = clampHudVal(val, axis);
      draft[k] = next;
      render();
    }

    for (const k of HUD_FIELD_KEYS) {
      const f = HUD_FIELDS[k];
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = f.label;
      sel.appendChild(opt);

      const box = document.createElement("div");
      box.className = "sh-he-item";
      const label = document.createElement("span");
      label.textContent = f.sample;
      const resize = document.createElement("button");
      resize.type = "button";
      resize.className = "sh-he-resize";
      resize.textContent = "+";
      resize.title = "Drag to resize";
      box.appendChild(label);
      box.appendChild(resize);
      stage.appendChild(box);
      widgets[k] = box;

      let drag = null;
      const startDrag = (ev, isResize) => {
        if (ev.button !== 0) return;
        ev.preventDefault();
        ev.stopPropagation();
        selected = k;
        const sr = stage.getBoundingClientRect();
        const br = box.getBoundingClientRect();
        drag = {
          id: ev.pointerId,
          resize: isResize,
          sx: ev.clientX,
          sy: ev.clientY,
          base: posOf(k),
          sw: Math.max(1, sr.width - br.width),
          sh: Math.max(1, sr.height - br.height),
          bw: Math.max(1, br.width)
        };
        try { box.setPointerCapture(ev.pointerId); } catch (_) {}
        render();
      };
      box.addEventListener("pointerdown", (ev) => startDrag(ev, ev.target === resize));
      box.addEventListener("pointermove", (ev) => {
        if (!drag || ev.pointerId !== drag.id) return;
        const dx = ev.clientX - drag.sx;
        const dy = ev.clientY - drag.sy;
        if (drag.resize) {
          updateAxis(k, 2, drag.base[2] * (1 + dx / drag.bw));
        } else {
          draft[k] = [
            clampHudVal(drag.base[0] + (dx * 100) / drag.sw, 0),
            clampHudVal(drag.base[1] + (dy * 100) / drag.sh, 1),
            drag.base[2]
          ];
          render();
        }
      });
      const endDrag = () => { drag = null; };
      box.addEventListener("pointerup", endDrag);
      box.addEventListener("pointercancel", endDrag);
    }

    sel.onchange = () => { selected = sel.value; render(); };
    xInp.oninput = () => updateAxis(selected, 0, xInp.value);
    yInp.oninput = () => updateAxis(selected, 1, yInp.value);
    sInp.oninput = () => updateAxis(selected, 2, sInp.value);

    const closeModal = () => modal.remove();
    modal.querySelector("#sh-he-close").onclick = closeModal;
    modal.querySelector("#sh-he-cancel").onclick = closeModal;
    modal.querySelector("#sh-he-reset-one").onclick = () => { delete draft[selected]; render(); };
    modal.querySelector("#sh-he-reset-all").onclick = () => {
      HUD_FIELD_KEYS.forEach((k) => delete draft[k]);
      render();
    };
    modal.querySelector("#sh-he-save").onclick = () => {
      setHudLayout(draft);
      closeModal();
      if (window.__shToast) window.__shToast("HUD layout saved!", { type: "ok" });
    };
    modal.addEventListener("click", (ev) => { if (ev.target === modal) closeModal(); });
    render();
  }

  window.__shHudLayout = {
    get: getHudLayout,
    set: setHudLayout,
    reset: resetHudLayout,
    openEditor: openHudEditorModal
  };
  applyHudLayoutCss();

  function syncHudCustomizer() {
    const mod = R.getMod("hud-customizer");
    if (!mod || !mod.enabled) {
      setStyleTag("sh-hud-customizer-css", "");
      return;
    }
    const v = mod.values || {};
    const rules = [];
    if (v.hideChat) rules.push(".chat-wrapper, .chat-container { display: none !important; }");
    if (v.hideKillFeed) rules.push("#killTicker, .killTicker, #killLog, .kill-feed { display: none !important; opacity: 0 !important; pointer-events: none !important; }");
    if (v.hideEggCount) rules.push(".account_eggs { display: none !important; }");
    if (v.hideChallenges) rules.push("#playerChallengeComplete, #respawn-menu .player-challenges-aside { display: none !important; }");
    if (v.hideChickenWinner) rules.push("#chw-home, #chw-game-screen { display: none !important; }");
    if (v.hidePlayerList) rules.push("#playerList { display: none !important; }");
    if (v.hideBestStreak) rules.push("#shellStreakContainer { display: none !important; }");
    if (v.hideGameStats) rules.push("#teamScores, #captureContainer, #captureIconContainer, #spatulaPlayer, .match-vs { display: none !important; }");
    if (v.hideAmmo) rules.push("#ammo, #grenades, #grenade1, #grenade2, #grenade3 { display: none !important; }");
    if (v.hideHP) rules.push("#healthBar, #healthContainer { display: none !important; }");
    if (v.hideOtherNames) {
      rules.push("#playerList .player-name, .kill-ticker-player-name, #killTicker .killer, #killTicker .victim, #chatOut .chat-player-name { filter: blur(5px) !important; transition: filter 0.12s ease; }");
      rules.push("#playerList .player-name:hover, #chatOut .chat-player-name:hover { filter: none !important; }");
    }
    if (v.guiScale && Number(v.guiScale) !== 1) {
      rules.push(`:root { --sh-ui-scale: ${v.guiScale}; } #inGameUI, #healthContainer, #ammo, #killTicker { zoom: ${v.guiScale}; }`);
    }
    if (v.coopIconSize && Number(v.coopIconSize) !== 1) {
      rules.push(`#captureInsideContainer { font-size: ${Math.round(100 * Number(v.coopIconSize))}% !important; }`);
    }
    setStyleTag("sh-hud-customizer-css", rules.join("\n"));
  }

  R.registerMod({
    id: "hud-customizer",
    section: "hud_stats",
    name: "HUD Element Hider & Scaler",
    description: "Hide individual HUD widgets, blur player names, scale GUI, or drag widgets in the Visual HUD Editor.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "hideChat", label: "Hide Chat", type: "bool", def: false },
      { key: "hideKillFeed", label: "Hide Kill Feed", type: "bool", def: false },
      { key: "hideEggCount", label: "Hide Egg Count", type: "bool", def: false },
      { key: "hideChallenges", label: "Hide Challenges", type: "bool", def: false },
      { key: "hideChickenWinner", label: "Hide Chick'n Winner", type: "bool", def: false },
      { key: "hidePlayerList", label: "Hide Scoreboard", type: "bool", def: false },
      { key: "hideBestStreak", label: "Hide Best Streak", type: "bool", def: false },
      { key: "hideGameStats", label: "Hide Game Mode Stats", type: "bool", def: false },
      { key: "hideAmmo", label: "Hide Ammo & Grenades", type: "bool", def: false },
      { key: "hideHP", label: "Hide Health Bar", type: "bool", def: false },
      { key: "hideOtherNames", label: "Hide Other Players' Names", type: "bool", def: false },
      { key: "guiScale", label: "HUD Scale", type: "range", min: 0.5, max: 1.2, step: 0.05, def: 1.0 },
      { key: "coopIconSize", label: "Coop Ring Size", type: "range", min: 0.25, max: 1.0, step: 0.05, def: 1.0 }
    ],
    onEnable: syncHudCustomizer,
    onDisable: syncHudCustomizer,
    onSettingChange: syncHudCustomizer,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;";
      wrap.innerHTML = `
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-open-hud-editor">Open Visual HUD Editor</button>
        <button type="button" class="sh-btn sh-btn-sm" id="sh-reset-hud-layout">Reset HUD Positions</button>
      `;
      container.appendChild(wrap);
      wrap.querySelector("#sh-open-hud-editor").onclick = () => openHudEditorModal();
      wrap.querySelector("#sh-reset-hud-layout").onclick = () => {
        resetHudLayout();
        if (window.__shToast) window.__shToast("HUD widget positions reset.", { type: "ok" });
      };
    }
  });

  // 9. Hide HUD (Screenshot Mode)
  function applyHideHudMode() {
    const mod = R.getMod("hud-hide-hotkey");
    const on = !!(mod && mod.enabled);
    if (document.documentElement) {
      document.documentElement.classList.toggle("solas-hide-hud", on);
    }
    setStyleTag(
      "sh-hide-hud-css",
      on
        ? "html.solas-hide-hud #inGameUI, html.solas-hide-hud #killTicker, html.solas-hide-hud #healthContainer, html.solas-hide-hud #weaponBox, html.solas-hide-hud #ammo, html.solas-hide-hud #grenades, html.solas-hide-hud #teamScores, html.solas-hide-hud #captureContainer, html.solas-hide-hud .chat-wrapper, html.solas-hide-hud #crosshairContainer, html.solas-hide-hud #reticleDot, html.solas-hide-hud #sh-ch-static-cont, html.solas-hide-hud #sh-active-mods-hud { opacity: 0 !important; visibility: hidden !important; pointer-events: none !important; }"
        : ""
    );
  }

  R.registerMod({
    id: "hud-hide-hotkey",
    section: "hud_stats",
    name: "Hide HUD (Screenshot Mode)",
    description: "Toggles all in-game HUD overlays on/off with a hotkey for clean screenshots or cinematics.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable: applyHideHudMode,
    onDisable: applyHideHudMode
  });

  // 10. Pinned Pause Stats & Personal Records
  const RECORDS_KEY = "sh-personal-records-v1";
  const recordToastedMaps = new Set();

  function getPersonalRecords() {
    const raw = window.__shLSJson(RECORDS_KEY, {});
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  }

  function currentMapLabel() {
    try {
      const m = (window.__shState && window.__shState.mapName) ||
        (window.vueData && window.vueData.game && window.vueData.game.mapName) ||
        (window.vueApp && window.vueApp.game && window.vueApp.game.mapName) ||
        "";
      return String(m || "").trim() || "Match";
    } catch (_) {
      return "Match";
    }
  }

  function localPlayerStats() {
    let myName = "";
    try {
      myName = String(
        (window.vueData && window.vueData.playerName) ||
        (window.vueApp && window.vueApp.playerName) ||
        ""
      ).trim();
    } catch (_) {}
    if (myName && matchStats[myName]) {
      const s = matchStats[myName];
      const kdr = s.deaths === 0 ? s.kills : s.kills / s.deaths;
      return { name: myName, kills: s.kills, deaths: s.deaths, kdr };
    }
    const gStats = (window.vueData && window.vueData.game && window.vueData.game.stats) || null;
    if (gStats && Number.isFinite(Number(gStats.kills))) {
      const k = Number(gStats.kills) || 0;
      const d = Number(gStats.deaths) || 0;
      return { name: myName || "You", kills: k, deaths: d, kdr: d === 0 ? k : k / d };
    }
    return { name: myName || "You", kills: 0, deaths: 0, kdr: 0 };
  }

  function updatePersonalRecord(mapName, stats) {
    if (!mapName || stats.kills <= 0) return null;
    const records = getPersonalRecords();
    const cur = records[mapName] || { bestKills: 0, bestKdr: 0 };
    let beat = false;
    if (stats.kills > (Number(cur.bestKills) || 0)) {
      cur.bestKills = stats.kills;
      beat = true;
    }
    if (stats.kills >= 10 && stats.kdr > (Number(cur.bestKdr) || 0)) {
      cur.bestKdr = Math.round(stats.kdr * 100) / 100;
      beat = true;
    }
    if (beat) {
      records[mapName] = cur;
      window.__shLSWrite(RECORDS_KEY, JSON.stringify(records), "hud.records");
      const toastKey = `${mapName}:${cur.bestKills}:${cur.bestKdr}`;
      if (!recordToastedMaps.has(toastKey) && window.__shToast && !document.pointerLockElement) {
        recordToastedMaps.add(toastKey);
        window.__shToast(`New Personal Record on ${mapName}: ${cur.bestKills} K / ${cur.bestKdr} KDR`, { type: "ok", ms: 3200 });
      }
    }
    return cur;
  }

  function syncPinnedPauseStats() {
    const mod = R.getMod("pinned-pause-stats");
    const existing = document.getElementById("sh-pinned-stats");
    if (!mod || !mod.enabled) {
      if (existing) existing.remove();
      return;
    }
    const host = document.getElementsByClassName("pause-game-weapon-select")[0] || document.getElementById("respawn-menu");
    if (!host) return;
    let card = existing;
    if (!card) {
      card = document.createElement("div");
      card.id = "sh-pinned-stats";
      card.style.cssText = "margin-top:8px;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:rgba(12,18,28,0.88);color:#e6edf5;font-family:'Inter','Nunito',sans-serif;box-sizing:border-box;";
      card.innerHTML = `
        <div style="font-size:10px;font-weight:800;letter-spacing:0.06em;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;" id="sh-ps-map">Match Stats</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;">
          <div><div style="font-size:10px;color:#94a3b8;font-weight:700;">KILLS</div><div id="sh-ps-k" style="font-size:18px;font-weight:800;color:#ffffff;">0</div></div>
          <div><div style="font-size:10px;color:#94a3b8;font-weight:700;">DEATHS</div><div id="sh-ps-d" style="font-size:18px;font-weight:800;color:#f87171;">0</div></div>
          <div><div style="font-size:10px;color:#94a3b8;font-weight:700;">KDR</div><div id="sh-ps-r" style="font-size:18px;font-weight:800;color:#fbbf24;">0.00</div></div>
        </div>
        <div id="sh-ps-pr" style="margin-top:6px;font-size:10.5px;color:#7dd3fc;text-align:center;"></div>
      `;
      host.appendChild(card);
    } else if (card.parentNode !== host) {
      host.appendChild(card);
    }
    const mapName = currentMapLabel();
    const st = localPlayerStats();
    const pr = updatePersonalRecord(mapName, st) || getPersonalRecords()[mapName] || null;
    const mapEl = card.querySelector("#sh-ps-map");
    const kEl = card.querySelector("#sh-ps-k");
    const dEl = card.querySelector("#sh-ps-d");
    const rEl = card.querySelector("#sh-ps-r");
    const prEl = card.querySelector("#sh-ps-pr");
    if (mapEl) mapEl.textContent = `Match Stats - ${mapName}`;
    if (kEl) kEl.textContent = String(st.kills);
    if (dEl) dEl.textContent = String(st.deaths);
    if (rEl) rEl.textContent = st.kdr.toFixed(2);
    if (prEl) {
      prEl.textContent = pr && (pr.bestKills > 0 || pr.bestKdr > 0)
        ? `Personal Best (${mapName}): ${pr.bestKills || 0} K | ${Number(pr.bestKdr || 0).toFixed(2)} KDR`
        : "Personal Best: play a match to set a record (10+ kills for KDR)";
    }
  }

  window.__shPoll(syncPinnedPauseStats, 1000, { inMatch: true });

  R.registerMod({
    id: "pinned-pause-stats",
    section: "hud_stats",
    name: "Pinned Pause Stats & Personal Records",
    description: "Pins a live Kills / Deaths / KDR card on the pause menu and tracks Personal Records per map.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable: syncPinnedPauseStats,
    onDisable: syncPinnedPauseStats,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const renderList = () => {
        const recs = getPersonalRecords();
        const keys = Object.keys(recs).sort();
        const rowsHtml = keys.length
          ? keys.map((m) => {
              const r = recs[m];
              return `<div style="display:flex;justify-content:space-between;font-size:11.5px;padding:3px 0;border-bottom:1px solid rgba(255,255,255,0.06);"><span>${m}</span><span style="color:#fbbf24;font-weight:700;">${r.bestKills || 0} K · ${Number(r.bestKdr || 0).toFixed(2)} KDR</span></div>`;
            }).join("")
          : `<div style="font-size:11px;color:#94a3b8;">No personal records saved yet.</div>`;
        wrap.innerHTML = `
          <div style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">Saved Personal Records</div>
          <div style="margin-bottom:8px;">${rowsHtml}</div>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-pr-clear">Clear Records</button>
        `;
        wrap.querySelector("#sh-pr-clear").onclick = () => {
          window.__shLSWrite(RECORDS_KEY, "{}", "hud.records.clear");
          recordToastedMaps.clear();
          renderList();
          if (window.__shToast) window.__shToast("Personal records cleared.", { type: "ok" });
        };
      };
      renderList();
      container.appendChild(wrap);
    }
  });
})();

// ===== 07-mods-automation.js =====
// 07-mods-automation.js — Automation (100% Fair-Play Quality-of-Life Automation)

(function () {
  const R = window.ShellHelperRegistry;

  // ---------------------------------------------------------------------------
  // 1. Auto-Pick Best Server (lowest ping region)
  // ---------------------------------------------------------------------------
  let bestPicked = false;
  function tryPickBestServer() {
    const mod = R.getMod("auto-best-server");
    if (!mod || !mod.enabled || bestPicked) return;
    try {
      const sel = document.querySelector("#regionSelect, select.region_select, .server-select select");
      if (!sel || !sel.options || sel.options.length < 2) return;
      let bestIdx = -1, bestPing = Infinity;
      for (let i = 0; i < sel.options.length; i++) {
        const m = /(\d+)\s*ms/i.exec(sel.options[i].textContent || "");
        if (m) {
          const p = parseInt(m[1], 10);
          if (p > 0 && p < bestPing) { bestPing = p; bestIdx = i; }
        }
      }
      if (bestIdx >= 0 && sel.selectedIndex !== bestIdx) {
        sel.selectedIndex = bestIdx;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        bestPicked = true;
      }
    } catch (_) {}
  }
  window.__shPoll(tryPickBestServer, 2000);

  R.registerMod({
    id: "auto-best-server",
    section: "automation",
    name: "Auto-Pick Best Server",
    description: "Automatically selects the lowest-ping region in the menu.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() { bestPicked = false; tryPickBestServer(); }
  });

  // ---------------------------------------------------------------------------
  // 2. Auto-Record Match Stats on Match Join
  // ---------------------------------------------------------------------------
  let wasInGame = false;
  window.__shPoll(() => {
    const mod = R.getMod("auto-record-stats");
    if (!mod || !mod.enabled) return;
    const inGame = !!(window.extern && window.extern.inGame);
    if (inGame && !wasInGame && window.__shLanradStats) {
      if (mod.values.resetOnNewMatch) window.__shLanradStats.newMatch();
      if (!window.__shLanradStats.isRecording()) window.__shLanradStats.setRecording(true);
    }
    wasInGame = inGame;
  }, 1200, { inMatch: true });

  R.registerMod({
    id: "auto-record-stats",
    section: "automation",
    name: "Auto-Record Match Stats",
    description: "Automatically enables Lanrad Stats Recording when joining a match.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "resetOnNewMatch", label: "Reset Stats On New Match", type: "bool", def: true }
    ]
  });

  // ---------------------------------------------------------------------------
  // 3. Chat ?STATS & ?SAVE Responder (supports current #chatIn/#chatOut + legacy)
  // ---------------------------------------------------------------------------
  let chatObserver = null;
  let observedChatEl = null;
  let lastHandledText = "";

  function sendChat(text) {
    try {
      if (window.extern && typeof window.extern.startChat === "function") {
        const curIn = document.getElementById("chatIn");
        if (curIn && document.activeElement !== curIn) {
          try { window.extern.startChat(); } catch (_) {}
        }
      }
      const chatInput = document.querySelector("#chatIn, #chatInput");
      if (!chatInput) return;
      if (typeof chatInput.focus === "function") chatInput.focus();
      chatInput.value = text;
      chatInput.dispatchEvent(new Event("input", { bubbles: true }));
      chatInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
      chatInput.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
    } catch (_) {}
  }

  function handleChatMutation() {
    const mod = R.getMod("chat-commands");
    if (!mod || !mod.enabled) return;
    const chatBox = document.querySelector("#chatOut, #chatList");
    if (!chatBox) return;
    const items = chatBox.querySelectorAll ? chatBox.querySelectorAll(".chat-item") : [];
    const lastMsg = (items && items.length ? items[items.length - 1] : null) || chatBox.lastElementChild;
    const text = lastMsg && (lastMsg.innerText || lastMsg.textContent) ? String(lastMsg.innerText || lastMsg.textContent).trim() : "";
    if (!text || text === lastHandledText || /KDR\s+\d/.test(text)) return;
    lastHandledText = text;
    const ls = window.__shLanradStats;
    if (ls) ls.logFeed(`CHAT: ${text}`);
    const upper = text.toUpperCase();
    if (upper.endsWith("?STATS") && ls) {
      const rawName = text.split(":")[0].replace(/^\[[^\]]+\]\s*/, "").trim();
      if (!rawName) return;
      ls.ensurePlayer(rawName);
      const s = ls.getStats()[rawName];
      const kdr = s.deaths === 0 ? s.kills : (s.kills / s.deaths).toFixed(2);
      sendChat(`${rawName}: ${s.kills}K / ${s.deaths}D / KDR ${kdr}`);
    } else if (upper.endsWith("?SAVE") && ls) {
      ls.shareLogToDiscord();
    }
  }

  function attachChatObserver() {
    const mod = R.getMod("chat-commands");
    if (!mod || !mod.enabled) return;
    const chatBox = document.querySelector("#chatOut, #chatList");
    if (!chatBox || chatBox === observedChatEl) return;
    if (chatObserver) chatObserver.disconnect();
    observedChatEl = chatBox;
    chatObserver = new MutationObserver(handleChatMutation);
    chatObserver.observe(chatBox, { childList: true, subtree: true });
  }
  window.__shPoll(attachChatObserver, 2000, { inMatch: true });

  R.registerMod({
    id: "chat-commands",
    section: "automation",
    name: "Chat ?STATS & ?SAVE Commands",
    description: "Auto-replies with player K/D/KDR on ?STATS and exports log on ?SAVE.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable: attachChatObserver,
    onDisable() {
      if (chatObserver) chatObserver.disconnect();
      chatObserver = null;
      observedChatEl = null;
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Quick Private Map Creator (auto-opens Create Private Game dialog if needed)
  // ---------------------------------------------------------------------------
  function ensurePrivatePopupOpen(thenFn) {
    if (typeof window.__shCloseGui === "function" && window.__shIsGuiOpen && window.__shIsGuiOpen()) {
      window.__shCloseGui();
    }
    let mapBtn = document.querySelector("#mapRight");
    let mapNameEl = document.querySelector("#mapText");
    if (mapBtn && mapNameEl) {
      thenFn(mapBtn, mapNameEl);
      return;
    }
    try {
      const play = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.homeScreen && window.vueApp.$refs.homeScreen.$refs && window.vueApp.$refs.homeScreen.$refs.playPanel;
      if (play && typeof play.showCreatePrivateGamePopup === "function") {
        play.showCreatePrivateGamePopup();
      } else {
        const openBtn = document.querySelector("#btn_create_game, .btn-create-game, button[onclick*='Create']");
        if (openBtn && typeof openBtn.click === "function") openBtn.click();
      }
    } catch (_) {}
    setTimeout(() => {
      const popup = document.getElementById("joinPrivateGamePopup") || document.getElementById("createPrivateGamePopup");
      if (popup && popup.style) popup.style.display = "";
      mapBtn = document.querySelector("#mapRight");
      mapNameEl = document.querySelector("#mapText");
      if (!mapBtn || !mapNameEl) {
        if (window.__shToast) window.__shToast("Open the Private Game menu on the home screen first.", { type: "warn" });
        return;
      }
      thenFn(mapBtn, mapNameEl);
    }, 140);
  }

  function createMapByName(name, selectTeams) {
    if (!name || !name.trim()) {
      if (window.__shToast) window.__shToast("Enter a map name first.", { type: "warn" });
      return;
    }
    ensurePrivatePopupOpen((mapBtn, mapNameEl) => {
      const target = name.trim().toLowerCase();
      let tries = 0;
      const loop = setInterval(() => {
        tries++;
        const cur = String(mapNameEl.innerText || mapNameEl.textContent || "").trim().toLowerCase();
        if (cur === target || tries > 200) {
          clearInterval(loop);
          if (selectTeams) {
            const teamItem = Array.from(document.querySelectorAll("#createPrivateGame ul li, .game-type-select li, .mode-select option"))
              .find((el) => /teams/i.test(el.innerText || el.textContent || ""));
            if (teamItem && typeof teamItem.click === "function") teamItem.click();
          }
          setTimeout(() => {
            const goBtn = document.querySelector("#createPrivateGame button.btn_big, #createPrivateGame > div > div > div > button");
            if (goBtn && typeof goBtn.click === "function") goBtn.click();
          }, 220);
        } else {
          mapBtn.click();
        }
      }, 45);
    });
  }

  R.registerMod({
    id: "quick-map-creator",
    section: "automation",
    name: "Quick Private Map Creator",
    description: "Opens Private Game, cycles to your chosen map & creates the match in 1 click.",
    kind: "action",
    defaultBind: "",
    settings: [{ key: "mapName", label: "Map Name", type: "text", def: "Castle" }],
    onEnable(vals) { createMapByName((vals && vals.mapName) || "Castle", false); }
  });

  // ---------------------------------------------------------------------------
  // 5. 1-Click Castle Teams Lobby
  // ---------------------------------------------------------------------------
  R.registerMod({
    id: "quick-castle-teams",
    section: "automation",
    name: "Quick Castle Teams Lobby",
    description: "Instant 1-click Castle + Teams private lobby launcher.",
    kind: "action",
    defaultBind: "",
    onEnable() { createMapByName("Castle", true); }
  });

  // ---------------------------------------------------------------------------
  // 6. Auto-Fullscreen on Match Join
  // ---------------------------------------------------------------------------
  document.addEventListener("pointerlockchange", () => {
    const mod = R.getMod("auto-fullscreen");
    if (!mod || !mod.enabled || !document.pointerLockElement) return;
    if (!document.fullscreenElement && document.documentElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  });

  R.registerMod({
    id: "auto-fullscreen",
    section: "automation",
    name: "Auto-Fullscreen in Match",
    description: "Automatically enters fullscreen when joining pointer-locked gameplay.",
    defaultEnabled: false,
    defaultBind: ""
  });

  // ---------------------------------------------------------------------------
  // 7. Browser Auto-Launcher (Detects Shell Shockers in Browser -> Launch App)
  // ---------------------------------------------------------------------------
  const BH_ID = "browser-app-launcher";
  const BH_DISMISS_KEY = "solas-browser-handoff-dismissed";
  let bhAutoTimer = null;

  function buildProtocolUrl(targetHref) {
    const raw = String(targetHref || (typeof location !== "undefined" ? location.href : "") || "").trim();
    if (/^https:\/\//i.test(raw)) {
      return `solasclient://open?url=${encodeURIComponent(raw)}`;
    }
    return "solasclient://open";
  }

  function triggerProtocolLaunch(targetHref) {
    const protoUrl = buildProtocolUrl(targetHref);
    try {
      if (document && document.body) {
        const a = document.createElement("a");
        a.href = protoUrl;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { try { a.remove(); } catch (_) {} }, 500);
        return protoUrl;
      }
      if (typeof location !== "undefined") location.href = protoUrl;
    } catch (_) {}
    return protoUrl;
  }

  function syncNativeBrowserDetector(enabled, vals) {
    const native = window.__SH_NATIVE_CLIENT__;
    const autoLaunch = !!(vals && vals.autoLaunch);
    const startup = !!(enabled && vals && vals.startOnLogin);
    if (native) {
      native.browserDetectorEnabled = !!enabled;
      native.browserDetectorAutoLaunch = autoLaunch;
      native.browserDetectorStartup = startup;
    }
    if (native && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
      try {
        solasHost.ipc.postMessage(JSON.stringify({
          cmd: "set_browser_detector",
          enabled: !!enabled,
          autoLaunch,
          startup
        }));
      } catch (_) {}
    }
  }

  function removeBrowserHandoffBanner() {
    if (bhAutoTimer) {
      clearTimeout(bhAutoTimer);
      bhAutoTimer = null;
    }
    const el = document.getElementById("solas-browser-handoff");
    if (el) el.remove();
    const css = document.getElementById("solas-browser-handoff-css");
    if (css) css.remove();
  }

  function mountBrowserHandoffBanner(vals) {
    if (window.__SH_NATIVE_CLIENT__) return;
    if (vals && vals.showBrowserBanner === false) {
      removeBrowserHandoffBanner();
      return;
    }
    try {
      if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(BH_DISMISS_KEY) === "1") {
        return;
      }
    } catch (_) {}

    const attach = () => {
      const mod = R.getMod(BH_ID);
      if (!mod || !mod.enabled || window.__SH_NATIVE_CLIENT__) return;
      if (!document.body) {
        setTimeout(attach, 250);
        return;
      }
      if (!document.getElementById("solas-browser-handoff-css")) {
        const st = document.createElement("style");
        st.id = "solas-browser-handoff-css";
        st.textContent = `
          #solas-browser-handoff {
            position: fixed;
            top: 16px;
            right: 16px;
            z-index: 2147483000;
            width: min(350px, calc(100vw - 32px));
            padding: 13px 14px;
            border-radius: 12px;
            background: rgba(10, 14, 22, 0.94);
            border: 1px solid rgba(56, 189, 248, 0.42);
            box-shadow: 0 18px 48px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.05) inset;
            backdrop-filter: blur(16px);
            color: #f1f5f9;
            font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
            font-size: 12px !important;
            line-height: 1.4 !important;
            text-shadow: none !important;
            box-sizing: border-box;
          }
          #solas-browser-handoff :where(span, b, strong, button) {
            font-size: inherit !important;
            line-height: inherit !important;
            text-shadow: none !important;
          }
          #solas-browser-handoff .sbh-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            margin-bottom: 6px;
          }
          #solas-browser-handoff .sbh-title {
            font-weight: 700;
            letter-spacing: 0.04em;
            color: #f8fafc;
          }
          #solas-browser-handoff .sbh-badge {
            font-size: 10.5px !important;
            padding: 2px 7px;
            border-radius: 999px;
            background: rgba(56, 189, 248, 0.16);
            border: 1px solid rgba(56, 189, 248, 0.36);
            color: #7dd3fc;
            font-weight: 600;
          }
          #solas-browser-handoff .sbh-desc {
            color: #cbd5e1;
            margin-bottom: 10px;
          }
          #solas-browser-handoff .sbh-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
          }
          #solas-browser-handoff button {
            padding: 6px 10px;
            border-radius: 7px;
            border: 1px solid rgba(148, 163, 184, 0.24);
            background: rgba(255, 255, 255, 0.06);
            color: #f1f5f9;
            font-weight: 600;
            cursor: pointer;
          }
          #solas-browser-handoff button:focus-visible {
            outline: 2px solid #38bdf8;
            outline-offset: 2px;
          }
          #solas-browser-handoff button.sbh-primary {
            background: #38bdf8;
            border-color: #38bdf8;
            color: #04131c;
            flex: 1;
          }
          @media (prefers-reduced-motion: reduce) {
            #solas-browser-handoff { transition: none; }
          }
        `;
        (document.head || document.documentElement).appendChild(st);
      }

      let box = document.getElementById("solas-browser-handoff");
      if (!box) {
        box = document.createElement("div");
        box.id = "solas-browser-handoff";
        box.setAttribute("role", "status");
        box.setAttribute("aria-live", "polite");
        document.body.appendChild(box);
      }

      const autoLaunch = !!(vals && vals.autoLaunch);
      box.innerHTML = `
        <div class="sbh-head">
          <span class="sbh-title">SOLAS CLIENT</span>
          <span class="sbh-badge">Browser Detected</span>
        </div>
        <div class="sbh-desc" id="solas-bh-msg">${autoLaunch ? "Opening this Shell Shockers match in the Solas desktop app..." : "Shell Shockers is open in your browser. Launch the Solas Client app instead?"}</div>
        <div class="sbh-actions">
          <button type="button" class="sbh-primary" id="solas-bh-launch">Launch Solas App</button>
          <button type="button" id="solas-bh-dismiss">Dismiss</button>
          <button type="button" id="solas-bh-disable">Turn Off</button>
        </div>
      `;

      const launchBtn = box.querySelector("#solas-bh-launch");
      const dismissBtn = box.querySelector("#solas-bh-dismiss");
      const disableBtn = box.querySelector("#solas-bh-disable");
      if (launchBtn) {
        launchBtn.onclick = () => {
          if (bhAutoTimer) { clearTimeout(bhAutoTimer); bhAutoTimer = null; }
          triggerProtocolLaunch();
          const msg = box.querySelector("#solas-bh-msg");
          if (msg) msg.textContent = "Launch signal sent (solasclient://). Allow your browser prompt to open Solas Client.";
        };
      }
      if (dismissBtn) {
        dismissBtn.onclick = () => {
          try { if (typeof sessionStorage !== "undefined") sessionStorage.setItem(BH_DISMISS_KEY, "1"); } catch (_) {}
          removeBrowserHandoffBanner();
        };
      }
      if (disableBtn) {
        disableBtn.onclick = () => {
          R.setEnabled(BH_ID, false);
        };
      }

      if (autoLaunch && !bhAutoTimer) {
        bhAutoTimer = setTimeout(() => {
          bhAutoTimer = null;
          const mNow = R.getMod(BH_ID);
          if (!mNow || !mNow.enabled || window.__SH_NATIVE_CLIENT__) return;
          triggerProtocolLaunch();
          try { if (typeof sessionStorage !== "undefined") sessionStorage.setItem(BH_DISMISS_KEY, "1"); } catch (_) {}
        }, 1200);
      }
    };
    attach();
  }

  window.SolasBrowserBridge = {
    buildProtocolUrl,
    launchApp: triggerProtocolLaunch,
    dismissBanner: removeBrowserHandoffBanner
  };

  if (!window.__SH_NATIVE_CLIENT__?.dev) R.registerMod({
    id: BH_ID,
    section: "automation",
    name: "Browser Auto-Launcher",
    description: "Detects when you open Shell Shockers in Chrome, Edge, Brave, Firefox, or Opera and prompts or launches the Solas Client app automatically. Off by default.",
    defaultEnabled: false,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "autoLaunch", label: "Auto-Launch App Immediately (Skip Ask Prompt)", type: "bool", def: false },
      { key: "startOnLogin", label: "Keep Browser Watcher Active After Windows Restart", type: "bool", def: false },
      { key: "showBrowserBanner", label: "Show Launch Banner in Browser Userscript", type: "bool", def: true }
    ],
    onEnable(vals) {
      if (window.__SH_NATIVE_CLIENT__) {
        syncNativeBrowserDetector(true, vals);
      } else {
        mountBrowserHandoffBanner(vals);
      }
    },
    onDisable(vals) {
      removeBrowserHandoffBanner();
      if (window.__SH_NATIVE_CLIENT__) {
        syncNativeBrowserDetector(false, vals);
      }
    },
    onSettingChange(_k, _v, vals) {
      const m = R.getMod(BH_ID);
      if (!m || !m.enabled) return;
      const curVals = vals || m.values;
      if (window.__SH_NATIVE_CLIENT__) {
        syncNativeBrowserDetector(true, curVals);
      } else {
        mountBrowserHandoffBanner(curVals);
      }
    },
    renderCustomPanel(container, mod) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:8px;";
      const isNative = !!window.__SH_NATIVE_CLIENT__;
      const active = !!mod.enabled;
      const statusColor = active ? "#34d399" : "var(--solas-muted)";

      if (isNative) {
        const autoTxt = mod.values && mod.values.autoLaunch ? "Instant auto-launch" : "Ask before launching";
        const bootTxt = active && mod.values && mod.values.startOnLogin ? "Enabled (HKCU Run)" : "Session only";
        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;flex-wrap:wrap;">
            <span>Desktop Watcher: <strong style="color:${statusColor};">${active ? "Active" : "Off"}</strong></span>
            <span>Protocol: <strong style="font-family:'JetBrains Mono',monospace;color:${statusColor};">${active ? "solasclient:// ready" : "Unregistered"}</strong></span>
          </div>
          <div style="font-size:11px;color:var(--solas-muted);">Mode: <span style="color:var(--solas-text);">${autoTxt}</span> &middot; Windows Startup: <span style="color:var(--solas-text);">${bootTxt}</span></div>
          <div style="font-size:11px;color:var(--solas-muted);">Monitors only visible browser window titles (Chrome, Edge, Brave, Firefox, Opera, Vivaldi, Arc) for &ldquo;Shell Shockers&rdquo; while Solas is closed. Turning this mod OFF stops the watcher and removes protocol/startup entries immediately.</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-xs" id="solas-bh-copy-uri">Copy solasclient:// Launch Link</button>
          </div>
        `;
        const copyBtn = box.querySelector("#solas-bh-copy-uri");
        if (copyBtn) {
          copyBtn.onclick = () => {
            const link = buildProtocolUrl();
            if (window.__shCopyText) window.__shCopyText(link);
            if (window.__shToast) window.__shToast("Copied launch link: " + link, { type: "ok" });
          };
        }
      } else {
        box.innerHTML = `
          <div style="font-size:11.5px;">Browser Mode: <strong style="color:${statusColor};">${active ? "Detection Active" : "Off"}</strong></div>
          <div style="font-size:11px;color:var(--solas-muted);">Enable this mod inside the native Solas Client desktop app once to register <code>solasclient://</code> and enable automatic browser detection even without Tampermonkey.</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" id="solas-bh-open-now">Launch Solas App Now</button>
          </div>
        `;
        const openBtn = box.querySelector("#solas-bh-open-now");
        if (openBtn) {
          openBtn.onclick = () => triggerProtocolLaunch();
        }
      }
      container.appendChild(box);
    }
  });
})();

// ===== 07b-mods-qol-suite.js =====
// 07b-mods-qol-suite.js — Game Fixes, Quick Match Actions, Rejoin, Chat Enhancer, Inventory Favorites & Account Guard

(function () {
  "use strict";
  const R = window.ShellHelperRegistry;
  if (!R) return;

  function setStyleTag(id, css) {
    const p = document.head || document.documentElement;
    if (!p) return;
    let s = document.getElementById(id);
    if (!css) {
      if (s) s.remove();
      return;
    }
    if (!s) {
      s = document.createElement("style");
      s.id = id;
      p.appendChild(s);
    }
    if (s.textContent !== css) s.textContent = css;
  }

  function safeToast(msg, opts) {
    if (typeof window.__shToast === "function") window.__shToast(msg, opts);
  }

  function isEditable(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.isContentEditable) return true;
    return /^(INPUT|TEXTAREA|SELECT)$/i.test(el.tagName || "");
  }

  // ===========================================================================
  // 1. Shell Shockers Game Fixes (automation, ON by default)
  // ===========================================================================
  const FIX_ID = "game-fixes";
  let chwSince = 0;
  let chwSawPopup = false;
  let lastLeaveAt = 0;
  let leaveCount = 0;
  let leaveWrapped = false;
  let earlyRespawnToastCode = "";

  function fixEnabled(key) {
    const mod = R.getMod(FIX_ID);
    if (!mod || !mod.enabled) return false;
    return mod.values[key] !== false;
  }

  function isLocalDead() {
    try {
      const list = window.players;
      const idx = window.myPlayerIdx;
      const me = list && idx != null ? list[idx] : null;
      if (me) return typeof me.isDead === "function" ? !!me.isDead() : !(me.hp > 0);
    } catch (_) {}
    try {
      const g = (window.vueData && window.vueData.game) || (window.vueApp && window.vueApp.$data && window.vueApp.$data.game);
      return !!(g && g.respawnTime > 0);
    } catch (_) {}
    return false;
  }

  function isHomeScreenShown() {
    try {
      const v = window.vueApp;
      const ex = window.extern;
      return !!(v && ex && !ex.inGame && v.screens && v.showScreen === v.screens.home);
    } catch (_) {
      return false;
    }
  }

  function redrawHomeEgg() {
    try {
      const ex = window.extern;
      if (!ex) return;
      if (typeof ex.resetPaperDoll === "function") ex.resetPaperDoll();
      if (typeof ex.openEquipInGame === "function") ex.openEquipInGame();
    } catch (_) {}
  }

  function tickChicknWinnerFix() {
    if (!fixEnabled("chicknWinnerFix") || document.pointerLockElement) {
      chwSince = 0;
      return;
    }
    try {
      const v = window.vueApp;
      if (!v || !v.chw || !v.chw.onClick || typeof v.chwOnClick !== "function") {
        chwSince = 0;
        chwSawPopup = false;
        return;
      }
      const now = Date.now();
      if (!chwSince) chwSince = now;
      const el = document.getElementById("chickenNugget");
      const open = !!(el && (el.checkVisibility ? el.checkVisibility() : el.offsetParent));
      if (open) {
        chwSawPopup = true;
        chwSince = now;
        return;
      }
      const limit = chwSawPopup ? 4000 : 25000;
      if (now - chwSince < limit) return;
      chwSince = 0;
      chwSawPopup = false;
      v.chwOnClick(false);
      const ex = window.extern;
      if (ex && ex.inGame) {
        if (document.pointerLockElement) return;
        if (typeof v.disableRespawnButton === "function") v.disableRespawnButton(false);
        if (typeof v.showGameMenu === "function") v.showGameMenu();
      } else if (typeof v.chwHomeForceReset === "function") {
        v.chwHomeForceReset();
      }
    } catch (_) {}
  }

  function installBlankEggFix() {
    if (leaveWrapped) return;
    try {
      const ex = window.extern;
      const v = window.vueApp;
      const gs = v && v.$refs && v.$refs.gameScreen;
      if (!ex || typeof ex.leaveGame !== "function") return;
      leaveWrapped = true;

      const origLeave = ex.leaveGame;
      ex.leaveGame = function () {
        if (!fixEnabled("blankEggFix")) return origLeave.apply(this, arguments);
        const wasInGame = !!ex.inGame;
        if (!wasInGame && Date.now() - lastLeaveAt < 3000) return;
        try {
          return origLeave.apply(this, arguments);
        } finally {
          if (wasInGame) {
            leaveCount++;
            lastLeaveAt = Date.now();
          } else if (isHomeScreenShown()) {
            redrawHomeEgg();
          }
          setTimeout(() => {
            if (fixEnabled("blankEggFix") && isHomeScreenShown() && !document.hidden) redrawHomeEgg();
          }, 350);
          setTimeout(() => {
            if (fixEnabled("blankEggFix") && isHomeScreenShown() && !document.hidden) redrawHomeEgg();
          }, 1600);
        }
      };

      if (gs && typeof gs.delayGameMenuPlayButtons === "function") {
        const origDelay = gs.delayGameMenuPlayButtons;
        gs.delayGameMenuPlayButtons = function () {
          if (!fixEnabled("blankEggFix")) return origDelay.apply(this, arguments);
          const n = leaveCount;
          const out = origDelay.apply(this, arguments);
          setTimeout(() => {
            try {
              if (n !== leaveCount || !ex.inGame) this.delayTheCracking = false;
            } catch (_) {}
          }, 3050);
          return out;
        };
      }

      if (typeof ex.prepRespawnButton === "function") {
        const origPrep = ex.prepRespawnButton;
        ex.prepRespawnButton = function () {
          if (!fixEnabled("blankEggFix") || ex.inGame) return origPrep.apply(this, arguments);
        };
      }
    } catch (_) {}
  }

  function onFixClick(ev) {
    try {
      const t = ev.target;
      if (!t) return;

      // Instant Chick'n Winner (1-click egg crack)
      if (fixEnabled("instantChicknWinner") && t.classList && t.classList.contains("incentivized-egg-chick")) {
        const v = window.vueApp;
        const n = v && v.$refs && v.$refs.chickenNugget;
        if (n && !n.isMiniGameComplete && Array.isArray(n.eggs)) {
          const egg = n.eggs.find((e) => e && e.id === t.id);
          if (egg && typeof egg.value === "number" && egg.value < 5) egg.value = 5;
        }
        return;
      }

      // Early Respawn Guard
      if (fixEnabled("earlyRespawnGuard") && t !== document.pointerLockElement && typeof t.closest === "function") {
        const btn = t.closest(".btn-respawn.btn_big");
        if (!btn || btn.classList.contains("btn_team_switch")) return;
        const v = window.vueApp;
        const gs = v && v.$refs && v.$refs.gameScreen;
        if (!v || !v.game) return;
        const ready = !gs || typeof gs.delayTheCracking !== "boolean" || gs.delayTheCracking;
        if (!(v.game.respawnTime > 0) && ready && !v.game.disableRespawn && !v.game.disableRespawnButton) return;
        ev.stopImmediatePropagation();
        ev.preventDefault();
        if (gs && typeof gs.jiggleRespawnButton === "function") gs.jiggleRespawnButton();
        const code = String((window.vueData && window.vueData.game && window.vueData.game.shareLinkPopup && window.vueData.game.shareLinkPopup.code) || "");
        if (earlyRespawnToastCode !== code) {
          earlyRespawnToastCode = code;
          safeToast("Early Respawn Guard: wait for the countdown to finish.", { ms: 3200 });
        }
      }
    } catch (_) {}
  }

  function onFixKeyDown(ev) {
    if (!fixEnabled("chatWhileDead")) return;
    if (ev.defaultPrevented || ev.repeat || ev.isComposing || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.key !== "Enter") return;
    if (window.__shMentionsOpen && window.__shMentionsOpen()) return;
    try {
      const ex = window.extern;
      if (!ex || ex.inGame !== true || typeof ex.startChat !== "function") return;
      const vd = window.vueData || (window.vueApp && window.vueApp.$data);
      if (vd && vd.chatEnabled === false) return;
      if (vd && vd.ui && vd.ui.game && (vd.ui.game.spectate || vd.ui.game.spectatingPlayerName)) return;
      if (!isLocalDead()) return;
      const chatIn = document.getElementById("chatIn");
      if (!chatIn || document.activeElement === chatIn || ev.target === chatIn) return;
      if (isEditable(ev.target) || isEditable(document.activeElement)) return;
      if (typeof window.__shIsGuiOpen === "function" && window.__shIsGuiOpen()) return;
      ex.startChat();
      if (document.activeElement === chatIn) ev.preventDefault();
    } catch (_) {}
  }

  if (typeof document.addEventListener === "function") {
    document.addEventListener("click", onFixClick, true);
    document.addEventListener("keydown", onFixKeyDown, false);
  }
  window.__shPoll(() => {
    tickChicknWinnerFix();
    installBlankEggFix();
  }, 1000);

  R.registerMod({
    id: FIX_ID,
    section: "automation",
    name: "Shell Shockers Game Fixes",
    description: "Fixes common game bugs: Chick'n Winner lockups, 1-click crack, early respawn reset, chat while dead & blank home egg.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "chicknWinnerFix", label: "Chick'n Winner Recovery Fix", type: "bool", def: true },
      { key: "instantChicknWinner", label: "Instant Chick'n Winner (1-Click Crack)", type: "bool", def: true },
      { key: "earlyRespawnGuard", label: "Early Respawn Guard", type: "bool", def: true },
      { key: "chatWhileDead", label: "Chat While Dead (Enter)", type: "bool", def: true },
      { key: "blankEggFix", label: "Blank Egg & Double-Leave Fix", type: "bool", def: true }
    ]
  });

  // ===========================================================================
  // 2. Quick Quit & Quick Team Switch (automation, OFF by default)
  // ===========================================================================
  const QUICK_ID = "quick-match-actions";
  const quickWrapped = new WeakSet();

  function locateVueRef(root, refName, maxDepth) {
    const seen = new Set();
    function walk(vm, depth) {
      if (!vm || typeof vm !== "object" || depth > maxDepth || seen.has(vm)) return null;
      seen.add(vm);
      const popup = vm.$refs && vm.$refs[refName];
      if (popup && typeof popup.show === "function") return { owner: vm, popup };
      const refs = vm.$refs || {};
      for (const k of Object.keys(refs)) {
        const found = walk(refs[k], depth + 1);
        if (found) return found;
      }
      const kids = vm.$children || [];
      for (let i = 0; i < kids.length; i++) {
        const found = walk(kids[i], depth + 1);
        if (found) return found;
      }
      return null;
    }
    return walk(root, 0);
  }

  function wrapQuickPopup(refName, depth, valueKey, confirmFn) {
    const app = window.vueApp;
    if (!app) return;
    const directOwner = refName === "switchTeamPopup" ? (app.$refs && app.$refs.gameScreen) : app;
    const directPopup = directOwner && directOwner.$refs && directOwner.$refs[refName];
    const target = (directPopup && typeof directPopup.show === "function")
      ? { owner: directOwner, popup: directPopup }
      : locateVueRef(app, refName, depth);
    if (!target || !target.popup || quickWrapped.has(target.popup)) return;
    quickWrapped.add(target.popup);
    const origShow = target.popup.show;
    target.popup.show = function () {
      const mod = R.getMod(QUICK_ID);
      const ex = window.extern;
      if (mod && mod.enabled && mod.values[valueKey] && ex && ex.inGame) {
        try {
          if (confirmFn(app, target.owner, ex)) return;
        } catch (_) {}
      }
      return origShow.apply(this, arguments);
    };
  }

  function syncQuickActions() {
    const mod = R.getMod(QUICK_ID);
    if (!mod || !mod.enabled || document.pointerLockElement) return;
    wrapQuickPopup("leaveGameConfirmPopup", 8, "quickQuit", (app) => {
      if (typeof app.onLeaveGameConfirm !== "function") return false;
      app.onLeaveGameConfirm();
      return true;
    });
    wrapQuickPopup("switchTeamPopup", 6, "quickTeamSwitch", (_app, owner, ex) => {
      if (owner && typeof owner.onSwitchTeamConfirm === "function") owner.onSwitchTeamConfirm();
      else if (typeof ex.switchTeam === "function") ex.switchTeam();
      else return false;
      return true;
    });
  }

  window.__shPoll(syncQuickActions, 1200);

  R.registerMod({
    id: QUICK_ID,
    section: "automation",
    name: "Quick Quit & Quick Team Switch",
    description: "Skips confirmation popups when leaving a match or switching teams in the pause menu.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "quickQuit", label: "Quick Quit (Skip Confirm)", type: "bool", def: true },
      { key: "quickTeamSwitch", label: "Quick Team Switch (Skip Confirm)", type: "bool", def: false }
    ],
    onEnable: syncQuickActions
  });

  // ===========================================================================
  // 3. Rejoin Last Match Button (automation, ON by default)
  // ===========================================================================
  const REJOIN_ID = "rejoin-last-game";
  const REJOIN_KEY = "sh-rejoin-match-v1";
  const REJOIN_BTN_ID = "sh-rejoin-box";
  const REJOIN_TTL_MS = 5 * 60 * 1000;
  const GAME_CODE_RX = /^[a-z]{4}-[a-z]{4}-[a-z]{4}$/;

  function readRejoin() {
    const r = window.__shLSJson(REJOIN_KEY, null);
    if (!r || typeof r !== "object" || !GAME_CODE_RX.test(String(r.code || ""))) return null;
    const ts = Number(r.ts) || 0;
    if (!ts || Date.now() - ts > REJOIN_TTL_MS || Date.now() - ts < -60000) return null;
    return {
      code: String(r.code),
      map: typeof r.map === "string" ? r.map.trim().slice(0, 40) : "",
      ts,
      dismissed: !!r.dismissed
    };
  }

  function writeRejoin(rec) {
    if (!rec) {
      try { localStorage.removeItem(REJOIN_KEY); } catch (_) {}
      return;
    }
    window.__shLSWrite(REJOIN_KEY, JSON.stringify(rec), "rejoin.save");
  }

  function currentGameShareCode() {
    try {
      const c = String(window.vueData && window.vueData.game && window.vueData.game.shareLinkPopup && window.vueData.game.shareLinkPopup.code || "").toLowerCase();
      return GAME_CODE_RX.test(c) ? c : "";
    } catch (_) {
      return "";
    }
  }

  function currentGameMapName() {
    try {
      const m = (window.__shState && window.__shState.mapName) ||
        (window.vueData && window.vueData.game && window.vueData.game.mapName) ||
        (window.vueApp && window.vueApp.game && window.vueApp.game.mapName) ||
        "";
      return String(m || "").trim().slice(0, 40);
    } catch (_) {
      return "";
    }
  }

  function joinGameCode(code) {
    const clean = String(code || "").trim().toLowerCase();
    if (!GAME_CODE_RX.test(clean)) return false;
    try {
      const play = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.homeScreen && window.vueApp.$refs.homeScreen.$refs && window.vueApp.$refs.homeScreen.$refs.playPanel;
      if (play && typeof play.showJoinPrivateGamePopup === "function" && typeof play.onJoinConfirmed === "function") {
        play.showJoinPrivateGamePopup(clean, true);
        play.onJoinConfirmed();
        return true;
      }
    } catch (_) {}
    safeToast("Return to the home screen to rejoin code: " + clean, { type: "warn" });
    return false;
  }

  function syncRejoin() {
    const mod = R.getMod(REJOIN_ID);
    const existing = document.getElementById(REJOIN_BTN_ID);
    if (!mod || !mod.enabled) {
      if (existing) existing.remove();
      return;
    }

    const ex = window.extern;
    if (ex && ex.inGame) {
      const code = currentGameShareCode();
      if (code) {
        const prev = readRejoin();
        writeRejoin({
          code,
          map: currentGameMapName() || (prev && prev.code === code ? prev.map : ""),
          ts: Date.now(),
          dismissed: false
        });
      }
      if (existing) existing.remove();
      return;
    }

    const rec = readRejoin();
    if (!rec || rec.dismissed || !isHomeScreenShown() || document.pointerLockElement) {
      if (existing) existing.remove();
      return;
    }
    const grp = document.querySelector(".play-panel-btn-group");
    if (!grp) return;

    setStyleTag(
      "sh-rejoin-css",
      "#sh-rejoin-box{position:relative;display:inline-flex;align-items:center;margin-left:8px;z-index:5;}" +
      "#sh-rejoin-go{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:6px 14px;border-radius:8px;border:1px solid rgba(251,191,36,0.55);background:linear-gradient(180deg,#f59e0b,#d97706);color:#111;font-family:'Inter','Nunito',sans-serif;font-weight:800;font-size:12px;line-height:1.15;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.3);}" +
      "#sh-rejoin-go small{font-size:10px;font-weight:700;opacity:0.85;}" +
      "#sh-rejoin-x{position:absolute;top:-6px;right:-6px;width:18px;height:18px;border-radius:50%;border:1px solid rgba(255,255,255,0.28);background:#18202c;color:#e6edf5;font-size:11px;line-height:1;cursor:pointer;padding:0;}"
    );

    let box = existing;
    if (!box) {
      box = document.createElement("div");
      box.id = REJOIN_BTN_ID;
      box.innerHTML = `<button type="button" id="sh-rejoin-go"><span>Rejoin</span><small id="sh-rejoin-map"></small></button><button type="button" id="sh-rejoin-x" title="Hide">x</button>`;
      grp.appendChild(box);
      box.querySelector("#sh-rejoin-go").onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const r = readRejoin();
        if (!r) return;
        writeRejoin(Object.assign({}, r, { dismissed: true }));
        box.remove();
        joinGameCode(r.code);
      };
      box.querySelector("#sh-rejoin-x").onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const r = readRejoin();
        if (r) writeRejoin(Object.assign({}, r, { dismissed: true }));
        box.remove();
      };
    }
    const mapEl = box.querySelector("#sh-rejoin-map");
    if (mapEl) mapEl.textContent = rec.map || rec.code;
  }

  window.__shPoll(syncRejoin, 1500);

  R.registerMod({
    id: REJOIN_ID,
    section: "automation",
    name: "Rejoin Last Match Button",
    description: "Shows a Rejoin button on the home screen for 5 minutes after leaving or disconnecting from a match.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable: syncRejoin,
    onDisable: syncRejoin,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const rec = readRejoin();
      const label = rec ? `Last match: ${rec.map || "Unknown"} (${rec.code})` : "No recent match saved in the last 5 minutes.";
      wrap.innerHTML = `
        <div style="font-size:11.5px;color:#cbd5e1;margin-bottom:8px;">${label}</div>
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-rejoin-panel-btn">Rejoin Last Match</button>
      `;
      container.appendChild(wrap);
      wrap.querySelector("#sh-rejoin-panel-btn").onclick = () => {
        const r = readRejoin();
        if (!r) {
          safeToast("No recent match available to rejoin.", { type: "warn" });
          return;
        }
        if (typeof window.__shCloseGui === "function") window.__shCloseGui();
        joinGameCode(r.code);
      };
    }
  });

  // ===========================================================================
  // 4. Chat Enhancer (History, Timestamps, Mentions, Cooldown & Clickable Codes)
  // ===========================================================================
  const CHAT_ID = "chat-enhancer";
  const CHAT_SEEN = new WeakSet();
  const CODE_IN_CHAT_RX = /(?<![\w-])[a-z]{4}-[a-z]{4}-[a-z]{4}(?![\w-])/gi;
  const FRIEND_IN_CHAT_RX = /(?<![\w-])[A-Za-z0-9]{3}-[A-Za-z0-9]{3}-[A-Za-z0-9]{3}(?![\w-])/g;
  const XH_IN_CHAT_RX = [
    /(?<![\w-])SOLAS-CH-[A-Za-z0-9+/=]{12,}/g,
    /(?<![\w;.])0;(?:[0-9A-Za-z.]+;){2,}[0-9A-Za-z.]+/g,
    /(?<![\w-])CSGO(?:-[A-HJ-Za-fh-km-z2-9]{5}){5}(?![\w-])/g,
    /(?<![\w-])CS[A-HJ-Za-fh-km-z2-9]{44}(?![\w-])/g
  ];

  let chatObs = null;
  let chatHookedEl = null;
  let mentionListEl = null;
  let mentionRows = [];
  let mentionSel = 0;
  let mentionField = null;
  let mentionTok = null;
  let mentionUnread = 0;
  let mentionBaseTitle = null;
  let lastPingAt = 0;
  let cooldownBoxEl = null;
  let cooldownBarEl = null;
  let cooldownLblEl = null;

  function chatCfg() {
    const mod = R.getMod(CHAT_ID);
    return mod && mod.enabled ? (mod.values || {}) : null;
  }

  function applyChatCss() {
    const c = chatCfg();
    if (!c) {
      setStyleTag("sh-chat-enhancer-css", "");
      return;
    }
    const parts = [
      ".sh-chat-ts{display:none;font-size:0.78em;opacity:0.65;margin-right:4px;font-variant-numeric:tabular-nums;}",
      ".is-paused .sh-chat-ts{display:inline;}",
      ".sh-chat-code{text-decoration:underline!important;cursor:pointer;pointer-events:auto!important;}",
      "#sh-mention-list{position:fixed;z-index:2147482500;min-width:140px;max-width:260px;background:#111827;color:#f1f5f9;border:1px solid rgba(255,255,255,0.2);border-radius:8px;padding:4px 0;box-shadow:0 8px 24px rgba(0,0,0,0.48);font-family:'Inter','Nunito',sans-serif;font-size:13px;}",
      "#sh-mention-list[hidden]{display:none!important;}",
      "#sh-mention-list > div{padding:4px 10px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      "#sh-mention-list > div[aria-selected=\"true\"]{background:#f59e0b;color:#111;font-weight:700;}",
      "#sh-chat-cooldown{position:relative;height:18px;margin-top:2px;border-radius:5px;background:rgba(10,14,22,0.72);color:#e2e8f0;font-size:11px;font-weight:700;display:flex;align-items:center;padding:0 6px;overflow:hidden;}",
      "#sh-chat-cooldown[hidden]{display:none!important;}",
      "#sh-chat-cooldown-bar{position:absolute;left:0;bottom:0;height:2px;background:#f59e0b;transform-origin:left center;width:100%;}"
    ];
    if (c.longHistory) {
      parts.push(
        ".game-screen #chatOut:not(.is-paused *){overflow-y:auto!important;scrollbar-width:none!important;}",
        ".game-screen #chatOut:not(.is-paused *) > .chat-item:not(.chat-pinned-item):nth-last-child(n+6){display:none!important;}",
        ".game-screen #chatOut:not(.is-paused *)::-webkit-scrollbar{width:0!important;height:0!important;display:none!important;}"
      );
    }
    setStyleTag("sh-chat-enhancer-css", parts.join("\n"));
  }

  function playMentionChime(volPct) {
    const now = Date.now();
    if (now - lastPingAt < 1500) return;
    lastPingAt = now;
    const gainVal = Math.max(0, Math.min(1, (Number(volPct) || 80) / 100));
    if (gainVal <= 0) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = (window.BAWK && window.BAWK.audioCtx) || new AC();
      if (ctx.state === "suspended" && typeof ctx.resume === "function") ctx.resume().catch(() => {});
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1046.5, t0);
      osc.frequency.setValueAtTime(1568, t0 + 0.085);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.14 * gainVal, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.3);
    } catch (_) {}
  }

  function bumpTabTitle() {
    if (!document.hidden) return;
    const cur = String(document.title || "");
    if (mentionUnread === 0) mentionBaseTitle = cur.replace(/^\(\d+\)\s+/, "");
    mentionUnread++;
    document.title = `(${mentionUnread}) ${mentionBaseTitle || cur}`;
  }

  function clearTabTitle() {
    if (!mentionUnread) return;
    if (mentionBaseTitle !== null) document.title = mentionBaseTitle;
    mentionUnread = 0;
    mentionBaseTitle = null;
  }

  function myPlayerNames() {
    const names = [];
    const add = (n) => {
      const s = String(n || "").trim();
      if (s && !names.includes(s)) names.push(s);
    };
    try {
      const me = (window.players || [])[window.myPlayerIdx];
      if (me) {
        add(me.name);
        add(me.safeName);
      }
      add(window.vueData && window.vueData.playerName);
      add(window.vueApp && window.vueApp.playerName);
    } catch (_) {}
    return names;
  }

  function otherPlayerNames() {
    const out = [];
    const seen = new Set();
    const mine = new Set(myPlayerNames().map((n) => n.toLowerCase()));
    try {
      const ps = window.players;
      const arr = Array.isArray(ps) ? ps : (ps && typeof ps === "object" ? Object.values(ps) : []);
      for (const p of arr) {
        if (!p || typeof p.name !== "string") continue;
        const n = p.name.trim();
        const k = n.toLowerCase();
        if (!n || mine.has(k) || seen.has(k)) continue;
        seen.add(k);
        out.push(n);
      }
    } catch (_) {}
    return out.sort((a, b) => a.localeCompare(b));
  }

  function decorateChatItem(item, c) {
    if (!item || CHAT_SEEN.has(item)) return;
    CHAT_SEEN.add(item);

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const stamp = `${hh}:${mm}`;
    item.setAttribute("data-sh-t", stamp);

    if (c.timestamps && !item.querySelector(".sh-chat-ts")) {
      const ts = document.createElement("span");
      ts.className = "sh-chat-ts";
      ts.textContent = `[${stamp}]`;
      item.insertBefore(ts, item.firstChild);
    }

    const txt = String(item.textContent || "");
    const nameEl = item.querySelector(".chat-player-name");
    const from = nameEl ? String(nameEl.textContent || "").replace(/:\s*$/, "").trim().toLowerCase() : "";
    const myNames = myPlayerNames();
    const isSelf = myNames.some((n) => n.toLowerCase() === from);

    // Mention detection
    if (c.mentions && !isSelf && myNames.length) {
      const low = txt.toLowerCase();
      const hit = myNames.some((n) => {
        const nl = n.toLowerCase();
        if (nl.length < 2) return false;
        return c.atOnly ? low.includes("@" + nl) : low.includes(nl);
      });
      if (hit) {
        if (c.mentionPing) playMentionChime(c.pingVolume);
        if (document.hidden) bumpTabTitle();
      }
    }

    // Clickable codes inside message text node (never touch player name)
    if (c.clickableCodes && typeof document.createTreeWalker === "function" && typeof NodeFilter !== "undefined") {
      const bodyEl = item.children && item.children[1] ? item.children[1] : item;
      const walker = document.createTreeWalker(bodyEl, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let n;
      while ((n = walker.nextNode())) {
        const p = n.parentElement;
        if (p && !p.closest(".sh-chat-code, .chat-player-name, .sh-chat-ts")) nodes.push(n);
      }
      for (const tn of nodes) {
        const s = String(tn.nodeValue || "");
        const hits = [];
        let m;
        CODE_IN_CHAT_RX.lastIndex = 0;
        while ((m = CODE_IN_CHAT_RX.exec(s))) hits.push({ at: m.index, text: m[0], kind: "game" });
        FRIEND_IN_CHAT_RX.lastIndex = 0;
        while ((m = FRIEND_IN_CHAT_RX.exec(s))) {
          if (m[0] === m[0].toUpperCase() || /[0-9]/.test(m[0])) {
            hits.push({ at: m.index, text: m[0], kind: "friend" });
          }
        }
        if (window.__shCrosshairCodes) {
          for (const rx of XH_IN_CHAT_RX) {
            rx.lastIndex = 0;
            while ((m = rx.exec(s))) {
              try {
                window.__shCrosshairCodes.decode(m[0]);
                hits.push({ at: m.index, text: m[0], kind: "crosshair" });
              } catch (_) {}
            }
          }
        }
        if (!hits.length) continue;
        hits.sort((a, b) => a.at - b.at || b.text.length - a.text.length);
        const frag = document.createDocumentFragment();
        let cursor = 0;
        for (const h of hits) {
          if (h.at < cursor) continue;
          if (h.at > cursor) frag.appendChild(document.createTextNode(s.slice(cursor, h.at)));
          const sp = document.createElement("span");
          sp.className = "sh-chat-code";
          sp.textContent = h.text;
          sp.dataset.shKind = h.kind;
          sp.dataset.shVal = h.text;
          sp.title = h.kind === "game"
            ? `Click to join ${h.text}`
            : h.kind === "friend"
              ? `Click to send friend request to ${h.text}`
              : "Click to import crosshair code";
          frag.appendChild(sp);
          cursor = h.at + h.text.length;
        }
        if (cursor < s.length) frag.appendChild(document.createTextNode(s.slice(cursor)));
        if (tn.parentNode) tn.parentNode.replaceChild(frag, tn);
      }
    }
  }

  function handleChatBatch(records) {
    const c = chatCfg();
    const out = chatHookedEl;
    if (!c || !out) return;
    if (chatObs) chatObs.disconnect();

    const maxKeep = Math.max(50, Math.min(1000, Number(c.historyLimit) || 500));
    if (c.longHistory) {
      for (let k = records.length - 1; k >= 0; k--) {
        const rec = records[k];
        if (!rec.removedNodes || rec.removedNodes.length !== 1) continue;
        const node = rec.removedNodes[0];
        if (!node || node.nodeType !== 1 || !node.classList || !node.classList.contains("chat-item") || node.classList.contains("chat-pinned-item")) continue;
        if (out.getElementsByClassName("chat-item").length >= maxKeep) continue;
        const ref = (rec.nextSibling && rec.nextSibling.parentNode === out)
          ? rec.nextSibling
          : (rec.previousSibling && rec.previousSibling.parentNode === out)
            ? rec.previousSibling.nextSibling
            : out.firstChild;
        try { out.insertBefore(node, ref); } catch (_) {}
      }
      const items = out.getElementsByClassName("chat-item");
      while (items.length > maxKeep) {
        const oldest = out.querySelector(".chat-item:not(.chat-pinned-item)");
        if (!oldest) break;
        oldest.remove();
      }
    }

    for (let k = 0; k < records.length; k++) {
      const added = records[k].addedNodes || [];
      for (let j = 0; j < added.length; j++) {
        const n = added[j];
        if (!n || n.nodeType !== 1) continue;
        if (n.classList && n.classList.contains("chat-item")) decorateChatItem(n, c);
        else if (n.querySelectorAll) n.querySelectorAll(".chat-item").forEach((el) => decorateChatItem(el, c));
      }
    }

    if (chatObs && out.isConnected) chatObs.observe(out, { childList: true });
  }

  function ensureChatObserver() {
    const c = chatCfg();
    if (!c) {
      if (chatObs) chatObs.disconnect();
      chatObs = null;
      chatHookedEl = null;
      return;
    }
    const out = document.getElementById("chatOut");
    if (!out || out === chatHookedEl) return;
    if (chatObs) chatObs.disconnect();
    chatHookedEl = out;
    if (typeof MutationObserver === "function") {
      chatObs = new MutationObserver(handleChatBatch);
      chatObs.observe(out, { childList: true });
    }
    out.querySelectorAll(".chat-item").forEach((el) => decorateChatItem(el, c));
  }

  function closeMentions() {
    mentionRows = [];
    mentionTok = null;
    if (mentionListEl) mentionListEl.hidden = true;
  }

  window.__shMentionsOpen = () => !!(mentionListEl && !mentionListEl.hidden && mentionRows.length);

  function updateMentions(el) {
    const c = chatCfg();
    if (!c || !c.mentions || !el || el.id !== "chatIn" || document.activeElement !== el) {
      closeMentions();
      return;
    }
    const pos = typeof el.selectionStart === "number" ? el.selectionStart : -1;
    if (pos < 0 || pos !== el.selectionEnd) { closeMentions(); return; }
    const val = String(el.value || "");
    const at = val.lastIndexOf("@", pos - 1);
    if (at < 0 || pos - at - 1 > 28 || (at > 0 && !/\s/.test(val[at - 1]))) { closeMentions(); return; }
    const q = val.slice(at + 1, pos).toLowerCase();
    if (q.includes("@") || /^\s/.test(q)) { closeMentions(); return; }
    const matches = otherPlayerNames().filter((n) => n.toLowerCase().includes(q)).slice(0, 6);
    if (!matches.length) { closeMentions(); return; }

    if (!mentionListEl && document.body) {
      mentionListEl = document.createElement("div");
      mentionListEl.id = "sh-mention-list";
      mentionListEl.hidden = true;
      mentionListEl.addEventListener("mousedown", (ev) => {
        const row = ev.target && ev.target.closest ? ev.target.closest("[data-i]") : null;
        if (!row) return;
        ev.preventDefault();
        pickMention(Number(row.dataset.i));
      });
      document.body.appendChild(mentionListEl);
    }
    if (!mentionListEl) return;
    mentionField = el;
    mentionTok = { at, end: pos };
    mentionRows = matches;
    mentionSel = 0;
    mentionListEl.innerHTML = "";
    matches.forEach((n, i) => {
      const row = document.createElement("div");
      row.dataset.i = String(i);
      row.textContent = n;
      row.setAttribute("aria-selected", i === 0 ? "true" : "false");
      mentionListEl.appendChild(row);
    });
    const rect = el.getBoundingClientRect();
    mentionListEl.hidden = false;
    mentionListEl.style.left = Math.round(rect.left) + "px";
    mentionListEl.style.top = Math.max(8, Math.round(rect.top - mentionListEl.offsetHeight - 4)) + "px";
  }

  function pickMention(idx) {
    const name = mentionRows[idx];
    if (!name || !mentionField || !mentionTok) { closeMentions(); return; }
    const v = String(mentionField.value || "");
    const ins = "@" + name + " ";
    mentionField.value = v.slice(0, mentionTok.at) + ins + v.slice(mentionTok.end);
    const caret = mentionTok.at + ins.length;
    try { mentionField.setSelectionRange(caret, caret); } catch (_) {}
    closeMentions();
  }

  function syncCooldownBar() {
    const c = chatCfg();
    const chatIn = document.getElementById("chatIn");
    if (!c || !c.chatCooldown || !chatIn) {
      if (cooldownBoxEl) cooldownBoxEl.hidden = true;
      return;
    }
    let linesLeft = null;
    try {
      const me = (window.players || [])[window.myPlayerIdx];
      if (me && typeof me.chatLines === "number") linesLeft = me.chatLines;
    } catch (_) {}
    if (linesLeft === null || linesLeft <= 2) {
      if (cooldownBoxEl) cooldownBoxEl.hidden = true;
      return;
    }
    if (!cooldownBoxEl && chatIn.parentNode) {
      cooldownBoxEl = document.createElement("div");
      cooldownBoxEl.id = "sh-chat-cooldown";
      cooldownLblEl = document.createElement("span");
      cooldownBarEl = document.createElement("span");
      cooldownBarEl.id = "sh-chat-cooldown-bar";
      cooldownBoxEl.appendChild(cooldownLblEl);
      cooldownBoxEl.appendChild(cooldownBarEl);
      chatIn.parentNode.appendChild(cooldownBoxEl);
    }
    if (!cooldownBoxEl) return;
    const waitSec = Math.max(1, Math.ceil((linesLeft - 2) * 4));
    cooldownBoxEl.hidden = false;
    cooldownLblEl.textContent = `Chat cooldown: ${waitSec}s`;
    cooldownBarEl.style.transform = `scaleX(${Math.min(1, waitSec / 12).toFixed(3)})`;
  }

  function copyChatLog() {
    const out = document.getElementById("chatOut");
    if (!out) { safeToast("No chat messages to copy yet."); return; }
    const rows = Array.from(out.getElementsByClassName("chat-item")).map((el) => {
      const t = el.getAttribute("data-sh-t");
      const s = String(el.textContent || "").replace(/\s+/g, " ").trim();
      return s ? (t ? `[${t}] ` : "") + s : "";
    }).filter(Boolean);
    if (!rows.length) { safeToast("No chat messages to copy yet."); return; }
    const text = rows.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    safeToast(`Copied ${rows.length} chat line${rows.length === 1 ? "" : "s"}.`, { type: "ok" });
  }

  if (typeof document.addEventListener === "function") {
    document.addEventListener("input", (ev) => {
      if (ev.target && ev.target.id === "chatIn") updateMentions(ev.target);
    }, true);
    document.addEventListener("keydown", (ev) => {
      if (!window.__shMentionsOpen()) return;
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        ev.stopPropagation();
        mentionSel = (mentionSel + (ev.key === "ArrowDown" ? 1 : mentionRows.length - 1)) % mentionRows.length;
        Array.from(mentionListEl.children).forEach((el, i) => el.setAttribute("aria-selected", i === mentionSel ? "true" : "false"));
      } else if (ev.key === "Tab" || ev.key === "Enter") {
        ev.preventDefault();
        ev.stopPropagation();
        pickMention(mentionSel);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        closeMentions();
      }
    }, true);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) clearTabTitle();
    });
    document.addEventListener("click", (ev) => {
      const el = ev.target && ev.target.closest ? ev.target.closest(".sh-chat-code") : null;
      if (!el) return;
      ev.preventDefault();
      ev.stopPropagation();
      const kind = el.dataset.shKind;
      const val = el.dataset.shVal || "";
      if (kind === "game") {
        if (window.confirm(`Join match code ${val}?`)) joinGameCode(val);
      } else if (kind === "friend") {
        if (window.confirm(`Send friend request to ${val}?`)) {
          try {
            if (window.extern && window.extern.friends && typeof window.extern.friends.sendRequest === "function") {
              window.extern.friends.sendRequest(val);
              safeToast(`Friend request sent to ${val}.`, { type: "ok" });
            }
          } catch (_) {}
        }
      } else if (kind === "crosshair" && window.__shCrosshairCodes) {
        try {
          window.__shCrosshairCodes.applyCode(val);
          safeToast("Imported crosshair code from chat!", { type: "ok" });
        } catch (err) {
          safeToast(String(err.message || err), { type: "err" });
        }
      }
    }, true);
  }

  window.__shPoll(() => {
    ensureChatObserver();
    syncCooldownBar();
  }, 1000, { inMatch: true });

  R.registerMod({
    id: CHAT_ID,
    section: "automation",
    name: "Chat Enhancer",
    description: "Long chat history, timestamps, @player autocomplete, mention chime, cooldown bar & clickable game/friend/crosshair codes.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "longHistory", label: "Long Chat History", type: "bool", def: true },
      { key: "historyLimit", label: "Chat History Limit", type: "range", min: 50, max: 1000, step: 50, def: 500 },
      { key: "timestamps", label: "Chat Timestamps (When Paused)", type: "bool", def: true },
      { key: "mentions", label: "@Player Autocomplete & Mentions", type: "bool", def: true },
      { key: "mentionPing", label: "Mention Ping Chime", type: "bool", def: true },
      { key: "pingVolume", label: "Mention Ping Volume (%)", type: "range", min: 0, max: 100, step: 5, def: 80 },
      { key: "atOnly", label: "Ping Only for @Name", type: "bool", def: false },
      { key: "chatCooldown", label: "Chat Cooldown Countdown", type: "bool", def: true },
      { key: "clickableCodes", label: "Clickable Game, Friend & Crosshair Codes", type: "bool", def: true }
    ],
    onEnable() { applyChatCss(); ensureChatObserver(); },
    onDisable() { applyChatCss(); ensureChatObserver(); closeMentions(); },
    onSettingChange() { applyChatCss(); },
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `<button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-copy-chat-btn">Copy Chat Log</button>`;
      container.appendChild(wrap);
      wrap.querySelector("#sh-copy-chat-btn").onclick = copyChatLog;
    }
  });

  // ===========================================================================
  // 5. Inventory Favorites & Collection Counter (shell_helper, ON by default)
  // ===========================================================================
  const INV_ID = "inventory-favorites";
  const FAV_KEY = "sh-fav-items-v1";
  const INV_KINDS = [
    ["hats", "Hats"],
    ["stamps", "Stamps"],
    ["primaryWeapons", "Primary Guns"],
    ["secondaryWeapons", "Secondary Guns"],
    ["grenades", "Grenades"],
    ["melee", "Melee"]
  ];

  function getFavSet() {
    const arr = window.__shLSJson(FAV_KEY, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }
  function saveFavSet(set) {
    window.__shLSWrite(FAV_KEY, JSON.stringify(Array.from(set)), "inv.favs");
  }
  function toggleFavId(id) {
    const set = getFavSet();
    if (set.has(id)) set.delete(id);
    else set.add(id);
    saveFavSet(set);
    return set.has(id);
  }

  function computeCollectionStats() {
    try {
      const ex = window.extern;
      const cat = ex && ex.catalog;
      if (!cat || typeof ex.isItemOwned !== "function") return null;
      const kinds = [];
      let owned = 0;
      let total = 0;
      for (const [prop, label] of INV_KINDS) {
        const list = cat[prop];
        if (!Array.isArray(list)) continue;
        let o = 0;
        let t = 0;
        for (const it of list) {
          if (!it) continue;
          t++;
          if (it.unlock === "default" || ex.isItemOwned(it)) o++;
        }
        kinds.push({ label, owned: o, total: t });
        owned += o;
        total += t;
      }
      return total > 0 ? { kinds, owned, total } : null;
    } catch (_) {
      return null;
    }
  }

  let favHookInstalled = false;
  function refreshEquipGrid() {
    try {
      const es = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.equipScreen;
      if (es && es.equip && typeof es.populateItemGridWithType === "function") {
        es.populateItemGridWithType(es.equip.selectedItemType);
      }
    } catch (_) {}
  }

  function installFavHook() {
    if (favHookInstalled) return;
    try {
      const es = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.equipScreen;
      if (!es || typeof es.populateItemGrid !== "function") return;
      favHookInstalled = true;
      const orig = es.populateItemGrid;
      es.populateItemGrid = function (items, ...rest) {
        try {
          const mod = R.getMod(INV_ID);
          if (mod && mod.enabled && Array.isArray(items)) {
            const isInv = !window.vueData || (window.vueData.equipMode && this.currentEquipMode === window.vueData.equipMode.inventory);
            if (isInv) {
              const favs = getFavSet();
              if (mod.values.favoritesOnly) {
                items = items.filter((it) => it && favs.has(it.id));
              } else if (mod.values.favoritesFirst) {
                items = items.slice().sort((a, b) => {
                  const fa = a && favs.has(a.id) ? 1 : 0;
                  const fb = b && favs.has(b.id) ? 1 : 0;
                  return fb - fa;
                });
              }
            }
          }
        } catch (_) {}
        return orig.call(this, items, ...rest);
      };
    } catch (_) {}
  }

  function syncInventoryStars() {
    const mod = R.getMod(INV_ID);
    if (!mod || !mod.enabled || !mod.values.showStars) {
      document.querySelectorAll(".sh-inv-star").forEach((el) => el.remove());
      return;
    }
    if (document.pointerLockElement) return;
    installFavHook();
    setStyleTag(
      "sh-inv-fav-css",
      ".sh-inv-star{position:absolute;top:4px;right:4px;z-index:25;width:22px;height:22px;padding:0;border:0;border-radius:50%;background:rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;cursor:pointer;}" +
      ".sh-inv-star:hover{transform:scale(1.12);background:rgba(0,0,0,0.68);}"
    );
    const grids = document.querySelectorAll("#item_grid, .equip_grid");
    let grid = null;
    for (let i = 0; i < grids.length; i++) {
      const r = grids[i].getBoundingClientRect ? grids[i].getBoundingClientRect() : null;
      if (r && r.width > 4 && r.height > 4) { grid = grids[i]; break; }
    }
    if (!grid) return;
    const es = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.equipScreen;
    const showing = (es && es.equip && es.equip.showingItems) || [];
    const favs = getFavSet();
    const tips = grid.querySelectorAll(".tool-tip");
    tips.forEach((tip, i) => {
      const item = showing[i];
      const tile = tip.querySelector(".grid-item") || tip;
      if (!item || item.id == null) return;
      if (tile.style && (typeof getComputedStyle === "function" ? getComputedStyle(tile).position === "static" : !tile.style.position)) {
        tile.style.position = "relative";
      }
      let btn = tile.querySelector(".sh-inv-star");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sh-inv-star";
        btn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          const on = toggleFavId(Number(btn.dataset.itemId));
          btn.innerHTML = starSvg(on);
          const m = R.getMod(INV_ID);
          if (m && (m.values.favoritesOnly || m.values.favoritesFirst)) refreshEquipGrid();
        }, true);
        tile.appendChild(btn);
      }
      btn.dataset.itemId = String(item.id);
      const isFav = favs.has(item.id);
      if (btn.dataset.on !== String(isFav)) {
        btn.dataset.on = String(isFav);
        btn.title = isFav ? "Remove from favorites" : "Add to favorites";
        btn.innerHTML = starSvg(isFav);
      }
    });
  }

  function starSvg(filled) {
    return filled
      ? '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="#fbbf24" stroke="#92400e" stroke-width="1.2" d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>'
      : '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="rgba(0,0,0,0.2)" stroke="#fff" stroke-width="1.5" d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>';
  }

  window.__shPoll(syncInventoryStars, 1200);

  R.registerMod({
    id: INV_ID,
    section: "shell_helper",
    name: "Inventory Favorites & Collection Counter",
    description: "Star favorite items, filter or sort favorites first, and view your collection completion breakdown.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "showStars", label: "Show Favorite Stars", type: "bool", def: true },
      { key: "favoritesOnly", label: "Only Show Favorites", type: "bool", def: false },
      { key: "favoritesFirst", label: "Sort Favorites First", type: "bool", def: false }
    ],
    onEnable() { syncInventoryStars(); refreshEquipGrid(); },
    onDisable() { syncInventoryStars(); refreshEquipGrid(); },
    onSettingChange() { syncInventoryStars(); refreshEquipGrid(); },
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const stats = computeCollectionStats();
      if (!stats) {
        wrap.innerHTML = `<div style="font-size:11.5px;color:#94a3b8;">Collection progress will appear once the game catalog finishes loading.</div>`;
      } else {
        const pct = Math.round((stats.owned / stats.total) * 100);
        const rows = stats.kinds.map((k) => {
          const kp = k.total ? Math.round((k.owned / k.total) * 100) : 0;
          return `
            <div style="margin-bottom:6px;">
              <div style="display:flex;justify-content:space-between;font-size:11.5px;"><span>${k.label}</span><b>${k.owned} / ${k.total}</b></div>
              <div style="height:5px;border-radius:4px;background:rgba(255,255,255,0.08);overflow:hidden;margin-top:2px;"><div style="height:100%;width:${kp}%;background:#38bdf8;"></div></div>
            </div>`;
        }).join("");
        wrap.innerHTML = `
          <div style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">Collection Progress (${stats.owned} / ${stats.total} · ${pct}%)</div>
          ${rows}
          <div style="font-size:10.5px;color:#94a3b8;margin-top:4px;">Starred favorites: ${getFavSet().size}</div>
        `;
      }
      container.appendChild(wrap);
    }
  });

  // ===========================================================================
  // 6. Account Guard (performance, ON by default)
  // ===========================================================================
  const GUARD_ID = "account-guard";
  const GUARD_METHODS = ["updateEmail", "verifyBeforeUpdateEmail", "updatePassword"];
  let guardUser = null;
  let guardHooks = [];
  let guardUnlockedUntil = 0;
  let guardStatus = "Waiting for sign-in";

  function guardIsEnabled() {
    const mod = R.getMod(GUARD_ID);
    return !!(mod && mod.enabled);
  }
  function guardIsUnlocked() {
    if (guardUnlockedUntil && Date.now() >= guardUnlockedUntil) guardUnlockedUntil = 0;
    return !!guardUnlockedUntil;
  }

  function detachGuard() {
    if (guardUser) {
      for (const h of guardHooks) {
        try {
          if (guardUser[h.name] === h.wrapper) {
            if (h.own) Object.defineProperty(guardUser, h.name, h.own);
            else delete guardUser[h.name];
          }
        } catch (_) {}
      }
    }
    guardHooks = [];
    guardUser = null;
  }

  function checkGuard() {
    if (!guardIsEnabled()) {
      detachGuard();
      guardStatus = "Off";
      return guardStatus;
    }
    guardIsUnlocked();
    const sdk = window.firebase;
    if (!sdk || typeof sdk.auth !== "function") {
      guardStatus = "Waiting for Firebase";
      return guardStatus;
    }
    let user = null;
    try {
      const auth = sdk.auth();
      user = auth && auth.currentUser ? auth.currentUser : null;
    } catch (_) {
      guardStatus = "Firebase unavailable";
      return guardStatus;
    }
    if (user !== guardUser) {
      detachGuard();
      guardUser = user;
    }
    if (!user) {
      guardStatus = "Waiting for sign-in";
      return guardStatus;
    }
    let guardedCount = 0;
    for (const name of GUARD_METHODS) {
      let existing = guardHooks.find((h) => h.name === name);
      if (!existing && typeof user[name] === "function") {
        const original = user[name];
        const own = Object.getOwnPropertyDescriptor(user, name);
        const wrapper = function () {
          if (!guardIsEnabled() || guardIsUnlocked()) return original.apply(this, arguments);
          safeToast(`Account Guard blocked ${name}() call.`, { type: "err", ms: 4000 });
          return Promise.reject(new Error(`Account Guard blocked ${name}`));
        };
        try {
          Object.defineProperty(user, name, own ? { value: wrapper } : { value: wrapper, configurable: true, writable: true });
          existing = { name, own, wrapper };
          guardHooks.push(existing);
        } catch (_) {}
      }
      if (existing && user[name] === existing.wrapper) guardedCount++;
    }
    if (guardIsUnlocked()) {
      const d = new Date(guardUnlockedUntil);
      guardStatus = `Unlocked until ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    } else if (guardedCount === GUARD_METHODS.length) {
      guardStatus = "Active: email & password changes blocked";
    } else {
      guardStatus = `Guarding ${guardedCount}/${GUARD_METHODS.length} methods`;
    }
    return guardStatus;
  }

  window.__shPoll(checkGuard, 3000);

  window.__shAccountGuard = {
    isEnabled: guardIsEnabled,
    isUnlocked: guardIsUnlocked,
    status: () => checkGuard()
  };

  R.registerMod({
    id: GUARD_ID,
    section: "performance",
    name: "Account Guard",
    description: "Blocks unauthorized email and password changes on the active Firebase session from external scripts.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "unlockMinutes", label: "Temporary Unlock Duration", type: "select", options: [{ v: "1", l: "1 min" }, { v: "3", l: "3 min" }, { v: "5", l: "5 min" }], def: "3" }
    ],
    onEnable: checkGuard,
    onDisable() { guardUnlockedUntil = 0; detachGuard(); guardStatus = "Off"; },
    renderCustomPanel(container, mod) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const render = () => {
        const st = checkGuard();
        const unlocked = guardIsUnlocked();
        wrap.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="font-size:11.5px;color:${unlocked ? "#fcd34d" : "#86efac"};font-weight:700;">${st}</div>
            <button type="button" class="sh-btn sh-btn-sm ${unlocked ? "sh-btn-gold" : ""}" id="sh-ag-toggle">${unlocked ? "Relock Now" : "Temporary Unlock"}</button>
          </div>
        `;
        wrap.querySelector("#sh-ag-toggle").onclick = () => {
          if (guardIsUnlocked()) {
            guardUnlockedUntil = 0;
            safeToast("Account Guard relocked.", { type: "ok" });
          } else {
            const mins = Math.max(1, Math.min(5, Number(mod.values.unlockMinutes) || 3));
            if (!window.confirm(`Allow email and password changes for ${mins} minute${mins === 1 ? "" : "s"}?`)) return;
            guardUnlockedUntil = Date.now() + mins * 60000;
            safeToast(`Account Guard unlocked for ${mins} min.`, { type: "warn" });
          }
          render();
        };
      };
      render();
      container.appendChild(wrap);
    }
  });
})();

// ===== 08-mods-fun.js =====
// 08-mods-fun.js — Fun & FX (Item Popup Redeemer + Rare Packs + Comic Kill Popups)

(function () {
  const R = window.ShellHelperRegistry;

  const PRESET_PACKS = [
    { name: "Albino Country Singer Set", ids: [3120, 3420, 3620, 3020, 3821, 4020, 4220, 4510, 16010, 15020] },
    { name: "Buck Rogers Set", ids: [3108, 3408, 3608, 3008, 3808, 4008, 4208, 4517, 16024, 15053] },
    { name: "Flame Set", ids: [3112, 3412, 3612, 3012, 3812, 4012, 4212, 4548, 15012] },
    { name: "Spore Weapons", ids: [3068, 3458, 3667, 4262] },
    { name: "2019 Classics", ids: [3006, 3406, 3606, 3806, 4206] },
    { name: "Rare Clan Hats", ids: [1435, 1358, 1486] }
  ];

  const RARE_STAMPS_AND_HATS = [
    [1435, "GanG Clan Hat"], [1358, "NPS Clan Hat"], [1486, "Shell Wiki Staff Hat"],
    [2073, "SL MVP Division A"], [2074, "SL MVP Division B"], [2101, "SL MVP Stamp 2020"],
    [2560, "SL MVP 2024+ Stamp"], [2075, "Crgi Stamp"], [2087, "DXG Stamp"],
    [2098, "DXG 2 Stamp"], [2102, "TXC Stamp"], [2142, "GOD Clan Stamp"],
    [2113, "Discord Mod Stamp"], [2177, "Aries Blue Stamp"], [2186, "Aries Red Stamp"],
    [2194, "SLNA #1"], [2195, "SLEU #1"], [2196, "SLOCE #1"],
    [2219, "Nacl Stamp"], [2220, "RBL Stamp"], [2251, "BLZ Stamp"],
    [2252, "NAVI Clan Stamp"], [2253, "NCR Stamp"], [2340, "You Won a 1v1 Stamp"],
    [2360, "CEO Stamp"], [2361, "Lev Stamp"], [2362, "Rtv Stamp"],
    [2363, "ST Stamp"], [2364, "NPS Stamp"], [2365, "ShellTournament #1"],
    [2504, "GanG Stamp"], [2542, "Shell Leaks Stamp"], [2609, "LCC Stamp"],
    [2644, "Tuff Stamp"], [2666, "PLG Stamp"], [2674, "TK Stamp"],
    [2675, "ML MVP Stamp"], [2676, "HANL Stamp"], [2447, "WrestleBros 1v1 Stamp"],
    [2006, "Pablo Stamp"], [2204, "Beak Stamp"]
  ];

  const RARE_NAME_MAP = new Map(RARE_STAMPS_AND_HATS);

  function getItemCdn() {
    try {
      const c = window.__shLSRead && window.__shLSRead("sh-asset-cdn", "https://x.yolkbot.xyz");
      return String(c || "https://x.yolkbot.xyz").replace(/\/+$/, "");
    } catch (_) {
      return "https://x.yolkbot.xyz";
    }
  }

  function isNativePopupVisible() {
    const el = document.getElementById("giveStuffPopup");
    if (!el) return false;
    try {
      const cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
      if (cs && (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0)) return false;
    } catch (_) {}
    if (el.style && (el.style.display === "none" || el.style.visibility === "hidden")) return false;
    return !!(el.offsetParent !== null || el.getBoundingClientRect().width > 0);
  }

  function ensureRedeemPopupStyles() {
    if (document.getElementById("sh-redeem-popup-css")) return;
    const parent = document.head || document.documentElement;
    if (!parent) return;
    const st = document.createElement("style");
    st.id = "sh-redeem-popup-css";
    st.textContent = `
      #sh-redeem-popup {
        position: fixed; inset: 0; z-index: 2147483644;
        display: flex; align-items: center; justify-content: center; padding: 18px;
        background: rgba(5, 8, 16, 0.78); backdrop-filter: blur(8px);
        font-family: "Nunito", "Inter", system-ui, sans-serif;
        animation: shRedeemFade .16s cubic-bezier(.16,1,.3,1);
      }
      @keyframes shRedeemFade { from { opacity: 0; } to { opacity: 1; } }
      @keyframes shRedeemPop { from { opacity: 0; transform: scale(.9) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
      #sh-redeem-popup .sh-rp-card {
        width: min(560px, 94vw); max-height: 86vh; display: flex; flex-direction: column;
        background: linear-gradient(180deg, #1b2842 0%, #101829 100%);
        border: 2px solid #ffb31a; border-radius: 14px;
        box-shadow: 0 24px 64px rgba(0,0,0,.7), 0 0 36px rgba(255,179,26,.22);
        color: #f8fafc; overflow: hidden; animation: shRedeemPop .22s cubic-bezier(.18,.89,.32,1.28);
      }
      #sh-redeem-popup .sh-rp-head {
        padding: 16px 20px 12px; text-align: center;
        border-bottom: 1px solid rgba(255,255,255,.1);
      }
      #sh-redeem-popup .sh-rp-title {
        font-size: 20px; font-weight: 900; letter-spacing: .06em; color: #ffcf33;
        text-shadow: 0 2px 10px rgba(255,179,26,.45);
      }
      #sh-redeem-popup .sh-rp-sub { font-size: 11.5px; color: #94a3b8; margin-top: 3px; }
      #sh-redeem-popup .sh-rp-grid {
        padding: 16px; display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 10px; overflow-y: auto; max-height: 55vh;
      }
      #sh-redeem-popup .sh-rp-item {
        background: rgba(10,16,28,.8); border: 1px solid rgba(255,179,26,.35);
        border-radius: 10px; padding: 10px 8px; display: flex; flex-direction: column;
        align-items: center; text-align: center; gap: 5px;
      }
      #sh-redeem-popup .sh-rp-img-wrap {
        width: 72px; height: 72px; display: flex; align-items: center; justify-content: center;
        border-radius: 8px; background: radial-gradient(circle, rgba(255,179,26,.18), transparent 72%);
      }
      #sh-redeem-popup .sh-rp-img { max-width: 68px; max-height: 68px; object-fit: contain; }
      #sh-redeem-popup .sh-rp-name { font-size: 12px; font-weight: 800; color: #fff; line-height: 1.25; }
      #sh-redeem-popup .sh-rp-meta { font-size: 10px; color: #93a9c4; }
      #sh-redeem-popup .sh-rp-foot {
        padding: 12px 18px 16px; display: flex; justify-content: center;
        border-top: 1px solid rgba(255,255,255,.08);
      }
      #sh-redeem-popup .sh-rp-ok {
        min-width: 128px; padding: 9px 22px; border: none; border-radius: 8px; cursor: pointer;
        font-size: 13px; font-weight: 900; letter-spacing: .04em;
        background: linear-gradient(180deg, #ffcf33, #f59e0b); color: #111827;
        box-shadow: 0 4px 0 #b45309;
      }
      #sh-redeem-popup .sh-rp-ok:hover { filter: brightness(1.06); }
    `;
    parent.appendChild(st);
  }

  function showFallbackRedeemPopup(items) {
    if (!document.body || !items.length) return;
    ensureRedeemPopupStyles();
    const prev = document.getElementById("sh-redeem-popup");
    if (prev) prev.remove();

    try {
      if (window.BAWK && typeof window.BAWK.play === "function") window.BAWK.play("ui_popupopen");
    } catch (_) {}

    const cdn = getItemCdn();
    const ov = document.createElement("div");
    ov.id = "sh-redeem-popup";

    const card = document.createElement("div");
    card.className = "sh-rp-card";
    const head = document.createElement("div");
    head.className = "sh-rp-head";
    head.innerHTML = `<div class="sh-rp-title">ITEMS REDEEMED!</div><div class="sh-rp-sub">${items.length} item${items.length > 1 ? "s" : ""} previewed (visual only)</div>`;

    const grid = document.createElement("div");
    grid.className = "sh-rp-grid";
    for (const it of items) {
      const tile = document.createElement("div");
      tile.className = "sh-rp-item";
      const imgWrap = document.createElement("div");
      imgWrap.className = "sh-rp-img-wrap";
      const img = document.createElement("img");
      img.className = "sh-rp-img";
      img.alt = it.name || ("Item #" + it.id);
      img.src = `${cdn}/items/${it.id}.png`;
      img.onerror = () => {
        imgWrap.innerHTML = `<span style="font-size:12px;font-weight:800;color:#ffcf33;">#${it.id}</span>`;
      };
      imgWrap.appendChild(img);

      const nm = document.createElement("div");
      nm.className = "sh-rp-name";
      nm.textContent = it.name || ("Item #" + it.id);

      const meta = document.createElement("div");
      meta.className = "sh-rp-meta";
      meta.textContent = `${it.item_type_name || "Item"} · #${it.id}`;

      tile.append(imgWrap, nm, meta);
      grid.appendChild(tile);
    }

    const foot = document.createElement("div");
    foot.className = "sh-rp-foot";
    const okBtn = document.createElement("button");
    okBtn.type = "button";
    okBtn.className = "sh-rp-ok";
    okBtn.textContent = "OK";
    foot.appendChild(okBtn);

    card.append(head, grid, foot);
    ov.appendChild(card);
    document.body.appendChild(ov);

    const close = () => {
      document.removeEventListener("keydown", onKey, true);
      if (ov.isConnected) ov.remove();
    };
    const onKey = (e) => {
      if (e.key === "Escape" || e.code === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    };
    okBtn.onclick = close;
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    document.addEventListener("keydown", onKey, true);
  }

  function triggerPopupByIds(ids) {
    const cat = window.extern && window.extern.catalog;
    const vue = window.vueApp;
    const items = [];
    for (const raw of ids) {
      const id = Number(raw);
      if (!Number.isFinite(id) || id <= 0) continue;
      let item = null;
      if (cat && typeof cat.findItemById === "function") {
        try { item = cat.findItemById(id); } catch (_) {}
      }
      if (!item) {
        item = {
          id,
          name: RARE_NAME_MAP.get(id) || ("Item #" + id),
          item_type_name: "Item"
        };
      }
      items.push(item);
    }
    if (!items.length) {
      if (window.__shToast) window.__shToast("No valid numeric item IDs provided.", { type: "err" });
      return 0;
    }

    // Close the Right-Shift Solas GUI first so the reward popup is immediately visible on top
    if (typeof window.__shCloseGui === "function") {
      try { window.__shCloseGui(); } catch (_) {}
    }

    let nativeAttempted = false;
    try {
      if (vue && typeof vue.showGiveStuffPopup === "function") {
        vue.showGiveStuffPopup("p_give_stuff_title", null, items);
        nativeAttempted = true;
      } else if (window.extern && typeof window.extern.showGiveStuffPopup === "function") {
        window.extern.showGiveStuffPopup("p_give_stuff_title", null, items);
        nativeAttempted = true;
      }
    } catch (_) {}

    if (!nativeAttempted || !isNativePopupVisible()) {
      // Wait briefly for Vue to mount #giveStuffPopup if native was called; otherwise open guaranteed popup right away
      if (nativeAttempted) {
        setTimeout(() => {
          if (!isNativePopupVisible()) showFallbackRedeemPopup(items);
        }, 120);
      } else {
        showFallbackRedeemPopup(items);
      }
    }

    if (window.__shToast) window.__shToast(`Showing popup for ${items.length} item${items.length > 1 ? "s" : ""}!`, { type: "ok" });
    return items.length;
  }

  window.__shTriggerItemPopup = triggerPopupByIds;
  window.__shShowFallbackRedeemPopup = showFallbackRedeemPopup;

  function pickRandomCatalogId() {
    const cat = window.extern && window.extern.catalog;
    if (cat) {
      const pool = cat.items || cat.allItems;
      if (Array.isArray(pool) && pool.length) {
        const picked = pool[Math.floor(Math.random() * pool.length)];
        if (picked && picked.id) return picked.id;
      }
      if (typeof cat.findItemById === "function") {
        for (let t = 0; t < 25; t++) {
          const id = Math.floor(Math.random() * 5001) + 1000;
          if (cat.findItemById(id)) return id;
        }
      }
    }
    return Math.floor(Math.random() * 5001) + 1000;
  }

  // ---------------------------------------------------------------------------
  // 1. Item Popup Redeemer (Visual / Prank Only — Safe & Legit)
  // ---------------------------------------------------------------------------
  R.registerMod({
    id: "troll-redeemer",
    section: "fun",
    name: "Item Popup Redeemer",
    description: "Triggers genuine visual item-unlock popups for any ID, multi-ID list, or rare preset pack.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="font-size:11px;color:#93a9c4;margin-bottom:8px;">Visual-only in-game reward popup (great for clips & previews). Does not unlock items on server.</div>
        <div style="display:flex;gap:6px;margin-bottom:6px;">
          <input id="sh-tr-single" class="sh-input" placeholder="Single numeric ID (e.g. 3112)" inputmode="numeric" style="flex:1;">
          <button type="button" class="sh-btn sh-btn-sm" id="sh-tr-rand">Random</button>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-tr-show1">Show</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="sh-tr-multi" class="sh-input" placeholder="Multiple IDs (comma separated: 3112,3412,3612)" style="flex:1;">
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-tr-showm">Show Pack</button>
        </div>
        <div style="font-size:11px;font-weight:800;color:#ffb31a;margin-bottom:5px;text-transform:uppercase;">1-Click Rare Preset Sets</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" id="sh-tr-packs"></div>
        <div style="display:flex;gap:6px;align-items:center;">
          <select id="sh-tr-rare" class="sh-input" style="flex:1;">
            ${RARE_STAMPS_AND_HATS.map(([id, label]) => `<option value="${id}">${id} — ${label}</option>`).join("")}
          </select>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-tr-rare-go">Preview Stamp/Hat</button>
        </div>
      `;
      container.appendChild(wrap);

      const sInp = wrap.querySelector("#sh-tr-single");
      const mInp = wrap.querySelector("#sh-tr-multi");
      sInp.addEventListener("input", () => { sInp.value = sInp.value.replace(/\D+/g, ""); });
      mInp.addEventListener("input", () => { mInp.value = mInp.value.replace(/[^0-9,\s]/g, ""); });

      wrap.querySelector("#sh-tr-rand").onclick = () => {
        sInp.value = String(pickRandomCatalogId());
      };
      wrap.querySelector("#sh-tr-show1").onclick = () => {
        if (sInp.value) triggerPopupByIds([Number(sInp.value)]);
      };
      wrap.querySelector("#sh-tr-showm").onclick = () => {
        const ids = mInp.value.split(",").map((v) => Number(v.trim())).filter(Boolean);
        if (ids.length) triggerPopupByIds(ids);
      };
      const packsBox = wrap.querySelector("#sh-tr-packs");
      PRESET_PACKS.forEach((p) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-sm";
        b.textContent = p.name;
        b.onclick = () => triggerPopupByIds(p.ids);
        packsBox.appendChild(b);
      });
      wrap.querySelector("#sh-tr-rare-go").onclick = () => {
        triggerPopupByIds([Number(wrap.querySelector("#sh-tr-rare").value)]);
      };
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Comic Book Kill Popups & Confetti
  // ---------------------------------------------------------------------------
  const CALLOUTS = ["CRACK!", "YOLKED!", "SCRAMBLED!", "POACHED!", "OMELETTE!", "SHELL SHOCKED!", "SUNNY SIDE!"];
  let comicLayer = null;

  function spawnComicPopup(text) {
    if (!document.body) return;
    if (!comicLayer || !comicLayer.isConnected) {
      comicLayer = document.createElement("div");
      comicLayer.id = "sh-comic-layer";
      comicLayer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483003;overflow:hidden;";
      document.body.appendChild(comicLayer);
    }
    const el = document.createElement("div");
    const angle = (Math.random() * 18 - 9).toFixed(1);
    const x = 44 + Math.random() * 12;
    const y = 30 + Math.random() * 12;
    el.textContent = text;
    el.style.cssText = `
      position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%) rotate(${angle}deg) scale(0.5);
      font-family:'Sigmar One','Impact',sans-serif;font-size:34px;color:#ffcf25;
      -webkit-text-stroke:2px #111;text-shadow:4px 4px 0 #e11d48;opacity:0;
      transition:transform 0.22s cubic-bezier(.18,.89,.32,1.28),opacity 0.45s ease;
    `;
    comicLayer.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = `translate(-50%,-78%) rotate(${angle}deg) scale(1.06)`;
    });
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = `translate(-50%,-115%) rotate(${angle}deg) scale(0.9)`;
      setTimeout(() => el.remove(), 480);
    }, 680);
  }

  window.__shOnKillEvent((killer) => {
    const mod = R.getMod("comic-kill-popups");
    if (!mod || !mod.enabled || !killer) return;
    const myName = window.__shState.myName || "";
    if (killer.isMe || (myName && killer.name === myName)) {
      spawnComicPopup(CALLOUTS[Math.floor(Math.random() * CALLOUTS.length)]);
    }
  });

  R.registerMod({
    id: "comic-kill-popups",
    section: "fun",
    name: "Comic Kill Popups",
    description: "Pops arcade comic callouts (CRACK! YOLKED! SCRAMBLED!) whenever you score a kill.",
    defaultEnabled: false,
    defaultBind: ""
  });

  // ---------------------------------------------------------------------------
  // 3. Valorant Kill Sounds & Banners (Fun Tab Option)
  // ---------------------------------------------------------------------------
  (function initValorantKillSounds() {
    if (window.ssKillSounds) return;

    const VERSION = "1.2.9";
    const STORE = "ssKillSounds";
    const MAX_KILL = 5;
    const PACKS = [
      { id: "classic", name: "Classic" },
      { id: "crystal", name: "Crystal" },
      { id: "synth", name: "Synth" },
      { id: "blade", name: "Blade" },
      { id: "bubble", name: "Bubble" },
      { id: "default", name: "Valorant Default", valorant: true, glow: "#47ffbd" },
      { id: "reaver", name: "Reaver", valorant: true, glow: "#b856f5" },
      { id: "prelude", name: "Prelude to Chaos", valorant: true, glow: "#c42bc0" },
      { id: "primordium", name: "Primordium", valorant: true, glow: "#f78e74" },
      { id: "sovereign", name: "Sovereign", valorant: true, glow: "#86f7ff" },
      { id: "kuronami", name: "Kuronami", valorant: true, glow: "#61abd5" },
      { id: "evori", name: "Evori Dreamwings", valorant: true, glow: "#9b7cff" },
      { id: "champions2021", name: "Champions 2021", valorant: true, glow: "#c4b071" },
      { id: "gaia", name: "Gaia's Vengeance", valorant: true, glow: "#49c8f4" },
      { id: "recon", name: "Recon", valorant: true, glow: "#00fbc8" },
      { id: "blackthorn", name: "Blackthorn", valorant: true, glow: "#e7031c" },
      { id: "cyrax", name: "CYRAX", valorant: true, glow: "#f4f7fb" },
      { id: "singularity", name: "Singularity", valorant: true, glow: "#f1b18c" },
      { id: "prime2", name: "Prime//2.0", valorant: true, glow: "#9098f1" },
      { id: "sentinels", name: "Sentinels of Light", valorant: true, glow: "#e6e1a5" }
    ];
    const VALORANT = new Set(PACKS.filter((p) => p.valorant).map((p) => p.id));
    const CUSTOM = "custom";
    const OFF = "off";
    const EGG = "egg";
    const EGG_GLOW = "#47f5b4";
    const DEFAULTS = Object.freeze({ pack: "classic", volume: 0.8, banner: true });
    const warn = (...a) => console.warn("[Solas Kill Sounds]", ...a);

    const isPack = (p) => p === CUSTOM || p === OFF || PACKS.some((x) => x.id === p);
    function clean(s) {
      const ok = !!s && typeof s === "object";
      return {
        pack: ok && isPack(s.pack) ? s.pack : DEFAULTS.pack,
        volume: ok && Number.isFinite(s.volume) ? Math.min(1, Math.max(0, s.volume)) : DEFAULTS.volume,
        banner: !(ok && (s.banner === false || s.banner === OFF))
      };
    }

    let saved;
    try { saved = clean(JSON.parse(localStorage.getItem(STORE))); } catch (_) { saved = clean(null); }

    let solasSyncFn = null;
    function save(s) {
      saved = clean(s);
      try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch (_) {}
      if (solasSyncFn) solasSyncFn();
      if (running) getReady();
    }

    // ---- Web Audio procedural pack synthesis ----
    const SR = 48000;
    const semi = (n) => Math.pow(2, n / 12);
    const STEPS = [0, 2, 4, 7, 12];

    function seeded(seed) {
      let a = seed | 0;
      return () => {
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    class Studio {
      constructor(seconds, seed) {
        const c = (this.c = new OfflineAudioContext(2, Math.ceil(seconds * SR), SR));
        this.rand = seeded(seed);
        this.end = c.createBiquadFilter();
        this.end.type = "highpass";
        this.end.frequency.value = 30;
        this.end.connect(c.destination);
        this.bus = c.createGain();
        this.bus.connect(this.end);
      }
      reverb(seconds, wet, damp = 0.8) {
        const c = this.c, n = Math.ceil(seconds * SR), pre = Math.round(0.012 * SR), ir = c.createBuffer(2, n + pre, SR);
        for (let ch = 0; ch < 2; ch++) {
          const d = ir.getChannelData(ch);
          let y = 0;
          for (let i = 0; i < n; i++) {
            const t = i / n;
            y += (1 - damp * t) * (this.rand() * 2 - 1 - y);
            d[pre + i] = y * Math.exp(-6.9 * t);
          }
        }
        const conv = c.createConvolver(), g = c.createGain();
        conv.buffer = ir;
        g.gain.value = wet;
        this.bus.connect(conv); conv.connect(g); g.connect(this.end);
      }
      echo(time, feedback, wet, tone = 2600) {
        const c = this.c;
        const [l, r] = [-0.7, 0.7].map((pan) => {
          const d = c.createDelay(1), f = c.createBiquadFilter(), fb = c.createGain(), g = c.createGain(), p = c.createStereoPanner();
          d.delayTime.value = time;
          f.type = "lowpass"; f.frequency.value = tone;
          fb.gain.value = feedback; g.gain.value = wet; p.pan.value = pan;
          d.connect(f); f.connect(fb); f.connect(g); g.connect(p); p.connect(this.end);
          return { d, fb };
        });
        this.bus.connect(l.d);
        l.fb.connect(r.d);
        r.fb.connect(l.d);
      }
      env(param, t, peak, attack, decay) {
        param.setValueAtTime(0, t);
        param.linearRampToValueAtTime(peak, t + attack);
        param.setTargetAtTime(0, t + attack, decay / 6.9);
      }
      out(node, pan) {
        if (!pan) return node.connect(this.bus);
        const p = this.c.createStereoPanner();
        p.pan.value = pan;
        node.connect(p); p.connect(this.bus);
      }
      tone(t, freq, { amp = 0.2, attack = 0.002, decay = 0.5, type = "sine", detune = 0, pan = 0, from = 0, slide = 0.06 } = {}) {
        const c = this.c, o = c.createOscillator(), g = c.createGain();
        o.type = type;
        o.detune.value = detune;
        if (from) {
          o.frequency.setValueAtTime(freq * from, t);
          o.frequency.exponentialRampToValueAtTime(freq, t + slide);
        } else o.frequency.value = freq;
        this.env(g.gain, t, amp, attack, decay);
        o.connect(g); this.out(g, pan);
        o.start(t); o.stop(t + attack + decay + 0.05);
      }
      strike(t, freq, partials, { amp = 0.2, decay = 0.8, pan = 0, shimmer = 0 } = {}) {
        for (const [r, a, d] of partials) {
          const at = r === 1 ? t : t + this.rand() / (freq * r);
          if (!shimmer) { this.tone(at, freq * r, { amp: amp * a, decay: decay * d, pan }); continue; }
          this.tone(at, freq * r, { amp: (amp * a) / 2, decay: decay * d, detune: -shimmer, pan: pan - 0.25 });
          this.tone(at, freq * r, { amp: (amp * a) / 2, decay: decay * d, detune: shimmer, pan: pan + 0.25 });
        }
      }
      noise(t, decay, { amp = 0.2, attack = 0.001, type = "bandpass", freq = 4000, to = 0, q = 0.8, pan = 0 } = {}) {
        const c = this.c, len = attack + decay + 0.05, n = Math.ceil(len * SR), b = c.createBuffer(1, n, SR), d = b.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = this.rand() * 2 - 1;
        const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        s.buffer = b;
        f.type = type; f.Q.value = q;
        f.frequency.setValueAtTime(freq, t);
        if (to) f.frequency.exponentialRampToValueAtTime(to, t + attack + decay * 0.5);
        this.env(g.gain, t, amp, attack, decay);
        s.connect(f); f.connect(g); this.out(g, pan);
        s.start(t); s.stop(t + len);
      }
      thump(t, { from = 150, to = 48, sweep = 0.07, amp = 0.5, decay = 0.2 } = {}) {
        const c = this.c, o = c.createOscillator(), g = c.createGain();
        o.frequency.setValueAtTime(from, t);
        o.frequency.exponentialRampToValueAtTime(to, t + sweep);
        this.env(g.gain, t, amp, 0.002, decay);
        o.connect(g); g.connect(this.end);
        o.start(t); o.stop(t + decay + 0.05);
      }
      fm(t, freq, { ratio = 3.5, index = 1, mellow = 0.3, amp = 0.2, decay = 1, pan = 0 } = {}) {
        const c = this.c, car = c.createOscillator(), mod = c.createOscillator(), depth = c.createGain(), g = c.createGain();
        car.frequency.value = freq;
        mod.frequency.value = freq * ratio;
        depth.gain.setValueAtTime(index * freq * ratio, t);
        depth.gain.setTargetAtTime(0, t, mellow / 3);
        mod.connect(depth); depth.connect(car.frequency);
        this.env(g.gain, t, amp, 0.002, decay);
        car.connect(g); this.out(g, pan);
        const end = t + decay + 0.06;
        car.start(t); mod.start(t); car.stop(end); mod.stop(end);
      }
      stab(t, freqs, { amp = 0.06, voices = 3, cents = 14, cutoff = 6000, to = 700, sweep = 0.3, q = 4, decay = 0.45 } = {}) {
        const c = this.c, f = c.createBiquadFilter(), g = c.createGain();
        f.type = "lowpass"; f.Q.value = q;
        f.frequency.setValueAtTime(cutoff, t);
        f.frequency.exponentialRampToValueAtTime(to, t + sweep);
        this.env(g.gain, t, amp, 0.008, decay);
        f.connect(g); g.connect(this.bus);
        for (const fr of freqs) {
          for (let v = 0; v < voices; v++) {
            const o = c.createOscillator(), p = c.createStereoPanner(), x = voices > 1 ? v / (voices - 1) - 0.5 : 0;
            o.type = "sawtooth";
            o.frequency.value = fr;
            o.detune.value = x * 2 * cents;
            p.pan.value = x * 1.2;
            o.connect(p); p.connect(f);
            o.start(t + this.rand() / fr); o.stop(t + decay + 0.06);
          }
        }
      }
    }

    const BAR = [[1, 1, 1], [2, 0.3, 0.55], [2.76, 0.42, 0.4], [4.07, 0.2, 0.28], [5.4, 0.12, 0.2]];
    const SWORD = [[1, 1, 1], [1.47, 0.7, 0.8], [2.09, 0.55, 0.6], [2.56, 0.4, 0.5], [3.39, 0.3, 0.35], [4.22, 0.2, 0.25]];

    const BUILD = {
      classic(kill) {
        const ace = kill === 5, f = 784 * semi(STEPS[kill - 1]);
        const s = new Studio(ace ? 2.6 : 2.0, 100 + kill);
        s.reverb(ace ? 1.6 : 1.2, ace ? 0.26 : 0.2);
        s.noise(0, 0.03, { amp: 0.22, type: "highpass", freq: 3500 });
        s.thump(0.004, { amp: 0.2, decay: 0.18 });
        s.strike(0, f, BAR, { amp: 0.3, decay: 0.8, shimmer: 2.5 });
        s.tone(0, f / 2, { amp: 0.1, type: "triangle", decay: 0.2 });
        if (ace) {
          s.noise(0, 0.25, { amp: 0.07, attack: 0.22, freq: 900, to: 7000, q: 1.2 });
          [16, 19, 24].forEach((n, i) => s.tone(0.08 + i * 0.07, 784 * semi(n), { amp: 0.07, decay: 0.5, pan: [-0.4, 0.4, 0][i] }));
        }
        return s;
      },
      crystal(kill) {
        const ace = kill === 5, s = new Studio(ace ? 3.0 : 2.4, 200 + kill);
        s.reverb(1.8, 0.3);
        s.noise(0, 0.02, { amp: 0.1, type: "highpass", freq: 6000 });
        const scale = [0, 2, 4, 7, 9];
        for (let i = 0; i < kill; i++) {
          const last = i === kill - 1, t = i * 0.055, f = 1047 * semi(scale[i]), pan = kill > 1 ? (i / (kill - 1) - 0.5) * 0.6 : 0;
          s.fm(t, f, { index: last ? 1.1 : 0.7, amp: last ? 0.22 : 0.12, decay: last ? 1.4 : 0.5, pan });
          s.tone(t, f * 2, { amp: last ? 0.05 : 0.025, decay: last ? 0.7 : 0.25, pan: -pan });
        }
        if (ace) [0, 4, 7, 12].forEach((n) => s.fm(0.29, 1047 * semi(n), { index: 0.5, amp: 0.07, decay: 1.6 }));
        return s;
      },
      synth(kill) {
        const ace = kill === 5, root = 220 * semi([0, 3, 5, 7, 12][kill - 1]);
        const s = new Studio(ace ? 2.6 : 2.0, 300 + kill);
        s.reverb(1.2, 0.12);
        s.echo(0.17, 0.3, 0.22);
        s.thump(0, { from: 170, to: 45, sweep: 0.06, amp: 0.1, decay: 0.22 });
        s.noise(0, 0.05, { amp: 0.1, type: "highpass", freq: 7000 });
        s.stab(0, ace ? [root, root * 1.5, root * 2, root * 3] : [root, root * 1.5, root * 2], { amp: ace ? 0.05 : 0.06, sweep: 0.6, decay: 0.6 });
        s.tone(0, root * 4, { amp: 0.07, type: "triangle", decay: ace ? 0.9 : 0.5 });
        if (ace) s.tone(0.12, root * 6, { amp: 0.04, type: "triangle", decay: 0.7, pan: 0.3 });
        return s;
      },
      blade(kill) {
        const cuts = kill === 5 ? 3 : kill === 4 ? 2 : 1, s = new Studio(kill === 5 ? 2.4 : 1.9, 400 + kill);
        s.reverb(1.1, 0.2);
        for (let i = 0; i < cuts; i++) {
          const t = i * 0.12, hit = t + 0.045, last = i === cuts - 1;
          const f = 1175 * semi(STEPS[kill - cuts + i]);
          const pan = cuts > 1 ? (i % 2 ? 0.3 : -0.3) : 0;
          s.noise(t, 0.08, { amp: 0.2, attack: 0.045, freq: 700, to: 7500, q: 1.4, pan: -pan });
          s.noise(hit, 0.015, { amp: 0.18, type: "highpass", freq: 5000, pan });
          s.strike(hit, f, SWORD, { amp: last ? 0.16 : 0.12, decay: 0.9, pan });
        }
        return s;
      },
      bubble(kill) {
        const ace = kill === 5, s = new Studio(ace ? 1.6 : 1.2, 500 + kill), n = ace ? 4 : 1;
        s.reverb(0.6, 0.12);
        for (let i = 0; i < n; i++) {
          const t = i * 0.065, f = 523 * semi(ace ? [0, 4, 7, 12][i] : STEPS[kill - 1]);
          s.tone(t, f, { amp: 0.3, decay: ace && i < n - 1 ? 0.1 : 0.18, from: 0.55 });
          s.tone(t, f * 2, { amp: 0.05, decay: 0.08, from: 0.55 });
          s.noise(t, 0.01, { amp: 0.08, freq: 2500, q: 2 });
        }
        return s;
      }
    };

    // ---- ITU-R BS.1770 loudness normalization & look-ahead limiter ----
    const TARGET = 0.237;
    const CREST = 3.98;

    function weighting(sr) {
      const K = Math.tan((Math.PI * 1681.97) / sr), Q = 0.7072, Vh = Math.pow(10, 4 / 20), Vb = Math.pow(Vh, 0.4997), a0 = 1 + K / Q + K * K;
      const w = (2 * Math.PI * 150) / sr, al = Math.sin(w) / Math.SQRT2, cw = Math.cos(w), h0 = 1 + al;
      return [
        [(Vh + (Vb * K) / Q + K * K) / a0, (2 * (K * K - Vh)) / a0, (Vh - (Vb * K) / Q + K * K) / a0, (2 * (K * K - 1)) / a0, (1 - K / Q + K * K) / a0],
        [(1 + cw) / 2 / h0, -(1 + cw) / h0, (1 + cw) / 2 / h0, (-2 * cw) / h0, (1 - al) / h0]
      ];
    }

    function rms(chans, from, to, sr) {
      const len = to - from, e = new Float64Array(len + 1), filters = weighting(sr);
      for (const x of chans) {
        let y = x.subarray(from, to);
        for (const [b0, b1, b2, a1, a2] of filters) {
          const z = new Float64Array(len);
          let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
          for (let i = 0; i < len; i++) {
            const v = b0 * y[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
            x2 = x1; x1 = y[i]; y2 = y1; y1 = v;
            z[i] = v;
          }
          y = z;
        }
        for (let i = 0; i < len; i++) e[i + 1] += (y[i] * y[i]) / chans.length;
      }
      for (let i = 1; i <= len; i++) e[i] += e[i - 1];
      const win = Math.max(1, Math.min(len, Math.round(0.1 * sr))), hop = Math.max(1, Math.round(0.005 * sr));
      let best = 0;
      for (let i = 0; i + win <= len; i += hop) best = Math.max(best, e[i + win] - e[i]);
      return Math.max(Math.sqrt(best / win), 1e-6);
    }

    function limiter(chans, from, len, gain, ceiling, sr) {
      const L = Math.max(1, Math.round(0.002 * sr)), r = new Float32Array(len + 2 * L).fill(1);
      for (let i = 0; i < len; i++) {
        let a = 0;
        for (const x of chans) { const v = Math.abs(x[from + i]); if (v > a) a = v; }
        if (a * gain > ceiling) r[L + i] = ceiling / (a * gain);
      }
      const m = new Float32Array(len + L), q = new Int32Array(len + 2 * L);
      let h = 0, t = 0;
      for (let i = 0; i < len + 2 * L; i++) {
        while (t > h && r[q[t - 1]] >= r[i]) t--;
        q[t++] = i;
        const j = i - L + 1;
        if (j >= 0 && j < len + L) { while (q[h] < j) h++; m[j] = r[q[h]]; }
      }
      const env = new Float32Array(len), up = 1 - Math.exp(-1 / (0.08 * sr));
      let sum = 0, g = 1;
      for (let j = 1; j <= L; j++) sum += m[j];
      for (let i = 0; i < len; i++) {
        if (i) sum += m[i + L] - m[i];
        const a = sum / L;
        g = i === 0 || a < g ? a : g + (a - g) * up;
        env[i] = g;
      }
      return env;
    }

    function master(buf, { trimStart = false, maxSeconds = 6, gain: fixed = 0 } = {}) {
      const sr = buf.sampleRate, n = buf.length, chans = [];
      for (let ch = 0; ch < buf.numberOfChannels; ch++) chans.push(buf.getChannelData(ch));
      let peak = 0;
      for (const x of chans) for (let i = 0; i < n; i++) { const a = Math.abs(x[i]); if (a > peak) peak = a; }
      if (!Number.isFinite(peak) || peak < 1e-4) return null;
      let from = 0;
      if (trimStart) {
        const th = peak * 0.02;
        while (from < n && !chans.some((x) => Math.abs(x[from]) > th)) from++;
        from = Math.max(0, from - Math.round(0.004 * sr));
      }
      let to = n;
      while (to > from && !chans.some((x) => Math.abs(x[to - 1]) > peak * 0.001)) to--;
      const capped = to - from > maxSeconds * sr;
      if (capped) to = from + Math.round(maxSeconds * sr);
      const len = to - from;
      if (len < 64) return null;
      const out = new AudioBuffer({ length: len, numberOfChannels: chans.length, sampleRate: sr });
      const ys = chans.map((x, ch) => out.getChannelData(ch));
      const fadeIn = from ? Math.round(0.002 * sr) : 0, fadeOut = Math.min(len >> 1, Math.round((capped ? 0.06 : 0.01) * sr));
      const target = TARGET, ceiling = TARGET * CREST;
      let gain = fixed || Math.min(100, target / rms(chans, from, to, sr));
      for (let pass = 0; ; pass++) {
        const env = limiter(chans, from, len, gain, ceiling, sr);
        chans.forEach((x, ch) => {
          const y = ys[ch];
          for (let i = 0; i < len; i++) {
            let g = gain * env[i];
            if (i < fadeIn) g *= i / fadeIn;
            if (i >= len - fadeOut) g *= (len - i) / fadeOut;
            y[i] = x[from + i] * g;
          }
        });
        if (pass === 3 || fixed) break;
        const now = rms(ys, 0, len, sr);
        if (Math.abs(now / target - 1) < 0.03) break;
        gain = Math.min(100, (gain * target) / now);
      }
      return out;
    }

    async function renderKill(pack, kill) {
      if (typeof OfflineAudioContext === "undefined") return null;
      if (VALORANT.has(pack)) return (await loadValorant(pack))[kill - 1] || null;
      if (!BUILD[pack]) throw new Error("No pack called " + pack);
      const buf = master(await BUILD[pack](kill).c.startRendering());
      if (!buf) throw new Error(`${pack} ${kill} came out silent`);
      return buf;
    }

    // ---- Remote Valorant skin packs (immutable commit, CacheStorage-backed) ----
    const FILES = "https://raw.githubusercontent.com/Virojet/Shell-Shockers-Valorant-Kill-Sounds/7e7305c5fd296117c14f49ec9c1941ae3b1b84e8/valorant";
    const MIRROR = FILES.replace("https://raw.githubusercontent.com/", "https://cdn.jsdelivr.net/gh/").replace(/\/([a-f0-9]{40})\//, "@$1/");
    const FETCH_TIMEOUT = 8000;
    const KEEP = "ss-kill-sounds";
    let kept = null;

    function keep() {
      if (typeof caches === "undefined") return Promise.resolve(null);
      kept = kept || (async () => {
        const store = await caches.open(KEEP);
        for (const req of await store.keys()) if (!req.url.startsWith(FILES + "/")) store.delete(req);
        return store;
      })().catch(() => null);
      return kept;
    }

    async function download(pack, kill, type, decode) {
      const rel = `${pack}/${kill}.${type}`, url = `${FILES}/${rel}`, store = await keep();
      const mime = type === "mp3" ? "audio/mpeg" : "image/png";
      const old = store && (await store.match(url).catch(() => null));
      if (old) {
        try { return await decode(await old.arrayBuffer()); } catch (err) {
          if (err && err.message === "stopped") throw err;
          await store.delete(url).catch(() => {});
        }
      }
      const errors = [];
      for (const host of [FILES, MIRROR]) {
        const controller = typeof AbortController === "function" ? new AbortController() : null;
        const timerId = controller ? setTimeout(() => controller.abort(), FETCH_TIMEOUT) : 0;
        try {
          const res = await fetch(`${host}/${rel}`, controller ? { signal: controller.signal } : undefined);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.arrayBuffer();
          const out = await decode(data);
          if (store && typeof Response === "function") {
            store.put(url, new Response(data, { headers: { "Content-Type": mime } })).catch(() => {});
          }
          return out;
        } catch (err) {
          if (err && err.message === "stopped") throw err;
          errors.push(`${host === FILES ? "GitHub" : "backup"}: ${err && err.name === "AbortError" ? "request timed out" : (err && err.message) || err}`);
        } finally { if (timerId) clearTimeout(timerId); }
      }
      throw new Error(`Couldn't download ${pack} ${kill}.${type}. ${errors.join("; ")}`);
    }

    async function loadValorant(pack) {
      if (typeof OfflineAudioContext === "undefined") return [];
      const c = new OfflineAudioContext(2, 1, SR);
      const bufs = await Promise.all(
        Array.from({ length: MAX_KILL }, (_, i) => download(pack, i + 1, "mp3", (data) => c.decodeAudioData(data.slice(0))))
      );
      const chans = (b) => Array.from({ length: b.numberOfChannels }, (_, ch) => b.getChannelData(ch));
      const logs = bufs.slice(0, -1).map((b) => Math.log(rms(chans(b), 0, b.length, b.sampleRate)));
      const gain = TARGET / Math.exp(logs.reduce((a, b) => a + b) / logs.length);
      return bufs.map((b, i) => {
        const out = master(b, { gain, maxSeconds: 12 });
        if (!out) throw new Error(`${pack} ${i + 1} came out silent`);
        return out;
      });
    }

    // ---- Custom files in IndexedDB ----
    const MAX_FILES = 5, MAX_BYTES = 4 * 1024 * 1024;
    function idb(mode, fn) {
      if (typeof indexedDB === "undefined") return Promise.reject(new Error("IndexedDB unavailable"));
      return new Promise((resolve, reject) => {
        let req;
        try { req = indexedDB.open("ss-kill-sounds", 1); } catch (e) { return reject(e); }
        req.onupgradeneeded = () => req.result.createObjectStore("files");
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const db = req.result;
          try {
            const tx = db.transaction("files", mode), r = fn(tx.objectStore("files"));
            tx.oncomplete = () => { db.close(); resolve(r && r.result); };
            tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
          } catch (e) { db.close(); reject(e); }
        };
      });
    }
    const readFiles = () => (typeof indexedDB === "undefined" ? Promise.resolve([]) : idb("readonly", (st) => st.get("files")).then((v) => (Array.isArray(v) ? v : [])));
    const readNames = () => (typeof indexedDB === "undefined" ? Promise.resolve([]) : idb("readonly", (st) => st.get("names")).then((v) => (Array.isArray(v) ? v : [])));
    const writeFiles = (list) => idb("readwrite", (st) => { st.put(list, "files"); return st.put(list.map((f) => f.name), "names"); });

    async function decodeAll(list) {
      if (typeof OfflineAudioContext === "undefined") return [];
      const c = new OfflineAudioContext(2, 1, SR), out = [];
      const fail = (note, message, cause) => Object.assign(new Error(message), { note, cause });
      for (const f of list) {
        let buf;
        try { buf = master(await c.decodeAudioData(f.data.slice(0)), { trimStart: true }); }
        catch (err) { throw fail("Can't play " + f.name, `Can't play ${f.name}. MP3, OGG and WAV files work.`, err); }
        if (!buf) throw fail("No sound in " + f.name, `There's no sound in ${f.name}.`);
        out.push(buf);
      }
      return out;
    }
    const byName = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" });

    // ---- Clips cache (bounded to 2 packs in memory) ----
    const cache = new Map();
    function clips(pack) {
      let p = cache.get(pack);
      if (p) return p;
      if (typeof OfflineAudioContext === "undefined") return Promise.resolve([]);
      p = pack === CUSTOM ? readFiles().then(decodeAll) : VALORANT.has(pack) ? loadValorant(pack) : (async () => {
        const list = [];
        for (let k = 1; k <= MAX_KILL; k++) list.push(await renderKill(pack, k));
        return list;
      })();
      cache.set(pack, p);
      p.then(warm, () => { if (cache.get(pack) === p) cache.delete(pack); });
      for (const k of [...cache.keys()]) if (cache.size > 2 && k !== pack && k !== saved.pack) cache.delete(k);
      return p;
    }
    const clipFor = (list, kill) => (Array.isArray(list) && list.length ? list[Math.min(kill, list.length) - 1] : null);

    // ---- Audio playback routed cleanly through BAWK output ----
    const OUT = 1.1;
    const MAX_PEAK = 0.89;
    const GAP = 0.12;
    const MAX_VOICES = 4;
    const LONG = 4;
    const voices = new Set();
    let own = null, lastAt = 0, lastCtx = null;

    function output() {
      const B = window.BAWK, ctx = B && B.audioCtx, node = B && B.gainNode;
      if (ctx && node && ctx.state !== "closed") return node.gain.value > 0 ? { ctx, node } : null;
      if (typeof AudioContext === "undefined") return null;
      if (!own || own.ctx.state === "closed") {
        const c = new AudioContext(), n = c.createGain();
        n.gain.value = 0.6;
        n.connect(c.destination);
        own = { ctx: c, node: n };
      }
      return own;
    }

    const RESUME_STALE_MS = 600;
    async function play(buf, volume) {
      const out = buf && volume > 0 && output();
      if (!out) return 0;
      const { ctx, node } = out;
      if (ctx.state === "suspended" || ctx.state === "interrupted") {
        const queuedAt = performance.now();
        if (ctx === (window.BAWK && window.BAWK.audioCtx)) {
          try { if (typeof window.BAWK.resume === "function") window.BAWK.resume(); } catch (_) {}
        }
        try { await ctx.resume(); } catch (_) { return null; }
        if (!running || ctx.state !== "running" || performance.now() - queuedAt > RESUME_STALE_MS) return null;
      } else if (ctx.state !== "running") {
        return null;
      }
      const src = ctx.createBufferSource(), g = ctx.createGain(), now = ctx.currentTime;
      src.buffer = buf;
      g.gain.value = Math.min(volume * OUT, MAX_PEAK / (TARGET * CREST * node.gain.value));
      src.connect(g); g.connect(node);
      const at = lastCtx === ctx ? Math.min(Math.max(now, lastAt + GAP), now + 0.5) : now;
      src.start(at);
      lastAt = at; lastCtx = ctx;
      for (const old of voices) if (old.long) fade(old, at, 0.06);
      const v = { src, g, ctx, long: buf.duration > LONG };
      voices.add(v);
      src.onended = () => { voices.delete(v); try { g.disconnect(); } catch (_) {} };
      if (voices.size > MAX_VOICES) fade(voices.values().next().value);
      return untilHeard(ctx, at);
    }

    function untilHeard(ctx, at) {
      const wait = at - ctx.currentTime;
      try {
        const { contextTime, performanceTime } = ctx.getOutputTimestamp();
        const heard = (performanceTime + (at - contextTime) * 1000 - performance.now()) / 1000;
        if (performanceTime > 0 && heard >= wait && heard < wait + 1) return heard;
      } catch (_) {}
      return wait + (ctx.baseLatency || 0) + (ctx.outputLatency || 0);
    }

    function fade(v, at = 0, time = 0.008) {
      voices.delete(v);
      try {
        const t = Math.max(at, v.ctx.currentTime);
        v.g.gain.cancelScheduledValues(t);
        v.g.gain.setTargetAtTime(0, t, time);
        v.src.stop(t + 7 * time);
      } catch (_) {}
    }
    const quiet = () => [...voices].forEach((v) => fade(v));

    // ---- Beat-synced kill banner ----
    const BANNER = "ss-kill-banner";
    const bannerFor = (s) => (!s.banner ? null : VALORANT.has(s.pack) ? s.pack : EGG);
    const arts = new Map();
    const artUrls = new Set();

    function revokeArtUrls() {
      for (const url of artUrls) {
        try { URL.revokeObjectURL(url); } catch (_) {}
      }
      artUrls.clear();
      arts.clear();
    }

    function art(look) {
      let p = arts.get(look);
      if (p) return p;
      if (typeof Image === "undefined") return Promise.resolve([]);
      const created = [];
      p = Promise.all(Array.from({ length: MAX_KILL }, async (_, i) => {
        const img = new Image();
        img.alt = "";
        img.draggable = false;
        img.style.cssText = "display: block; width: 100%; height: 100%;";
        if (look === EGG) {
          img.src = egg(i + 1);
          if (typeof img.decode === "function") await img.decode();
        } else {
          await download(look, i + 1, "png", async (data) => {
            if (!running) throw new Error("stopped");
            const blobUrl = URL.createObjectURL(new Blob([data], { type: "image/png" }));
            created.push(blobUrl);
            artUrls.add(blobUrl);
            img.src = blobUrl;
            try {
              if (typeof img.decode === "function") await img.decode();
            } catch (err) {
              if (artUrls.delete(blobUrl)) {
                try { URL.revokeObjectURL(blobUrl); } catch (_) {}
              }
              throw err;
            }
          });
        }
        if (!running) throw new Error("stopped");
        return img;
      }));
      arts.set(look, p);
      p.catch(() => {
        if (arts.get(look) === p) arts.delete(look);
        for (const url of created) {
          if (artUrls.delete(url)) {
            try { URL.revokeObjectURL(url); } catch (_) {}
          }
        }
      });
      return p;
    }

    function egg(kill) {
      const at = (r, a) => `${(150 + r * Math.cos(a)).toFixed(1)} ${(150 + r * Math.sin(a)).toFixed(1)}`;
      const arc = (r, a, b) => `M${at(r, a)}A${r} ${r} 0 0 1 ${at(r, b)}`;
      const turn = kill === 2 ? 0 : -Math.PI / 2;
      const marks = Array.from({ length: kill }, (_, i) => arc(76, turn + (i * 2 * Math.PI) / kill - 0.3, turn + (i * 2 * Math.PI) / kill + 0.3)).join("");
      const lines = arc(91, -2.2, -0.94) + arc(91, 0.94, 2.2) + "M150 42V54M150 246V258M46 141l9 9-9 9M55 141l9 9-9 9M254 141l-9 9 9 9M245 141l-9 9 9 9";
      const shell = "M150 106C169 106 183 138 183 160C183 181 168 194 150 194C132 194 117 181 117 160C117 138 131 106 150 106Z";
      const eyes = "M127 156L146 163L144 171L130 169ZM173 156L154 163L156 171L170 169Z";
      const glint = "M131 159L144 164L143 168L132 167ZM169 159L156 164L157 168L168 167Z";
      return "data:image/svg+xml," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">` +
        `<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/>` +
        `<feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` +
        `<clipPath id="left"><rect width="150" height="300"/></clipPath></defs>` +
        `<path d="${lines}" fill="none" stroke="#dfe6ea" stroke-opacity=".6" stroke-width="1.6"/>` +
        `<circle cx="150" cy="150" r="58" fill="#a9bac2" fill-opacity=".14"/>` +
        `<circle cx="150" cy="150" r="60" fill="none" stroke="#f4f4f4" stroke-width="5"/>` +
        `<path d="${marks}" fill="none" stroke="#47f5b4" stroke-width="9" stroke-linecap="round" filter="url(#glow)"/>` +
        `<path d="${shell}" fill="#d3d3d3"/><path d="${shell}" fill="#efefef" clip-path="url(#left)"/>` +
        `<path d="M120 146L130 139L139 147L149 136L158 147L168 138L180 144" fill="none" stroke="#8e8e8e" stroke-width="3"/>` +
        `<path d="${eyes}" fill="#5d6866" stroke="#5d6866" stroke-width="3" stroke-linejoin="round"/>` +
        `<path d="${glint}" fill="#7ff8d4" filter="url(#glow)"/></svg>`
      );
    }

    const shapes = new WeakMap();
    function shape(buf) {
      let s = shapes.get(buf);
      if (s) return s;
      const F = 0.02, W = Math.round(buf.sampleRate * F), chans = [], env = [];
      for (let ch = 0; ch < buf.numberOfChannels; ch++) chans.push(buf.getChannelData(ch));
      for (let i = 0; i + W <= buf.length; i += W) {
        let sum = 0;
        for (const x of chans) for (let j = i; j < i + W; j++) sum += x[j] * x[j];
        env.push(Math.sqrt(sum / (W * chans.length)));
      }
      const peak = Math.max(0, ...env);
      let end = env.length;
      while (end > 0 && env[end - 1] < peak * 0.1) end--;
      s = { ring: end * F, hits: hitsIn(buf) };
      shapes.set(buf, s);
      return s;
    }

    const FFT = 2048;
    let fftTables = null;
    function hitsIn(buf) {
      const N = FFT, half = N / 2;
      if (!fftTables) {
        const bits = Math.log2(N), rev = new Uint16Array(N), cos = new Float64Array(half), sin = new Float64Array(half), win = new Float64Array(N);
        for (let i = 0; i < N; i++) {
          let r = 0;
          for (let b = 0; b < bits; b++) r = (r << 1) | ((i >> b) & 1);
          rev[i] = r;
          win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N);
        }
        for (let i = 0; i < half; i++) { cos[i] = Math.cos((2 * Math.PI * i) / N); sin[i] = -Math.sin((2 * Math.PI * i) / N); }
        fftTables = { rev, cos, sin, win };
      }
      const { rev, cos, sin, win } = fftTables, hop = Math.round(buf.sampleRate * 0.01);
      const n = Math.min(Math.floor(buf.length / hop), 201), len = Math.min(buf.length, n * hop + half), x = new Float32Array(len);
      for (let ch = 0; ch < buf.numberOfChannels; ch++) {
        const c = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) x[i] += c[i] / buf.numberOfChannels;
      }
      const re = new Float64Array(N), im = new Float64Array(N), flux = new Float64Array(n), level = new Float64Array(n);
      let last = new Float64Array(half), mag = new Float64Array(half);
      for (let f = 0; f < n; f++) {
        const from = f * hop - half;
        for (let i = 0; i < N; i++) { const j = from + i; re[rev[i]] = j >= 0 && j < len ? x[j] * win[i] : 0; }
        im.fill(0);
        for (let size = 2; size <= N; size *= 2) {
          const h = size / 2, step = N / size;
          for (let i = 0; i < N; i += size) {
            for (let k = 0; k < h; k++) {
              const a = i + k, b = a + h, wr = cos[k * step], wi = sin[k * step];
              const tr = re[b] * wr - im[b] * wi, ti = re[b] * wi + im[b] * wr;
              re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
            }
          }
        }
        let rise = 0, e = 0;
        for (let k = 1; k < half; k++) {
          mag[k] = Math.log1p(100 * Math.sqrt(re[k] * re[k] + im[k] * im[k]));
          if (f && mag[k] > last[k]) rise += mag[k] - last[k];
        }
        for (let j = f * hop; j < Math.min(len, f * hop + hop); j++) e += x[j] * x[j];
        flux[f] = rise; level[f] = e / hop;
        [last, mag] = [mag, last];
      }
      let top = 0, loud = 0;
      for (let f = 0; f < n; f++) { top = Math.max(top, flux[f]); loud = Math.max(loud, level[f]); }
      const hits = [];
      for (let f = 1; f < n; f++) {
        let near = 0, sum = 0, count = 0, after = 0;
        for (let g = Math.max(0, f - 30); g <= Math.min(n - 1, f + 30); g++) {
          sum += flux[g]; count++;
          if (Math.abs(g - f) <= 5) near = Math.max(near, flux[g]);
        }
        if (flux[f] < near || flux[f] < 0.25 * top || flux[f] < (1.5 * sum) / count) continue;
        for (let g = f; g < Math.min(n, f + 4); g++) after = Math.max(after, level[g]);
        hits.push({ t: f / 100, s: (flux[f] / top) * Math.sqrt(after / loud) });
      }
      return hits;
    }

    const warmTimers = new Set();
    const warm = (list) => {
      if (!Array.isArray(list)) return;
      list.forEach((buf, i) => {
        if (!buf) return;
        const t = setTimeout(() => { warmTimers.delete(t); if (running) shape(buf); }, 200 * (i + 1));
        warmTimers.add(t);
      });
    };

    function fitFor(look, buf, kill) {
      const { ring, hits } = buf ? shape(buf) : { ring: 0, hits: [] };
      const time = Math.min(4.6, Math.max(2.2, ring + 0.9));
      return {
        time,
        hits: hits.filter((h) => h.t >= 0.12 && h.t <= time - 0.6 && h.s >= 0.15),
        ace: kill >= MAX_KILL,
        glow: (PACKS.find((p) => p.id === look) || {}).glow || EGG_GLOW
      };
    }

    const calm = () => { try { return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } };
    function frames({ time, hits, glow, ace }) {
      const at = (t) => Math.min(1, Math.max(0, t / time));
      const halo = (bright, blur, alpha) => `brightness(${bright}) drop-shadow(0 0 ${blur}vh ${glow}${alpha})`;
      if (calm()) {
        const still = { transform: "none", filter: halo(1, 0.6, "59") };
        return {
          box: [
            { offset: 0, opacity: 0, transform: "none" },
            { offset: at(0.25), opacity: 1, transform: "none" },
            { offset: at(time - 0.48), opacity: 1, transform: "none", easing: "ease-in" },
            { offset: 1, opacity: 0, transform: "none" }
          ],
          pic: [{ offset: 0, ...still }, { offset: 1, ...still }]
        };
      }
      const box = [
        { offset: 0, opacity: 0, transform: `scale(${ace ? 1.75 : 1.5})`, easing: "cubic-bezier(.2, .8, .3, 1)" },
        { offset: at(0.13), opacity: 1, transform: "scale(.95)" },
        { offset: at(0.31), opacity: 1, transform: "scale(1)" },
        { offset: at(time - 0.48), opacity: 1, transform: "scale(1)", easing: "ease-in" },
        { offset: 1, opacity: 0, transform: "scale(.96)" }
      ];
      const flash = [[0, ace ? 3 : 2.5, ace ? 2.8 : 2.2, 255], [0.13, 1.8, 1.6, 204], [0.31, 1, 0.6, 89]];
      const flashAt = (t) => {
        const j = flash.findIndex((p) => p[0] > t);
        if (j < 0) return flash[flash.length - 1];
        const p = flash[j - 1], q = flash[j];
        return p.map((v, m) => v + ((q[m] - v) * (t - p[0])) / (q[0] - p[0]));
      };
      const pic = [];
      for (let i = 0, n = Math.ceil(time * 100); i <= n; i++) {
        const t = Math.min(time, i / 100);
        let kick = 0;
        for (const h of hits) {
          const u = t - h.t;
          if (u >= 0) kick = Math.max(kick, Math.sqrt(Math.min(1, h.s / 0.6)) * (u < 0.035 ? Math.sin((u / 0.035) * Math.PI / 2) : Math.exp((0.035 - u) / 0.09)));
        }
        const [, bright, blur, alpha] = flashAt(t);
        pic.push({
          offset: t / time,
          transform: `scale(${(1 + 0.06 * kick).toFixed(4)})`,
          filter: halo(
            (bright + 0.6 * kick).toFixed(3),
            Math.max(blur, 0.6 + 1.2 * kick).toFixed(2),
            Math.round(Math.max(alpha, 89 + 141 * kick)).toString(16).padStart(2, "0")
          )
        });
      }
      const same = (a, b) => a.transform === b.transform && a.filter === b.filter;
      return { box, pic: pic.filter((f, i) => i === 0 || i === pic.length - 1 || !same(f, pic[i - 1]) || !same(f, pic[i + 1])) };
    }

    let bannerGen = 0;
    function showBanner(img, delay, fit) {
      if (!img) return;
      const gen = bannerGen, start = performance.now() + Math.max(0, delay) * 1000;
      setTimeout(() => {
        if (gen !== bannerGen || !running || !document.body) return;
        let box = document.getElementById(BANNER);
        if (!box) {
          box = document.createElement("div");
          box.id = BANNER;
          box.style.cssText = "position:fixed;left:50%;top:52vh;width:16vh;height:16vh;margin-left:-8vh;pointer-events:none;z-index:2147483000;opacity:0;";
          document.body.appendChild(box);
        }
        if (typeof box.replaceChildren === "function") box.replaceChildren(img);
        else { box.innerHTML = ""; box.appendChild(img); }
        if (typeof box.getAnimations === "function") box.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        if (typeof box.animate === "function" && typeof img.animate === "function") {
          const { box: moves, pic } = frames(fit), timing = { duration: fit.time * 1000 };
          for (const a of [box.animate(moves, timing), img.animate(pic, timing)]) {
            try { a.startTime = start; } catch (_) {}
          }
        }
      }, Math.max(0, delay * 1000));
    }

    function hideBanner() {
      bannerGen++;
      const b = typeof document !== "undefined" ? document.getElementById(BANNER) : null;
      if (b) b.remove();
    }

    let warned = false;
    const failed = (err) => { if (!warned) { warned = true; warn("Couldn't get the kill's sound or banner ready:", err); } return null; };
    function onKill(streak) {
      const kill = Math.min(MAX_KILL, Math.max(1, Math.floor(streak) || 1)), { pack, volume } = saved, look = bannerFor(saved);
      const sndP = pack !== OFF && volume > 0 ? clips(pack).then((list) => clipFor(list, kill), failed) : null;
      const banP = look ? art(look).then((list) => (Array.isArray(list) ? list[kill - 1] : null), failed) : null;
      Promise.all([sndP, banP]).then(async ([buf, img]) => {
        if (!running) return;
        const fit = img && bannerFor(saved) === look ? fitFor(look, buf, kill) : null;
        const delay = buf && saved.pack === pack ? await play(buf, saved.volume) : 0;
        if (!running) return;
        if (fit && delay !== null) showBanner(img, delay, fit);
      });
    }

    // ---- Kill hook on vueApp.shellIngameNotification ----
    const MARK = Symbol.for("ssKillSounds.hook");
    let hooked = null;
    function hook() {
      const app = window.vueApp, cur = app && app.shellIngameNotification;
      if (typeof cur !== "function") return false;
      if (cur[MARK]) {
        cur[MARK].live = true;
        hooked = { app, orig: cur[MARK].orig, wrap: cur };
        return true;
      }
      const state = { live: true, orig: cur };
      const wrap = function (item) {
        if (state.live && running && item && item.type === 0) {
          try { onKill(Number(item.streak) || 1); } catch (err) { warn(err); }
        }
        return cur.apply(this, arguments);
      };
      wrap[MARK] = state;
      try { app.shellIngameNotification = wrap; } catch (_) { return false; }
      if (app.shellIngameNotification !== wrap) return false;
      hooked = { app, orig: cur, wrap };
      return true;
    }

    function unhook() {
      if (!hooked) return;
      const { app, orig, wrap } = hooked;
      hooked = null;
      wrap[MARK].live = false;
      try { if (app.shellIngameNotification === wrap) app.shellIngameNotification = orig; } catch (_) {}
    }

    // ---- Optional in-game Settings -> Speaker Tab integration (#settings_misc) ----
    const CELL = "ss-kill-sounds";
    const WIDE = ":scope > #ss-gun-sounds, :scope > #ss-smoke-logo-cell";
    let ui = null, pending = null, testKill = 0, customNames = [];
    let pendingFiles = null, fileGen = 0;
    const names = () => (pendingFiles ? pendingFiles.names : customNames);

    const CHEVRON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'%3E%3Cpath d='M.9 2.5 4.5 6.5 8.1 2.5' fill='none' stroke='%23000' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;
    const CSS = `
#${CELL} { min-width: 0; }
#settings_misc.settings-columns > .f_col:has(> #ss-kill-sounds, > #ss-smoke-logo-cell) { grid-row: span 2; }
#settings_misc.settings-columns:has(> .f_col > #ss-kill-sounds, > .f_col > #ss-smoke-logo-cell) { grid-template-rows: auto 1fr; }
#settings_misc.settings-tab-hidden #${CELL} { display: none; }
#${CELL} .f_row { align-items: center; }
#${CELL} select, #${CELL} input[type=range] { min-width: 0; }
#${CELL} select { flex: 1 1 auto; }
#${CELL} .ss_button, #${CELL} label { flex: none; }
#${CELL} .ss_button:disabled { opacity: .5; cursor: default; }
#${CELL} .ssks-note { margin: 0 0 var(--ss-space-md) var(--ss-space-sm); font-weight: 700; font-size: .8em; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#${CELL} .ssks-note.ssks-error { color: var(--ss-red, #d15354) !important; }
#${CELL} optgroup { background: var(--ssks-bg); color: var(--ssks-accent); }
#${CELL} optgroup > option { color: var(--ssks-fg); }
@supports (appearance: base-select) {
  #${CELL} select, #${CELL} select::picker(select) { appearance: base-select; }
  #${CELL} select { align-items: center; padding-inline: calc(var(--ss-space-sm) + 4px) 0; }
  #${CELL} selectedcontent { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #${CELL} select::picker-icon { content: ""; flex: none; width: 9px; height: 9px; margin-inline: .3em 3px; background: currentColor; mask: ${CHEVRON} center / contain no-repeat; }
  #${CELL} select::picker(select) { margin-block: .2em; padding-block: .3em; max-block-size: min(18em, 45vh); font-size: .85em; border: var(--ss-common-border-width) solid var(--ssks-accent); border-radius: var(--ss-space-sm); background: var(--ssks-bg); color: var(--ssks-fg); box-shadow: .15em .15em .4em rgb(0 0 0 / .6); scrollbar-width: thin; scrollbar-color: var(--ssks-accent) transparent; }
  #${CELL} optgroup, #${CELL} option { font-size: inherit; }
  #${CELL} option { padding-block: .15em; line-height: 1.25; font-weight: 400; }
  #${CELL} option:hover { background: none; }
  #${CELL} option:focus { background: var(--ssks-accent); color: var(--ssks-bg); outline: none; }
  #${CELL} option::checkmark { color: var(--ssks-accent); }
  #${CELL} option:focus::checkmark { color: inherit; }
  #${CELL} hr { inline-size: auto; margin: .3em .5em; border: 0; border-block-start: 1px solid var(--ssks-accent); opacity: .45; }
}`;

    function el(tag, cls, text) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }

    function injectUI() {
      try {
        const misc = document.getElementById("settings_misc");
        if (!misc) return;
        const grid = misc.classList && misc.classList.contains("settings-columns") ? misc : misc.querySelector(".display-grid");
        if (!grid || typeof Option === "undefined") return;
        if (ui) removeUI();
        const cell = el("div", "f_col");
        cell.id = CELL;
        const group = (label, list) => {
          const g = el("optgroup");
          g.label = label;
          for (const p of list) g.append(new Option(p.name, p.id));
          return g;
        };
        const select = el("select", "ss_select ss_marginright_sm");
        select.setAttribute("aria-label", "Kill sound pack");
        const face = el("button");
        face.type = "button";
        face.append(el("selectedcontent"));
        select.append(face, group("Sound packs", PACKS.filter((p) => !p.valorant)), group("Valorant", PACKS.filter((p) => p.valorant)), el("hr"), new Option("Your own sounds", CUSTOM), new Option("Off", OFF));
        const test = el("button", "ss_button btn_blue bevel_blue btn_sm", "Test");
        test.type = "button";
        test.title = "Plays kill 1, then 2, and so on up to 5, with its banner.";
        const banner = el("input");
        banner.type = "checkbox";
        const bannerLabel = el("label", "ss_checkbox label", "Kill Banner ");
        bannerLabel.title = "A banner for each kill pops up with its sound: the Valorant pack's own, or a cracked egg with the other packs.";
        bannerLabel.append(banner, el("span", "checkmark"));
        const bannerRow = el("div", "nowrap");
        bannerRow.append(bannerLabel);
        const range = el("input", "ss_slider");
        Object.assign(range, { type: "range", min: "0", max: "1", step: "0.01" });
        range.id = CELL + "-volume";
        range.setAttribute("aria-label", "Kill sound volume");
        const value = el("label", "ss_slider label text_blue4");
        value.htmlFor = range.id;
        const files = el("div", "f_row");
        const choose = el("button", "ss_button btn_blue bevel_blue btn_sm", "Choose files");
        choose.type = "button";
        choose.title = "Pick 1 to 5 sound files (MP3, OGG or WAV, up to 4 MB each). In name order they play for kills 1 to 5, and the last one repeats after that.";
        const note = el("span", "ssks-note text_blue4");
        const input = el("input");
        Object.assign(input, { type: "file", accept: "audio/*,.mp3,.ogg,.wav,.m4a,.webm", multiple: true, hidden: true });
        const row = (...kids) => { const r = el("div", "f_row"); r.append(...kids); return r; };
        files.append(choose, note, input);
        cell.append(el("h3", "margin-bottom-none h-short", "Kill Sounds"), row(select, test), row(range, value), files, bannerRow);

        const language = grid.matches && grid.matches(".settings-columns") && grid.querySelector(":scope > .f_col > #pickLanguage");
        const wide = grid.querySelector(WIDE);
        if (language) language.parentNode.append(cell);
        else if (wide) wide.before(cell);
        else grid.append(cell);

        let style = document.getElementById(CELL + "-style");
        if (!style) {
          style = el("style", null, CSS);
          style.id = CELL + "-style";
          (document.head || document.documentElement).append(style);
        }

        select.addEventListener("pointerdown", paint);
        select.addEventListener("keydown", paint);
        select.addEventListener("mousemove", (e) => {
          if (typeof HTMLOptionElement !== "undefined" && e.target instanceof HTMLOptionElement && e.target !== document.activeElement) {
            e.target.focus({ preventScroll: true });
          }
        });
        select.addEventListener("change", () => {
          pending.pack = select.value;
          testKill = 0;
          refresh();
          if (pending.pack === CUSTOM && !names().length) input.click();
          else if (pending.pack !== OFF) preview((testKill = 1));
        });
        range.addEventListener("input", () => {
          pending.volume = Math.min(1, Math.max(0, Number(range.value) || 0));
          value.textContent = String(Math.round(pending.volume * 100));
          range.setAttribute("aria-valuetext", value.textContent + "%");
        });
        range.addEventListener("change", () => preview(testKill || 1));
        test.addEventListener("click", () => preview((testKill = (testKill % MAX_KILL) + 1)));
        banner.addEventListener("change", () => {
          pending.banner = banner.checked;
          refresh();
          if (pending.banner) preview(testKill || 1);
        });
        choose.addEventListener("click", () => input.click());
        input.addEventListener("change", () => { const f = [...input.files]; input.value = ""; addFiles(f); });

        const me = { cell, select, test, range, value, files, choose, note, input, banner, io: null, shown: null };
        if (typeof IntersectionObserver === "function") {
          me.io = new IntersectionObserver((entries) => {
            const shown = entries[entries.length - 1].isIntersecting;
            if (ui !== me || shown === me.shown) return;
            me.shown = shown;
            revert({ ...saved });
            if (shown) paint();
          });
          me.io.observe(cell.closest("#settings") || grid);
        }
        ui = me;
        revert({ ...saved });
        paint();
      } catch (_) {}
    }

    function removeUI() {
      previewGen++;
      if (!ui) return;
      if (ui.io) ui.io.disconnect();
      ui.cell.remove();
      const st = document.getElementById(CELL + "-style");
      if (st) st.remove();
      ui = null;
      pendingFiles = null;
      fileGen++;
    }

    function paint() {
      if (!ui || typeof getComputedStyle !== "function") return;
      try {
        const { select, cell } = ui, vars = ["--ssks-bg", "--ssks-fg", "--ssks-accent"];
        const clear = (c) => /^transparent$|^rgba\(.*,\s*0(\.0+)?\)$|\/\s*0(\.0+)?\)$/.test(c);
        vars.forEach((v) => select.style.removeProperty(v));
        const opt = [...select.children].find((e) => e.tagName === "OPTION" && !e.selected);
        if (!opt) return;
        const o = getComputedStyle(opt), s = getComputedStyle(select);
        const values = [[o.backgroundColor, s.backgroundColor].find((c) => !clear(c)) || "#fff", o.color, s.borderTopColor];
        vars.forEach((v, i) => select.style.setProperty(v, values[i]));
        const game = [...cell.parentNode.querySelectorAll("select.ss_select")].find((e) => e !== select);
        if (game) select.style.fontFamily = getComputedStyle(game).fontFamily;
      } catch (_) {}
    }

    function revert(to) {
      previewGen++;
      pending = to;
      pendingFiles = null;
      fileGen++;
      testKill = 0;
      refresh();
    }

    function refresh() {
      if (!ui) return;
      const p = pending || saved, off = p.pack === OFF;
      ui.select.value = p.pack;
      ui.banner.checked = p.banner;
      ui.range.value = String(p.volume);
      ui.value.textContent = String(Math.round(p.volume * 100));
      ui.range.setAttribute("aria-valuetext", ui.value.textContent + "%");
      ui.test.disabled = off && !p.banner;
      ui.range.disabled = off;
      ui.files.style.display = p.pack === CUSTOM ? "" : "none";
      ui.choose.style.display = "";
      setNote();
    }

    function setNote(text, error, title = text) {
      if (!ui) return;
      const list = names(), n = list.length;
      ui.note.textContent = text || (n === 1 ? list[0] : n ? n + " sounds" : "No files yet");
      ui.note.title = text ? title : list.map((name, i) => `Kill ${i + 1}${i === n - 1 && n < MAX_KILL ? "+" : ""}: ${name}`).join("\n");
      ui.note.classList.toggle("ssks-error", !!error);
    }

    function showStatus(text, error = false, title = text) {
      if (!ui || (pending || saved).pack === CUSTOM) return;
      ui.files.style.display = text ? "" : "none";
      ui.choose.style.display = "none";
      if (text) setNote(text, error, title);
    }

    let previewGen = 0;
    function preview(kill, statusCallback) {
      const gen = ++previewGen, live = () => gen === previewGen && running;
      const s = pending || saved, { pack, volume } = s, look = bannerFor(s);
      let lost = false;
      const report = (txt, isErr) => {
        if (ui) showStatus(txt, isErr, txt);
        if (typeof statusCallback === "function") statusCallback(txt, isErr);
      };
      const sndP = pack !== OFF
        ? (pack === CUSTOM && pendingFiles ? Promise.resolve(pendingFiles.decoded) : clips(pack)).then((list) => {
            if (list && list.length) return clipFor(list, kill);
            if (live()) {
              if (ui) setNote("Choose files first", true, "Choose 1 to 5 sound files first.");
              if (typeof statusCallback === "function") statusCallback("Choose 1 to 5 audio files first.", true);
            }
            return null;
          }, (err) => {
            warn(err);
            if (pack === CUSTOM) {
              if (live()) {
                if (ui) setNote("Can't play your files", true, "Can't play your saved files. Choose them again.");
                if (typeof statusCallback === "function") statusCallback("Can't play saved files. Choose them again.", true);
              }
            } else lost = true;
            return null;
          })
        : null;
      const banP = look ? art(look).then((list) => (Array.isArray(list) ? list[kill - 1] : null), (err) => { warn(err); lost = true; return null; }) : null;
      const remote = VALORANT.has(pack);
      const slow = remote && setTimeout(() => { if (live()) report("Downloading Valorant pack...", false); }, 150);
      Promise.all([sndP, banP]).then(async ([buf, img]) => {
        if (slow) clearTimeout(slow);
        if (!live()) return;
        if (remote && (pending || saved).pack === pack) {
          const pName = (PACKS.find((p) => p.id === pack) || {}).name || pack;
          report(lost ? `Couldn't download ${pName}` : "", lost);
        } else if (!lost) {
          report("", false);
        }
        const fit = img ? fitFor(look, buf, kill) : null;
        const delay = buf ? await play(buf, volume) : 0;
        if (!live()) return;
        if (fit && delay !== null) showBanner(img, delay, fit);
      });
    }

    async function addFiles(picked) {
      const files = picked.filter((f) => f.size > 0).sort(byName).slice(0, MAX_FILES);
      if (!files.length) return;
      const gen = ++fileGen, big = files.find((f) => f.size > MAX_BYTES);
      if (big) return setNote("Too big: " + big.name, true, `${big.name} is too big. Files can be up to 4 MB.`);
      setNote("Loading...");
      try {
        const list = await Promise.all(files.map(async (f) => ({ name: f.name, data: await f.arrayBuffer() })));
        const decoded = await decodeAll(list);
        if (gen !== fileGen || !pending) return;
        pendingFiles = { list, names: list.map((f) => f.name), decoded };
        pending.pack = CUSTOM;
        refresh();
        preview((testKill = 1));
      } catch (err) {
        if (gen !== fileGen) return;
        if (err && err.note) return setNote(err.note, true, err.message);
        warn(err);
        setNote("Can't read those files", true, "Can't read those files. Try choosing them again.");
      }
    }

    function keepFiles() {
      if (!pendingFiles) return;
      const { list, decoded } = pendingFiles;
      customNames = pendingFiles.names;
      pendingFiles = null;
      cache.set(CUSTOM, Promise.resolve(decoded));
      warm(decoded);
      writeFiles(list).catch((err) => warn("Couldn't keep your files for next time:", err));
    }

    function onClick(e) {
      if (!ui || !pending || typeof Element === "undefined") return;
      const b = e.target instanceof Element && e.target.closest("#settings .grid-column-3-eq > button");
      if (!b) return;
      if (b.classList.contains("btn_green")) { keepFiles(); save(pending); }
      else if (b.classList.contains("btn_yolk")) revert({ ...DEFAULTS });
      else if (b.classList.contains("btn_red")) revert({ ...saved });
    }

    // ---- Lifecycle controlled strictly by Solas Fun-tab toggle ----
    let running = false, timer = 0, readyTimer = 0;
    function tick() {
      if (!running) return;
      if (!hooked || hooked.app !== window.vueApp) hook();
      if (!ui || (ui.cell && !ui.cell.isConnected)) injectUI();
    }

    function start() {
      if (running) return;
      running = true;
      if (typeof document !== "undefined" && document.addEventListener) {
        document.addEventListener("click", onClick, true);
      }
      tick();
      timer = setInterval(tick, 1000);
      readyTimer = setTimeout(() => {
        readyTimer = 0;
        if (running) getReady();
      }, 1500);
      readNames().then((n) => {
        customNames = n;
        setNote();
        if (solasSyncFn) solasSyncFn();
      }, () => {});
    }

    function stop() {
      if (!running) return;
      running = false;
      if (timer) { clearInterval(timer); timer = 0; }
      if (readyTimer) { clearTimeout(readyTimer); readyTimer = 0; }
      if (typeof document !== "undefined" && document.removeEventListener) {
        document.removeEventListener("click", onClick, true);
      }
      unhook();
      removeUI();
      previewGen++;
      quiet();
      hideBanner();
      revokeArtUrls();
      warmTimers.forEach(clearTimeout);
      warmTimers.clear();
      if (own) {
        try { own.ctx.close().catch(() => {}); } catch (_) {}
        own = null;
      }
      lastCtx = null;
    }

    function getReady() {
      if (saved.pack !== OFF) clips(saved.pack).catch(warn);
      const look = bannerFor(saved);
      if (look) art(look).catch(warn);
    }

    window.ssKillSounds = {
      version: VERSION,
      packs: [...PACKS.map((p) => p.id), CUSTOM, OFF],
      settings: () => ({ ...saved }),
      set(s) {
        save({ ...saved, ...s });
        revert({ ...saved });
        return { ...saved };
      },
      play: (kill = 1) => onKill(kill),
      render: (pack, kill) => renderKill(pack, Math.min(MAX_KILL, Math.max(1, kill | 0))),
      status: () => ({
        running,
        hooked: !!hooked,
        settingsShown: !!(ui && ui.cell && ui.cell.isConnected),
        packsInMemory: [...cache.keys()],
        bannersInMemory: [...arts.keys()]
      })
    };

    // ---- Register selectable Fun Tab mod + full Solas drawer controls ----
    R.registerMod({
      id: "valorant-kill-sounds",
      section: "fun",
      name: "Valorant Kill Sounds & Banners",
      description: "Climbing 1-to-5 streak kill sounds and beat-synced glowing kill banners (5 synth packs, 15 Valorant skin packs, or custom audio files).",
      defaultEnabled: false,
      defaultBind: "",
      onEnable: () => start(),
      onDisable: () => stop(),
      renderCustomPanel(container, mod) {
        const wrap = document.createElement("div");
        wrap.className = "sh-subpanel";
        const synthOpts = PACKS.filter((p) => !p.valorant).map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
        const valoOpts = PACKS.filter((p) => p.valorant).map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
        wrap.innerHTML = `
          <div style="font-size:11px;color:var(--solas-muted);margin-bottom:8px;">Plays a climbing sound and beat-synced banner on kills 1-5. Resets on death or round switch.</div>
          <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;">
            <select id="sh-vks-pack" class="sh-input" style="flex:1;min-width:0;">
              <optgroup label="Built-In Synth Packs">${synthOpts}</optgroup>
              <optgroup label="Valorant Skin Packs">${valoOpts}</optgroup>
              <optgroup label="Custom / Silent">
                <option value="custom">Your Own Audio Files</option>
                <option value="off">Sound Off (Banner Only)</option>
              </optgroup>
            </select>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-vks-test">Test Kill 1-5</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
            <span style="font-size:11.5px;color:var(--solas-muted);">Kill Sound Volume</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <input id="sh-vks-vol" type="range" min="0" max="100" step="1" style="width:120px;">
              <span id="sh-vks-vol-lbl" style="min-width:34px;text-align:right;font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--solas-accent);"></span>
            </div>
          </div>
          <label style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:11.5px;color:var(--solas-muted);margin-bottom:8px;cursor:pointer;">
            <span>Show Glowing Kill Banner</span>
            <input id="sh-vks-banner" type="checkbox">
          </label>
          <div id="sh-vks-custom-row" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-sm" id="sh-vks-choose">Choose Audio Files (1-5)</button>
            <input id="sh-vks-files" type="file" accept="audio/*,.mp3,.ogg,.wav,.m4a,.webm" multiple style="display:none;">
            <span id="sh-vks-status" style="font-size:11px;color:var(--solas-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;"></span>
          </div>
        `;
        container.appendChild(wrap);

        const packSel = wrap.querySelector("#sh-vks-pack");
        const testBtn = wrap.querySelector("#sh-vks-test");
        const volRng = wrap.querySelector("#sh-vks-vol");
        const volLbl = wrap.querySelector("#sh-vks-vol-lbl");
        const banChk = wrap.querySelector("#sh-vks-banner");
        const customRow = wrap.querySelector("#sh-vks-custom-row");
        const chooseBtn = wrap.querySelector("#sh-vks-choose");
        const filesInp = wrap.querySelector("#sh-vks-files");
        const statusEl = wrap.querySelector("#sh-vks-status");

        const setSolasStatus = (txt, isErr) => {
          statusEl.textContent = txt || "";
          statusEl.style.color = isErr ? "#f87171" : "var(--solas-muted)";
        };

        const syncPanel = () => {
          packSel.value = saved.pack;
          const pct = Math.round(saved.volume * 100);
          volRng.value = String(pct);
          volRng.disabled = saved.pack === OFF;
          volLbl.textContent = pct + "%";
          banChk.checked = saved.banner;
          testBtn.disabled = saved.pack === OFF && !saved.banner;
          customRow.style.display = saved.pack === CUSTOM ? "flex" : "none";
          if (saved.pack === CUSTOM) {
            const list = customNames;
            setSolasStatus(list.length === 1 ? list[0] : list.length ? `${list.length} custom sounds loaded` : "No files chosen yet", false);
          } else {
            setSolasStatus("", false);
          }
        };
        solasSyncFn = syncPanel;
        syncPanel();

        const ensureActive = () => {
          if (!mod.enabled) R.setEnabled("valorant-kill-sounds", true, true);
          if (!running) start();
        };

        const runPreview = (kill) => {
          ensureActive();
          revert({ ...saved });
          preview(kill, (txt, isErr) => {
            if (saved.pack !== CUSTOM && statusEl) {
              customRow.style.display = txt ? "flex" : "none";
              setSolasStatus(txt, isErr);
            }
          });
        };

        packSel.onchange = () => {
          const nextPack = packSel.value;
          save({ ...saved, pack: nextPack });
          revert({ ...saved });
          if (nextPack === CUSTOM && !customNames.length) {
            syncPanel();
            filesInp.click();
          } else if (nextPack !== OFF) {
            runPreview((testKill = 1));
          }
        };

        volRng.oninput = () => {
          const pct = Math.min(100, Math.max(0, Number(volRng.value) || 0));
          volLbl.textContent = pct + "%";
          save({ ...saved, volume: pct / 100 });
          revert({ ...saved });
        };

        banChk.onchange = () => {
          save({ ...saved, banner: banChk.checked });
          revert({ ...saved });
          if (banChk.checked) runPreview(testKill || 1);
        };

        testBtn.onclick = () => {
          testKill = (testKill % MAX_KILL) + 1;
          runPreview(testKill);
        };

        chooseBtn.onclick = () => filesInp.click();
        filesInp.onchange = async () => {
          const picked = [...(filesInp.files || [])].filter((f) => f.size > 0).sort(byName).slice(0, MAX_FILES);
          filesInp.value = "";
          if (!picked.length) return;
          const big = picked.find((f) => f.size > MAX_BYTES);
          if (big) {
            setSolasStatus(`Too big: ${big.name} (max 4 MB)`, true);
            return;
          }
          setSolasStatus("Decoding audio...", false);
          try {
            const list = await Promise.all(picked.map(async (f) => ({ name: f.name, data: await f.arrayBuffer() })));
            const decoded = await decodeAll(list);
            await writeFiles(list);
            customNames = list.map((f) => f.name);
            cache.set(CUSTOM, Promise.resolve(decoded));
            warm(decoded);
            save({ ...saved, pack: CUSTOM });
            revert({ ...saved });
            runPreview((testKill = 1));
          } catch (err) {
            setSolasStatus((err && err.note) || "Couldn't load those audio files.", true);
          }
        };
      }
    });
  })();
})();

// ===== 08b-mods-replay.js =====
// 08b-mods-replay.js — ShellShockers Replay Mod (Author: Lanrad | Credits: DANDE's ShellClips)
/*
MIT License
Copyright (c) 2026 Lanrad (ShellShockers Replay Mod)
Original ShellClips engine Copyright (c) 2026 DANDE.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
*/

(function () {
  "use strict";
  if (window.ssReplayMod || (window.top && window.top !== window)) return;

  const R = window.ShellHelperRegistry;
  const VERSION = "1.2.0";
  const AUTHOR = "Lanrad";
  const CREDITS = "Based on ShellClips by DANDE";
  const STORE = "ssReplayMod";
  const LEGACY_STORE = "ssShellClips";
  const ID = "ss-replay-mod";
  const MiB = 1024 * 1024;
  const warn = console.warn.bind(console, "[ShellShockers Replay Mod]");
  const warned = new Set();

  function once(error) {
    const msg = String(error);
    if (!warned.has(msg)) {
      warned.add(msg);
      warn(error);
    }
  }

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const setChildren = (node, ...kids) => {
    if (!node) return;
    if (typeof node.replaceChildren === "function") {
      node.replaceChildren(...kids);
      return;
    }
    node.innerHTML = "";
    for (const k of kids) if (k) node.appendChild(k);
  };
  const byId = (id) => document.getElementById(id);
  const locked = () => !!document.pointerLockElement;
  const data = () => window.vueApp?.$data || window.vueApp || {};
  const inMatch = () => {
    const v = window.vueData;
    return !!(window.extern?.inGame ?? data().game?.on) &&
      (v?.screens?.game == null || v.showScreen === v.screens.game);
  };
  const sound = (name) => {
    try { window.BAWK?.play?.(name); } catch (_) {}
  };
  const clock = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const size = (n) => (n / 1048576).toFixed(1) + " MB";

  /* ---- Preferences (Strict Max 1080p & 60 FPS) ---- */
  const MAX_RES = 1080;
  const MAX_FPS = 60;
  const RATES = [30, 60];
  const SIZES = {
    720: ["720p · HD", 1280, 14, 20],
    1080: ["1080p · Full HD (Max)", 1920, 22, 32]
  };
  const profileFor = ({ resolution, fps }) => {
    const r = SIZES[resolution] ? resolution : 720;
    const f = RATES.includes(fps) ? fps : 60;
    const [label, width, ...mbps] = SIZES[r];
    return [label, width, r, f, mbps[RATES.indexOf(f)]];
  };
  function avcCodec(width, height, fps) {
    const blocks = Math.ceil(width / 16) * Math.ceil(height / 16);
    const speed = blocks * fps;
    const level = blocks <= 8704 && speed <= 522240 ? 42 :
      speed <= 983040 ? 51 : speed <= 2073600 ? 52 : 60;
    return "avc1.4200" + level.toString(16);
  }

  const DEFAULTS = Object.freeze({
    enabled: true,
    source: "game",
    resolution: 720,
    fps: 60,
    seconds: 30,
    audio: true,
    mic: false,
    auto: "off",
    indicator: true,
    download: false,
    fullSession: false,
    autoDownloadSession: true,
    smooth: true,
    best: 0,
    format: "mp4",
    schema: 3,
    panelKey: "Digit7",
    saveKey: "Digit8",
    recordKey: "Digit9"
  });
  const lengths = [5, 10, 15, 30, 45, 60, 90, 120];
  const keys = ["panelKey", "saveKey", "recordKey"];
  const keyPattern = /^(?:F[6789]|F10|Key[A-Z]|Digit\d|Numpad\d|BracketLeft|BracketRight|Semicolon|Quote|Comma|Period|Minus|Equal|Backquote|Backslash|Insert|Home|End|PageUp|PageDown)$/;

  function clean(s) {
    const out = { ...DEFAULTS };
    if (!s || typeof s !== "object") return out;
    if (s.format === "mkv") out.format = "mkv";
    if (s.source === "ui" || s.source === "tab") out.source = "ui";
    if (s.resolution != null && Number.isFinite(Number(s.resolution))) {
      out.resolution = Number(s.resolution) >= MAX_RES ? MAX_RES : 720;
    }
    if (s.fps != null && Number.isFinite(Number(s.fps))) {
      out.fps = Number(s.fps) >= MAX_FPS ? MAX_FPS : 30;
    }
    if (lengths.includes(Number(s.seconds))) out.seconds = Number(s.seconds);
    if (["off", "streak", "combo", "best", "all"].includes(s.auto)) out.auto = s.auto;
    if (Number.isSafeInteger(s.best) && s.best >= 0) out.best = s.best;
    for (const k of ["enabled", "audio", "mic", "indicator", "download", "fullSession", "autoDownloadSession", "smooth"]) {
      if (typeof s[k] === "boolean") out[k] = s[k];
    }
    const seen = new Set();
    for (const k of keys) {
      const val = s[k] === "" || (typeof s[k] === "string" && keyPattern.test(s[k])) ? s[k] : DEFAULTS[k];
      out[k] = seen.has(val) ? "" : val;
      seen.add(val);
    }
    return out;
  }

  let saved;
  try {
    const raw = localStorage.getItem(STORE) || localStorage.getItem(LEGACY_STORE);
    saved = clean(raw ? JSON.parse(raw) : null);
  } catch (_) {
    saved = clean();
  }

  function persistSettings() {
    try { localStorage.setItem(STORE, JSON.stringify(saved)); }
    catch (_) { notify("Settings will last until reload (storage limited)."); }
  }

  let running = false, timer = 0, session = null;
  let manual = false;
  let errorText = "", audioNotice = "", message = "", noteUntil = 0;
  let panel = null, launcher = null, toolbar = null, hud = null, style = null;
  let solasSyncFn = null;

  function configure(values) {
    const next = clean({ ...saved, ...values });
    const restart = ["resolution", "fps", "source", "smooth"].some((k) => next[k] !== saved[k]);
    const audioChange = next.audio !== saved.audio || next.mic !== saved.mic;
    const replayChange = next.enabled !== saved.enabled;
    const fullSessionChange = next.fullSession !== saved.fullSession;

    if (audioChange || (!next.enabled && !manual && !next.fullSession)) audioNotice = "";
    if (restart || (!next.enabled && !manual && !next.fullSession && session)) disarm();
    else if (audioChange) endSession();

    if (replayChange && session) {
      if (highlight?.label) session.worker.postMessage({ type: "save", label: highlight.label });
      session.worker.postMessage({ type: "replay", enabled: next.enabled });
      session.stats.buffered = 0;
    }
    if (fullSessionChange && session?.worker) {
      session.worker.postMessage({ type: "fullSession", enabled: next.fullSession });
      if (next.fullSession && !session.stats.recording) {
        session.worker.postMessage({ type: "record", enabled: true, fullSession: true });
      } else if (!next.fullSession && !manual && session.stats.recording) {
        session.worker.postMessage({ type: "record", enabled: false, forceDownload: next.autoDownloadSession });
      }
    }
    if (next.auto !== saved.auto || replayChange) resetHighlights();
    const lengthChanged = saved.seconds !== next.seconds;
    saved = next;
    persistSettings();
    if (lengthChanged) session?.worker?.postMessage({ type: "length", seconds: saved.seconds });
    if (running) tick();
    if (solasSyncFn) solasSyncFn();
    return { ...saved };
  }

  /* ---- MP4 writer shared by the capture worker and lossless trim ---- */
  function mp4(index, video, audio) {
    const { v, a, width, height, avcc, asc, rate, channels, opus } = index;
    const zeros = (n) => new Uint8Array(n);
    const u16 = (x) => Uint8Array.of(x >>> 8, x);
    const u32 = (x) => Uint8Array.of(x >>> 24, x >>> 16, x >>> 8, x);
    const str = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
    function join(...parts) {
      const b = zeros(parts.reduce((n, p) => n + p.byteLength, 0));
      let off = 0;
      for (const p of parts) { b.set(p, off); off += p.byteLength; }
      return b;
    }
    const box = (name, ...parts) => {
      const payload = join(...parts);
      return join(u32(8 + payload.length), str(name), payload);
    };
    const full = (name, flags, ...parts) => box(name, u32(flags), ...parts);
    const desc = (tag, ...parts) => {
      const p = join(...parts);
      return join(Uint8Array.of(tag, p.length), p);
    };
    const ftyp = box("ftyp", str("isom"), u32(512), str("isomiso2avc1mp41"));
    const matrix = join(u32(65536), zeros(12), u32(65536), zeros(12), u32(1 << 30));
    const entry = join(zeros(6), u16(1));
    const avc1 = box("avc1", entry, zeros(16), u16(width), u16(height),
      u32(72 << 16), u32(72 << 16), u32(0), u16(1), zeros(32), u16(24), u16(65535), box("avcC", Uint8Array.from(avcc)));
    function audioEntry() {
      const header = join(entry, zeros(8), u16(channels), u16(16), zeros(4), u32(rate * 65536));
      if (opus) return box("Opus", header, box("dOps", Uint8Array.of(0, channels), u16(312), u32(rate), zeros(3)));
      return box("mp4a", header, full("esds", 0, desc(3, u16(2), zeros(1),
        desc(4, Uint8Array.of(64, 21), zeros(3), u32(128000), u32(128000), desc(5, Uint8Array.from(asc))),
        desc(6, Uint8Array.of(2)))));
    }
    function table(name, rows, fields = 1) {
      const bytes = zeros(rows.length * 4), view = new DataView(bytes.buffer);
      for (let i = 0; i < rows.length; i++) view.setUint32(i * 4, rows[i]);
      return full(name, 0, u32(rows.length / fields), bytes);
    }
    const offsets = [];
    let duration = 0;
    function track(samples, isVideo) {
      const scale = isVideo ? 90000 : rate;
      const lengths = [], sync = [], times = [];
      let ticks = 0;
      for (let i = 0; i < samples.length; i++) {
        const s = samples[i];
        const end = samples[i + 1]?.t ?? s.t + s.d;
        const unit = isVideo ? scale / index.fps : 1;
        const delta = Math.max(unit, Math.round((end - samples[0].t) * scale / (1e6 * unit)) * unit - ticks);
        ticks += delta;
        if (times.at(-1) === delta) times[times.length - 2]++;
        else times.push(1, delta);
        lengths.push(s.n);
        if (isVideo && s.key) sync.push(i + 1);
      }
      const ms = Math.round(ticks * 1000 / scale);
      const delay = Math.max(0, Math.round((samples[0].t - v[0].t) / 1000));
      duration = Math.max(duration, ms + delay);
      const tkhd = full("tkhd", 7, zeros(8), u32(isVideo ? 1 : 2), u32(0), u32(ms + delay),
        zeros(12), u16(isVideo ? 0 : 256), u16(0), matrix, u32(isVideo ? width << 16 : 0), u32(isVideo ? height << 16 : 0));
      const edits = delay ? box("edts", full("elst", 0, u32(2), u32(delay), u32(-1), u32(65536),
        u32(ms), u32(0), u32(65536))) : zeros(0);
      const mdhd = full("mdhd", 0, zeros(8), u32(scale), u32(ticks), u16(0x55c4), u16(0));
      const hdlr = full("hdlr", 0, u32(0), str(isVideo ? "vide" : "soun"), zeros(12), str("SolasReplay\0"));
      const dinf = box("dinf", full("dref", 0, u32(1), full("url ", 1)));
      const stbl = box("stbl", full("stsd", 0, u32(1), isVideo ? avc1 : audioEntry()),
        table("stts", times, 2), isVideo ? table("stss", sync) : zeros(0),
        table("stsc", [1, lengths.length, 1], 3), full("stsz", 0, u32(0), table("stsz", lengths).subarray(12)),
        table("stco", [0]));
      const minf = box("minf", isVideo ? full("vmhd", 1, zeros(8)) : full("smhd", 0, zeros(4)), dinf, stbl);
      const trak = box("trak", tkhd, edits, box("mdia", mdhd, hdlr, minf));
      offsets.push(new DataView(trak.buffer, trak.length - 4));
      return trak;
    }
    const tracks = [track(v, true)];
    if (a.length) tracks.push(track(a, false));
    const mvhd = full("mvhd", 0, zeros(8), u32(1000), u32(duration), u32(65536), u16(256), zeros(10), matrix, zeros(24), u32(3));
    const start = ftyp.length + 8 + mvhd.length + tracks.reduce((n, b) => n + b.length, 0) + 8;
    offsets[0].setUint32(0, start);
    if (a.length) offsets[1].setUint32(0, start + video.size);
    const blob = new Blob([ftyp, box("moov", mvhd, ...tracks), u32(8 + video.size + audio.size), str("mdat"), video, audio],
      { type: "video/mp4" });
    return { blob, index: { ...index, start, audioStart: start + video.size }, duration: duration / 1000 };
  }

  /* ---- Dedicated WebCodecs Worker (zero game-thread blocking) ---- */
  function recorderWorker() {
    "use strict";
    const send = (type, info = {}) => postMessage({ type, ...info });
    const MB = 1048576, SECOND = 1e6;
    const SESSION_PART_BYTES = 1500 * MB; // Safe under 32-bit MP4 chunk offsets
    let seconds, fps, hardware, videoEnc, audioEnc, videoReader, audioReader;
    let surface, uiCtx, overlay, newOverlay = false, uiFrames = 0;
    let width, height, avcc, asc, rate, channels, opus, offsetV, offsetA, bitrate;
    let sourceWidth, sourceHeight, sourceChanges = 0;
    let smooth = false, lastOverflow = -Infinity, easeUntil = 0, backoffs = 0;
    const memoryLimit = () => Math.min(384 * MB, Math.max(48 * MB, (seconds + 4) * (bitrate || 0) / 8 * 1.18));
    let lastKey = -Infinity, lastFrame = -Infinity, nextFrame = 0;
    let live = true, frames = 0, dropped = 0, reportAt = performance.now(), lastOutput = reportAt;
    let video = [], audio = [], headV = 0, headA = 0, bytes = 0, rec = null, replay = true, fullSessionMode = false;
    let lastVideo = -Infinity, lastAudio = -Infinity;
    const startTime = () => video[headV]?.t ?? 0;
    const endTime = () => video.at(-1)?.t ?? 0;
    const info = () => ({
      width, height, fps, hardware, bitrate, sourceWidth, sourceHeight, sourceChanges,
      audio: asc ? (opus ? "Opus" : "AAC") : "",
      dropped, backoffs, frames, uiFrames, bytes,
      buffered: (endTime() - startTime()) / SECOND,
      recording: !!rec,
      fullSessionRecording: !!(rec && rec.isFullSession),
      recordingBytes: rec?.bytes || 0,
      elapsed: rec?.firstVideoT != null ? Math.max(0, (lastVideo - rec.firstVideoT) / SECOND) : 0,
    });

    function prune() {
      const cutoff = endTime() - seconds * SECOND;
      let keep = headV;
      for (let i = headV + 1; i < video.length; i++) {
        if (video[i].key) {
          if (video[i].t > cutoff && bytes <= memoryLimit()) break;
          for (; keep < i; keep++) bytes -= video[keep].n;
        }
      }
      for (; headV < keep; headV++) video[headV] = null;
      while (headA < audio.length && audio[headA].t < startTime()) {
        bytes -= audio[headA].n;
        audio[headA++] = null;
      }
      if (headV >= 256) { video = video.slice(headV); headV = 0; }
      if (headA >= 512) { audio = audio.slice(headA); headA = 0; }
    }

    function pack(samples) {
      const parts = [], list = [];
      let i = 0;
      while (i < samples.length) {
        const first = i;
        let n = 0;
        while (i < samples.length && n < 2 * MB) n += samples[i++].n;
        const block = new Uint8Array(n);
        let pos = 0;
        for (let j = first; j < i; j++) {
          const { chunk, ...entry } = samples[j];
          chunk.copyTo(block.subarray(pos, pos + entry.n));
          pos += entry.n;
          list.push(entry);
        }
        parts.push(new Blob([block]));
      }
      return { list, blob: new Blob(parts) };
    }

    function flushRec(recObj) {
      if (!recObj) return;
      if (recObj.v.length) {
        const pv = pack(recObj.v);
        recObj.vParts.push(pv.blob);
        for (const m of pv.list) recObj.vMeta.push(m);
        recObj.v.length = 0;
      }
      if (recObj.a.length) {
        const pa = pack(recObj.a);
        recObj.aParts.push(pa.blob);
        for (const m of pa.list) recObj.aMeta.push(m);
        recObj.a.length = 0;
      }
      recObj.pendingBytes = 0;
    }

    function saveClip(label, recording = null, forceDownload = false) {
      try {
        if (!recording) prune();
        let vList, vBlob, aList, aBlob;
        if (recording) {
          flushRec(recording);
          vList = recording.vMeta;
          if (!avcc || !vList[0]?.key || vList.length < 2) {
            return send("note", { message: "Session recording was too short to save." });
          }
          vBlob = new Blob(recording.vParts);
          const endT = vList.at(-1).t + vList.at(-1).d;
          let rawA = new Blob(recording.aParts);
          let aMeta = recording.aMeta;
          let keepLen = aMeta.length;
          while (keepLen > 0 && aMeta[keepLen - 1].t >= endT) keepLen--;
          if (asc && keepLen > 0) {
            aList = aMeta.slice(0, keepLen);
            const totalABytes = aList.reduce((acc, s) => acc + s.n, 0);
            aBlob = rawA.slice(0, totalABytes);
          } else {
            aList = [];
            aBlob = new Blob([]);
          }
        } else {
          const v = video.slice(headV);
          if (!avcc || !v[0]?.key || v.length < 2) {
            return send("note", { message: "Instant replay is warming up..." });
          }
          const endT = v.at(-1).t + v.at(-1).d;
          const a = asc ? audio.slice(headA).filter((s) => s.t >= v[0].t && s.t < endT) : [];
          const pv = pack(v), pa = pack(a);
          vList = pv.list; vBlob = pv.blob;
          aList = pa.list; aBlob = pa.blob;
        }
        const result = mp4({ width, height, fps, bitrate, avcc, asc, rate, channels, opus, v: vList, a: aList }, vBlob, aBlob);
        const index = new Blob([JSON.stringify(result.index)]);
        const endT = vList.at(-1).t + vList.at(-1).d;
        const startMs = performance.timeOrigin + vList[0].t / 1000;
        const endMs = performance.timeOrigin + endT / 1000;
        send("clip", {
          label,
          width,
          height,
          hasAudio: !!aList.length,
          startMs,
          endMs,
          duration: result.duration,
          blob: result.blob,
          index,
          isFullSession: !!recording?.isFullSession,
          forceDownload: !!forceDownload
        });
      } catch (err) {
        send("note", { message: "Could not finalize clip: " + err.message });
      }
    }

    function beginRecording(isFullSession = fullSessionMode, part = 1) {
      rec = {
        v: [], a: [], vParts: [], aParts: [], vMeta: [], aMeta: [],
        bytes: 0, pendingBytes: 0, firstVideoT: null,
        isFullSession: !!isFullSession, part
      };
      lastKey = -Infinity;
    }

    function finishRecording(label, forceDownload = false) {
      if (!rec) return;
      const file = rec;
      rec = null;
      const finalLabel = label || (file.isFullSession ? (file.part > 1 ? `Full Session · Part ${file.part}` : "Full Session") : "Recording");
      saveClip(finalLabel, file, forceDownload);
      send("stats", info());
    }

    function push(chunk, isVideo) {
      const entry = {
        t: Math.round(chunk.timestamp + (isVideo ? offsetV : offsetA)),
        d: chunk.duration || Math.round(isVideo ? SECOND / fps : SECOND * (opus ? 960 : 1024) / rate),
        n: chunk.byteLength,
        key: isVideo && chunk.type === "key",
        chunk,
      };
      if (entry.t <= (isVideo ? lastVideo : lastAudio)) return;
      if (isVideo) lastVideo = entry.t;
      else lastAudio = entry.t;

      const key = isVideo && entry.key;
      if (rec) {
        const hasFirstV = rec.firstVideoT != null;
        if (isVideo && (hasFirstV || key)) {
          if (!hasFirstV) rec.firstVideoT = entry.t;
          rec.v.push(entry);
          rec.bytes += entry.n;
          rec.pendingBytes += entry.n;
        } else if (!isVideo && hasFirstV && entry.t >= rec.firstVideoT) {
          rec.a.push(entry);
          rec.bytes += entry.n;
          rec.pendingBytes += entry.n;
        }
        if (rec.pendingBytes >= 16 * MB) flushRec(rec);
        if (rec.isFullSession) {
          if (rec.bytes >= SESSION_PART_BYTES) {
            const nextPart = rec.part + 1;
            finishRecording(`Full Session · Part ${rec.part}`, true);
            beginRecording(true, nextPart);
          }
        } else if (rec.vMeta.length + rec.v.length > 0 && rec.firstVideoT != null) {
          const elapsedUs = lastVideo - rec.firstVideoT;
          if (rec.bytes >= Math.max(480 * MB, bitrate * 60 / 8) || elapsedUs >= 1800 * SECOND) {
            finishRecording("Recording · limit reached", false);
            send("limit");
          }
        }
      }

      if (!replay || (!video.length && !key)) return;
      (isVideo ? video : audio).push(entry);
      bytes += entry.n;
      if (key) prune();
      if (bytes > memoryLimit() + 16 * MB) fail(new Error("Encoder exceeded replay memory budget."));
    }

    function videoOutput(chunk, meta) {
      if (!live) return;
      const description = meta?.decoderConfig?.description;
      if (description) avcc = Array.from(new Uint8Array(description));
      lastOutput = performance.now();
      frames++;
      push(chunk, true);
      if (frames === 1) send("stats", info());
    }
    function audioOutput(chunk, meta) {
      if (!live) return;
      const description = meta?.decoderConfig?.description;
      if (description) asc = Array.from(new Uint8Array(description));
      if (opus) asc = [];
      push(chunk, false);
    }
    function closeEncoder(enc) { try { enc?.close(); } catch (_) {} }
    function audioError() {
      closeEncoder(audioEnc);
      audioEnc = null;
      audioReader?.cancel().catch(() => {});
      if (live) send("audioError", { message: "Audio encoder unavailable. Recording video only." });
    }
    async function readAudio() {
      try {
        while (live) {
          const { value: f, done } = await audioReader.read();
          if (done) return;
          try {
            if (!live) return;
            if (offsetA == null) {
              offsetA = performance.now() * 1000 - f.timestamp - (f.duration || 0);
              rate = f.sampleRate;
              channels = f.numberOfChannels;
              const cfg = { codec: "mp4a.40.2", sampleRate: rate, numberOfChannels: channels, bitrate: 128000 };
              opus = !(await AudioEncoder.isConfigSupported(cfg)).supported;
              if (opus) cfg.codec = "opus";
              if (!live) return;
              audioEnc = new AudioEncoder({ output: audioOutput, error: audioError });
              audioEnc.configure(cfg);
            }
            if (audioEnc?.state === "configured" && audioEnc.encodeQueueSize < 12) audioEnc.encode(f);
          } finally { f.close(); }
        }
      } catch (_) { audioError(); }
    }
    async function initVideo(f, profile) {
      const [, w, h, target, mbps] = profile;
      const clampedW = Math.min(1920, w);
      const clampedH = Math.min(1080, h);
      const clampedFps = Math.min(60, target);
      const scale = Math.min(1, clampedW / f.displayWidth, clampedH / f.displayHeight);
      width = Math.max(2, Math.floor(f.displayWidth * scale / 2) * 2);
      height = Math.max(2, Math.floor(f.displayHeight * scale / 2) * 2);
      fps = clampedFps;
      bitrate = mbps * 1e6;
      const cfg = {
        codec: avcCodec(width, height, fps), width, height, framerate: fps, bitrate, bitrateMode: "variable",
        hardwareAcceleration: "prefer-hardware", latencyMode: "realtime", avc: { format: "avc" },
      };
      hardware = (await VideoEncoder.isConfigSupported(cfg)).supported;
      if (!hardware) {
        cfg.hardwareAcceleration = "no-preference";
        if (!(await VideoEncoder.isConfigSupported(cfg)).supported) {
          throw new Error("Encoder cannot handle this resolution or FPS. Try 720p.");
        }
      }
      if (!live) return;
      videoEnc = new VideoEncoder({ output: videoOutput, error: fail });
      videoEnc.configure(cfg);
    }
    function encodeVideo(frame, keyFrame) {
      if (!surface || !overlay) {
        videoEnc.encode(frame, { keyFrame });
        return;
      }
      let output;
      try {
        if (!uiCtx) {
          surface.width = width;
          surface.height = height;
          uiCtx = surface.getContext("2d", { alpha: false });
        }
        uiCtx.drawImage(frame, 0, 0, width, height);
        uiCtx.drawElementImage(overlay, 0, 0, width, height);
        const init = { timestamp: frame.timestamp };
        if (frame.duration) init.duration = frame.duration;
        output = new VideoFrame(surface, init);
      } catch (_) {
        overlay.close();
        surface = uiCtx = overlay = null;
        send("uiError");
        videoEnc.encode(frame, { keyFrame });
        return;
      }
      try {
        videoEnc.encode(output, { keyFrame });
        uiFrames++;
        if (newOverlay) { newOverlay = false; send("painted"); }
      } finally { output.close(); }
    }
    async function readVideo(profile) {
      while (live) {
        const { value: f, done } = await videoReader.read();
        if (done) { if (live) finish("Video source ended."); return; }
        try {
          if (!live) return;
          if (!videoEnc) {
            offsetV = performance.now() * 1000 - f.timestamp;
            await initVideo(f, profile);
          }
          if (!live || f.timestamp <= lastFrame) continue;
          const step = SECOND / fps;
          if (f.timestamp < nextFrame - step * 0.49 || f.timestamp - lastFrame < step * 0.30) continue;
          nextFrame = Math.max(nextFrame + step, f.timestamp + step * 0.5);
          const now = performance.now();
          if (smooth && now < easeUntil && f.timestamp - lastFrame < step * 1.45) {
            dropped++;
            continue;
          }
          if (videoEnc.encodeQueueSize >= (smooth ? 2 : 3)) {
            dropped++;
            if (smooth && now - lastOverflow < 400 && now >= easeUntil) {
              backoffs++;
              easeUntil = now + 500;
              send("pressure");
            }
            lastOverflow = now;
            continue;
          }
          if (sourceWidth !== f.displayWidth || sourceHeight !== f.displayHeight) {
            if (sourceWidth) sourceChanges++;
            sourceWidth = f.displayWidth;
            sourceHeight = f.displayHeight;
          }
          const keyFrame = f.timestamp - lastKey >= 3 * SECOND - step * 0.5;
          if (keyFrame) lastKey = f.timestamp;
          encodeVideo(f, keyFrame);
          lastFrame = f.timestamp;
        } finally { f.close(); }
      }
    }
    function finish(message = "", pending = "", forceDownload = false) {
      if (!live) return;
      live = false;
      if (pending) saveClip(pending, null, false);
      finishRecording(null, forceDownload);
      videoReader?.cancel().catch(() => {});
      audioReader?.cancel().catch(() => {});
      closeEncoder(videoEnc);
      closeEncoder(audioEnc);
      overlay?.close();
      send("done", { message });
      self.close();
    }
    function fail(error) { finish(error.message || "Recorder stopped. Try 720p or 30 FPS."); }
    let reported = 0;
    self.onmessage = ({ data: msg }) => {
      try {
        switch (msg.type) {
          case "start":
            seconds = msg.seconds;
            surface = msg.surface;
            replay = msg.replay !== false;
            smooth = !!msg.smooth;
            fullSessionMode = !!msg.fullSession;
            if (msg.record) beginRecording(fullSessionMode, 1);
            videoReader = msg.video.getReader();
            if (msg.audio) { audioReader = msg.audio.getReader(); readAudio(); }
            readVideo(msg.profile).catch(fail);
            setInterval(() => {
              const now = performance.now();
              if (now - lastOutput > 8000) {
                finish("No video frames received. Try reopening capture.");
              } else {
                send("stats", { ...info(), actual: Math.round((frames - reported) * 1000 / (now - reportAt)) });
                reported = frames;
                reportAt = now;
              }
            }, 1000);
            break;
          case "overlay":
            overlay?.close();
            overlay = msg.image;
            newOverlay = true;
            break;
          case "length":
            seconds = msg.seconds;
            if (replay) prune();
            break;
          case "fullSession":
            fullSessionMode = !!msg.enabled;
            if (rec) rec.isFullSession = fullSessionMode;
            send("stats", info());
            break;
          case "replay":
            replay = msg.enabled;
            if (replay) lastKey = -Infinity;
            else {
              video = [];
              audio = [];
              headV = headA = bytes = 0;
            }
            send("stats", info());
            break;
          case "save":
            if (replay) saveClip(msg.label, null, !!msg.forceDownload);
            break;
          case "record":
            if (msg.enabled ?? !rec) {
              if (!rec) beginRecording(msg.fullSession ?? fullSessionMode, 1);
              send("stats", info());
            } else {
              finishRecording(null, !!msg.forceDownload);
            }
            break;
          case "stop":
            finish("", msg.pending, !!msg.forceDownload);
            break;
        }
      } catch (e) { fail(e); }
    };
  }

  /* ---- Capture Lifecycle ---- */
  const closing = new Set();
  function notify(text) {
    if (!running) return;
    message = text;
    noteUntil = Date.now() + 3800;
    paintStatus();
  }
  function gameCanvas() {
    const target = document.pointerLockElement;
    return target instanceof HTMLCanvasElement ? target : byId("rustCanvas") || byId("canvas");
  }
  function stopTracks(stream) {
    for (const t of stream?.getTracks() || []) { t.onended = null; t.stop(); }
  }
  function uiUnavailable(s) {
    if (session !== s) return;
    if (s.ui) {
      s.ui.stop();
      s.ui = null;
      s.worker.postMessage({ type: "overlay", image: null });
    }
    s.uiNotice = "UI overlay unavailable; recording game canvas only.";
    notify(s.uiNotice);
  }
  function gameOverlay(s) {
    let app = byId("app");
    const canvas = el("canvas");
    canvas.setAttribute("content", "drawable");
    if (!app || canvas.content !== "drawable" || !canvas.captureElementImage ||
        !canvas.transferControlToOffscreen || !window.OffscreenCanvasRenderingContext2D?.prototype.drawElementImage) {
      throw new Error("HTML-in-Canvas unavailable");
    }
    const host = el("div");
    host.id = ID + "-capture";
    host.inert = true;
    host.setAttribute("aria-hidden", "true");
    host.style.cssText = "position:fixed;inset:0;opacity:0!important;overflow:hidden;contain:strict;pointer-events:none!important";
    const shadow = host.attachShadow({ mode: "closed" });
    for (const sheet of document.styleSheets) {
      const owner = sheet.ownerNode;
      if (sheet.disabled || !owner || owner.id === ID + "-style") continue;
      if (owner.localName === "style") shadow.append(el("style", null, owner.textContent));
      else if (sheet.href && new URL(sheet.href).origin === location.origin) {
        const link = el("link");
        link.rel = "stylesheet";
        link.href = sheet.href;
        link.media = sheet.media.mediaText;
        shadow.append(link);
      }
    }
    canvas.style.cssText = "display:block!important;width:100vw!important;height:100vh!important;font:inherit;color:inherit";
    const layer = el("div");
    layer.setAttribute("drawable", "");
    layer.style.cssText = "position:relative;width:100vw;height:100vh;overflow:hidden;background:transparent";
    const mount = el("div");
    if (app.parentElement?.id === "app-mount") mount.id = "app-mount";
    layer.append(mount);
    canvas.append(layer);
    shadow.append(canvas);
    const surface = canvas.transferControlToOffscreen();
    const copies = new WeakMap();
    const attributes = ["class", "style", "hidden", "id", "src", "href", "xlink:href", "fill", "stroke", "stroke-width",
      "stroke-dasharray", "stroke-dashoffset", "opacity", "viewBox", "width", "height", "x", "y", "cx", "cy", "r", "d",
      "transform", "points", "offset", "stop-color", "disabled", "checked", "selected", "aria-pressed", "type", "min", "max", "step", "placeholder"];
    const tags = /^(div|section|article|header|footer|aside|main|nav|menu|figure|picture|span|p|i|b|small|strong|em|u|s|a|img|br|hr|h[1-6]|ul|li|ol|label|input|button|select|option|table|thead|tbody|tr|th|td|svg|g|use|path|rect|circle|polygon|polyline|line|defs|symbol|mask|clipPath|linearGradient|stop|text|tspan)$/;
    function syncAttr(node, out, key) {
      let val = node.getAttribute(key);
      if (key === "src" || key.endsWith("href")) {
        if (node.localName === "use") {
          if (!val?.startsWith("#")) val = null;
        } else if (node.localName !== "img" || !val || !node.src.startsWith(location.origin + "/")) val = null;
      }
      if (key === "xlink:href") key = "href";
      if (val == null) out.removeAttribute(key);
      else out.setAttribute(key, val);
    }
    function visibleRoot(n) {
      return !/firebase|signin|login|password|auth|payment/i.test(n.id) &&
        (n.id === "main-content" || getComputedStyle(n).display !== "none");
    }
    function copy(node) {
      let out;
      if (node.nodeType === 3) out = document.createTextNode(node.data);
      else {
        if (node.nodeType !== 1 || !tags.test(node.localName) || node.id.startsWith(ID) ||
            node.isContentEditable || (node.parentNode === app && !visibleRoot(node)) ||
            /^(home_screen|equip_screen|photoBooth|paper_doll_container|firebaseID)$/.test(node.id)) return null;
        if (node.localName === "input" && node.id !== "chatIn" && !/^(checkbox|radio|range)$/.test(node.type)) return null;
        out = document.createElementNS(node.namespaceURI, node.localName);
        for (const attr of node.attributes) if (attributes.includes(attr.name)) syncAttr(node, out, attr.name);
        if (node.localName === "input") {
          out.autocomplete = "off";
          out.checked = node.checked;
          if (node.type === "range") out.value = node.value;
        }
        for (let child = node.firstChild; child; child = child.nextSibling) {
          const item = copy(child);
          if (item) out.append(item);
        }
      }
      copies.set(node, out);
      return out;
    }
    function insert(node, parent) {
      const out = copy(node);
      if (!out) return;
      let next;
      for (let sibling = node.nextSibling; sibling; sibling = sibling.nextSibling) {
        const ref = copies.get(sibling);
        if (ref?.parentNode === parent) { next = ref; break; }
      }
      parent.insertBefore(out, next || null);
    }
    function syncControl({ target }) {
      const out = copies.get(target);
      if (!out) return;
      if (target.localName === "select") out.selectedIndex = target.selectedIndex;
      if (target.localName !== "input") return;
      if (target.type === "range") out.value = target.value;
      if (target.type === "checkbox" || target.type === "radio") out.checked = target.checked;
    }
    for (const svg of document.querySelectorAll("body > svg")) {
      const icons = copy(svg);
      if (icons) layer.prepend(icons);
    }
    const changes = new MutationObserver((records) => {
      if (session !== s) return;
      try {
        for (const { type, target, addedNodes, removedNodes, attributeName } of records) {
          const out = copies.get(target);
          if (!out) {
            if (target.parentNode === app && type === "attributes" && visibleRoot(target)) insert(target, copies.get(app));
            continue;
          }
          if (type === "characterData") out.data = target.data;
          else if (type === "attributes") syncAttr(target, out, attributeName);
          else {
            for (const node of removedNodes) {
              const old = copies.get(node);
              if (old?.parentNode === out) old.remove();
              copies.delete(node);
            }
            for (const node of addedNodes) if (node.parentNode === target) insert(node, out);
          }
        }
      } catch (e) { once(e); uiUnavailable(s); }
    });
    let busy = false, dirty = false;
    function flush() {
      if (busy || !dirty || session !== s || !s.ui) return;
      let image;
      try {
        image = canvas.captureElementImage(layer);
        s.worker.postMessage({ type: "overlay", image }, [image]);
        busy = true;
        dirty = false;
      } catch (e) {
        image?.close();
        once(e);
        uiUnavailable(s);
      }
    }
    function paint() { dirty = true; flush(); }
    function detach() {
      changes.disconnect();
      app.removeEventListener("input", syncControl, true);
    }
    function attach(root) {
      app = root;
      mount.replaceChildren(copy(root));
      changes.observe(root, { childList: true, attributes: true, attributeFilter: attributes, subtree: true, characterData: true });
      root.addEventListener("input", syncControl, true);
    }
    function refresh() {
      if (app.isConnected) return;
      detach();
      mount.replaceChildren();
      const root = byId("app");
      if (root) attach(root);
    }
    function stop() {
      detach();
      canvas.removeEventListener("paint", paint);
      host.remove();
    }
    attach(app);
    canvas.addEventListener("paint", paint);
    document.body.append(host);
    return { surface, refresh, stop, painted() { busy = false; flush(); } };
  }

  function connectSound(s) {
    if (!saved.audio && !saved.mic) return null;
    const b = window.BAWK;
    const game = saved.audio && b?.gainNode && b.audioCtx?.createMediaStreamDestination && b.audioCtx.state !== "closed";
    if (!game && !saved.mic) return null;
    try {
      const ctx = game ? b.audioCtx : (s.ownedCtx = new AudioContext({ sampleRate: 48000 }));
      s.audioDest = ctx.createMediaStreamDestination();
      if (game) {
        if (saved.mic) {
          s.gameGain = ctx.createGain();
          s.gameGain.connect(s.audioDest);
        }
        s.audioNode = b.gainNode;
        s.audioNode.connect(s.gameGain || s.audioDest);
        s.gameSound = true;
      } else if (saved.audio) audioNotice = "Game audio unavailable; capturing microphone only.";
      return s.audioDest.stream.getAudioTracks()[0];
    } catch (err) {
      releaseAudio(s);
      audioNotice = "Audio capture unavailable; recording video only.";
      once(err);
      return null;
    }
  }
  function releaseMic(s) {
    try { s.micNode?.disconnect(); } catch (_) {}
    if (s.micTrack) {
      s.micTrack.onmute = s.micTrack.onunmute = null;
      s.micEnd = performance.timeOrigin + performance.now();
    }
    stopTracks(s.micStream);
    s.micStream = s.micNode = s.micTrack = null;
    s.micPending = false;
    if (s.gameGain) s.gameGain.gain.value = 1;
  }
  function releaseAudio(s) {
    releaseMic(s);
    try { s.audioNode?.disconnect(s.gameGain || s.audioDest); } catch (_) {}
    try { s.gameGain?.disconnect(); } catch (_) {}
    stopTracks(s.audioDest?.stream);
    s.audioDest = s.audioNode = s.gameGain = null;
    if (s.ownedCtx) {
      s.ownedCtx.close().catch(() => {});
      s.ownedCtx = null;
    }
  }
  function micUnavailable(s, reason) {
    if (!running || session !== s || !s.audioDest) return;
    if (s.gameSound) releaseMic(s);
    else releaseAudio(s);
    saved.mic = false;
    persistSettings();
    if (panel?.page === "settings") {
      panel.draft.mic = false;
      if (panel.body.querySelector("[data-microphone]:checked")) showSettings(panel);
    }
    audioNotice = reason + " Enable Microphone in Settings to retry.";
    notify(audioNotice);
  }
  async function connectMicrophone(s) {
    s.micPending = true;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      if (session !== s || !running || !saved.mic || !s.audioDest || document.hidden || (!saved.fullSession && !inMatch())) return;
      const track = stream.getAudioTracks()[0];
      if (track?.readyState !== "live") throw new Error("Microphone disconnected");
      const ctx = s.audioDest.context;
      if (s.ownedCtx && ctx.state === "suspended") ctx.resume().catch(() => micUnavailable(s, "Microphone unavailable."));
      s.micNode = ctx.createMediaStreamSource(stream);
      s.micNode.connect(s.audioDest);
      if (s.gameGain) s.gameGain.gain.value = 0.65;
      s.micTrack = track;
      s.micStream = stream;
      s.micStart = performance.timeOrigin + performance.now();
      stream = null;
      track.onended = () => micUnavailable(s, "Microphone disconnected.");
      track.onmute = track.onunmute = () => paintStatus();
    } catch (e) {
      micUnavailable(s, e.name === "NotAllowedError" ? "Microphone permission denied." : "Microphone unavailable.");
    } finally {
      stopTracks(stream);
      s.micPending = false;
      if (session === s) paintStatus();
    }
  }
  function releaseInputs(s) {
    const caf = (window.__shNativeRAF && window.__shNativeRAF.cancel) || cancelAnimationFrame;
    if (s.pump != null) caf(s.pump);
    s.pump = null;
    s.ui?.stop();
    s.ui = null;
    releaseAudio(s);
    stopTracks(s.gameStream);
    s.gameStream = null;
  }
  function destroy(s) {
    clearTimeout(s.timeout);
    closing.delete(s);
    releaseInputs(s);
    s.worker?.terminate();
    if (s.url) URL.revokeObjectURL(s.url);
    s.url = s.worker = null;
  }
  function endSession(forceDownload = false) {
    const s = session;
    if (!s) return;
    session = null;
    manual = false;
    const pending = highlight?.label || "";
    resetHighlights();
    if (!s.worker) { destroy(s); return; }
    closing.add(s);
    s.worker.postMessage({ type: "stop", pending, forceDownload: !!forceDownload });
    releaseInputs(s);
    s.timeout = setTimeout(() => destroy(s), 15000);
  }
  function disarm(reason = "", forceDownload = false) {
    manual = false;
    endSession(forceDownload);
    if (reason) notify(reason);
  }
  function failed(s, reason) {
    if (session === s) {
      session = null;
      manual = false;
      resetHighlights();
      errorText = reason;
      notify(reason);
    }
    destroy(s);
  }

  function canvasTrack(s, fps) {
    const clampedFps = Math.min(MAX_FPS, fps);
    const paced = saved.smooth &&
      typeof window.CanvasCaptureMediaStreamTrack?.prototype.requestFrame === "function";
    s.gameStream = s.canvas.captureStream(paced ? 0 : clampedFps);
    const track = s.gameStream.getVideoTracks()[0];
    if (!paced) return track;
    const period = 1000 / clampedFps;
    let due = 0, last = -Infinity, previous = 0, refresh = 0;
    s.deferred = 0;
    s.easeUntil = 0;
    const raf = (window.__shNativeRAF && window.__shNativeRAF.request) || requestAnimationFrame;
    function draw(t) {
      if (session !== s) return;
      s.pump = raf(draw);
      const delta = t - previous;
      previous = t;
      if (delta > 0 && delta < 40 && delta < t) {
        if (!refresh) refresh = delta;
        else refresh += (delta - refresh) * (delta < refresh ? 0.2 : 0.025);
      }
      const step = t < s.easeUntil ? period * 2 : period;
      if (t < due - Math.min(step * 0.25, refresh * 0.45) || t - last < step * 0.52) return;
      if (refresh && refresh < step * 0.7 && delta > refresh * 1.65 && t - last < step * 1.3) {
        s.deferred++;
        return;
      }
      track.requestFrame();
      last = t;
      due = Math.max(due + step, t + step * 0.7);
    }
    s.pump = raf(draw);
    return track;
  }

  function startSession(canvas) {
    if (session || errorText) return;
    const profile = profileFor(saved);
    const s = session = {
      canvas,
      name: String(data().game?.myName || "").slice(0, 32),
      map: String(data().game?.mapName || "").slice(0, 40),
      stats: {},
      started: performance.now()
    };
    try {
      if (!window.isSecureContext || !window.MediaStreamTrackProcessor || !window.VideoEncoder || !window.Worker) {
        throw new Error("Replay recording requires WebCodecs (Chromium / WebView2 on HTTPS).");
      }
      const track = canvasTrack(s, profile[3]);
      track.onended = () => { if (session === s) endSession(saved.fullSession && saved.autoDownloadSession); };
      audioNotice = "";
      const audioTrack = connectSound(s);
      const process = (t, maxBufferSize) => new MediaStreamTrackProcessor({ track: t, maxBufferSize }).readable;
      const video = process(track, 1);
      const audio = audioTrack ? process(audioTrack, 6) : null;
      const source = '"use strict";\n' + avcCodec.toString() + "\n" + mp4.toString() + "\n(" + recorderWorker.toString() + ")();";
      s.url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
      const worker = s.worker = new Worker(s.url, { name: "SolasReplayMod" });
      URL.revokeObjectURL(s.url);
      s.url = null;
      worker.onerror = (e) => failed(s, e.message || "Recorder worker blocked.");
      worker.onmessageerror = () => failed(s, "Could not transfer recorded media.");
      worker.onmessage = ({ data: m }) => {
        if (m.type === "clip") { persistClip(m, s).catch(once); return; }
        if (m.type === "done") {
          if (session === s) failed(s, m.message || "Capture stopped.");
          else destroy(s);
          return;
        }
        if (!running) return;
        if (session !== s) {
          if (m.type === "note" && closing.has(s)) notify(m.message);
          return;
        }
        if (m.type === "painted") { s.ui?.painted(); return; }
        if (m.type === "uiError") { uiUnavailable(s); return; }
        if (m.type === "pressure") { s.easeUntil = performance.now() + 500; return; }
        if (m.type === "limit") {
          manual = false;
          if (!saved.enabled && !saved.fullSession) endSession(false);
          paintStatus();
          return;
        }
        if (m.type === "audioError") {
          releaseAudio(s);
          audioNotice = m.message;
          notify(m.message);
        }
        if (m.type === "note") notify(m.message);
        if (m.type === "stats") {
          if (m.actual == null && s.stats?.actual != null) m.actual = s.stats.actual;
          s.stats = m;
          if (m.frames && !s.ready) {
            s.ready = true;
            notify(saved.fullSession ? "Entire session capture active." : manual ? "Recording started." :
              "Instant replay ready" + (saved.saveKey ? " · " + keyName(saved.saveKey) + " to save" : ""));
          }
          paintStatus();
        }
      };
      if (saved.source === "ui") {
        try { s.ui = gameOverlay(s); }
        catch (e) { once(e); uiUnavailable(s); }
      }
      const surface = s.ui?.surface;
      const transfer = audio ? [video, audio] : [video];
      if (surface) transfer.push(surface);
      worker.postMessage({
        type: "start",
        video,
        audio,
        surface,
        profile,
        seconds: saved.seconds,
        replay: saved.enabled,
        record: manual || saved.fullSession,
        fullSession: saved.fullSession,
        smooth: saved.smooth
      }, transfer);
      if (saved.mic && audioTrack) connectMicrophone(s);
    } catch (err) { failed(s, err.message); }
  }

  function saveReplay(label = "Instant replay") {
    if (!saved.enabled) { notify("Enable Instant Replay first."); return false; }
    if (!session?.ready) { notify(errorText || "Replay buffer is warming up."); return false; }
    if (storageLimit()) return false;
    session.worker.postMessage({ type: "save", label });
    return true;
  }

  function exportSession() {
    if (!running) return false;
    if (session?.stats?.recording) {
      manual = false;
      if (saved.fullSession) {
        saved.fullSession = false;
        persistSettings();
        if (solasSyncFn) solasSyncFn();
      }
      session.worker.postMessage({ type: "record", enabled: false, forceDownload: true });
      notify("Exporting session recording to Downloads...");
      paintStatus();
      return true;
    }
    database((rows) => rows.getAll()).then((rows) => {
      const sorted = (rows || []).sort((a, b) => b.at - a.at);
      const latest = sorted[0];
      if (!latest) {
        notify("No recorded clips yet. Start recording or save a replay first.");
        return;
      }
      return database((_, files) => files.get(latest.id)).then((file) => {
        if (file) {
          download(file, latest);
          notify("Exported " + clipTitle(latest) + " to Downloads.");
        }
      });
    }).catch((e) => notify("Export failed: " + e.message));
    return true;
  }

  function record() {
    if (!running || document.hidden) return false;
    const activeRec = manual || !!(saved.fullSession && session?.stats?.recording);
    if (activeRec) {
      manual = false;
      const wasFull = saved.fullSession;
      if (wasFull) {
        saved.fullSession = false;
        persistSettings();
        if (solasSyncFn) solasSyncFn();
      }
      if (!session) {
        notify("Recording cancelled.");
      } else {
        const autoExport = wasFull ? saved.autoDownloadSession : saved.download;
        if (saved.enabled) session.worker.postMessage({ type: "record", enabled: false, forceDownload: autoExport });
        else endSession(autoExport);
        notify(autoExport ? "Saving & exporting to Downloads..." : "Saving recording to Gallery...");
      }
      return true;
    }
    if (storageLimit()) return false;
    errorText = "";
    manual = true;
    if (session) {
      session.worker.postMessage({ type: "record", enabled: true, fullSession: saved.fullSession });
      paintStatus();
    } else {
      noteUntil = 0;
      tick();
    }
    return manual;
  }

  function toggleReplay() {
    const isOn = !errorText && saved.enabled;
    errorText = "";
    configure({ enabled: !isOn });
    if (isOn) notify(manual || saved.fullSession ? "Replay buffer off. Recording continues." : "Instant replay paused.");
    else notify("Instant replay active.");
  }

  /* ---- Highlight Hooks ---- */
  const MARK = Symbol.for("ssReplayMod.kill");
  let bestChanged = false;
  let hooked = null, highlight = null, kills = [], cooldown = 0;
  function resetHighlights() {
    clearTimeout(highlight?.timer);
    highlight = null;
    kills = [];
    cooldown = 0;
  }
  function onKill(streak) {
    if (!saved.enabled || !session?.ready || saved.auto === "off" || data().ui?.game?.spectate) return;
    const now = performance.now();
    if (streak <= 1) kills = [];
    kills.push(now);
    kills = kills.filter((t) => now - t <= 6000);
    const all = saved.auto === "all";
    const milestone = (all || saved.auto === "streak") && streak >= 5 && streak % 5 === 0;
    const combo = (all || saved.auto === "combo") && kills.length >= 3 && now >= cooldown;
    const best = (all || saved.auto === "best") && streak >= 3 && streak > saved.best;
    if (best) {
      saved.best = streak;
      bestChanged = true;
    }
    if (!milestone && !combo && (!best || now < cooldown)) return;
    if (!highlight) highlight = { start: now };
    const h = highlight;
    if (best) h.label = "Best streak · " + streak;
    else if (milestone) h.label = streak + " kill streak";
    else if (!h.label?.includes("streak")) h.label = kills.length + " quick kills";
    clearTimeout(h.timer);
    h.timer = setTimeout(() => {
      if (highlight !== h) return;
      highlight = null;
      cooldown = performance.now() + 8000;
      saveReplay(h.label);
    }, Math.max(1000, Math.min(2200, h.start + 5000 - now)));
  }
  function unhook() {
    if (!hooked) return;
    const { app, wrap, orig } = hooked;
    hooked = null;
    wrap[MARK].live = false;
    try { if (app.shellIngameNotification === wrap) app.shellIngameNotification = orig; } catch (_) {}
  }
  function hook() {
    const app = window.vueApp, orig = app?.shellIngameNotification;
    if (hooked && hooked.app === app && hooked.wrap === orig) return;
    unhook();
    if (typeof orig !== "function") return;
    const state = { live: true };
    function wrap(item) {
      if (state.live && running) {
        try { if (item?.type === 0) onKill(Number(item.streak) || 1); } catch (e) { once(e); }
      }
      return orig.apply(this, arguments);
    }
    wrap[MARK] = state;
    try {
      app.shellIngameNotification = wrap;
      if (app.shellIngameNotification === wrap) hooked = { app, orig, wrap };
    } catch (err) { once(err); }
  }

  /* ---- IndexedDB Clip Library ---- */
  const unsaved = new Map();
  let autoBytes = 0;
  function storageLimit() {
    let count = 0;
    for (const { row } of unsaved.values()) count += row.bytes;
    if (count < 240 * MiB) return false;
    notify("Download and clear temporary clips in Gallery first.");
    return true;
  }
  function database(operation, write = false) {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") return reject(new Error("IndexedDB unavailable"));
      const open = indexedDB.open(STORE, 1);
      open.onupgradeneeded = () => {
        open.result.createObjectStore("rows", { keyPath: "id" });
        open.result.createObjectStore("files");
      };
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const db = open.result;
        try {
          const tx = db.transaction(["rows", "files"], write ? "readwrite" : "readonly");
          const result = operation(tx.objectStore("rows"), tx.objectStore("files"));
          tx.oncomplete = () => resolve(result?.result);
          tx.onabort = () => reject(tx.error || new Error("Storage unavailable"));
        } catch (err) { reject(err); }
        finally { db.close(); }
      };
    });
  }
  const counterKey = ["clipNumbers"];
  let temporaryNumber = 0;
  const clipKind = (row) => row.fullSession || row.label.startsWith("Full Session") ? "session"
    : row.label.startsWith("Recording") ? "recording"
    : row.label === "Instant replay" ? "replay" : "highlight";
  function clipTitle(row) {
    if (!row.number) return row.label;
    const n = "#" + row.number;
    const kind = clipKind(row);
    if (kind === "session") return row.label.replace("Full Session", "Session " + n);
    if (kind === "recording") return row.label.replace("Recording", "Recording " + n);
    return kind === "replay" ? row.label + " " + n : n + " · " + row.label;
  }
  function numberLegacy(list, counts, rows) {
    for (const item of list) {
      const kind = clipKind(item);
      if (item.number) counts[kind] = Math.max(counts[kind] || 0, item.number);
    }
    for (const item of list.sort((a, b) => a.at - b.at)) {
      if (item.number) continue;
      const kind = clipKind(item);
      item.number = counts[kind] = (counts[kind] || 0) + 1;
      rows?.put(item);
    }
  }
  function saveNumbered(row, file) {
    return database((rows, files) => {
      const request = files.get(counterKey);
      request.onsuccess = () => {
        const counts = request.result || { session: 0, recording: 0, replay: 0, highlight: 0 };
        function commit() {
          if (row) {
            const k = clipKind(row);
            row.number = counts[k] = (counts[k] || 0) + 1;
            rows.add(row);
            files.add(file, row.id);
          }
          files.put(counts, counterKey);
        }
        if (row && request.result) commit();
        else rows.getAll().onsuccess = (e) => {
          numberLegacy(e.target.result, counts, rows);
          commit();
        };
      };
    }, true);
  }
  async function persistClip(m, s) {
    const { map, name } = s;
    const mic = m.hasAudio && s.micStart < m.endMs && (s.micEnd ?? Infinity) > m.startMs;
    const row = {
      id: crypto.randomUUID(),
      at: Date.now(),
      map,
      name,
      label: m.label,
      fullSession: !!m.isFullSession,
      bytes: m.blob.size,
      duration: m.duration,
      width: m.width,
      height: m.height,
      hasAudio: m.hasAudio && !!(s.gameSound || mic),
      mic,
      gameSound: !!s.gameSound
    };
    const file = { blob: m.blob, index: m.index };
    const automatic = clipKind(row) === "highlight";
    try {
      await saveNumbered(row, file);
      notify(clipTitle(row) + " saved · " + clock(Math.round(row.duration)));
      if (automatic && running && (autoBytes += row.bytes) >= 512 * MiB) {
        configure({ auto: "off" });
        autoBytes = 0;
        notify("Auto-save paused after 512 MB. Check Gallery.");
      }
    } catch (err) {
      once(err);
      row.number = "T" + ++temporaryNumber;
      unsaved.set(row.id, { row, file });
      if (running) {
        configure({ auto: "off" });
        notify("Storage full; clip kept temporarily in Gallery.");
      }
    }
    const shouldDownload = saved.download || m.forceDownload || (row.fullSession && saved.autoDownloadSession);
    if (running && shouldDownload) download(file, row);
    if (panel?.page === "gallery") await loadList(panel, row.id);
  }

  /* ---- MKV Remux Worker ---- */
  async function matroska(file) {
    const idx = file.index instanceof Blob ? JSON.parse(await file.index.text()) : file.index;
    const { v, a, width, height, fps, avcc, asc, rate, channels, opus } = idx;
    const bytes = (...nums) => Uint8Array.of(...nums);
    const uint = (n, len = Math.max(1, Math.ceil(Math.log2(n + 1) / 8))) => {
      const d = new Uint8Array(len);
      for (let j = len - 1; j >= 0; j--) { d[j] = n % 256; n = Math.floor(n / 256); }
      return d;
    };
    function sz(n) {
      let len = 1;
      while (n >= 2 ** (7 * len) - 1) len++;
      return uint(n + 2 ** (7 * len), len);
    }
    const concat = (...parts) => {
      const dest = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
      let off = 0;
      for (const p of parts) { dest.set(p, off); off += p.length; }
      return dest;
    };
    const text = (s) => new TextEncoder().encode(s);
    const tag = (id, ...parts) => {
      if (typeof parts[0] === "number") parts[0] = uint(parts[0]);
      if (typeof parts[0] === "string") parts[0] = text(parts[0]);
      return concat(uint(id), sz(parts.reduce((n, p) => n + p.length, 0)), ...parts);
    };
    const flt = (n) => {
      const b = new Uint8Array(8);
      new DataView(b.buffer).setFloat64(0, n);
      return b;
    };
    const ebml = tag(0x1a45dfa3, tag(0x4286, 1), tag(0x42f7, 1), tag(0x42f2, 4),
      tag(0x42f3, 8), tag(0x4282, "matroska"), tag(0x4287, 4), tag(0x4285, 2));
    const video = tag(0xae, tag(0xd7, 1), tag(0x73c5, 1), tag(0x83, 1), tag(0x9c, 0),
      tag(0x86, "V_MPEG4/ISO/AVC"), tag(0x63a2, Uint8Array.from(avcc)),
      tag(0x23e383, Math.round(1e9 / fps)), tag(0xe0, tag(0xb0, width), tag(0xba, height)));
    let audio = bytes();
    if (a.length) {
      const header = opus ? concat(text("OpusHead"), bytes(1, channels, 56, 1, 128, 187, 0, 0, 0, 0, 0)) : Uint8Array.from(asc);
      audio = tag(0xae, tag(0xd7, 2), tag(0x73c5, 2), tag(0x83, 2), tag(0x9c, 0),
        tag(0x86, opus ? "A_OPUS" : "A_AAC"), tag(0x63a2, header),
        opus ? concat(tag(0x56aa, 6500000), tag(0x56bb, 80000000)) : bytes(),
        tag(0xe1, tag(0xb5, flt(rate)), tag(0x9f, channels)));
    }
    const tracks = tag(0x1654ae6b, video, audio);
    const zero = v[0].t;
    const time = (s) => Math.round((s.t - zero) / 1000);
    const duration = Math.max(time(v.at(-1)) + v.at(-1).d / 1000, a.length ? time(a.at(-1)) + a.at(-1).d / 1000 : 0);
    const info = tag(0x1549a966, tag(0x2ad7b1, 1000000), tag(0x4489, flt(duration)),
      tag(0x4d80, "ShellShockers Replay Mod"), tag(0x5741, "ShellShockers Replay Mod"));
    const seek = (id, pos) => tag(0x4dbb, tag(0x53ab, uint(id)), tag(0x53ac, uint(pos, 4)));
    const directory = (first, last) => tag(0x114d9b74, seek(0x1549a966, first),
      seek(0x1654ae6b, first + info.length), seek(0x1c53bb6b, last));
    const seekSize = directory(0, 0).length;
    let pos = seekSize + info.length + tracks.length;
    const clusters = [], cues = [];
    let i = 0, j = 0, vo = idx.start, ao = idx.audioStart;
    while (i < v.length) {
      const base = time(v[i]);
      let vi = i, ai = j, vn = 0, an = 0;
      do { vn += v[i++].n; } while (i < v.length && !v[i].key && time(v[i]) - base < 30000);
      const next = i === v.length ? Infinity : time(v[i]);
      while (j < a.length && time(a[j]) < next && time(a[j]) - base < 32000) an += a[j++].n;
      const [vb, ab] = await Promise.all([file.blob.slice(vo, vo + vn).arrayBuffer(), file.blob.slice(ao, ao + an).arrayBuffer()]);
      vo += vn; ao += an;
      if (v[vi].key) cues.push(tag(0xbb, tag(0xb3, base), tag(0xb7, tag(0xf7, 1), tag(0xf1, pos))));
      let vp = 0, ap = 0;
      const blocks = [tag(0xe7, base)];
      while (vi < i || ai < j) {
        const isV = ai >= j || (vi < i && time(v[vi]) <= time(a[ai]));
        const s = isV ? v[vi++] : a[ai++];
        const ts = time(s) - base;
        if (ts < -32768 || ts > 32767) throw new Error("Timestamp gap; download as MP4 instead.");
        const payload = new Uint8Array(isV ? vb : ab, isV ? vp : ap, s.n);
        blocks.push(bytes(0xa3), sz(s.n + 4), bytes(isV ? 0x81 : 0x82, ts >> 8, ts, !isV || s.key ? 0x80 : 0), payload);
        if (isV) vp += s.n; else ap += s.n;
      }
      const len = blocks.reduce((n, b) => n + b.length, 0);
      const cluster = new Blob([uint(0x1f43b675), sz(len), ...blocks]);
      pos += cluster.size;
      clusters.push(cluster);
    }
    const index = tag(0x1c53bb6b, ...cues);
    return new Blob([ebml, uint(0x18538067), sz(pos + index.length), directory(seekSize, pos),
      info, tracks, ...clusters, index], { type: "video/x-matroska" });
  }

  const exports = new Map();
  let remux = null;
  function download(file, row, suffix = "", format = saved.format) {
    if (format === "mp4") return writeFile(file.blob, row, suffix + ".mp4");
    if (remux) { notify("An MKV export is already running; clip saved in Gallery."); return; }
    const code = matroska.toString() + "\nself.onmessage = e => matroska(e.data).then(blob => postMessage({blob})).catch(e => postMessage({error:e.message}));";
    const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    try { remux = new Worker(url, { name: "SolasReplayMKV" }); }
    finally { URL.revokeObjectURL(url); }
    const job = remux;
    const finish = ({ blob, error }) => {
      if (job !== remux) return;
      job.terminate();
      remux = null;
      if (!running) return;
      if (error || !blob) notify(error || "MKV export failed; try MP4.");
      else { writeFile(blob, row, suffix + ".mkv"); notify("Exported MKV to Downloads."); }
    };
    job.onmessage = (e) => finish(e.data);
    job.onerror = job.onmessageerror = () => finish({});
    try { job.postMessage(file); notify("Preparing MKV for Downloads..."); } catch (err) { finish({ error: err.message }); }
  }
  function writeFile(blob, row, suffix) {
    const url = URL.createObjectURL(blob);
    const a = el("a");
    const stamp = new Date(row.at).toISOString().replace(/[:.]/g, "-").slice(0, 19);
    const prefix = row.fullSession ? "ShellShockers-Replay-Session-" : "ShellShockers-Replay-";
    a.href = url;
    a.download = prefix + stamp + suffix;
    document.body.append(a);
    a.click();
    a.remove();
    const id = setTimeout(() => { URL.revokeObjectURL(url); exports.delete(url); }, 30000);
    exports.set(url, id);
  }
  async function trim(file, from, to) {
    const index = JSON.parse(await file.index.text());
    const { v, a, start, audioStart } = index;
    const begin = v[0].t + from * 1e6, end = v[0].t + to * 1e6;
    const first = v.findLast((s) => s.key && s.t <= begin) || v[0];
    function slice(track, offset) {
      let pos = offset, n = 0;
      const list = [];
      for (const sample of track) {
        if (sample.t < first.t) { pos += sample.n; continue; }
        if (sample.t >= end) break;
        n += sample.n;
        list.push(sample);
      }
      return { list, blob: file.blob.slice(pos, pos + n) };
    }
    const video = slice(v, start), audio = slice(a, audioStart);
    if (!video.list.length) throw new Error("Choose a longer trim range.");
    return mp4({ ...index, v: video.list, a: audio.list }, video.blob, audio.blob);
  }

  async function exportWorker({ data: { file, vertical, title, subtitle } }) {
    let enc, dec;
    try {
      const idx = file.index instanceof Blob ? JSON.parse(await file.index.text()) : file.index;
      const { v, avcc } = idx;
      const width = vertical ? 720 : Math.min(1920, idx.width);
      const height = vertical ? 1280 : Math.min(1080, idx.height);
      const canvas = new OffscreenCanvas(width, height), ctx = canvas.getContext("2d", { alpha: false });
      const packets = [], parts = [];
      let error, offset = idx.start, i = 0, out = 0;
      const fail = (e) => { error = e; };
      enc = new VideoEncoder({
        error: fail,
        output(chunk, meta) {
          const d = meta.decoderConfig?.description;
          if (d) idx.avcc = Array.from(new Uint8Array(d));
          const bytes = new Uint8Array(chunk.byteLength);
          chunk.copyTo(bytes);
          packets.push(bytes);
          if (v[out]) { v[out].key = chunk.type === "key"; v[out].n = bytes.length; }
          out++;
        }
      });
      const fps = Math.min(60, idx.fps);
      const cfg = {
        codec: avcCodec(width, height, fps), width, height, framerate: fps, avc: { format: "avc" },
        bitrate: idx.bitrate || Math.min(32000000, Math.max(10000000, Math.round(width * height * fps * 0.22))),
        bitrateMode: "variable",
        hardwareAcceleration: "prefer-hardware",
        latencyMode: "realtime"
      };
      if (!(await VideoEncoder.isConfigSupported(cfg)).supported) cfg.hardwareAcceleration = "no-preference";
      enc.configure(cfg);
      let next = 0;
      dec = new VideoDecoder({
        error: fail,
        output(frame) {
          try {
            const scale = Math.max(width / frame.displayWidth, height / frame.displayHeight);
            const w = frame.displayWidth * scale, h = frame.displayHeight * scale;
            ctx.drawImage(frame, (width - w) / 2, (height - h) / 2, w, h);
            const t = (frame.timestamp - v[0].t) / 1e6;
            if (title && t < 2) {
              ctx.save();
              const unit = Math.min(width, height) / 720;
              ctx.scale(unit, unit);
              ctx.translate(width / (2 * unit), height / unit * 0.14);
              ctx.globalAlpha = Math.min(1, (2 - t) * 3);
              ctx.fillStyle = "rgba(11,11,15,0.88)";
              ctx.fillRect(-306, -50, 612, 108);
              ctx.fillStyle = "#f59e0b";
              ctx.fillRect(-306, 53, 612, 5);
              ctx.textAlign = "center";
              ctx.font = "800 34px sans-serif";
              ctx.fillStyle = "#f8fafc";
              ctx.fillText(title, 0, -4, 564);
              ctx.font = "600 22px sans-serif";
              ctx.fillStyle = "#94a3b8";
              ctx.fillText(subtitle, 0, 32, 564);
              ctx.restore();
            }
            const sample = v[next++];
            const output = new VideoFrame(canvas, { timestamp: frame.timestamp, duration: sample.d });
            try { enc.encode(output, { keyFrame: sample.key }); } finally { output.close(); }
          } catch (e) { fail(e); }
          finally { frame.close(); }
        }
      });
      const codec = "avc1." + avcc.slice(1, 4).map((x) => x.toString(16).padStart(2, "0")).join("");
      dec.configure({ codec, description: Uint8Array.from(avcc), optimizeForLatency: true });
      while (i < v.length) {
        const first = i;
        let bytes = 0;
        do { bytes += v[i++].n; } while (i < v.length && !v[i].key);
        const data = new Uint8Array(await file.blob.slice(offset, offset + bytes).arrayBuffer());
        offset += bytes;
        let pos = 0;
        for (let j = first; j < i; j++) {
          const { t, d, n, key } = v[j];
          dec.decode(new EncodedVideoChunk({ type: key ? "key" : "delta", timestamp: t, duration: d, data: data.subarray(pos, pos + n) }));
          pos += n;
        }
        await dec.flush();
        await enc.flush();
        if (error) throw error;
        if (out !== i) throw new Error("Export encoder dropped a frame.");
        parts.push(new Blob(packets));
        packets.length = 0;
        postMessage({ progress: Math.floor(i / v.length * 100) });
      }
      const { blob, index } = mp4({ ...idx, width, height }, new Blob(parts), file.blob.slice(idx.audioStart));
      postMessage({ blob, index: new Blob([JSON.stringify(index)]) });
    } catch (e) { postMessage({ error: e.message }); }
    finally { dec?.close(); enc?.close(); self.close(); }
  }
  function render(p, file, item, vertical, intro, btn) {
    if (inMatch()) { notify("Leave the active match before rendering edits."); return; }
    if (p.cancelRender) { p.cancelRender(); return; }
    p.video.pause();
    const url = URL.createObjectURL(new Blob([avcCodec.toString(), "\n", mp4.toString(), "\nself.onmessage=", exportWorker.toString()],
      { type: "text/javascript" }));
    let worker;
    try { worker = new Worker(url, { name: "SolasReplayExport" }); }
    finally { URL.revokeObjectURL(url); }
    const original = btn.textContent;
    const cancel = p.cancelRender = () => {
      worker.terminate();
      p.cancelRender = null;
      btn.textContent = original;
    };
    btn.textContent = "Cancel · 0%";
    worker.onerror = () => { cancel(); notify("Video export failed."); };
    worker.onmessage = ({ data: m }) => {
      if (panel !== p || p.cancelRender !== cancel) return;
      if (m.progress != null) { btn.textContent = "Cancel · " + m.progress + "%"; return; }
      cancel();
      if (m.error) notify("Export failed: " + m.error);
      else download(m, item, vertical ? "-vertical" : "-edited");
    };
    const name = item.name || String(data().game?.myName || "Shell Shockers").slice(0, 32);
    worker.postMessage({ file, vertical, title: intro ? name : "", subtitle: [item.map, item.label].filter(Boolean).join("  /  ") });
  }

  /* ---- Sleek Dark Solas Studio UI ---- */
  const CSS = `
#settings_misc.settings-columns > .f_col:has(> #ss-replay-mod-launch) { grid-row:span 2; }
#settings_misc.settings-columns:has(> .f_col > #ss-replay-mod-launch) { grid-template-rows:auto 1fr; }
#settings_misc.settings-tab-hidden #ss-replay-mod-launch { display:none; }
#ss-replay-mod-launch { margin-top:8px; align-self:flex-start; }
#ss-replay-mod-toolbar > i { pointer-events:none; }
#ss-replay-mod-hud {
  display:flex; align-items:center; gap:7px; width:max-content; min-width:96px; max-width:190px;
  margin:6px auto 0; padding:4px 10px; border-radius:999px; pointer-events:none;
  font:700 11px/1.25 "JetBrains Mono",Consolas,monospace; letter-spacing:0.04em;
  color:#ededf0; background:rgba(11,11,15,0.88); border:1px solid rgba(255,255,255,0.14);
  box-shadow:0 4px 14px rgba(0,0,0,0.42); backdrop-filter:blur(8px);
}
#ss-replay-mod-hud::before {
  content:""; width:7px; height:7px; border-radius:50%; background:#f59e0b; flex-shrink:0;
}
#ss-replay-mod-hud[data-state=rec]::before { background:#ef4444; box-shadow:0 0 8px #ef4444; }
#ss-replay-mod-hud[data-state=saved]::before { background:#34d399; }
#ss-replay-mod {
  --sr-bg:var(--solas-bg,#0b0b0e);
  --sr-surface:var(--solas-surface,#13141a);
  --sr-surface-hi:var(--solas-surface-hover,#1a1c24);
  --sr-border:var(--solas-border,rgba(255,255,255,0.09));
  --sr-border-hi:var(--solas-border-hi,rgba(255,255,255,0.18));
  --sr-text:var(--solas-text,#ededf2);
  --sr-muted:var(--solas-muted,#9699a8);
  --sr-accent:var(--solas-accent,#f59e0b);
  --sr-accent-ink:var(--solas-accent-ink,#09090b);
  font:500 13px/1.45 "Inter",system-ui,-apple-system,"Segoe UI",sans-serif;
  color:var(--sr-text); background:linear-gradient(165deg,var(--sr-bg),#08090c);
  width:720px; max-width:95vw; max-height:92vh; margin:auto; inset:0; padding:0;
  border:1px solid var(--sr-border-hi); border-radius:14px;
  box-shadow:0 24px 64px rgba(0,0,0,0.72),0 0 0 1px rgba(255,255,255,0.04);
  position:fixed; overflow:hidden; display:flex; flex-direction:column;
  z-index:2147483647; user-select:none; text-align:left;
}
#ss-replay-mod[data-page=settings] { width:790px; }
#ss-replay-mod[data-page=gallery] { width:920px; }
#ss-replay-mod::backdrop { background:rgba(4,5,8,0.74); backdrop-filter:blur(7px); }
#ss-replay-mod:not([open]),#ss-replay-mod [hidden],#ss-replay-mod-hud[hidden] { display:none!important; }
#ss-replay-mod * { box-sizing:border-box; text-shadow:none; letter-spacing:normal; }
#ss-replay-mod .sr-head {
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  padding:14px 18px; background:rgba(255,255,255,0.02); border-bottom:1px solid var(--sr-border); flex-shrink:0;
}
#ss-replay-mod .sr-brand { display:flex; align-items:center; gap:9px; min-width:0; }
#ss-replay-mod .sr-dot { width:9px; height:9px; border-radius:50%; background:var(--sr-muted); flex-shrink:0; }
#ss-replay-mod .sr-dot[data-mode=buffering] { background:#f59e0b; box-shadow:0 0 8px rgba(245,158,11,0.5); }
#ss-replay-mod .sr-dot[data-mode=recording] { background:#ef4444; box-shadow:0 0 10px rgba(239,68,68,0.85); }
#ss-replay-mod .sr-title { margin:0; font:800 13.5px/1.2 "Inter",system-ui,sans-serif; letter-spacing:0.04em; color:var(--sr-text); }
#ss-replay-mod .sr-badge {
  font:700 10px/1 "JetBrains Mono",Consolas,monospace; padding:4px 7px; border-radius:999px;
  background:rgba(255,255,255,0.06); border:1px solid var(--sr-border); color:var(--sr-muted); white-space:nowrap;
}
#ss-replay-mod .sr-seg {
  display:inline-flex; gap:3px; padding:3px; border-radius:9px;
  background:rgba(0,0,0,0.34); border:1px solid var(--sr-border);
}
#ss-replay-mod .sr-seg button {
  border:0; background:transparent; color:var(--sr-muted); font:600 12px/1.2 inherit;
  padding:6px 12px; border-radius:6px; cursor:pointer; transition:all .15s;
}
#ss-replay-mod .sr-seg button:hover { color:var(--sr-text); }
#ss-replay-mod .sr-seg button[aria-pressed=true] {
  background:var(--sr-surface-hi); color:var(--sr-text); box-shadow:0 1px 4px rgba(0,0,0,0.4);
}
#ss-replay-mod .sr-close {
  width:28px; height:28px; border-radius:7px; border:1px solid var(--sr-border);
  background:rgba(255,255,255,0.03); color:var(--sr-muted); font:700 16px/1 sans-serif;
  cursor:pointer; display:grid; place-items:center;
}
#ss-replay-mod .sr-close:hover { background:rgba(239,68,68,0.18); color:#fca5a5; border-color:rgba(239,68,68,0.4); }
#ss-replay-mod .sr-body { padding:18px; overflow:auto; flex:1; }
#ss-replay-mod .sr-foot {
  display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;
  padding:10px 18px; border-top:1px solid var(--sr-border); background:rgba(0,0,0,0.28);
  font-size:11px; color:var(--sr-muted); flex-shrink:0;
}
#ss-replay-mod .sr-note { color:var(--sr-accent); font-weight:600; min-height:16px; }
#ss-replay-mod .sr-credits { opacity:0.8; font-size:10.5px; margin-left:auto; }
#ss-replay-mod .sr-card {
  background:var(--sr-surface); border:1px solid var(--sr-border); border-radius:11px; padding:14px;
}
#ss-replay-mod .sr-status-card {
  display:flex; align-items:center; justify-content:space-between; gap:14px;
  background:linear-gradient(135deg,rgba(245,158,11,0.08),rgba(255,255,255,0.02));
  border:1px solid var(--sr-border-hi); border-radius:12px; padding:15px 16px; margin-bottom:12px;
}
#ss-replay-mod .sr-stat-title { font:800 16px/1.25 "Inter",system-ui,sans-serif; color:var(--sr-text); }
#ss-replay-mod .sr-mono { font:600 11.5px/1.4 "JetBrains Mono",Consolas,monospace; color:var(--sr-muted); margin-top:4px; }
#ss-replay-mod .sr-session-card {
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  background:var(--sr-surface); border:1px solid var(--sr-border); border-radius:11px;
  padding:12px 15px; margin-bottom:12px;
}
#ss-replay-mod .sr-actions-grid {
  display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px;
}
#ss-replay-mod .sr-btn {
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  border:1px solid var(--sr-border-hi); border-radius:9px; padding:10px 14px; min-height:38px;
  background:var(--sr-surface-hi); color:var(--sr-text); font:700 12.5px/1.2 inherit;
  cursor:pointer; transition:all .14s; white-space:nowrap;
}
#ss-replay-mod .sr-btn:hover:enabled { border-color:var(--sr-accent); filter:brightness(1.08); }
#ss-replay-mod .sr-btn:disabled { opacity:0.45; cursor:default; }
#ss-replay-mod .sr-btn-primary { background:var(--sr-accent); color:var(--sr-accent-ink); border-color:transparent; }
#ss-replay-mod .sr-btn-danger { background:rgba(220,38,38,0.2); border-color:rgba(239,68,68,0.5); color:#fecaca; }
#ss-replay-mod .sr-btn-emerald { background:rgba(16,185,129,0.18); border-color:rgba(52,211,153,0.45); color:#a7f3d0; }
#ss-replay-mod .sr-btn-lg { min-height:52px; font-size:13px; }
#ss-replay-mod kbd {
  font:700 10.5px/1 "JetBrains Mono",Consolas,monospace; padding:3px 6px; border-radius:5px;
  border:1px solid rgba(255,255,255,0.22); background:rgba(0,0,0,0.3); color:inherit;
}
#ss-replay-mod .sr-grid2 { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
#ss-replay-mod .sr-card h3 {
  margin:0 0 10px; font:800 11px/1 "JetBrains Mono",Consolas,monospace;
  text-transform:uppercase; letter-spacing:0.08em; color:var(--sr-muted);
}
#ss-replay-mod .sr-field { display:grid; gap:5px; margin-bottom:10px; font:600 12px/1.3 inherit; color:var(--sr-text); }
#ss-replay-mod .sr-select,#ss-replay-mod .sr-keybind {
  width:100%; height:34px; border-radius:7px; padding:0 10px;
  background:#0a0b0f; color:var(--sr-text); border:1px solid var(--sr-border-hi);
  font:600 12.5px/1 inherit; cursor:pointer; outline:none;
}
#ss-replay-mod .sr-select:focus,#ss-replay-mod .sr-keybind:focus { border-color:var(--sr-accent); }
#ss-replay-mod .sr-keybind { text-align:center; width:110px; font-family:"JetBrains Mono",Consolas,monospace; }
#ss-replay-mod .sr-keyrow {
  display:flex; align-items:center; justify-content:space-between; gap:10px;
  padding:9px 0; border-bottom:1px solid var(--sr-border); font:600 12.5px/1.3 inherit;
}
#ss-replay-mod .sr-keyrow:last-child { border-bottom:0; }
#ss-replay-mod .sr-switch-row {
  display:flex; align-items:center; justify-content:space-between; gap:10px; cursor:pointer;
  padding:8px 0; border-top:1px solid var(--sr-border); font:600 12.5px/1.3 inherit; color:var(--sr-text);
}
#ss-replay-mod .sr-switch-row input { position:absolute; opacity:0; width:1px; height:1px; }
#ss-replay-mod .sr-pill {
  position:relative; width:36px; height:20px; border-radius:999px; flex-shrink:0;
  background:#222531; border:1px solid var(--sr-border-hi); transition:all .16s;
}
#ss-replay-mod .sr-pill::after {
  content:""; position:absolute; top:2px; left:2px; width:14px; height:14px; border-radius:50%;
  background:#cbd5e1; transition:transform .16s,background .16s;
}
#ss-replay-mod .sr-switch-row input:checked + .sr-pill { background:var(--sr-accent); border-color:transparent; }
#ss-replay-mod .sr-switch-row input:checked + .sr-pill::after { transform:translateX(16px); background:var(--sr-accent-ink); }
#ss-replay-mod .sr-gal { display:grid; grid-template-columns:235px minmax(0,1fr); gap:12px; }
#ss-replay-mod .sr-lib { max-height:420px; overflow:auto; display:flex; flex-direction:column; gap:6px; padding-right:4px; }
#ss-replay-mod .sr-clip {
  display:block; width:100%; text-align:left; padding:10px 11px; border-radius:8px; cursor:pointer;
  background:var(--sr-surface); border:1px solid var(--sr-border); color:var(--sr-text); font:700 12px/1.35 inherit;
}
#ss-replay-mod .sr-clip[aria-pressed=true] {
  background:var(--sr-surface-hi); border-color:var(--sr-accent); box-shadow:inset 3px 0 0 var(--sr-accent);
}
#ss-replay-mod .sr-clip-sub { display:block; font:500 11px/1.3 "JetBrains Mono",Consolas,monospace; color:var(--sr-muted); margin-top:3px; }
#ss-replay-mod video { width:100%; aspect-ratio:16/9; max-height:34vh; background:#040507; border-radius:8px; margin-bottom:8px; border:1px solid var(--sr-border); }
#ss-replay-mod .sr-range { display:grid; grid-template-columns:44px 1fr 48px; gap:8px; align-items:center; margin:6px 0; font-size:12px; }
#ss-replay-mod .sr-range input { width:100%; accent-color:var(--sr-accent); cursor:pointer; }
#ss-replay-mod .sr-subtabs { display:flex; gap:6px; margin-bottom:12px; }
#ss-replay-mod .sr-foot-row { display:flex; align-items:center; gap:8px; margin-top:14px; }
#ss-replay-mod .sr-spacer { flex:1; }
@media (max-width:740px) {
  #ss-replay-mod .sr-grid2,#ss-replay-mod .sr-gal,#ss-replay-mod .sr-actions-grid { grid-template-columns:1fr; }
  #ss-replay-mod .sr-lib { max-height:150px; }
}
`;

  const row = (...children) => {
    const r = el("div", "sr-foot-row");
    r.append(...children);
    return r;
  };
  function button(text, fn, variant = "default") {
    const b = el("button", "sr-btn" + (variant === "default" ? "" : " sr-btn-" + variant), text);
    b.type = "button";
    b.addEventListener("click", () => {
      sound("ui_click");
      try { Promise.resolve(fn()).catch((e) => { once(e); notify(e.message); }); }
      catch (e) { once(e); notify(e.message); }
    });
    return b;
  }
  function makeSwitch(labelText, checked, onChange, datasetAttr) {
    const lbl = el("label", "sr-switch-row");
    const txt = el("span", null, labelText);
    const inp = el("input");
    inp.type = "checkbox";
    inp.checked = !!checked;
    if (datasetAttr) inp.dataset[datasetAttr] = "";
    inp.onchange = () => { sound("ui_onchange"); onChange(inp.checked); };
    lbl.append(txt, inp, el("span", "sr-pill"));
    return lbl;
  }

  function placeToolbar() {
    const bar = byId("corner-buttons");
    if (!bar) return;
    if (!toolbar) {
      toolbar = el("button");
      toolbar.id = ID + "-toolbar";
      toolbar.type = "button";
      toolbar.setAttribute("aria-label", "ShellShockers Replay Mod");
      const icon = el("i", "fas fa-video");
      icon.setAttribute("aria-hidden", "true");
      toolbar.append(icon);
      toolbar.onclick = (e) => { e.stopPropagation(); openPanel(); };
    }
    const title = saved.panelKey ? `ShellShockers Replay Mod (${keyName(saved.panelKey)})` : "ShellShockers Replay Mod";
    if (toolbar.title !== title) toolbar.title = title;
    if (toolbar.parentNode === bar) return;
    const gear = bar.querySelector(".fa-cog")?.closest("button");
    toolbar.className = gear?.className || "ss_button btn_blue bevel_blue box_relative pause-screen-ui btn-account-w-icon text-shadow-none text_blue1";
    const neighbor = bar.querySelector(":scope > #ssmm-launch") || (gear?.parentNode === bar ? gear : bar.lastElementChild);
    bar.insertBefore(toolbar, neighbor);
  }
  function injectUI() {
    if (!document.body) return;
    if (!style?.isConnected) {
      style = el("style", null, CSS);
      style.id = ID + "-style";
      (document.head || document.body).append(style);
    }
    if (!hud) {
      hud = el("div");
      hud.id = ID + "-hud";
      hud.hidden = true;
    }
    if (locked()) return;
    placeToolbar();
    if (launcher?.isConnected) return;
    const grid = document.querySelector("#settings_misc.settings-columns, #settings_misc > .display-grid");
    if (!grid) return;
    launcher = button("Replay Mod", () => openPanel("settings"));
    launcher.id = ID + "-launch";
    (grid.querySelector(":scope > .f_col > #pickLanguage")?.parentElement || grid).append(launcher);
  }
  function updateHud(s, recent) {
    if (!hud) return;
    const v = data(), g = v.game;
    const show = saved.indicator && !panel && session?.ready && !document.hidden &&
      locked() && (saved.fullSession || inMatch()) && g?.isPaused === false && !(g.respawnTime > 0) &&
      !v.ui?.game?.spectate && document.activeElement?.id !== "chatIn";
    const host = show && byId("inGameUI");
    if (!host || !host.contains(byId("readouts")) ||
        byId("progress-container")?.getClientRects().length ||
        !byId("healthContainer")?.getClientRects().length) {
      if (!hud.hidden) hud.hidden = true;
      return;
    }
    if (hud.parentNode !== host) host.append(hud);
    const isSaved = recent.includes(" saved") || recent.includes("Exported");
    const isRec = !!s?.recording;
    hud.dataset.state = isSaved ? "saved" : isRec ? "rec" : "replay";
    const text = isSaved ? "SAVED" : s?.fullSessionRecording ? "SESSION " + clock(s.elapsed || 0) : isRec ? "REC " + clock(s.elapsed || 0) : "REPLAY";
    if (hud.textContent !== text) hud.textContent = text;
    if (hud.hidden) hud.hidden = false;
  }
  function paintStatus() {
    const s = session?.stats;
    const active = !errorText && saved.enabled;
    const recent = noteUntil > Date.now() ? message : "";
    updateHud(s, recent);
    const p = panel;
    if (!p) return;

    const isRecording = !!(manual || (saved.fullSession && session?.stats?.recording) || s?.recording);
    p.dot.dataset.mode = isRecording ? "recording" : (session?.ready ? "buffering" : "idle");

    const recLabel = !isRecording
      ? (saved.fullSession ? "Start Entire Session" : "Start Recording")
      : (saved.fullSession || saved.autoDownloadSession ? "Stop & Export to Downloads" : "Stop & Save Clip");
    if (p.recordLabel.textContent !== recLabel) {
      p.recordLabel.textContent = recLabel;
      p.record.className = "sr-btn sr-btn-lg " + (isRecording ? "sr-btn-danger" : "sr-btn-primary");
    }
    const saveLabel = "Save Last " + saved.seconds + "s";
    if (p.saveLabel.textContent !== saveLabel) p.saveLabel.textContent = saveLabel;
    for (const [elem, code] of [[p.recKey, saved.recordKey], [p.saveKey, saved.saveKey]]) {
      elem.hidden = !code || keyName(code).length > 4;
      elem.textContent = keyName(code);
    }

    p.title.textContent = s?.fullSessionRecording
      ? `FULL SESSION LIVE · ${clock(s.elapsed || 0)}`
      : isRecording
        ? (session?.ready ? `RECORDING · ${clock(s.elapsed || 0)}` : "Initializing capture...")
        : session?.ready
          ? `INSTANT REPLAY · ${Math.min(saved.seconds, Math.floor(s.buffered || 0))}s buffered`
          : session
            ? "Starting replay buffer..."
            : active ? "Replay Standby (joins match automatically)" : "Replay Buffer Paused";

    const capInfo = session?.ready
      ? `${s.width}x${s.height} · ${s.actual == null ? "..." : s.actual} FPS · ${saved.format.toUpperCase()}`
      : `${saved.resolution}p · ${saved.fps} FPS · ${saved.format.toUpperCase()}`;
    p.info.textContent = capInfo +
      (saved.source === "ui" && !session?.uiNotice ? " · HUD" : "") +
      (session?.micTrack ? (session.micTrack.muted ? " · Mic Muted" : " · Mic On") : saved.mic ? " · Mic Ready" : "");

    if (p.sessionCheck) p.sessionCheck.checked = !!saved.fullSession;
    p.toggle.textContent = active ? "Pause Replay" : "Enable Replay";
    p.save.disabled = !saved.enabled || !session?.ready;

    const note = recent || errorText || session?.uiNotice || audioNotice ||
      (unsaved.size ? "Temporary clips pending in Gallery." :
      saved.fullSession && !session ? "Entire Session mode armed — starting automatically..." : "");
    if (p.note.textContent !== note) p.note.textContent = note;
  }

  /* ---- Keyboard & Shortcuts ---- */
  const keyName = (value) => value.replace(/^(Key|Digit)/, "") || "Unbound";
  const inUse = (code) => {
    const kb = data().settingsUi?.controls?.keyboard || window.vueApp?.$refs?.settings?.settingsUi?.controls?.keyboard;
    return ["game", "spectate"].some((g) => Array.isArray(kb?.[g]) && kb[g].some((b) => b?.value?.code === code));
  };
  const swallowed = new Set();
  function take(e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    swallowed.add(e.code);
  }
  function onKeyUp(e) {
    if (swallowed.delete(e.code) || (panel && !e.ctrlKey && !e.altKey && !e.metaKey)) e.stopImmediatePropagation();
  }
  function onKeyDown(e) {
    if (!running || e.isComposing) return;
    const p = panel;
    if (e.repeat && swallowed.has(e.code)) { take(e); return; }
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (p && e.target instanceof Element && e.target.matches("#ss-replay-mod .sr-keybind") && e.code !== "Tab") {
      take(e);
      const field = e.target, k = field.dataset.setting;
      if (e.code === "Escape") { field.blur(); return; }
      if (e.repeat) return;
      const code = ["Backspace", "Delete"].includes(e.code) ? "" : e.code;
      if (code && (!keyPattern.test(code) || inUse(code) || keys.some((key) => key !== k && p.draft[key] === code))) {
        notify("Key in use or reserved; pick another.");
        return;
      }
      p.draft[k] = code;
      field.blur();
      sound("ui_onchange");
      return;
    }
    if (p && e.code === "Escape") {
      if (document.fullscreenElement) return;
      take(e);
      closePanel();
      return;
    }
    if ((p && p.page !== "home") || e.repeat || e.shiftKey || document.hidden || e.defaultPrevented ||
        !keys.some((k) => saved[k] && e.code === saved[k])) return;
    const typing = (x) => x instanceof Element && (x.isContentEditable ||
      x.closest("input,textarea,select,#chatIn,[role=textbox],[role=searchbox],[contenteditable=true]"));
    if (typing(document.activeElement) || e.composedPath().some(typing) || inUse(e.code)) return;
    if (e.code === saved.panelKey) {
      if (locked()) { take(e); notify("Unlock mouse (ESC) to open ShellShockers Replay Mod."); return; }
      take(e);
      if (p) closePanel(); else openPanel();
    } else if (inMatch() || saved.fullSession) {
      take(e);
      if (e.code === saved.saveKey) saveReplay();
      else record();
    }
  }

  function card(title) {
    const c = el("section", "sr-card");
    if (title) c.append(el("h3", null, title));
    return c;
  }

  function showSettings(p, tab = "capture") {
    const draft = p.draft;
    const captureBtn = button("Capture & Session", () => showSettings(p, "capture"));
    const keysBtn = button("Shortcuts", () => showSettings(p, "keys"));
    captureBtn.setAttribute("aria-pressed", String(tab === "capture"));
    keysBtn.setAttribute("aria-pressed", String(tab === "keys"));
    if (tab === "capture") captureBtn.classList.add("sr-btn-primary");
    else keysBtn.classList.add("sr-btn-primary");
    const subtabs = el("div", "sr-subtabs");
    subtabs.append(captureBtn, keysBtn);

    const info = el("div", "sr-mono");
    info.style.marginTop = "10px";
    const explain = () => {
      const mbps = profileFor(draft)[4];
      info.textContent = `Max 1080p · 60 FPS cap active | Target ${mbps} Mbps` +
        (draft.fullSession ? " | Full Session: continuous capture & Downloads export" : ` | Buffer: ${draft.seconds}s`);
    };

    function select(host, title, name, options) {
      const field = el("label", "sr-field", title);
      const sel = el("select", "sr-select");
      for (const [id, text] of options) sel.append(new Option(text, id));
      sel.value = String(draft[name]);
      sel.onchange = () => {
        draft[name] = typeof draft[name] === "number" ? Number(sel.value) : sel.value;
        sound("ui_onchange");
        explain();
      };
      field.append(sel);
      host.append(field);
    }

    let content;
    if (tab === "capture") {
      const video = card("Video & Audio (Capped 1080p / 60 FPS)");
      const replay = card("Session & Replay");
      select(video, "Resolution", "resolution", Object.entries(SIZES).map(([n, v]) => [n, v[0]]));
      select(video, "Frame Rate", "fps", RATES.map((n) => [n, n === 60 ? "60 FPS (Max)" : `${n} FPS`]));
      video.append(
        makeSwitch("Capture UI Overlay", draft.source === "ui", (v) => { draft.source = v ? "ui" : "game"; explain(); }),
        makeSwitch("Game Sound", draft.audio, (v) => { draft.audio = v; explain(); }),
        makeSwitch("Microphone", draft.mic, (v) => { draft.mic = v; explain(); }, "microphone"),
        makeSwitch("Prioritize Gameplay Frame Pacing", draft.smooth, (v) => { draft.smooth = v; explain(); })
      );
      select(replay, "Instant Replay Length", "seconds", lengths.map((n) => [n, n + " seconds"]));
      select(replay, "Auto-Save Highlights", "auto", [
        ["off", "Off"], ["combo", "3 kills in 6s"], ["streak", "Every 5 kills"], ["best", "Best streak (3+)"], ["all", "All highlights"]
      ]);
      select(replay, "Export Format", "format", [["mp4", "MP4"], ["mkv", "MKV"]]);
      replay.append(
        makeSwitch("Capture Entire Session", draft.fullSession, (v) => { draft.fullSession = v; explain(); }),
        makeSwitch("Auto-Export Session to Downloads", draft.autoDownloadSession, (v) => { draft.autoDownloadSession = v; explain(); }),
        makeSwitch("Auto-Download All Saved Clips", draft.download, (v) => { draft.download = v; }),
        makeSwitch("Minimal In-Match HUD Pill", draft.indicator, (v) => { draft.indicator = v; })
      );
      content = el("div", "sr-grid2");
      content.append(video, replay);
      explain();
    } else {
      content = card("Keyboard Shortcuts");
      for (const [i, name] of keys.entries()) {
        const title = ["Open Replay Studio (Paused)", "Save Instant Replay", "Start / Stop Recording"][i];
        const rowEl = el("div", "sr-keyrow");
        rowEl.append(el("span", null, title));
        const input = el("input", "sr-keybind");
        input.readOnly = true;
        input.dataset.setting = name;
        input.value = keyName(draft[name]);
        input.onfocus = () => { input.value = "Press key"; };
        input.onblur = () => { input.value = keyName(draft[name]); };
        rowEl.append(input);
        content.append(rowEl);
      }
      info.textContent = "Click a box and press any unused key. Backspace/Delete clears it.";
    }

    const apply = button("Apply Settings", () => {
      errorText = "";
      configure({ ...draft, enabled: saved.enabled, best: saved.best });
      changePage(p, "home");
      notify("Settings updated.");
    }, "primary");
    const reset = button("Reset Defaults", () => {
      const fields = tab === "keys" ? keys : [
        "source", "resolution", "fps", "audio", "mic", "smooth", "indicator",
        "seconds", "auto", "format", "download", "fullSession", "autoDownloadSession"
      ];
      for (const k of fields) draft[k] = DEFAULTS[k];
      showSettings(p, tab);
    });
    const actions = row(reset, el("span", "sr-spacer"), button("Cancel", () => changePage(p, "home")), apply);
    setChildren(p.body, subtabs, content, info, actions);
  }

  function releasePlayer(p) {
    p.cancelRender?.();
    p.playId = (p.playId || 0) + 1;
    if (p.video) {
      p.video.pause();
      p.video.removeAttribute("src");
      p.video.load();
      p.video = null;
    }
    if (p.url) URL.revokeObjectURL(p.url);
    p.url = null;
  }

  async function selectClip(p, item) {
    releasePlayer(p);
    const current = p.playId;
    p.active = item.id;
    for (const b of p.list.children) b.setAttribute("aria-pressed", String(b.dataset.clip === item.id));
    const box = p.viewer;
    setChildren(box);
    const file = unsaved.get(item.id)?.file || await database((_, files) => files.get(item.id));
    if (panel !== p || p.playId !== current) return;
    if (!file) { box.textContent = "Clip unavailable."; return; }

    const v = p.video = el("video");
    v.controls = v.playsInline = true;
    v.preload = "auto";
    v.onerror = () => { if (p.video === v) notify("Preview unsupported; download directly to watch."); };
    v.src = p.url = URL.createObjectURL(file.blob);

    const detail = el("div", "sr-mono", [
      item.width + "x" + item.height,
      item.mic ? (item.gameSound ? "Game + Mic" : "Mic") : item.hasAudio ? "Game Sound" : "Silent",
      size(item.bytes),
      new Date(item.at).toLocaleString()
    ].join(" · "));

    const controls = el("div");
    controls.hidden = true;
    const ends = [];
    const ms = Math.round(item.duration * 1000);
    for (let i = 0; i < 2; i++) {
      const label = el("label", "sr-range", i ? "End" : "Start");
      const r = el("input");
      Object.assign(r, { type: "range", min: 0, max: ms, step: 1, value: i ? ms : 0 });
      const val = el("span", "sr-mono", clock(r.value / 1000));
      r.oninput = () => {
        r.value = i ? Math.max(+r.value, +ends[0].value + 100) : Math.min(+r.value, +ends[1].value - 100);
        val.textContent = clock(r.value / 1000);
        v.pause();
        if (v.readyState) v.currentTime = r.value / 1000;
      };
      ends.push(r);
      label.append(r, val);
      controls.append(label);
    }
    let vertical = false, intro = false;
    controls.append(
      makeSwitch("Vertical 9:16 Center Crop", false, (val) => { vertical = val; }),
      makeSwitch("Title Card Overlay", false, (val) => { intro = val; })
    );

    const format = el("select", "sr-select");
    format.style.width = "100px";
    format.append(new Option("MP4", "mp4"), new Option("MKV", "mkv"));
    format.value = saved.format;
    const formatRow = el("div", "sr-foot-row");
    formatRow.append(el("span", "sr-mono", "Format:"), format);

    const actionLabel = () => (controls.hidden ? "Export to Downloads (" : "Render & Export (") + format.value.toUpperCase() + ")";
    format.onchange = () => {
      p.cancelRender?.();
      configure({ format: format.value });
      save.textContent = actionLabel();
      sound("ui_onchange");
    };
    const save = button(actionLabel(), async () => {
      if (p.cancelRender) return p.cancelRender();
      if (controls.hidden) return download(file, item);
      const part = await trim(file, ends[0].value / 1000, ends[1].value / 1000);
      if (panel !== p || p.playId !== current) return;
      if (vertical || intro) render(p, part, item, vertical, intro, save);
      else download(part, item, "-trim");
    }, "emerald");

    const edit = button("Trim / Edit", () => {
      p.cancelRender?.();
      controls.hidden = !controls.hidden;
      edit.textContent = controls.hidden ? "Trim / Edit" : "Cancel Edit";
      save.textContent = actionLabel();
    });
    const tools = row(button("Delete", () => { tools.hidden = true; confirmRow.hidden = false; }, "danger"), el("span", "sr-spacer"), edit, save);
    const confirmRow = row(el("span", "sr-spacer", "Delete this clip?"), button("Keep", () => {
      tools.hidden = false; confirmRow.hidden = true;
    }), button("Confirm Delete", async () => {
      if (!unsaved.delete(item.id)) await database((rows, files) => { rows.delete(item.id); files.delete(item.id); }, true);
      if (panel === p && p.playId === current) await loadList(p);
    }, "danger"));
    confirmRow.hidden = true;
    box.append(v, detail, formatRow, controls, tools, confirmRow);
    const selected = () => panel === p && p.video === v && !document.hidden;
    if (!selected()) return;
    try { await v.play(); }
    catch (err) {
      if (err.name !== "NotAllowedError" || !selected()) return;
      v.muted = true;
      try { await v.play(); } catch (_) {}
    }
  }

  async function loadList(p, preferred) {
    const load = p.loadId = (p.loadId || 0) + 1;
    let rows = [];
    try {
      rows = await database((store) => store.getAll());
      if (rows.some((item) => !item.number)) {
        await saveNumbered();
        rows = await database((store) => store.getAll());
      }
    } catch (err) {
      once(err);
      numberLegacy(rows, { session: 0, recording: 0, replay: 0, highlight: 0 });
    }
    if (p !== panel || p.page !== "gallery" || load !== p.loadId) return;
    rows.push(...Array.from(unsaved.values(), (x) => x.row));
    rows.sort((a, b) => b.at - a.at);
    releasePlayer(p);
    if (!rows.length) {
      const blank = card("Gallery Empty");
      blank.append(el("div", "sr-mono", "Record a full session or press Save Replay in-match to export MP4/MKV clips."));
      setChildren(p.body, blank);
      return;
    }
    const grid = el("div", "sr-gal");
    p.list = el("div", "sr-lib");
    p.viewer = card();
    grid.append(p.list, p.viewer);
    for (const item of rows) {
      const b = el("button", "sr-clip", clipTitle(item));
      b.type = "button";
      b.dataset.clip = item.id;
      b.append(el("span", "sr-clip-sub", `${clock(Math.round(item.duration))} · ${size(item.bytes)} · ${new Date(item.at).toLocaleTimeString()}`));
      b.onclick = () => { sound("ui_click"); selectClip(p, item).catch(once); };
      p.list.append(b);
    }
    const footerInfo = el("div", "sr-mono", `${rows.length} clip${rows.length === 1 ? "" : "s"} · ${size(rows.reduce((n, r) => n + r.bytes, 0))} stored locally`);
    footerInfo.style.marginTop = "10px";
    setChildren(p.body, grid, footerInfo);
    await selectClip(p, rows.find((r) => r.id === preferred) || rows[0]);
  }

  function changePage(p, page) {
    releasePlayer(p);
    setChildren(p.body);
    p.page = page;
    p.dialog.dataset.page = page;
    p.draft = { ...saved };
    for (const [key, btn] of Object.entries(p.navBtns)) {
      btn.setAttribute("aria-pressed", String(key === page));
    }
    if (page === "gallery") loadList(p).catch(once);
    else if (page === "settings") showSettings(p);
    else setChildren(p.body, p.bar, p.sessionBox, p.controls);
    p.dialog.scrollTop = 0;
    paintStatus();
  }

  function closePanel() {
    if (!panel) return;
    const p = panel;
    panel = null;
    releasePlayer(p);
    try { if (typeof p.dialog.close === "function") p.dialog.close(); } catch (_) {}
    p.dialog.remove();
    paintStatus();
  }

  function openPanel(page = "home") {
    if (!running || !document.body || locked()) return false;
    if (panel) {
      changePage(panel, ["gallery", "settings", "home"].includes(page) ? page : "home");
      return true;
    }
    injectUI();
    const dialog = el("dialog");
    dialog.id = ID;
    dialog.setAttribute("aria-label", "ShellShockers Replay Mod");

    const p = panel = {
      dialog,
      body: el("div", "sr-body"),
      dot: el("span", "sr-dot"),
      title: el("div", "sr-stat-title"),
      info: el("div", "sr-mono"),
      note: el("div", "sr-note"),
      toggle: button("Pause Replay", toggleReplay),
      save: button("", () => saveReplay(), "default"),
      record: button("", record, "primary"),
      saveLabel: el("span"),
      recordLabel: el("span"),
      recKey: el("kbd"),
      saveKey: el("kbd"),
      navBtns: {}
    };
    p.record.classList.add("sr-btn-lg");
    p.save.classList.add("sr-btn-lg");
    p.record.append(p.recordLabel, p.recKey);
    p.save.append(p.saveLabel, p.saveKey);

    const head = el("div", "sr-head");
    const brand = el("div", "sr-brand");
    const titleEl = el("h2", "sr-title", "SHELLSHOCKERS REPLAY MOD");
    brand.append(p.dot, titleEl, el("span", "sr-badge", "MAX 1080P · 60 FPS"));

    const seg = el("div", "sr-seg");
    for (const [k, lbl] of [["home", "Studio"], ["gallery", "Gallery"], ["settings", "Settings"]]) {
      const nb = button(lbl, () => changePage(p, k));
      nb.className = "";
      p.navBtns[k] = nb;
      seg.append(nb);
    }
    const close = button("×", closePanel);
    close.className = "sr-close";
    close.setAttribute("aria-label", "Close");
    head.append(brand, seg, close);

    const statusText = el("div");
    statusText.append(p.title, p.info);
    p.bar = el("div", "sr-status-card");
    p.bar.append(statusText, p.toggle);

    p.sessionBox = el("div", "sr-session-card");
    const sText = el("div");
    sText.append(
      el("div", null, "Capture Entire Session"),
      el("div", "sr-mono", "Records continuously across menus & matches and exports directly to Downloads.")
    );
    sText.firstChild.style.fontWeight = "700";
    const swLbl = makeSwitch("", saved.fullSession, (v) => configure({ fullSession: v }));
    swLbl.style.borderTop = "0";
    swLbl.style.padding = "0";
    p.sessionCheck = swLbl.querySelector("input");
    p.sessionBox.append(sText, swLbl);

    p.controls = el("div", "sr-actions-grid");
    const exportBtn = button("Export Latest to Downloads", () => exportSession(), "emerald");
    exportBtn.style.gridColumn = "1 / -1";
    p.controls.append(p.record, p.save, exportBtn);

    const foot = el("div", "sr-foot");
    foot.append(p.note, el("span", "sr-credits", `v${VERSION} · By ${AUTHOR} · ${CREDITS}`));

    dialog.append(head, p.body, foot);
    dialog.oncancel = (e) => { e.preventDefault(); closePanel(); };
    dialog.addEventListener("keydown", (e) => e.stopPropagation());
    document.body.append(dialog);
    changePage(p, ["gallery", "settings"].includes(page) ? page : "home");
    paintStatus();
    if (typeof dialog.showModal === "function") dialog.showModal();
    sound("ui_popupopen");
    return true;
  }

  /* ---- Lifecycle & Solas Right-Shift Integration ---- */
  function tick() {
    if (!running) return;
    try {
      if (bestChanged) {
        persistSettings();
        bestChanged = false;
      }
      if (document.hidden) {
        panel?.video?.pause();
        endSession(saved.fullSession && saved.autoDownloadSession);
        return;
      }
      if (locked() && panel) closePanel();
      if (panel?.cancelRender && inMatch()) panel.cancelRender();
      if (!locked() || !style?.isConnected || !hud) injectUI();
      if (saved.enabled && saved.auto !== "off" && inMatch()) hook();
      else if (hooked) unhook();

      const canvas = gameCanvas();
      const wantSession = saved.enabled || manual || saved.fullSession;
      const ready = wantSession && !errorText && (saved.fullSession || inMatch()) && canvas?.width > 0 && canvas.height > 0;
      if (session && (!ready || session.canvas !== canvas)) {
        endSession(saved.fullSession && saved.autoDownloadSession);
      }
      if (ready && !session && wantSession) startSession(canvas);
      if (session && !session.ready && performance.now() - session.started > 12000) {
        failed(session, "Recorder did not start.");
      }
      if (session?.ui) {
        session.ui.refresh();
        if (session.ready && !session.stats.uiFrames && performance.now() - session.started > 5000) uiUnavailable(session);
      }
      paintStatus();
    } catch (e) { once(e); }
  }
  function onLeave() { disarm("", saved.fullSession && saved.autoDownloadSession); }

  function start() {
    if (running) return;
    running = true;
    errorText = "";
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("keyup", onKeyUp, true);
    window.addEventListener("pagehide", onLeave);
    document.addEventListener("pointerlockchange", tick);
    document.addEventListener("visibilitychange", tick);
    tick();
    timer = setInterval(tick, 1000);
    if (solasSyncFn) solasSyncFn();
  }

  function stop() {
    if (!running) return;
    running = false;
    clearInterval(timer);
    window.removeEventListener("keydown", onKeyDown, true);
    window.removeEventListener("keyup", onKeyUp, true);
    window.removeEventListener("pagehide", onLeave);
    document.removeEventListener("pointerlockchange", tick);
    document.removeEventListener("visibilitychange", tick);
    swallowed.clear();
    disarm("", saved.fullSession && saved.autoDownloadSession);
    unhook();
    closePanel();
    resetHighlights();
    launcher?.remove();
    toolbar?.remove();
    style?.remove();
    hud?.remove();
    launcher = toolbar = hud = style = null;
    remux?.terminate();
    remux = null;
    for (const [url, id] of exports) { clearTimeout(id); URL.revokeObjectURL(url); }
    exports.clear();
    noteUntil = 0;
    if (solasSyncFn) solasSyncFn();
  }

  window.ssReplayMod = window.ssShellClips = {
    version: VERSION,
    author: AUTHOR,
    credits: CREDITS,
    maxResolution: MAX_RES,
    maxFps: MAX_FPS,
    rates: [...RATES],
    resolutions: [720, 1080],
    settings: () => ({ ...saved }),
    set: configure,
    status: () => ({
      running,
      hooked: !!hooked,
      uiShown: !!launcher?.isConnected,
      toolbarShown: !!toolbar?.isConnected,
      panel: panel?.page || "",
      source: saved.source,
      active: !!session,
      ready: !!session?.ready,
      fullSession: saved.fullSession,
      replayEnabled: saved.enabled,
      recordPending: (manual || saved.fullSession) && !session?.ready,
      audioNotice,
      uiNotice: session?.uiNotice || "",
      error: errorText,
      temporary: unsaved.size,
      closing: closing.size,
      ...session?.stats
    }),
    open: openPanel,
    save: (label) => saveReplay(label),
    record,
    exportSession,
    start,
    stop
  };

  if (R && typeof R.registerMod === "function") {
    R.registerMod({
      id: "shellshockers-replay-mod",
      section: "hud_stats",
      name: "ShellShockers Replay Mod",
      description: "Instant replays & full-session gameplay capture (max 1080p 60 FPS) with MP4/MKV export to Downloads. By Lanrad (credits: DANDE).",
      defaultEnabled: false,
      defaultBind: "",
      showInArray: false,
      onEnable() { start(); },
      onDisable() { stop(); },
      renderCustomPanel(container, mod) {
        const wrap = el("div", "sh-subpanel");
        wrap.innerHTML = `
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <select id="sh-sr-res" class="sh-input" style="flex:1;min-width:110px;">
              <option value="720">720p HD</option>
              <option value="1080">1080p Full HD (Max)</option>
            </select>
            <select id="sh-sr-fps" class="sh-input" style="width:92px;">
              <option value="30">30 FPS</option>
              <option value="60">60 FPS (Max)</option>
            </select>
            <select id="sh-sr-fmt" class="sh-input" style="width:82px;">
              <option value="mp4">MP4</option>
              <option value="mkv">MKV</option>
            </select>
          </div>
          <label style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--solas-text);margin-bottom:5px;cursor:pointer;">
            <input type="checkbox" id="sh-sr-full">
            <span>Capture Entire Session (menus & matches)</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--solas-muted);margin-bottom:8px;cursor:pointer;">
            <input type="checkbox" id="sh-sr-dl">
            <span>Auto-Export Finished Sessions to Downloads</span>
          </label>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-sr-studio">Open Replay Studio (7)</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-sr-rec">Record / Stop (9)</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-sr-save">Save Replay (8)</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-sr-gallery">Gallery & Downloads</button>
          </div>
          <div style="margin-top:6px;font-size:10.5px;color:var(--solas-dim);">Author: ${AUTHOR} · ${CREDITS}</div>
        `;
        container.appendChild(wrap);

        const resSel = wrap.querySelector("#sh-sr-res");
        const fpsSel = wrap.querySelector("#sh-sr-fps");
        const fmtSel = wrap.querySelector("#sh-sr-fmt");
        const fullChk = wrap.querySelector("#sh-sr-full");
        const dlChk = wrap.querySelector("#sh-sr-dl");

        const sync = () => {
          resSel.value = String(saved.resolution);
          fpsSel.value = String(saved.fps);
          fmtSel.value = saved.format;
          fullChk.checked = !!saved.fullSession;
          dlChk.checked = !!saved.autoDownloadSession;
        };
        solasSyncFn = sync;
        sync();

        const ensureActive = () => {
          if (!mod.enabled) R.setEnabled("shellshockers-replay-mod", true, true);
          if (!running) start();
        };

        resSel.onchange = () => configure({ resolution: Number(resSel.value) });
        fpsSel.onchange = () => configure({ fps: Number(fpsSel.value) });
        fmtSel.onchange = () => configure({ format: fmtSel.value });
        fullChk.onchange = () => configure({ fullSession: fullChk.checked });
        dlChk.onchange = () => configure({ autoDownloadSession: dlChk.checked });
        wrap.querySelector("#sh-sr-studio").onclick = () => { ensureActive(); openPanel("home"); };
        wrap.querySelector("#sh-sr-rec").onclick = () => { ensureActive(); record(); };
        wrap.querySelector("#sh-sr-save").onclick = () => { ensureActive(); saveReplay(); };
        wrap.querySelector("#sh-sr-gallery").onclick = () => { ensureActive(); openPanel("gallery"); };
      }
    });
  }
})();

// ===== 08c-mods-hud-pack.js =====
// 08c-mods-hud-pack.js — Solas PvP HUD, Combat Clarity, Utility & Laptop QoL Mod Pack

(function () {
  "use strict";
  const R = window.ShellHelperRegistry;
  if (!R) return;

  const POS_KEY = "solas-hud-pos-v1";
  let savedPositions = window.__shLSJson ? (window.__shLSJson(POS_KEY, {}) || {}) : {};
  const widgets = new Map(); // id -> { el, defPos }
  let hudEditMode = false;
  let sharedCssEl = null;

  function savePositions() {
    if (window.__shLSWrite) window.__shLSWrite(POS_KEY, JSON.stringify(savedPositions), "solas.hud.pos");
  }

  function isEditable(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.isContentEditable) return true;
    return /^(INPUT|TEXTAREA|SELECT)$/i.test(el.tagName || "");
  }

  function setScopedStyle(id, css) {
    const p = document.head || document.documentElement;
    if (!p) return;
    let s = document.getElementById(id);
    if (!css) {
      if (s) s.remove();
      return;
    }
    if (!s) {
      s = document.createElement("style");
      s.id = id;
      p.appendChild(s);
    }
    if (s.textContent !== css) s.textContent = css;
  }

  function ensureSharedHudCss() {
    if (sharedCssEl && sharedCssEl.isConnected) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    sharedCssEl = document.createElement("style");
    sharedCssEl.id = "solas-hud-pack-css";
    sharedCssEl.textContent = `
      @keyframes solasHudChroma {
        0% { color: #38bdf8; border-color: rgba(56, 189, 248, 0.55); }
        33% { color: #a78bfa; border-color: rgba(167, 139, 250, 0.55); }
        66% { color: #34d399; border-color: rgba(52, 211, 153, 0.55); }
        100% { color: #38bdf8; border-color: rgba(56, 189, 248, 0.55); }
      }
      .solas-lhud {
        position: fixed;
        z-index: 2147482900;
        pointer-events: auto;
        user-select: none;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
        font-size: 12px !important;
        line-height: 1.25 !important;
        text-shadow: none !important;
        color: #f1f5f9;
        background: rgba(10, 14, 22, var(--lhud-bg-op, 0.78));
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-top: 2px solid var(--solas-accent, #38bdf8);
        border-radius: 9px;
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        backdrop-filter: blur(10px);
        cursor: grab;
        transition: border-color 0.14s ease, box-shadow 0.14s ease;
        contain: layout style;
      }
      .solas-lhud :where(span, b, strong, em, a) {
        font-size: inherit !important;
        line-height: inherit !important;
        text-shadow: none !important;
      }
      .solas-lhud:active { cursor: grabbing; }
      .solas-lhud.chroma {
        animation: solasHudChroma 5s linear infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .solas-lhud.chroma { animation: none; }
      }
      .solas-lhud.edit-highlight {
        outline: 1.5px dashed var(--solas-accent, #38bdf8);
        outline-offset: 3px;
        box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.14), 0 10px 28px rgba(0, 0, 0, 0.55);
      }
      body.solas-hud-hidden .solas-lhud,
      body.solas-hud-hidden #solas-ammo-bar-wrap,
      body.solas-hud-hidden #solas-multikill-banner {
        display: none !important;
      }
      .solas-lhud-mono {
        font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace !important;
      }
      .solas-ks-grid {
        display: grid;
        grid-template-columns: repeat(3, 38px);
        gap: 4px;
        padding: 6px;
      }
      .solas-ks-key {
        height: 36px;
        border-radius: 6px;
        background: rgba(15, 23, 42, 0.75);
        border: 1px solid rgba(255, 255, 255, 0.12);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-weight: 800 !important;
        font-size: 12px !important;
        line-height: 1.1 !important;
        color: #e2e8f0;
        transition: background 65ms ease, color 65ms ease, transform 65ms ease, border-color 65ms ease;
      }
      .solas-ks-key small {
        font-size: 8.5px !important;
        font-weight: 600 !important;
        line-height: 1.1 !important;
        opacity: 0.78;
      }
      .solas-ks-key.down {
        background: var(--solas-accent, #38bdf8);
        color: var(--solas-accent-ink, #04131c);
        border-color: rgba(255, 255, 255, 0.5);
        transform: scale(0.95);
        box-shadow: 0 0 14px rgba(56, 189, 248, 0.45);
      }
      .solas-ks-mouse {
        grid-column: span 3;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
      }
      .solas-ks-space {
        grid-column: span 3;
        height: 24px;
      }
      .solas-ks-space-bar {
        width: 44px;
        height: 3px;
        border-radius: 99px;
        background: currentColor;
        opacity: 0.85;
      }
      #solas-hud-edit-bar {
        position: fixed;
        top: 14px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 2147483644;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 14px;
        border-radius: 999px;
        background: rgba(10, 14, 22, 0.94);
        border: 1px solid var(--solas-accent, #38bdf8);
        color: #f8fafc;
        font-family: "Inter", system-ui, sans-serif;
        font-size: 12px;
        font-weight: 600;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65);
        backdrop-filter: blur(16px);
      }
      #solas-hud-edit-bar button {
        height: 24px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.08);
        color: #f8fafc;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
      #solas-hud-edit-bar button.primary {
        background: var(--solas-accent, #38bdf8);
        border-color: var(--solas-accent, #38bdf8);
        color: var(--solas-accent-ink, #04131c);
      }
    `;
    p.appendChild(sharedCssEl);
  }

  function applyWidgetPosition(id, el, defPos) {
    const pos = savedPositions[id] || defPos || { x: 18, y: 120 };
    const vw = Number(window.innerWidth) || 1920;
    const vh = Number(window.innerHeight) || 1080;
    const x = Math.max(6, Math.min(vw - 80, Number(pos.x) || 0));
    const y = Math.max(6, Math.min(vh - 40, Number(pos.y) || 0));
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.right = "auto";
    el.style.bottom = "auto";
  }

  function mountDraggableWidget(id, defPos, extraClass) {
    if (!document.body) return null;
    ensureSharedHudCss();
    let el = document.getElementById("solas-lhud-" + id);
    if (!el) {
      el = document.createElement("div");
      el.id = "solas-lhud-" + id;
      el.className = "solas-lhud" + (extraClass ? " " + extraClass : "") + (hudEditMode ? " edit-highlight" : "");
      el.setAttribute("data-lhud-id", id);
      applyWidgetPosition(id, el, defPos);

      let dragging = false;
      let ox = 0;
      let oy = 0;
      el.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (e.target && e.target.tagName === "BUTTON") return;
        dragging = true;
        const r = el.getBoundingClientRect ? el.getBoundingClientRect() : { left: 0, top: 0 };
        ox = (e.clientX || 0) - r.left;
        oy = (e.clientY || 0) - r.top;
        try { if (typeof el.setPointerCapture === "function") el.setPointerCapture(e.pointerId); } catch (_) {}
        e.stopPropagation();
      });
      el.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const vw = Number(window.innerWidth) || 1920;
        const vh = Number(window.innerHeight) || 1080;
        const nx = Math.max(6, Math.min(vw - 60, Math.round((e.clientX || 0) - ox)));
        const ny = Math.max(6, Math.min(vh - 30, Math.round((e.clientY || 0) - oy)));
        el.style.left = nx + "px";
        el.style.top = ny + "px";
        savedPositions[id] = { x: nx, y: ny };
      });
      const finish = (e) => {
        if (!dragging) return;
        dragging = false;
        try { if (typeof el.releasePointerCapture === "function") el.releasePointerCapture(e.pointerId); } catch (_) {}
        savePositions();
      };
      el.addEventListener("pointerup", finish);
      el.addEventListener("pointercancel", finish);
      document.body.appendChild(el);
    }
    widgets.set(id, { el, defPos });
    return el;
  }

  function unmountWidget(id) {
    const rec = widgets.get(id);
    if (rec && rec.el) rec.el.remove();
    const existing = document.getElementById("solas-lhud-" + id);
    if (existing) existing.remove();
    widgets.delete(id);
  }

  function setHudEditMode(on) {
    hudEditMode = !!on;
    widgets.forEach(({ el }) => {
      if (el && el.classList) el.classList.toggle("edit-highlight", hudEditMode);
    });
    let bar = document.getElementById("solas-hud-edit-bar");
    if (hudEditMode && document.body) {
      ensureSharedHudCss();
      if (typeof window.__shCloseGui === "function") window.__shCloseGui();
      if (!bar) {
        bar = document.createElement("div");
        bar.id = "solas-hud-edit-bar";
        bar.innerHTML = `<span>SOLAS HUD EDITOR — Drag any Solas HUD widget to reposition</span><button type="button" id="solas-lhud-reset-all">Reset Positions</button><button type="button" class="primary" id="solas-lhud-done">Done</button>`;
        document.body.appendChild(bar);
        bar.querySelector("#solas-lhud-reset-all").onclick = () => {
          savedPositions = {};
          savePositions();
          widgets.forEach(({ el, defPos }, wid) => applyWidgetPosition(wid, el, defPos));
          if (window.__shToast) window.__shToast("Reset all Solas HUD widget positions.", { type: "ok" });
        };
        bar.querySelector("#solas-lhud-done").onclick = () => {
          setHudEditMode(false);
          if (typeof window.__shToggleGui === "function") window.__shToggleGui();
        };
      }
    } else if (bar) {
      bar.remove();
    }
  }

  window.SolasHudPack = {
    isEditMode: () => hudEditMode,
    setEditMode: setHudEditMode,
    resetPositions() {
      savedPositions = {};
      savePositions();
      widgets.forEach(({ el, defPos }, wid) => applyWidgetPosition(wid, el, defPos));
    },
    getMountedIds: () => Array.from(widgets.keys())
  };

  window.addEventListener("resize", () => {
    widgets.forEach(({ el, defPos }, wid) => applyWidgetPosition(wid, el, defPos));
  });

  // Shared 1-second click timestamps for Keystrokes & CPS Counter
  const lmbClicks = [];
  const rmbClicks = [];
  let peakLmbCps = 0;
  let peakRmbCps = 0;
  let cpsConsumers = 0;

  function pruneClicks(now) {
    const cutoff = now - 1000;
    while (lmbClicks.length && lmbClicks[0] < cutoff) lmbClicks.shift();
    while (rmbClicks.length && rmbClicks[0] < cutoff) rmbClicks.shift();
  }

  function currentCps() {
    const now = performance.now();
    pruneClicks(now);
    const l = lmbClicks.length;
    const r = rmbClicks.length;
    if (l > peakLmbCps) peakLmbCps = l;
    if (r > peakRmbCps) peakRmbCps = r;
    return { l, r, peakL: peakLmbCps, peakR: peakRmbCps };
  }

  document.addEventListener("mousedown", (e) => {
    if (!cpsConsumers) return;
    const now = performance.now();
    if (e.button === 0) lmbClicks.push(now);
    else if (e.button === 2) rmbClicks.push(now);
  }, true);

  // ===========================================================================
  // 1. Keystrokes HUD (hud_stats)
  // ===========================================================================
  let ksEl = null;
  let ksTimer = null;
  const ksDown = new Set();

  function syncKeystrokesVisual() {
    if (!ksEl) return;
    const mod = R.getMod("solas-keystrokes");
    if (!mod) return;
    const v = mod.values || {};
    ksEl.style.setProperty("--lhud-bg-op", String(Number(v.bgOpacity ?? 0.78)));
    ksEl.style.transform = `scale(${Number(v.scale) || 1})`;
    ksEl.style.transformOrigin = "top left";
    if (ksEl.classList) ksEl.classList.toggle("chroma", !!v.chroma);
    const c = currentCps();
    const setK = (id, down) => {
      const k = ksEl.querySelector("#sk-" + id);
      if (k && k.classList) k.classList.toggle("down", !!down);
    };
    setK("w", ksDown.has("KeyW"));
    setK("a", ksDown.has("KeyA"));
    setK("s", ksDown.has("KeyS"));
    setK("d", ksDown.has("KeyD"));
    setK("sp", ksDown.has("Space"));
    setK("lmb", ksDown.has("Mouse0"));
    setK("rmb", ksDown.has("Mouse2"));
    const lLbl = ksEl.querySelector("#sk-lmb-cps");
    const rLbl = ksEl.querySelector("#sk-rmb-cps");
    if (lLbl) lLbl.textContent = v.showCps !== false ? `${c.l} CPS` : "";
    if (rLbl) rLbl.textContent = v.showCps !== false ? `${c.r} CPS` : "";
  }

  function onKsKeyDown(e) {
    if (!ksEl || isEditable(e.target)) return;
    if (e.code === "KeyW" || e.code === "KeyA" || e.code === "KeyS" || e.code === "KeyD" || e.code === "Space") {
      ksDown.add(e.code);
      syncKeystrokesVisual();
    }
  }
  function onKsKeyUp(e) {
    if (!ksEl) return;
    if (ksDown.delete(e.code)) syncKeystrokesVisual();
  }
  function onKsMouseDown(e) {
    if (!ksEl) return;
    if (e.button === 0) ksDown.add("Mouse0");
    if (e.button === 2) ksDown.add("Mouse2");
    syncKeystrokesVisual();
  }
  function onKsMouseUp(e) {
    if (!ksEl) return;
    if (e.button === 0) ksDown.delete("Mouse0");
    if (e.button === 2) ksDown.delete("Mouse2");
    syncKeystrokesVisual();
  }

  R.registerMod({
    id: "solas-keystrokes",
    section: "hud_stats",
    name: "Keystrokes HUD",
    description: "Draggable WASD, LMB/RMB (with live CPS), and Spacebar press display.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "showCps", label: "Show Live CPS on LMB / RMB", type: "bool", def: true },
      { key: "chroma", label: "Chroma Accent Cycle", type: "bool", def: false },
      { key: "scale", label: "Widget Scale", type: "range", min: 0.7, max: 1.5, step: 0.05, def: 1 },
      { key: "bgOpacity", label: "Background Opacity", type: "range", min: 0.2, max: 1, step: 0.05, def: 0.78 }
    ],
    onEnable() {
      cpsConsumers++;
      ksEl = mountDraggableWidget("keystrokes", { x: 18, y: 140 });
      if (!ksEl) return;
      ksEl.innerHTML = `
        <div class="solas-ks-grid">
          <div></div><div class="solas-ks-key" id="sk-w">W</div><div></div>
          <div class="solas-ks-key" id="sk-a">A</div><div class="solas-ks-key" id="sk-s">S</div><div class="solas-ks-key" id="sk-d">D</div>
          <div class="solas-ks-mouse">
            <div class="solas-ks-key" id="sk-lmb"><span>LMB</span><small id="sk-lmb-cps" class="solas-lhud-mono">0 CPS</small></div>
            <div class="solas-ks-key" id="sk-rmb"><span>RMB</span><small id="sk-rmb-cps" class="solas-lhud-mono">0 CPS</small></div>
          </div>
          <div class="solas-ks-key solas-ks-space" id="sk-sp"><span class="solas-ks-space-bar"></span></div>
        </div>
      `;
      document.addEventListener("keydown", onKsKeyDown, true);
      document.addEventListener("keyup", onKsKeyUp, true);
      document.addEventListener("mousedown", onKsMouseDown, true);
      document.addEventListener("mouseup", onKsMouseUp, true);
      syncKeystrokesVisual();
      if (!window.__SH_VERIFY_MODE__ && !ksTimer) ksTimer = setInterval(syncKeystrokesVisual, 120);
    },
    onDisable() {
      cpsConsumers = Math.max(0, cpsConsumers - 1);
      document.removeEventListener("keydown", onKsKeyDown, true);
      document.removeEventListener("keyup", onKsKeyUp, true);
      document.removeEventListener("mousedown", onKsMouseDown, true);
      document.removeEventListener("mouseup", onKsMouseUp, true);
      if (ksTimer) { clearInterval(ksTimer); ksTimer = null; }
      ksDown.clear();
      unmountWidget("keystrokes");
      ksEl = null;
    },
    onSettingChange: syncKeystrokesVisual
  });

  // ===========================================================================
  // 2. CPS Counter HUD (hud_stats)
  // ===========================================================================
  let cpsEl = null;
  let cpsTimer = null;

  function renderCpsHud() {
    if (!cpsEl) return;
    const mod = R.getMod("solas-cps-counter");
    const v = (mod && mod.values) || {};
    const c = currentCps();
    cpsEl.style.setProperty("--lhud-bg-op", String(Number(v.bgOpacity ?? 0.78)));
    if (cpsEl.classList) cpsEl.classList.toggle("chroma", !!v.chroma);
    const peakTxt = v.showPeak !== false ? ` <span style="opacity:0.6;font-size:10px;">(Peak ${c.peakL})</span>` : "";
    cpsEl.innerHTML = `<div class="solas-lhud-mono" style="padding:6px 11px;font-size:12px;font-weight:700;white-space:nowrap;">${c.l} | ${c.r} <span style="color:var(--solas-accent,#38bdf8);">CPS</span>${peakTxt}</div>`;
  }

  R.registerMod({
    id: "solas-cps-counter",
    section: "hud_stats",
    name: "CPS Counter HUD",
    description: "Draggable Left & Right click-per-second counter with session peak tracker.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "showPeak", label: "Show Session Peak CPS", type: "bool", def: true },
      { key: "chroma", label: "Chroma Border & Accent", type: "bool", def: false },
      { key: "bgOpacity", label: "Background Opacity", type: "range", min: 0.2, max: 1, step: 0.05, def: 0.78 }
    ],
    onEnable() {
      cpsConsumers++;
      cpsEl = mountDraggableWidget("cps", { x: 18, y: 292 });
      renderCpsHud();
      if (!window.__SH_VERIFY_MODE__ && !cpsTimer) cpsTimer = setInterval(renderCpsHud, 120);
    },
    onDisable() {
      cpsConsumers = Math.max(0, cpsConsumers - 1);
      if (cpsTimer) { clearInterval(cpsTimer); cpsTimer = null; }
      unmountWidget("cps");
      cpsEl = null;
    },
    onSettingChange: renderCpsHud
  });

  // ===========================================================================
  // 3. Live FPS & Frametime Sparkline Graph (hud_stats)
  // ===========================================================================
  let fgEl = null;
  let fgTimer = null;

  function renderFpsGraph() {
    if (!fgEl) return;
    const mod = R.getMod("solas-fps-graph");
    const v = (mod && mod.values) || {};
    fgEl.style.setProperty("--lhud-bg-op", String(Number(v.bgOpacity ?? 0.8)));
    const fm = window.__shFrameMetrics;
    const st = fm ? fm.getStats() : { fps: 0, onePctLow: 0, avgMs: 0 };
    const liveFps = (window.__shState && window.__shState.liveFps > 0) ? window.__shState.liveFps : st.fps;
    const low1 = st.onePctLow > 0 ? Math.round(st.onePctLow) : "--";
    const msTxt = st.avgMs > 0 ? st.avgMs.toFixed(1) + "ms" : "--";
    const head = fgEl.querySelector("#solas-fg-head");
    if (head) {
      head.innerHTML = `<span style="color:var(--solas-accent,#38bdf8);font-weight:800;">${liveFps > 0 ? Math.round(liveFps) : "--"} FPS</span><span style="opacity:0.75;">1% ${low1}</span><span style="opacity:0.75;">${msTxt}</span>`;
    }
    const cvs = fgEl.querySelector("#solas-fg-canvas");
    if (!cvs || typeof cvs.getContext !== "function" || !fm) return;
    const ctx = cvs.getContext("2d");
    if (!ctx) return;
    const W = cvs.width;
    const H = cvs.height;
    ctx.clearRect(0, 0, W, H);
    const n = fm.getCount();
    if (n < 2) return;
    const ring = fm.ring;
    const len = fm.len;
    const start = (fm.getIndex() - n + len) % len;
    const maxMs = 34;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const dt = ring[(start + i) % len];
      const x = (i / Math.max(1, len - 1)) * W;
      const y = H - Math.max(2, Math.min(H - 2, (dt / maxMs) * (H - 4)));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = st.avgMs <= 8 ? "#34d399" : st.avgMs <= 16.8 ? "#38bdf8" : "#f59e0b";
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  R.registerMod({
    id: "solas-fps-graph",
    section: "hud_stats",
    name: "FPS & Frametime Graph",
    description: "Real-time sparkline showing live FPS, 1% Low FPS, and frametime stability (ms) for tuning laptop uncapping.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "bgOpacity", label: "Background Opacity", type: "range", min: 0.25, max: 1, step: 0.05, def: 0.8 }
    ],
    onEnable() {
      fgEl = mountDraggableWidget("fps-graph", { x: 18, y: 340 });
      if (!fgEl) return;
      fgEl.innerHTML = `
        <div style="padding:7px 9px;width:196px;">
          <div id="solas-fg-head" class="solas-lhud-mono" style="display:flex;justify-content:space-between;gap:6px;font-size:10.5px;margin-bottom:5px;"></div>
          <canvas id="solas-fg-canvas" width="178" height="36" style="display:block;width:178px;height:36px;border-radius:4px;background:rgba(0,0,0,0.35);"></canvas>
        </div>
      `;
      renderFpsGraph();
      if (!window.__SH_VERIFY_MODE__ && !fgTimer) fgTimer = setInterval(renderFpsGraph, 250);
    },
    onDisable() {
      if (fgTimer) { clearInterval(fgTimer); fgTimer = null; }
      unmountWidget("fps-graph");
      fgEl = null;
    },
    onSettingChange: renderFpsGraph
  });

  // ===========================================================================
  // 4. Multi-Kill Banner & Life Counter (hud_stats)
  // ===========================================================================
  let mkEl = null;
  let mkBanner = null;
  let mkOffKill = null;
  let mkLifeKills = 0;
  let mkRapidCount = 0;
  let mkLastKillAt = 0;
  let mkMatchKills = 0;
  let mkStartedAt = Date.now();
  let mkHideTimer = null;

  const MK_TIERS = ["", "", "DOUBLE KILL", "TRIPLE KILL", "QUADRA KILL", "UNSTOPPABLE", "GODLIKE"];

  function updateMkPill() {
    if (!mkEl) return;
    const mins = Math.max(0.25, (Date.now() - mkStartedAt) / 60000);
    const kpm = (mkMatchKills / mins).toFixed(1);
    mkEl.innerHTML = `<div class="solas-lhud-mono" style="padding:6px 11px;font-size:11.5px;font-weight:700;display:flex;gap:10px;white-space:nowrap;"><span>LIFE <b style="color:var(--solas-accent,#38bdf8);">${mkLifeKills}</b></span><span style="opacity:0.75;">KPM <b>${kpm}</b></span></div>`;
  }

  function flashMkBanner(label) {
    if (!document.body) return;
    if (!mkBanner || !mkBanner.isConnected) {
      mkBanner = document.createElement("div");
      mkBanner.id = "solas-multikill-banner";
      mkBanner.style.cssText = "position:fixed;top:14%;left:50%;transform:translateX(-50%);z-index:2147483100;pointer-events:none;padding:7px 20px;border-radius:999px;background:rgba(10,14,22,0.88);border:1px solid var(--solas-accent,#38bdf8);color:#f8fafc;font-family:'Inter',system-ui,sans-serif;font-size:15px;font-weight:900;letter-spacing:0.16em;box-shadow:0 12px 34px rgba(0,0,0,0.55),0 0 22px rgba(56,189,248,0.28);opacity:0;transition:opacity 0.16s ease,transform 0.16s ease;";
      document.body.appendChild(mkBanner);
    }
    mkBanner.textContent = label;
    mkBanner.style.opacity = "1";
    mkBanner.style.transform = "translateX(-50%) scale(1)";
    if (mkHideTimer) clearTimeout(mkHideTimer);
    mkHideTimer = setTimeout(() => {
      if (mkBanner) {
        mkBanner.style.opacity = "0";
        mkBanner.style.transform = "translateX(-50%) scale(0.95)";
      }
    }, 1800);
  }

  R.registerMod({
    id: "solas-multikill-feed",
    section: "hud_stats",
    name: "Multi-Kill & Life Counter",
    description: "Displays rapid multi-kill callout banners (Double to Godlike) plus a draggable Current Life Kills & KPM pill.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "windowSec", label: "Multi-Kill Chain Window (sec)", type: "range", min: 3, max: 10, step: 1, def: 5 },
      { key: "showBanner", label: "Show Top Multi-Kill Banner", type: "bool", def: true }
    ],
    onEnable() {
      mkStartedAt = Date.now();
      mkEl = mountDraggableWidget("multikill", { x: 18, y: 416 });
      updateMkPill();
      if (!mkOffKill && typeof window.__shOnKillEvent === "function") {
        mkOffKill = window.__shOnKillEvent((killer, victim) => {
          const mod = R.getMod("solas-multikill-feed");
          if (!mod || !mod.enabled) return;
          if (victim && victim.isMe) {
            mkLifeKills = 0;
            mkRapidCount = 0;
            updateMkPill();
            return;
          }
          if (killer && killer.isMe && (!victim || !victim.isMe)) {
            const now = Date.now();
            const winMs = (Number(mod.values.windowSec) || 5) * 1000;
            mkLifeKills++;
            mkMatchKills++;
            mkRapidCount = (now - mkLastKillAt <= winMs) ? (mkRapidCount + 1) : 1;
            mkLastKillAt = now;
            updateMkPill();
            if (mod.values.showBanner !== false && mkRapidCount >= 2) {
              flashMkBanner(MK_TIERS[Math.min(MK_TIERS.length - 1, mkRapidCount)] || `${mkRapidCount}x MULTI-KILL`);
            }
          }
        });
      }
    },
    onDisable() {
      if (mkOffKill) { mkOffKill(); mkOffKill = null; }
      if (mkHideTimer) { clearTimeout(mkHideTimer); mkHideTimer = null; }
      if (mkBanner) { mkBanner.remove(); mkBanner = null; }
      unmountWidget("multikill");
      mkEl = null;
    }
  });

  // ===========================================================================
  // 5. Real-Time Clock & Session Timer HUD (hud_stats)
  // ===========================================================================
  let clkEl = null;
  let clkTimer = null;
  const clkBootAt = Date.now();

  function renderClockHud() {
    if (!clkEl) return;
    const mod = R.getMod("solas-clock-hud");
    const v = (mod && mod.values) || {};
    const d = new Date();
    let h = d.getHours();
    let suffix = "";
    if (!v.use24h) {
      suffix = h >= 12 ? " PM" : " AM";
      h = h % 12 || 12;
    }
    const pad = (n) => String(n).padStart(2, "0");
    const timeStr = `${v.use24h ? pad(h) : h}:${pad(d.getMinutes())}${v.showSeconds ? ":" + pad(d.getSeconds()) : ""}${suffix}`;
    let sessHtml = "";
    if (v.showSession !== false) {
      const s = Math.floor((Date.now() - clkBootAt) / 1000);
      const sm = Math.floor(s / 60);
      sessHtml = `<span style="opacity:0.65;margin-left:8px;">${Math.floor(sm / 60) > 0 ? Math.floor(sm / 60) + "h " : ""}${sm % 60}m</span>`;
    }
    clkEl.style.setProperty("--lhud-bg-op", String(Number(v.bgOpacity ?? 0.78)));
    clkEl.innerHTML = `<div class="solas-lhud-mono" style="padding:6px 11px;font-size:11.5px;font-weight:700;white-space:nowrap;">${timeStr}${sessHtml}</div>`;
  }

  R.registerMod({
    id: "solas-clock-hud",
    section: "hud_stats",
    name: "Clock & Session Timer",
    description: "Draggable real-time clock with optional seconds and play-session elapsed timer.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "use24h", label: "24-Hour Format", type: "bool", def: false },
      { key: "showSeconds", label: "Show Seconds", type: "bool", def: false },
      { key: "showSession", label: "Show Session Elapsed Time", type: "bool", def: true },
      { key: "bgOpacity", label: "Background Opacity", type: "range", min: 0.2, max: 1, step: 0.05, def: 0.78 }
    ],
    onEnable() {
      clkEl = mountDraggableWidget("clock", { x: 18, y: 460 });
      renderClockHud();
      if (!window.__SH_VERIFY_MODE__ && !clkTimer) clkTimer = setInterval(renderClockHud, 1000);
    },
    onDisable() {
      if (clkTimer) { clearInterval(clkTimer); clkTimer = null; }
      unmountWidget("clock");
      clkEl = null;
    },
    onSettingChange: renderClockHud
  });

  // ===========================================================================
  // 6. Memory, Refresh & Battery Status HUD (hud_stats)
  // ===========================================================================
  let memEl = null;
  let memTimer = null;

  function renderMemHud() {
    if (!memEl) return;
    const S = window.__shPerfState || {};
    const pm = typeof performance !== "undefined" && performance.memory;
    const usedMb = pm ? Math.round(pm.usedJSHeapSize / (1024 * 1024)) : 0;
    const limMb = Number(S.maxRamMb) || 2048;
    const pct = usedMb > 0 ? Math.min(100, Math.round((usedMb / limMb) * 100)) : 0;
    const hz = window.__shEffectiveMonitorHz ? window.__shEffectiveMonitorHz() : 0;
    const pwr = S.isLaptop
      ? (S.onBattery ? `BAT ${S.batteryPct <= 100 ? S.batteryPct + "%" : ""}` : `AC ${S.batteryPct <= 100 ? S.batteryPct + "%" : ""}`)
      : "AC";
    memEl.innerHTML = `<div class="solas-lhud-mono" style="padding:6px 11px;font-size:11px;font-weight:700;display:flex;gap:9px;white-space:nowrap;"><span>MEM <b style="color:var(--solas-accent,#38bdf8);">${usedMb > 0 ? usedMb + "MB (" + pct + "%)" : "OK"}</b></span><span style="opacity:0.75;">${hz >= 30 ? hz + "Hz" : "VSync"}</span><span style="opacity:0.75;">${pwr.trim()}</span></div>`;
  }

  R.registerMod({
    id: "solas-memory-hud",
    section: "hud_stats",
    name: "Memory & Battery HUD",
    description: "Compact memory usage pill paired with display Hz and laptop AC/Battery power state.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      memEl = mountDraggableWidget("memory", { x: 18, y: 504 });
      renderMemHud();
      if (!window.__SH_VERIFY_MODE__ && !memTimer) memTimer = setInterval(renderMemHud, 2000);
    },
    onDisable() {
      if (memTimer) { clearInterval(memTimer); memTimer = null; }
      unmountWidget("memory");
      memEl = null;
    }
  });

  // ===========================================================================
  // 7. Server, Map & Lobby Pill HUD (hud_stats)
  // ===========================================================================
  let srvEl = null;
  let srvTimer = null;

  function currentLobbyCode() {
    try {
      return String((window.vueData && window.vueData.game && window.vueData.game.shareLinkPopup && window.vueData.game.shareLinkPopup.code) || "").trim();
    } catch (_) {
      return "";
    }
  }

  function renderServerHud() {
    if (!srvEl) return;
    const st = window.__shState || {};
    const map = st.mapName || "Lobby";
    const players = Array.isArray(st.players) ? st.players.filter(Boolean).length : 0;
    const host = (typeof location !== "undefined" && location.hostname) ? location.hostname.replace(/^www\./, "") : "shellshock.io";
    const code = currentLobbyCode();
    srvEl.innerHTML = `
      <div class="solas-lhud-mono" style="padding:6px 11px;font-size:11px;font-weight:700;display:flex;align-items:center;gap:8px;white-space:nowrap;">
        <span style="color:var(--solas-accent,#38bdf8);">${map}</span>
        <span style="opacity:0.7;">${host}</span>
        ${players > 0 ? `<span style="opacity:0.85;">${players}P</span>` : ""}
        ${code ? `<button type="button" id="solas-srv-copy" style="padding:1px 6px;border-radius:4px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:#fff;font-size:10px;cursor:pointer;">Copy Code</button>` : ""}
      </div>
    `;
    const btn = srvEl.querySelector("#solas-srv-copy");
    if (btn) {
      btn.onclick = () => {
        if (window.__shCopyText) window.__shCopyText(code);
        if (window.__shToast) window.__shToast("Copied lobby code: " + code, { type: "ok" });
      };
    }
  }

  R.registerMod({
    id: "solas-server-hud",
    section: "hud_stats",
    name: "Server, Map & Lobby Pill",
    description: "Server Address widget showing active Map, Mirror, Player Count, and 1-click Copy Lobby Code.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      srvEl = mountDraggableWidget("server", { x: 18, y: 548 });
      renderServerHud();
      if (!window.__SH_VERIFY_MODE__ && !srvTimer) srvTimer = setInterval(renderServerHud, 1500);
    },
    onDisable() {
      if (srvTimer) { clearInterval(srvTimer); srvTimer = null; }
      unmountWidget("server");
      srvEl = null;
    }
  });

  // ===========================================================================
  // 8. Crosshair Ammo & Reload Progress Bar (hud_stats)
  // ===========================================================================
  let ammoWrap = null;
  let ammoTimer = null;
  let ammoOffWep = null;
  let ammoMaxSeen = 30;

  function renderAmmoBar() {
    if (!ammoWrap) return;
    const mod = R.getMod("solas-ammo-bar");
    const v = (mod && mod.values) || {};
    const ammoEl = document.getElementById("ammo");
    const inMatch = !!(document.pointerLockElement || (window.__shState && window.__shState.inPlay));
    if (!ammoEl || !inMatch) {
      ammoWrap.style.display = "none";
      return;
    }
    const raw = String(ammoEl.textContent || "").trim();
    const m = /(\d+)\s*\/\s*(\d+)/.exec(raw) || /(\d+)/.exec(raw);
    if (!m) {
      ammoWrap.style.display = "none";
      return;
    }
    const cur = parseInt(m[1], 10);
    if (cur > ammoMaxSeen) ammoMaxSeen = cur;
    const cap = Math.max(1, cur > 0 ? ammoMaxSeen : ammoMaxSeen);
    const pct = Math.max(0, Math.min(100, (cur / cap) * 100));
    ammoWrap.style.display = "block";
    ammoWrap.style.top = `calc(50% + ${Number(v.offsetY) || 34}px)`;
    ammoWrap.style.width = `${Number(v.widthPx) || 74}px`;
    const fill = ammoWrap.querySelector("#solas-ammo-fill");
    if (fill) {
      fill.style.width = pct.toFixed(1) + "%";
      fill.style.background = cur === 0 ? "#ef4444" : pct <= 30 ? "#f59e0b" : "var(--solas-accent, #38bdf8)";
    }
  }

  R.registerMod({
    id: "solas-ammo-bar",
    section: "hud_stats",
    name: "Crosshair Ammo Bar",
    description: "Sleek centered ammo progress bar beneath your crosshair that turns amber on low magazine and crimson when empty.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "widthPx", label: "Bar Width (px)", type: "range", min: 44, max: 140, step: 4, def: 74 },
      { key: "offsetY", label: "Vertical Offset Below Center (px)", type: "range", min: 18, max: 90, step: 2, def: 34 }
    ],
    onEnable() {
      if (!document.body) return;
      ammoMaxSeen = 30;
      ammoWrap = document.getElementById("solas-ammo-bar-wrap");
      if (!ammoWrap) {
        ammoWrap = document.createElement("div");
        ammoWrap.id = "solas-ammo-bar-wrap";
        ammoWrap.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);z-index:2147482850;height:4px;border-radius:99px;background:rgba(10,14,22,0.72);border:1px solid rgba(255,255,255,0.18);overflow:hidden;pointer-events:none;display:none;";
        ammoWrap.innerHTML = `<div id="solas-ammo-fill" style="height:100%;width:100%;border-radius:99px;transition:width 80ms linear,background 120ms ease;"></div>`;
        document.body.appendChild(ammoWrap);
      }
      if (!ammoOffWep && typeof window.__shOnWeaponChange === "function") {
        ammoOffWep = window.__shOnWeaponChange(() => { ammoMaxSeen = 1; });
      }
      renderAmmoBar();
      if (!window.__SH_VERIFY_MODE__ && !ammoTimer) ammoTimer = setInterval(renderAmmoBar, 80);
    },
    onDisable() {
      if (ammoOffWep) { ammoOffWep(); ammoOffWep = null; }
      if (ammoTimer) { clearInterval(ammoTimer); ammoTimer = null; }
      if (ammoWrap) { ammoWrap.remove(); ammoWrap = null; }
    },
    onSettingChange: renderAmmoBar
  });

  // ===========================================================================
  // 9. Custom Hit & Kill Marker (combat)
  // ===========================================================================
  let hmEl = null;
  let hmOffKill = null;
  let hmHideTimer = null;

  function flashHitMarker(isKill) {
    const mod = R.getMod("solas-hitmarker");
    if (!mod || !mod.enabled || !document.body) return;
    const v = mod.values || {};
    const sz = Number(v.size) || 22;
    const th = Number(v.thickness) || 2.4;
    const col = isKill ? (v.killColor || "#f43f5e") : (v.hitColor || "#38bdf8");
    if (!hmEl || !hmEl.isConnected) {
      hmEl = document.createElement("div");
      hmEl.id = "solas-hitmarker";
      hmEl.style.cssText = "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483050;pointer-events:none;opacity:0;transition:opacity 90ms ease,transform 90ms ease;";
      document.body.appendChild(hmEl);
    }
    const g = 4;
    const c = sz / 2;
    hmEl.innerHTML = `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" fill="none" aria-hidden="true"><line x1="2" y1="2" x2="${c - g}" y2="${c - g}" stroke="${col}" stroke-width="${th}" stroke-linecap="round"/><line x1="${sz - 2}" y1="2" x2="${c + g}" y2="${c - g}" stroke="${col}" stroke-width="${th}" stroke-linecap="round"/><line x1="2" y1="${sz - 2}" x2="${c - g}" y2="${c + g}" stroke="${col}" stroke-width="${th}" stroke-linecap="round"/><line x1="${sz - 2}" y1="${sz - 2}" x2="${c + g}" y2="${c + g}" stroke="${col}" stroke-width="${th}" stroke-linecap="round"/></svg>`;
    hmEl.style.opacity = "1";
    hmEl.style.transform = `translate(-50%,-50%) scale(${isKill ? 1.18 : 1})`;
    if (hmHideTimer) clearTimeout(hmHideTimer);
    hmHideTimer = setTimeout(() => {
      if (hmEl) {
        hmEl.style.opacity = "0";
        hmEl.style.transform = "translate(-50%,-50%) scale(0.88)";
      }
    }, Number(v.durationMs) || 180);
  }

  R.registerMod({
    id: "solas-hitmarker",
    section: "combat",
    name: "Custom Kill & Hit Marker",
    description: "Crisp center-screen SVG X marker flashing on eliminations with customizable color, size, thickness, and duration.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "killColor", label: "Kill Marker Color", type: "color", def: "#f43f5e" },
      { key: "hitColor", label: "Accent Color", type: "color", def: "#38bdf8" },
      { key: "size", label: "Marker Size (px)", type: "range", min: 14, max: 42, step: 2, def: 24 },
      { key: "thickness", label: "Line Thickness", type: "range", min: 1.5, max: 4.5, step: 0.5, def: 2.5 },
      { key: "durationMs", label: "Flash Duration (ms)", type: "range", min: 80, max: 450, step: 20, def: 180 }
    ],
    onEnable() {
      if (!hmOffKill && typeof window.__shOnKillEvent === "function") {
        hmOffKill = window.__shOnKillEvent((killer, victim) => {
          if (killer && killer.isMe && (!victim || !victim.isMe)) flashHitMarker(true);
        });
      }
    },
    onDisable() {
      if (hmOffKill) { hmOffKill(); hmOffKill = null; }
      if (hmHideTimer) { clearTimeout(hmHideTimer); hmHideTimer = null; }
      if (hmEl) { hmEl.remove(); hmEl = null; }
    },
    renderCustomPanel(container) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sh-btn sh-btn-sm";
      btn.textContent = "Preview Kill Marker";
      btn.onclick = () => flashHitMarker(true);
      container.appendChild(btn);
    }
  });

  // ===========================================================================
  // 10. Toggle ADS / Auto-Run (combat comfort mod)
  // ===========================================================================
  let tsEl = null;
  let tsAutoRun = false;

  function releaseAutoRun() {
    if (!tsAutoRun) return;
    tsAutoRun = false;
    try {
      window.dispatchEvent(new KeyboardEvent("keyup", { key: "w", code: "KeyW", bubbles: true }));
    } catch (_) {}
    renderToggleSprintHud();
  }

  function renderToggleSprintHud() {
    if (!tsEl) return;
    const mod = R.getMod("solas-toggle-sprint");
    const v = (mod && mod.values) || {};
    const status = tsAutoRun ? "Auto-Run: ON" : "Auto-Run: Standby";
    const keyLbl = R.formatKeyCode(v.runKey || "KeyR");
    tsEl.innerHTML = `<div class="solas-lhud-mono" style="padding:5px 10px;font-size:11px;font-weight:700;white-space:nowrap;">[<span style="color:${tsAutoRun ? "#34d399" : "var(--solas-accent,#38bdf8)"};">${status}</span> · ${keyLbl}]</div>`;
  }

  function onTsKeyDown(e) {
    const mod = R.getMod("solas-toggle-sprint");
    if (!mod || !mod.enabled) return;
    if (e.repeat || isEditable(e.target) || (window.__shIsGuiOpen && window.__shIsGuiOpen())) return;
    if (e.code === "Escape" || e.code === "KeyS") {
      releaseAutoRun();
      return;
    }
    const trigger = (mod.values && mod.values.runKey) || "KeyR";
    if (e.code === trigger && document.pointerLockElement) {
      tsAutoRun = !tsAutoRun;
      try {
        window.dispatchEvent(new KeyboardEvent(tsAutoRun ? "keydown" : "keyup", { key: "w", code: "KeyW", bubbles: true }));
      } catch (_) {}
      renderToggleSprintHud();
    }
  }

  R.registerMod({
    id: "solas-toggle-sprint",
    section: "combat",
    name: "Toggle Auto-Run",
    description: "Comfort movement mod: press a hotkey once to hold forward movement (W); auto-releases on S, Esc, or menu.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "runKey", label: "Auto-Run Toggle Key", type: "select", def: "KeyC", options: [
        { v: "KeyC", l: "C" }, { v: "KeyV", l: "V" }, { v: "KeyX", l: "X" }, { v: "CapsLock", l: "CapsLock" }, { v: "KeyN", l: "N" }
      ] }
    ],
    onEnable() {
      tsEl = mountDraggableWidget("togglesprint", { x: 18, y: 592 });
      document.addEventListener("keydown", onTsKeyDown, false);
      document.addEventListener("pointerlockchange", releaseAutoRun);
      renderToggleSprintHud();
    },
    onDisable() {
      releaseAutoRun();
      document.removeEventListener("keydown", onTsKeyDown, false);
      document.removeEventListener("pointerlockchange", releaseAutoRun);
      unmountWidget("togglesprint");
      tsEl = null;
    },
    onSettingChange: renderToggleSprintHud
  });

  // ===========================================================================
  // 11. Low-HP Edge Vignette & Audio Cue (combat)
  // ===========================================================================
  let lowHpEl = null;
  let lowHpTimer = null;
  let lastBeepAt = 0;

  function playLowHpPulse() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = window.__shLowHpCtx || (window.__shLowHpCtx = new AC());
      if (ctx.state === "suspended") return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.14);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch (_) {}
  }

  function tickLowHp() {
    if (!lowHpEl) return;
    const mod = R.getMod("solas-low-hp-alert");
    if (!mod || !mod.enabled) return;
    const v = mod.values || {};
    const hpNode = document.getElementById("healthHp");
    const inPlay = !!(document.pointerLockElement || (window.__shState && window.__shState.inPlay));
    const hp = hpNode ? Number(hpNode.textContent) : 100;
    const thresh = Number(v.threshold) || 35;
    if (!inPlay || !Number.isFinite(hp) || hp <= 0 || hp > thresh) {
      lowHpEl.style.opacity = "0";
      return;
    }
    const severity = Math.max(0.2, Math.min(1, (thresh - hp + 8) / thresh));
    lowHpEl.style.opacity = String((severity * (Number(v.intensity) || 0.7)).toFixed(2));
    if (v.audioCue && Date.now() - lastBeepAt > 1200) {
      lastBeepAt = Date.now();
      playLowHpPulse();
    }
  }

  R.registerMod({
    id: "solas-low-hp-alert",
    section: "combat",
    name: "Low-HP Screen Vignette",
    description: "Subtle crimson peripheral edge glow and optional gentle pulse cue when your egg drops below your HP threshold.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "threshold", label: "Trigger Below HP", type: "range", min: 15, max: 60, step: 5, def: 35 },
      { key: "intensity", label: "Vignette Intensity", type: "range", min: 0.2, max: 1, step: 0.05, def: 0.65 },
      { key: "audioCue", label: "Low-HP Heartbeat Cue", type: "bool", def: false }
    ],
    onEnable() {
      if (!document.body) return;
      lowHpEl = document.getElementById("solas-low-hp-vignette");
      if (!lowHpEl) {
        lowHpEl = document.createElement("div");
        lowHpEl.id = "solas-low-hp-vignette";
        lowHpEl.style.cssText = "position:fixed;inset:0;z-index:2147482800;pointer-events:none;opacity:0;transition:opacity 180ms ease;box-shadow:inset 0 0 110px 24px rgba(239,68,68,0.72);";
        document.body.appendChild(lowHpEl);
      }
      tickLowHp();
      if (!window.__SH_VERIFY_MODE__ && !lowHpTimer) lowHpTimer = setInterval(tickLowHp, 180);
    },
    onDisable() {
      if (lowHpTimer) { clearInterval(lowHpTimer); lowHpTimer = null; }
      if (lowHpEl) { lowHpEl.remove(); lowHpEl = null; }
    },
    onSettingChange: tickLowHp
  });

  // ===========================================================================
  // 12. Sensitivity & DPI Converter (combat)
  // ===========================================================================
  const SENS_YAW = {
    valorant: 0.07,
    cs2: 0.022,
    apex: 0.022,
    overwatch: 0.0066,
    fortnite: 0.005555
  };

  function calcSensConversion(game, sens, dpi) {
    const yaw = SENS_YAW[game] || 0.07;
    const s = Math.max(0.001, Number(sens) || 0.4);
    const d = Math.max(100, Number(dpi) || 800);
    const degPerCount = s * yaw;
    const counts360 = 360 / degPerCount;
    const in360 = counts360 / d;
    const cm360 = in360 * 2.54;
    // Shell Shockers calibrated mapping (~0.022 baseline multiplier scaled to 0.05..1.0 game slider)
    const ssSens = Math.max(0.05, Math.min(1.0, +(14.5 / cm360).toFixed(3)));
    return { cm360: +cm360.toFixed(1), in360: +in360.toFixed(1), edpi: Math.round(s * d), ssSens };
  }

  function refreshSensPanel(mod) {
    const v = (mod && mod.values) || {};
    const res = calcSensConversion(v.sourceGame || "valorant", v.sourceSens, v.dpi);
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
    set("solas-sens-cm", res.cm360);
    set("solas-sens-in", res.in360);
    set("solas-sens-edpi", res.edpi);
    set("solas-sens-ss", res.ssSens);
    const btn = document.getElementById("solas-apply-sens");
    if (btn) btn.textContent = `Apply ${res.ssSens} to Game Settings`;
    return res;
  }

  R.registerMod({
    id: "solas-sens-calc",
    section: "combat",
    name: "Sensitivity & DPI Converter",
    description: "Convert your Valorant, CS2, Apex, Overwatch, or Fortnite mouse sensitivity into cm/360 and apply it to Shell Shockers.",
    defaultEnabled: false,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "sourceGame", label: "Source Game", type: "select", def: "valorant", options: [
        { v: "valorant", l: "Valorant" },
        { v: "cs2", l: "CS2 / Source" },
        { v: "apex", l: "Apex Legends" },
        { v: "overwatch", l: "Overwatch 2" },
        { v: "fortnite", l: "Fortnite (%)" }
      ] },
      { key: "sourceSens", label: "Source Sensitivity", type: "text", def: "0.35" },
      { key: "dpi", label: "Mouse DPI", type: "range", min: 200, max: 3200, step: 50, def: 800 }
    ],
    onSettingChange(_k, _v, _vals, mod) {
      refreshSensPanel(mod);
    },
    renderCustomPanel(container, mod) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      const v = mod.values || {};
      const res = calcSensConversion(v.sourceGame || "valorant", v.sourceSens, v.dpi);
      box.innerHTML = `
        <div class="solas-lhud-mono" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px;text-align:center;">
          <div style="padding:6px;border-radius:6px;background:rgba(255,255,255,0.04);"><div style="font-size:9.5px;color:var(--solas-muted);">cm / 360</div><strong id="solas-sens-cm" style="color:var(--solas-accent);">${res.cm360}</strong></div>
          <div style="padding:6px;border-radius:6px;background:rgba(255,255,255,0.04);"><div style="font-size:9.5px;color:var(--solas-muted);">in / 360</div><strong id="solas-sens-in">${res.in360}</strong></div>
          <div style="padding:6px;border-radius:6px;background:rgba(255,255,255,0.04);"><div style="font-size:9.5px;color:var(--solas-muted);">eDPI</div><strong id="solas-sens-edpi">${res.edpi}</strong></div>
          <div style="padding:6px;border-radius:6px;background:rgba(255,255,255,0.04);"><div style="font-size:9.5px;color:var(--solas-muted);">Shell Sens</div><strong id="solas-sens-ss" style="color:#34d399;">${res.ssSens}</strong></div>
        </div>
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="solas-apply-sens">Apply ${res.ssSens} to Game Settings</button>
      `;
      container.appendChild(box);
      box.querySelector("#solas-apply-sens").onclick = () => {
        const live = refreshSensPanel(mod);
        try {
          if (window.vueData && window.vueData.settings) {
            window.vueData.settings.mouseSpeed = live.ssSens;
          }
          if (window.extern && typeof window.extern.setMouseSpeed === "function") {
            window.extern.setMouseSpeed(live.ssSens);
          }
          if (window.__shToast) window.__shToast(`Applied Shell Shockers sensitivity: ${live.ssSens} (${live.cm360} cm/360)`, { type: "ok" });
        } catch (_) {}
      };
    }
  });

  // ===========================================================================
  // 13. Fullbright & Map Clarity (world)
  // ===========================================================================
  function applyFullbright() {
    const mod = R.getMod("solas-fullbright");
    if (!mod || !mod.enabled) {
      setScopedStyle("solas-fullbright-css", "");
      return;
    }
    const v = mod.values || {};
    const b = Number(v.brightness) || 1.18;
    const c = Number(v.contrast) || 1.06;
    const s = Number(v.saturate) || 1.12;
    const warm = Number(v.warmth) || 0;
    const filter = `brightness(${b}) contrast(${c}) saturate(${s})` + (warm > 0 ? ` sepia(${(warm / 100).toFixed(2)})` : "");
    setScopedStyle("solas-fullbright-css", `#rustCanvas, #canvas { filter: ${filter} !important; }`);
  }

  R.registerMod({
    id: "solas-fullbright",
    section: "world",
    name: "Fullbright & Map Clarity",
    description: "Lifts dark corners and boosts map color clarity with zero FPS penalty.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "brightness", label: "Brightness", type: "range", min: 0.85, max: 1.55, step: 0.02, def: 1.18 },
      { key: "contrast", label: "Contrast", type: "range", min: 0.85, max: 1.4, step: 0.02, def: 1.06 },
      { key: "saturate", label: "Color Vibrance", type: "range", min: 0.6, max: 1.8, step: 0.04, def: 1.12 },
      { key: "warmth", label: "Eye-Care Warm Tint (%)", type: "range", min: 0, max: 35, step: 1, def: 0 }
    ],
    onEnable: applyFullbright,
    onDisable: () => setScopedStyle("solas-fullbright-css", ""),
    onSettingChange: applyFullbright,
    renderCustomPanel(container, mod) {
      const presets = [
        ["Solas Clear", { brightness: 1.22, contrast: 1.06, saturate: 1.12, warmth: 0 }],
        ["Competitive Vibrance", { brightness: 1.12, contrast: 1.12, saturate: 1.42, warmth: 0 }],
        ["High Contrast", { brightness: 1.16, contrast: 1.24, saturate: 1.16, warmth: 0 }],
        ["Eye-Care Warm", { brightness: 1.04, contrast: 1.02, saturate: 1.0, warmth: 18 }]
      ];
      const row = document.createElement("div");
      row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
      presets.forEach(([lbl, cfg]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-xs";
        b.textContent = lbl;
        b.onclick = () => {
          Object.keys(cfg).forEach((k) => R.setValue(mod.id, k, cfg[k]));
          applyFullbright();
        };
        row.appendChild(b);
      });
      container.appendChild(row);
    }
  });

  // ===========================================================================
  // 14. Auto-GG & Quick Chat Macros (automation)
  // ===========================================================================
  let lastMacroSentAt = 0;

  function sendQuickChatMessage(text) {
    const clean = String(text || "").trim().slice(0, 80);
    if (!clean) return false;
    const now = Date.now();
    if (now - lastMacroSentAt < 2000) return false;
    try {
      if (window.extern && typeof window.extern.startChat === "function") window.extern.startChat();
      const inp = document.getElementById("chatIn") || document.getElementById("chatInput");
      if (!inp) return false;
      inp.value = clean;
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
      lastMacroSentAt = now;
      if (window.__shToast) window.__shToast(`Sent chat: "${clean}"`, { ms: 1500 });
      return true;
    } catch (_) {
      return false;
    }
  }

  function onMacroKeyDown(e) {
    const mod = R.getMod("solas-auto-gg");
    if (!mod || !mod.enabled || e.repeat || isEditable(e.target) || (window.__shIsGuiOpen && window.__shIsGuiOpen())) return;
    const v = mod.values || {};
    if (e.code === "Numpad1" || (e.altKey && e.code === "Digit1")) { e.preventDefault(); sendQuickChatMessage(v.macro1 || "GG!"); }
    else if (e.code === "Numpad2" || (e.altKey && e.code === "Digit2")) { e.preventDefault(); sendQuickChatMessage(v.macro2 || "glhf!"); }
    else if (e.code === "Numpad3" || (e.altKey && e.code === "Digit3")) { e.preventDefault(); sendQuickChatMessage(v.macro3 || "Nice shot!"); }
    else if (e.code === "Numpad4" || (e.altKey && e.code === "Digit4")) { e.preventDefault(); sendQuickChatMessage(v.macro4 || "Wait for me!"); }
  }

  R.registerMod({
    id: "solas-auto-gg",
    section: "automation",
    name: "Auto-GG & Quick Chat Macros",
    description: "Automatic end-of-match GG & fair-play Quick Chat macros (Alt+1..4 or Numpad 1..4) with built-in anti-spam cooldown.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "macro1", label: "Slot 1 (Alt+1 / Num1)", type: "text", def: "GG!" },
      { key: "macro2", label: "Slot 2 (Alt+2 / Num2)", type: "text", def: "glhf!" },
      { key: "macro3", label: "Slot 3 (Alt+3 / Num3)", type: "text", def: "Nice shot!" },
      { key: "macro4", label: "Slot 4 (Alt+4 / Num4)", type: "text", def: "Good game everyone!" }
    ],
    onEnable() {
      document.addEventListener("keydown", onMacroKeyDown, false);
    },
    onDisable() {
      document.removeEventListener("keydown", onMacroKeyDown, false);
    },
    renderCustomPanel(container, mod) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
      ["macro1", "macro2", "macro3", "macro4"].forEach((k, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-xs";
        b.textContent = `Send #${idx + 1}`;
        b.onclick = () => sendQuickChatMessage((mod.values && mod.values[k]) || "GG!");
        row.appendChild(b);
      });
      container.appendChild(row);
    }
  });

  // ===========================================================================
  // 15. Nick Hider / Streamer Privacy (hud_stats)
  // ===========================================================================
  let nickTimer = null;

  function applyNickHider() {
    const mod = R.getMod("solas-nick-hider");
    if (!mod || !mod.enabled) return;
    const realName = (window.__shState && window.__shState.myName) || "";
    const alias = String((mod.values && mod.values.alias) || "SolasPlayer").trim() || "SolasPlayer";
    if (!realName || realName === alias) return;
    try {
      const targets = document.querySelectorAll("#playerNameInput, .player-name, #leaderboard .name, #kill-death-box, #chatOut .chat-player-name");
      targets.forEach((el) => {
        if (!el || el.tagName === "INPUT") return;
        if (el.textContent && el.textContent.includes(realName)) {
          if (!el.dataset.solasRealNick) el.dataset.solasRealNick = el.textContent;
          el.textContent = el.textContent.split(realName).join(alias);
        }
      });
    } catch (_) {}
  }

  function restoreNickHider() {
    try {
      document.querySelectorAll("[data-solas-real-nick]").forEach((el) => {
        if (el.dataset && el.dataset.solasRealNick) {
          el.textContent = el.dataset.solasRealNick;
          delete el.dataset.solasRealNick;
        }
      });
    } catch (_) {}
  }

  R.registerMod({
    id: "solas-nick-hider",
    section: "hud_stats",
    name: "Nick Hider (Streamer Privacy)",
    description: "Streamer privacy mode: masks your own username across menus, leaderboard, and chat with a custom alias.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "alias", label: "Display Alias", type: "text", def: "SolasPlayer" }
    ],
    onEnable() {
      applyNickHider();
      if (!window.__SH_VERIFY_MODE__ && !nickTimer) nickTimer = setInterval(applyNickHider, 900);
    },
    onDisable() {
      if (nickTimer) { clearInterval(nickTimer); nickTimer = null; }
      restoreNickHider();
    },
    onSettingChange() {
      restoreNickHider();
      applyNickHider();
    }
  });

  // ===========================================================================
  // 16. Audio Focus & Quick Mute Mixer (shell_helper)
  // ===========================================================================
  let mixerMuted = false;
  let mixerSavedVol = null;

  function applyAudioMixerVolume() {
    const mod = R.getMod("solas-audio-mixer");
    if (!mod || !mod.enabled) return;
    const B = window.BAWK;
    if (!B) return;
    const v = mod.values || {};
    const autoBgMute = !!(v.autoMuteBlur && document.hidden);
    const effMuted = mixerMuted || autoBgMute;
    try {
      const targetVol = effMuted ? 0 : Math.max(0, Math.min(1, (Number(v.masterPct) || 100) / 100));
      if (B.masterGain && B.masterGain.gain) B.masterGain.gain.value = targetVol;
      else if (typeof B.setVolume === "function") B.setVolume(targetVol);
    } catch (_) {}
  }

  function onMixerVisibility() {
    applyAudioMixerVolume();
  }

  R.registerMod({
    id: "solas-audio-mixer",
    section: "shell_helper",
    name: "Audio Focus & Quick Mute",
    description: "Quick master mute toggle, automatic mute when alt-tabbed/minimized, and smooth live master audio slider.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "autoMuteBlur", label: "Auto-Mute When Minimized / Background", type: "bool", def: true },
      { key: "masterPct", label: "Master Audio Level (%)", type: "range", min: 0, max: 100, step: 5, def: 100 }
    ],
    onEnable() {
      const B = window.BAWK;
      if (B && B.masterGain && B.masterGain.gain && mixerSavedVol === null) {
        mixerSavedVol = B.masterGain.gain.value;
      }
      document.addEventListener("visibilitychange", onMixerVisibility);
      applyAudioMixerVolume();
    },
    onDisable() {
      mixerMuted = false;
      document.removeEventListener("visibilitychange", onMixerVisibility);
      const B = window.BAWK;
      try {
        if (B && B.masterGain && B.masterGain.gain && mixerSavedVol !== null) {
          B.masterGain.gain.value = mixerSavedVol;
        }
      } catch (_) {}
    },
    onSettingChange: applyAudioMixerVolume,
    renderCustomPanel(container) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sh-btn sh-btn-sm" + (mixerMuted ? " sh-btn-gold" : "");
      btn.textContent = mixerMuted ? "Unmute Game Audio" : "Mute Game Audio Now";
      btn.onclick = () => {
        mixerMuted = !mixerMuted;
        applyAudioMixerVolume();
        btn.textContent = mixerMuted ? "Unmute Game Audio" : "Mute Game Audio Now";
        btn.classList.toggle("sh-btn-gold", mixerMuted);
      };
      container.appendChild(btn);
    }
  });

  // ===========================================================================
  // 17. Lobby & Mirror Bookmarks (shell_helper)
  // ===========================================================================
  const BM_KEY = "solas-lobby-bookmarks-v1";
  function loadBookmarks() {
    const arr = window.__shLSJson ? window.__shLSJson(BM_KEY, []) : [];
    return Array.isArray(arr) ? arr : [];
  }
  function saveBookmarks(arr) {
    if (window.__shLSWrite) window.__shLSWrite(BM_KEY, JSON.stringify(arr), "solas.bookmarks");
  }

  R.registerMod({
    id: "solas-lobby-bookmarks",
    section: "shell_helper",
    name: "Lobby & Mirror Bookmarks",
    description: "Save favorite private lobby codes and Shell Shockers mirrors with custom names for 1-click joining and copying.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:8px;";

      const addRow = document.createElement("div");
      addRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;";
      addRow.innerHTML = `<input class="sh-input" id="solas-bm-label" placeholder="Label (e.g. Scrims)" style="flex:1;min-width:110px;"><input class="sh-input" id="solas-bm-target" placeholder="Lobby code (xxxx-xxxx-xxxx) or https://..." style="flex:1.4;min-width:150px;"><button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="solas-bm-add">Save</button><button type="button" class="sh-btn sh-btn-sm" id="solas-bm-cur">Save Current</button>`;
      const listEl = document.createElement("div");
      listEl.style.cssText = "display:flex;flex-direction:column;gap:5px;";

      function paint() {
        const items = loadBookmarks();
        listEl.innerHTML = "";
        if (!items.length) {
          listEl.innerHTML = `<div style="font-size:11px;color:var(--solas-muted);">No saved lobbies or mirrors yet.</div>`;
          return;
        }
        items.forEach((it, idx) => {
          const r = document.createElement("div");
          r.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 8px;border-radius:6px;background:rgba(255,255,255,0.04);border:1px solid var(--solas-border);";
          r.innerHTML = `<div style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong style="font-size:11.5px;">${String(it.label).replace(/</g, "&lt;")}</strong> <span class="solas-lhud-mono" style="font-size:10.5px;color:var(--solas-muted);">${String(it.target).replace(/</g, "&lt;")}</span></div><div style="display:flex;gap:4px;"><button type="button" class="sh-btn sh-btn-xs sh-btn-gold" data-act="go">Open</button><button type="button" class="sh-btn sh-btn-xs" data-act="copy">Copy</button><button type="button" class="sh-btn sh-btn-xs" data-act="del">X</button></div>`;
          r.querySelector('[data-act="go"]').onclick = () => {
            if (/^https?:\/\//i.test(it.target)) {
              if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc) solasHost.ipc.postMessage(JSON.stringify({ cmd: "navigate", url: it.target }));
              else location.href = it.target;
            } else {
              if (window.__shCopyText) window.__shCopyText(it.target);
              if (window.__shToast) window.__shToast("Copied code " + it.target + " — paste into Join Game!", { type: "ok" });
            }
          };
          r.querySelector('[data-act="copy"]').onclick = () => {
            if (window.__shCopyText) window.__shCopyText(it.target);
            if (window.__shToast) window.__shToast("Copied: " + it.target, { type: "ok" });
          };
          r.querySelector('[data-act="del"]').onclick = () => {
            const next = loadBookmarks();
            next.splice(idx, 1);
            saveBookmarks(next);
            paint();
          };
          listEl.appendChild(r);
        });
      }

      addRow.querySelector("#solas-bm-add").onclick = () => {
        const lbl = (addRow.querySelector("#solas-bm-label").value || "").trim() || "Bookmark";
        const tgt = (addRow.querySelector("#solas-bm-target").value || "").trim();
        if (!tgt) return;
        const next = loadBookmarks();
        next.unshift({ label: lbl.slice(0, 32), target: tgt.slice(0, 120) });
        saveBookmarks(next.slice(0, 20));
        addRow.querySelector("#solas-bm-label").value = "";
        addRow.querySelector("#solas-bm-target").value = "";
        paint();
      };
      addRow.querySelector("#solas-bm-cur").onclick = () => {
        const code = currentLobbyCode();
        const tgt = code || (typeof location !== "undefined" ? location.origin : "https://shellshock.io/");
        const lbl = code ? ((window.__shState && window.__shState.mapName) || "Current Lobby") : (typeof location !== "undefined" ? location.hostname : "Mirror");
        const next = loadBookmarks();
        next.unshift({ label: lbl.slice(0, 32), target: tgt });
        saveBookmarks(next.slice(0, 20));
        paint();
        if (window.__shToast) window.__shToast("Saved bookmark: " + lbl, { type: "ok" });
      };

      box.append(addRow, listEl);
      container.appendChild(box);
      paint();
    }
  });

  // ===========================================================================
  // 18. Laptop Power & Thermal Optimizer (performance)
  // ===========================================================================
  function applyLaptopOptimizer() {
    const mod = R.getMod("laptop-optimizer");
    const S = window.__shPerfState;
    if (!mod || !mod.enabled) {
      setScopedStyle("solas-low-blur-igpu-css", "");
      return;
    }
    const v = mod.values || {};
    S.laptopLowLatency = v.lowLatency !== false;
    S.laptopMenuCap = v.menuCooldown !== false;
    if (v.reduceMenuBlur) {
      setScopedStyle("solas-low-blur-igpu-css", "#sh-client-root, #sh-client-shell, .solas-lhud, #sh-hint-pill, #sh-feedback-btn { backdrop-filter: none !important; }");
    } else {
      setScopedStyle("solas-low-blur-igpu-css", "");
    }
    window.__shSyncRustWorker && window.__shSyncRustWorker();
  }

  function applyHardwareProfile(profileId) {
    const S = window.__shPerfState;
    if (profileId === "laptop_smooth") {
      R.setEnabled("uncap-fps", true, true);
      R.setValue("uncap-fps", "targetFps", 0);
      R.setValue("uncap-fps", "menuFps", 60);
      R.setValue("uncap-fps", "laptopLowLatency", true);
      R.setValue("uncap-fps", "laptopMenuCap", true);
      R.setEnabled("render-scale", true, true);
      R.setValue("render-scale", "scalePct", 85);
      R.setEnabled("fast-map-drawing", true, true);
      R.setEnabled("fast-screen-clearing", true, true);
      R.setEnabled("disable-aa", true, true);
      R.setValue("laptop-optimizer", "lowLatency", true);
      R.setValue("laptop-optimizer", "menuCooldown", true);
      R.setValue("laptop-optimizer", "reduceMenuBlur", true);
    } else if (profileId === "laptop_battery") {
      R.setEnabled("uncap-fps", false, true);
      R.setValue("uncap-fps", "defaultFpsCap", 60);
      R.setValue("uncap-fps", "menuFps", 45);
      R.setEnabled("render-scale", true, true);
      R.setValue("render-scale", "scalePct", 75);
      R.setEnabled("disable-aa", true, true);
      R.setEnabled("motion-blur", false, true);
      R.setValue("laptop-optimizer", "reduceMenuBlur", true);
    } else if (profileId === "potato_max_fps") {
      R.setEnabled("uncap-fps", true, true);
      R.setValue("uncap-fps", "targetFps", 0);
      R.setValue("uncap-fps", "menuFps", 60);
      R.setEnabled("render-scale", true, true);
      R.setValue("render-scale", "scalePct", 65);
      R.setEnabled("disable-aa", true, true);
      R.setEnabled("fast-map-drawing", true, true);
      R.setEnabled("fast-screen-clearing", true, true);
      R.setEnabled("motion-blur", false, true);
      R.setValue("laptop-optimizer", "reduceMenuBlur", true);
    } else if (profileId === "desktop_max") {
      R.setEnabled("uncap-fps", true, true);
      R.setValue("uncap-fps", "targetFps", 0);
      R.setValue("uncap-fps", "menuFps", 0);
      R.setEnabled("render-scale", true, true);
      R.setValue("render-scale", "scalePct", 100);
      R.setEnabled("fast-map-drawing", true, true);
      R.setEnabled("fast-screen-clearing", true, true);
      R.setValue("laptop-optimizer", "reduceMenuBlur", false);
    }
    S.laptopLowLatency = R.getValue("laptop-optimizer", "lowLatency", true) !== false;
    applyLaptopOptimizer();
    window.__shSyncRustWorker && window.__shSyncRustWorker();
    if (window.__shToast) window.__shToast(`Applied performance profile: ${profileId.replace(/_/g, " ")}`, { type: "ok" });
  }

  window.SolasHardwareProfiles = { apply: applyHardwareProfile };

  R.registerMod({
    id: "laptop-optimizer",
    section: "performance",
    name: "Laptop Power & Thermal Optimizer",
    description: "Eliminates laptop FPS uncap lag via adaptive GPU headroom pacing, lobby cooldown caps, iGPU low-blur mode, and 1-click hardware profiles.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "lowLatency", label: "Adaptive Anti-Saturation Pacing (Zero Input Lag)", type: "bool", def: true },
      { key: "menuCooldown", label: "Auto Menu FPS Cap on Laptops (Cool Thermals)", type: "bool", def: true },
      { key: "reduceMenuBlur", label: "Reduce Menu Glass Blur (iGPU FPS Boost)", type: "bool", def: false }
    ],
    onEnable: applyLaptopOptimizer,
    onDisable: () => setScopedStyle("solas-low-blur-igpu-css", ""),
    onSettingChange: applyLaptopOptimizer,
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      const S = window.__shPerfState || {};
      const fm = window.__shFrameMetrics ? window.__shFrameMetrics.getStats() : { avgMs: 0, onePctLow: 0 };
      const hwLabel = S.isLaptop
        ? (S.onBattery ? `Laptop (On Battery${S.batteryPct <= 100 ? " " + S.batteryPct + "%" : ""})` : `Laptop (AC Power${S.batteryPct <= 100 ? " " + S.batteryPct + "%" : ""})`)
        : "Desktop / AC Power";
      const health = fm.avgMs <= 0 ? "Measuring..." : fm.avgMs <= 9 ? "Silky Smooth" : fm.avgMs <= 17 ? "Balanced" : "Heavy Load (Try 80% Render Scale)";
      box.innerHTML = `
        <div class="solas-lhud-mono" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:11px;margin-bottom:8px;color:var(--solas-muted);">
          <span>Hardware: <b style="color:var(--solas-accent);">${hwLabel}</b></span>
          <span>Pacing: <b style="color:#34d399;">${health}</b></span>
        </div>
        <div style="font-size:11px;color:var(--solas-muted);margin-bottom:7px;">1-Click Performance Profiles:</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" data-hw="laptop_smooth">Laptop Smooth Uncap</button>
          <button type="button" class="sh-btn sh-btn-xs" data-hw="laptop_battery">Laptop Battery Quiet</button>
          <button type="button" class="sh-btn sh-btn-xs" data-hw="potato_max_fps">Ultra-Low Potato FPS</button>
          <button type="button" class="sh-btn sh-btn-xs" data-hw="desktop_max">Desktop Max Uncap</button>
        </div>
      `;
      container.appendChild(box);
      box.querySelectorAll("[data-hw]").forEach((btn) => {
        btn.onclick = () => applyHardwareProfile(btn.getAttribute("data-hw"));
      });
    }
  });
})();

// ===== 09-mods-shell-helper.js =====
// 09-mods-shell-helper.js — Shell Helper Section (Item Organizer, Loadout Saver, Population & Mirrors)

(function () {
  const R = window.ShellHelperRegistry;
  const DEFAULT_CDN = "https://x.yolkbot.xyz";

  function getAssetCdn() {
    return (window.__shLSRead("sh-asset-cdn", DEFAULT_CDN) || DEFAULT_CDN).replace(/\/+$/, "");
  }

  // Bounded 48x48 compressed thumbnail cache for Item Organizer (zero full-res bitmaps in RAM)
  const ORG_THUMB_CACHE = new Map();
  let orgThumbCanvas = null;
  let orgThumbCtx = null;

  function compressOrganizerThumb(url, imgEl) {
    if (!imgEl) return;
    if (ORG_THUMB_CACHE.has(url)) {
      imgEl.src = ORG_THUMB_CACHE.get(url);
      return;
    }
    if (typeof Image !== "function") {
      imgEl.src = url;
      return;
    }
    const tmp = new Image();
    tmp.crossOrigin = "anonymous";
    tmp.decoding = "async";
    tmp.onload = () => {
      try {
        if (!orgThumbCanvas) {
          orgThumbCanvas = document.createElement("canvas");
          orgThumbCtx = orgThumbCanvas.getContext("2d");
        }
        orgThumbCanvas.width = 48;
        orgThumbCanvas.height = 48;
        orgThumbCtx.clearRect(0, 0, 48, 48);
        const s = Math.min(48 / tmp.naturalWidth, 48 / tmp.naturalHeight);
        const w = Math.max(1, Math.round(tmp.naturalWidth * s));
        const h = Math.max(1, Math.round(tmp.naturalHeight * s));
        orgThumbCtx.drawImage(tmp, (48 - w) >> 1, (48 - h) >> 1, w, h);
        let uri = orgThumbCanvas.toDataURL("image/webp", 0.62);
        if (!uri || uri.length < 30) uri = orgThumbCanvas.toDataURL("image/png");
        if (ORG_THUMB_CACHE.size > 160) ORG_THUMB_CACHE.delete(ORG_THUMB_CACHE.keys().next().value);
        ORG_THUMB_CACHE.set(url, uri);
        imgEl.src = uri;
      } catch (_) {
        imgEl.src = url;
      }
      tmp.src = "";
    };
    tmp.onerror = () => { imgEl.style.display = "none"; };
    tmp.src = url;
  }

  window.__shClearThumbCaches = function () {
    ORG_THUMB_CACHE.clear();
  };

  // ---------------------------------------------------------------------------
  // 1. Shell Helper Item Organizer
  // ---------------------------------------------------------------------------
  let cachedItems = [];
  let itemsLoading = false;

  async function ensureCatalogItems() {
    const cat = window.extern && window.extern.catalog;
    if (cat) {
      const arr = cat.items || cat.allItems;
      if (Array.isArray(arr) && arr.length) {
        cachedItems = arr;
        return cachedItems;
      }
      if (typeof cat.findItemById === "function" && !cachedItems.length) {
        const scanned = [];
        for (let id = 1000; id <= 5000; id++) {
          const it = cat.findItemById(id);
          if (it) scanned.push(it);
        }
        for (let id = 15000; id <= 16200; id++) {
          const it = cat.findItemById(id);
          if (it) scanned.push(it);
        }
        if (scanned.length) {
          cachedItems = scanned;
          return cachedItems;
        }
      }
    }
    if (cachedItems.length || itemsLoading) return cachedItems;
    itemsLoading = true;
    try {
      const res = await fetch(getAssetCdn() + "/data/items.json?ftc=1");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) cachedItems = data;
      }
    } catch (e) {
      window.__shErr("sh.items", e);
    } finally {
      itemsLoading = false;
    }
    return cachedItems;
  }

  function getFavorites() {
    const arr = window.__shLSJson("sh-item-favorites", []);
    return new Set(Array.isArray(arr) ? arr : []);
  }
  function saveFavorites(set) {
    window.__shLSWrite("sh-item-favorites", JSON.stringify(Array.from(set)), "sh.favs");
  }
  function getFolders() {
    const obj = window.__shLSJson("sh-item-folders", { "Comp Dream Loadout": [3112, 3068, 1435, 2560] });
    return obj && typeof obj === "object" ? obj : {};
  }
  function saveFolders(obj) {
    window.__shLSWrite("sh-item-folders", JSON.stringify(obj), "sh.folders");
  }

  R.registerMod({
    id: "sh-item-organizer",
    section: "shell_helper",
    name: "Shell Helper Item Organizer",
    description: "Browse, search, favorite, and organize items into folders with 1-click Popup preview.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <input id="sh-org-search" class="sh-input" placeholder="Search items by name, tag, or #ID..." style="flex:1;min-width:160px;">
          <select id="sh-org-slot" class="sh-input" style="width:120px;">
            <option value="ALL">All Slots</option>
            <option value="FAV">Favorites</option>
            <option value="Primary">Primary</option>
            <option value="Secondary">Secondary</option>
            <option value="Hat">Hat</option>
            <option value="Stamp">Stamp</option>
            <option value="Grenade">Grenade</option>
            <option value="Melee">Melee</option>
          </select>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:8px;">
          <select id="sh-org-folder" class="sh-input" style="flex:1;"></select>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-org-new-folder">+ Folder</button>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-org-view-folder">Show Folder</button>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-org-popup-folder">Popup Folder</button>
        </div>
        <div id="sh-org-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:6px;max-height:min(34vh,360px);overflow-y:auto;padding-right:4px;"></div>
      `;
      container.appendChild(wrap);

      const searchEl = wrap.querySelector("#sh-org-search");
      const slotEl = wrap.querySelector("#sh-org-slot");
      const folderEl = wrap.querySelector("#sh-org-folder");
      const gridEl = wrap.querySelector("#sh-org-grid");
      let folderFilterActive = false;

      function refreshFolderDropdown() {
        const folders = getFolders();
        const prev = folderEl.value;
        folderEl.innerHTML = Object.keys(folders).map((n) => `<option value="${n}">${n} (${folders[n].length})</option>`).join("");
        if (prev && folders[prev]) folderEl.value = prev;
      }

      function renderGrid() {
        const q = searchEl.value.trim().toLowerCase();
        const slot = slotEl.value;
        const favs = getFavorites();
        const folders = getFolders();
        const activeFolderIds = folderFilterActive ? new Set(folders[folderEl.value] || []) : null;

        if (!cachedItems.length) {
          gridEl.innerHTML = `<div style="grid-column:1/-1;color:#93a9c4;font-size:12px;padding:12px;text-align:center;">Loading Shell Helper catalog...</div>`;
          return;
        }

        const filtered = cachedItems.filter((it) => {
          if (!it) return false;
          if (activeFolderIds && !activeFolderIds.has(it.id)) return false;
          if (slot === "FAV" && !favs.has(it.id)) return false;
          if (slot !== "ALL" && slot !== "FAV" && it.item_type_name !== slot) return false;
          if (!q) return true;
          const hay = `${it.name || ""} ${it.id} ${(it.item_data && it.item_data.tags || []).join(" ")}`.toLowerCase();
          return hay.includes(q);
        }).slice(0, 60);

        if (!filtered.length) {
          gridEl.innerHTML = `<div style="grid-column:1/-1;color:#93a9c4;font-size:12px;padding:12px;text-align:center;">No matching items.</div>`;
          return;
        }

        const cdn = getAssetCdn();
        gridEl.innerHTML = "";
        filtered.forEach((it) => {
          const isFav = favs.has(it.id);
          const card = document.createElement("div");
          card.style.cssText = "background:rgba(12,18,30,0.85);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:7px;display:flex;flex-direction:column;gap:5px;";
          card.innerHTML = `
            <div style="display:flex;align-items:center;gap:7px;">
              <img class="sh-org-thumb" width="32" height="32" style="width:32px;height:32px;object-fit:contain;background:rgba(255,255,255,0.05);border-radius:6px;" decoding="async" loading="lazy">
              <div style="min-width:0;flex:1;">
                <div style="font-size:12px;font-weight:800;color:#eef4ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${it.name}">${it.name}</div>
                <div style="font-size:10px;color:#8fa6c2;">#${it.id} • ${it.item_type_name || "Item"}</div>
              </div>
              <button type="button" class="sh-org-fav" style="background:none;border:0;cursor:pointer;font-size:12px;font-weight:700;color:${isFav ? "var(--solas-accent,#ededf0)" : "var(--solas-dim,#6b6b76)"};" title="Favorite">${isFav ? "Saved" : "Save"}</button>
            </div>
            <div style="display:flex;gap:4px;">
              <button type="button" class="sh-btn sh-btn-xs sh-org-pop" style="flex:1;">Popup</button>
              <button type="button" class="sh-btn sh-btn-xs sh-org-add" style="flex:1;" title="Add/Remove from selected folder">+Folder</button>
            </div>
          `;
          compressOrganizerThumb(`${cdn}/items/${it.id}.png`, card.querySelector(".sh-org-thumb"));
          card.querySelector(".sh-org-fav").onclick = () => {
            const f = getFavorites();
            if (f.has(it.id)) f.delete(it.id); else f.add(it.id);
            saveFavorites(f);
            renderGrid();
          };
          card.querySelector(".sh-org-pop").onclick = () => window.__shTriggerItemPopup && window.__shTriggerItemPopup([it.id]);
          card.querySelector(".sh-org-add").onclick = () => {
            const flds = getFolders();
            const fn = folderEl.value;
            if (!fn) return;
            flds[fn] = flds[fn] || [];
            const idx = flds[fn].indexOf(it.id);
            if (idx >= 0) {
              flds[fn].splice(idx, 1);
              if (window.__shToast) window.__shToast(`Removed ${it.name} from "${fn}"`);
            } else {
              flds[fn].push(it.id);
              if (window.__shToast) window.__shToast(`Added ${it.name} to "${fn}"`, { type: "ok" });
            }
            saveFolders(flds);
            refreshFolderDropdown();
            if (folderFilterActive) renderGrid();
          };
          gridEl.appendChild(card);
        });
      }

      refreshFolderDropdown();
      searchEl.addEventListener("input", () => { folderFilterActive = false; renderGrid(); });
      slotEl.addEventListener("change", () => { folderFilterActive = false; renderGrid(); });
      wrap.querySelector("#sh-org-new-folder").onclick = () => {
        const name = prompt("New loadout folder name:");
        if (!name || !name.trim()) return;
        const flds = getFolders();
        if (!flds[name.trim()]) flds[name.trim()] = [];
        saveFolders(flds);
        refreshFolderDropdown();
        folderEl.value = name.trim();
      };
      wrap.querySelector("#sh-org-view-folder").onclick = () => {
        folderFilterActive = !folderFilterActive;
        wrap.querySelector("#sh-org-view-folder").textContent = folderFilterActive ? "Show All" : "Show Folder";
        renderGrid();
      };
      wrap.querySelector("#sh-org-popup-folder").onclick = () => {
        const ids = getFolders()[folderEl.value] || [];
        if (window.__shTriggerItemPopup) window.__shTriggerItemPopup(ids);
      };

      ensureCatalogItems().then(renderGrid);
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Loadout Saver (Credits: IR / quackshot)
  // ---------------------------------------------------------------------------
  const LOADOUT_STORE_KEY = "sh-saved-loadouts-v1";

  function getSavedLoadouts() {
    const arr = window.__shLSJson(LOADOUT_STORE_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }
  function setSavedLoadouts(arr) {
    window.__shLSWrite(LOADOUT_STORE_KEY, JSON.stringify(arr), "sh.loadouts");
  }

  function normalizeLoadout(raw) {
    if (!raw || typeof raw !== "object") return null;
    const src = raw.loadout && typeof raw.loadout === "object" ? raw.loadout : raw;
    return {
      classIdx: Number.isFinite(Number(src.classIdx)) ? Number(src.classIdx) : 0,
      hatId: Number.isFinite(Number(src.hatId)) ? Number(src.hatId) : 0,
      stampId: Number.isFinite(Number(src.stampId)) ? Number(src.stampId) : 0,
      stampPositionX: Number.isFinite(Number(src.stampPositionX)) ? Number(src.stampPositionX) : 0,
      stampPositionY: Number.isFinite(Number(src.stampPositionY)) ? Number(src.stampPositionY) : 0,
      grenadeId: Number.isFinite(Number(src.grenadeId)) ? Number(src.grenadeId) : 0,
      meleeId: Number.isFinite(Number(src.meleeId)) ? Number(src.meleeId) : 0,
      colorIdx: Number.isFinite(Number(src.colorIdx)) ? Number(src.colorIdx) : 0,
      primaryId: Array.isArray(src.primaryId) ? src.primaryId.slice(0, 7).map((n) => Number(n) || 0) : [],
      secondaryId: Array.isArray(src.secondaryId) ? src.secondaryId.slice(0, 7).map((n) => Number(n) || 0) : []
    };
  }

  function readLiveLoadout() {
    const candidates = [
      window.__shLastLoadout,
      window.vueData && window.vueData.loadout,
      window.vueApp && window.vueApp.$data && window.vueApp.$data.loadout,
      window.extern && window.extern.account && window.extern.account.loadout
    ];
    for (const c of candidates) {
      if (c && typeof c === "object") return normalizeLoadout(c);
    }
    return null;
  }

  function readLiveAuth() {
    const auth = window.__shLoadoutAuth || {};
    const firebaseId =
      auth.firebaseId ||
      (window.vueData && window.vueData.firebaseId) ||
      (window.vueApp && window.vueApp.$data && window.vueApp.$data.firebaseId) ||
      (window.firebase && window.firebase.auth && window.firebase.auth().currentUser && window.firebase.auth().currentUser.uid) ||
      "";
    const sessionId =
      auth.sessionId ||
      (window.vueData && window.vueData.sessionId) ||
      (window.vueApp && window.vueApp.$data && window.vueApp.$data.sessionId) ||
      (window.extern && window.extern.sessionId) ||
      "";
    return { firebaseId: String(firebaseId || ""), sessionId: String(sessionId || "") };
  }

  function buildSaveLoadoutPacket(loadout) {
    const { firebaseId, sessionId } = readLiveAuth();
    return {
      cmd: "saveLoadout",
      firebaseId,
      save: true,
      loadout: normalizeLoadout(loadout),
      sessionId
    };
  }

  function equipSavedLoadout(preset) {
    const packet = buildSaveLoadoutPacket(preset.loadout);
    const ws = window.__shServicesWs;
    let sent = false;
    if (ws && ws.readyState === 1 && packet.firebaseId && packet.sessionId) {
      try {
        ws.send(JSON.stringify(packet));
        sent = true;
      } catch (e) {
        window.__shErr("loadout.send", e);
      }
    }
    try {
      if (window.vueData && window.vueData.loadout && typeof window.vueData.loadout === "object") {
        Object.assign(window.vueData.loadout, packet.loadout);
      }
      if (window.vueApp && window.vueApp.$data && window.vueApp.$data.loadout) {
        Object.assign(window.vueApp.$data.loadout, packet.loadout);
      }
    } catch (_) {}
    if (sent) {
      if (window.__shToast) window.__shToast(`Equipped loadout "${preset.name}"!`, { type: "ok" });
    } else {
      if (window.__shToast) window.__shToast(`Applied locally — sign in & change an item once to capture live Services WS session.`, { type: "warn" });
    }
    return packet;
  }

  window.__shLoadoutSaver = {
    getSaved: getSavedLoadouts,
    buildPacket: buildSaveLoadoutPacket,
    equip: equipSavedLoadout,
    readLiveLoadout,
    readLiveAuth
  };

  R.registerMod({
    id: "sh-loadout-saver",
    section: "shell_helper",
    name: "Loadout Saver",
    description: "Save, manage & instantly equip Shell Shockers loadouts (Credits: IR / quackshot).",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:7px 10px;border-radius:7px;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.28);margin-bottom:8px;">
          <div style="font-size:11.5px;color:#fcd34d;font-weight:700;">Credits: IR / quackshot</div>
          <span id="sh-lo-status" style="font-size:10.5px;font-family:'JetBrains Mono',monospace;color:var(--solas-muted);"></span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <input id="sh-lo-name" class="sh-input" placeholder="Preset name (e.g. Main Comp)" style="flex:1;min-width:150px;">
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-lo-save">Save Current Loadout</button>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-lo-import">Import JSON</button>
        </div>
        <div id="sh-lo-list" style="display:flex;flex-direction:column;gap:5px;max-height:240px;overflow-y:auto;"></div>
      `;
      container.appendChild(wrap);

      const statusEl = wrap.querySelector("#sh-lo-status");
      const nameEl = wrap.querySelector("#sh-lo-name");
      const listEl = wrap.querySelector("#sh-lo-list");

      function updateStatus() {
        const auth = readLiveAuth();
        const wsReady = !!(window.__shServicesWs && window.__shServicesWs.readyState === 1);
        const live = readLiveLoadout();
        if (wsReady && auth.firebaseId && auth.sessionId) {
          statusEl.textContent = "Services WS Connected · Auth Ready";
          statusEl.style.color = "#4ade80";
        } else if (live) {
          statusEl.textContent = "Loadout Captured · Waiting for WS";
          statusEl.style.color = "#fbbf24";
        } else {
          statusEl.textContent = "Waiting for session (equip/save once in-game)";
          statusEl.style.color = "var(--solas-muted)";
        }
      }

      function renderList() {
        updateStatus();
        const items = getSavedLoadouts();
        listEl.innerHTML = "";
        if (!items.length) {
          const empty = document.createElement("div");
          empty.style.cssText = "font-size:11px;color:var(--solas-muted);padding:10px;text-align:center;";
          empty.textContent = "No saved loadouts yet. Equip your favorite setup and click Save Current Loadout, or Import JSON.";
          listEl.appendChild(empty);
          return;
        }
        items.forEach((p, idx) => {
          const row = document.createElement("div");
          row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:7px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);";
          const lo = p.loadout || {};
          const info = document.createElement("div");
          info.style.cssText = "min-width:0;flex:1;";
          const title = document.createElement("div");
          title.style.cssText = "font-size:12.5px;font-weight:600;color:var(--solas-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
          title.textContent = p.name;
          const sub = document.createElement("div");
          sub.style.cssText = "font-size:10px;color:var(--solas-muted);font-family:'JetBrains Mono',monospace;";
          sub.textContent = `class:${lo.classIdx ?? 0} hat:${lo.hatId ?? 0} stamp:${lo.stampId ?? 0} melee:${lo.meleeId ?? 0} gren:${lo.grenadeId ?? 0}`;
          info.append(title, sub);

          const btns = document.createElement("div");
          btns.style.cssText = "display:flex;gap:4px;flex:none;";
          const eqBtn = document.createElement("button");
          eqBtn.type = "button";
          eqBtn.className = "sh-btn sh-btn-xs sh-btn-gold";
          eqBtn.textContent = "Equip";
          eqBtn.onclick = () => equipSavedLoadout(p);

          const cpBtn = document.createElement("button");
          cpBtn.type = "button";
          cpBtn.className = "sh-btn sh-btn-xs";
          cpBtn.textContent = "Copy";
          cpBtn.onclick = () => {
            const json = JSON.stringify(buildSaveLoadoutPacket(p.loadout), null, 2);
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).catch(() => {});
            if (window.__shToast) window.__shToast("Loadout JSON copied to clipboard.", { type: "ok" });
          };

          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "sh-btn sh-btn-xs";
          delBtn.textContent = "Delete";
          delBtn.onclick = () => {
            const next = getSavedLoadouts();
            next.splice(idx, 1);
            setSavedLoadouts(next);
            renderList();
          };

          btns.append(eqBtn, cpBtn, delBtn);
          row.append(info, btns);
          listEl.appendChild(row);
        });
      }

      wrap.querySelector("#sh-lo-save").onclick = () => {
        const live = readLiveLoadout();
        if (!live) {
          if (window.__shToast) window.__shToast("No live loadout captured yet — change a skin in-game once or use Import JSON.", { type: "warn" });
          return;
        }
        const name = (nameEl.value || "").trim() || `Loadout ${getSavedLoadouts().length + 1}`;
        const list = getSavedLoadouts();
        list.push({ name, loadout: live, savedAt: Date.now() });
        setSavedLoadouts(list);
        nameEl.value = "";
        renderList();
        if (window.__shToast) window.__shToast(`Saved loadout "${name}"!`, { type: "ok" });
      };

      wrap.querySelector("#sh-lo-import").onclick = () => {
        const raw = prompt("Paste saveLoadout JSON packet or loadout object:");
        if (!raw) return;
        try {
          const parsed = JSON.parse(raw);
          const lo = normalizeLoadout(parsed);
          if (!lo) throw new Error("Invalid loadout object");
          const name = (nameEl.value || "").trim() || `Imported ${getSavedLoadouts().length + 1}`;
          const list = getSavedLoadouts();
          list.push({ name, loadout: lo, savedAt: Date.now() });
          setSavedLoadouts(list);
          nameEl.value = "";
          renderList();
          if (window.__shToast) window.__shToast(`Imported loadout "${name}"!`, { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast("Invalid loadout JSON: " + err.message, { type: "err" });
        }
      };

      renderList();
    }
  });

  // ---------------------------------------------------------------------------
  // 3. Shell Helper Population Stats & Mirror Switcher
  // ---------------------------------------------------------------------------
  const MIRRORS = [
    "shellshock.io", "algebra.best", "eggcombat.com", "geometry.report",
    "scrambled.world", "yolk.best", "shellshockers.best", "mathlete.fun"
  ];

  R.registerMod({
    id: "sh-population-mirrors",
    section: "shell_helper",
    name: "Population Records & Mirror Switcher",
    description: "Shell Helper telemetry records (Peak 2,644 players) & 1-click official mirror launcher.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;text-align:center;">
          <div style="background:rgba(12,18,30,0.7);padding:7px;border-radius:8px;">
            <div style="font-size:10px;color:#8fa6c2;text-transform:uppercase;">All-Time Peak</div>
            <div style="font-size:16px;font-weight:900;color:#ffb31a;">2,644</div>
          </div>
          <div style="background:rgba(12,18,30,0.7);padding:7px;border-radius:8px;">
            <div style="font-size:10px;color:#8fa6c2;text-transform:uppercase;">Peak Public</div>
            <div style="font-size:16px;font-weight:900;color:#4ade80;">1,394</div>
          </div>
          <div style="background:rgba(12,18,30,0.7);padding:7px;border-radius:8px;">
            <div style="font-size:10px;color:#8fa6c2;text-transform:uppercase;">Recorded Low</div>
            <div style="font-size:16px;font-weight:900;color:#38bdf8;">19</div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${MIRRORS.map((m) => `<button type="button" class="sh-btn sh-btn-xs sh-mirror-btn" data-host="${m}">${m}</button>`).join("")}
        </div>
      `;
      container.appendChild(wrap);
      wrap.querySelectorAll(".sh-mirror-btn").forEach((b) => {
        b.onclick = () => {
          const url = "https://" + b.dataset.host + "/";
          if (solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
            solasHost.ipc.postMessage(JSON.stringify({ cmd: "navigate", url }));
          } else {
            location.href = url;
          }
        };
      });
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Health-Bar Mod (Credits: flygOn LiTe)
  // ---------------------------------------------------------------------------
  const HB_MOD_ID = "sh-health-bar";
  const HB_STYLE_ID = "sh-healthbar-css";
  const HB_SVG_ID = "sh-healthbar-svg";
  const HB_CSS = `
  @import url("https://use.typekit.net/ega2xty.css");
  @keyframes sh-hb-shift {
    0% { fill: #6a00ff; }
    100% { fill: #03fcf0; }
  }
  @keyframes sh-hb-shift-two {
    0% { fill: #ff0000; }
    100% { fill: #990000; }
  }
  #sh-healthbar-svg .cls-2 { fill: #bc5810; }
  #sh-healthbar-svg .cls-3 { fill: #bc5810; transform: translate(-40%, -20%); }
  #sh-healthbar-svg .cls-4 { transform: translate(-40%, -20%); opacity: 0.4; fill: #f5feff; mix-blend-mode: screen; }
  #sh-healthbar-svg .cls-5 { transform: translate(-40%, -20%); opacity: 0.4; mix-blend-mode: overlay; }
  #sh-healthbar-svg .cls-6 { fill: url(#linear-gradient); }
  #sh-healthbar-svg .fill-overlay { fill: #f5feff; opacity: 0.3; }
  #sh-healthbar-svg .fill { transition: width 1.5s ease, fill 1s ease; animation: sh-hb-shift 3s infinite alternate; }
  #healthContainer {
    position: absolute;
    left: 40% !important;
    bottom: 1em;
    transform: translateY(5%) !important;
    display: inline-block;
    width: 600px;
    height: 100px;
    background: transparent !important;
    text-align: center !important;
    font-size: 1.2em !important;
  }
  #healthHp {
    font-family: snicker, sans-serif;
    font-weight: 400;
    font-style: normal;
    color: #d4a537;
    font-size: 1em !important;
    transform: translateY(60px) !important;
    text-shadow: 2px 2px 2px black;
    text-align: center !important;
  }
  .healthBar, .healthYolk, .healthSvg { display: none !important; }
  `;

  let hbObserver = null;
  let hbRetryTimer = null;
  let hbTransTimer = null;
  let hbActive = false;
  let hbHealthGain = null;
  let hbLowHealth = null;
  let hbPrevHp = null;

  function hbCreateEl(tag) {
    if (typeof document.createElementNS === "function") {
      return document.createElementNS("http://www.w3.org/2000/svg", tag);
    }
    return document.createElement(tag);
  }

  function hbEnsureAudio() {
    if (typeof Audio !== "function") return;
    if (!hbHealthGain) {
      hbHealthGain = new Audio();
      hbHealthGain.src = "https://berrybroscrypto.com/images/healthgain.mp3";
    }
    if (!hbLowHealth) {
      hbLowHealth = new Audio();
      hbLowHealth.src = "https://berrybroscrypto.com/images/lowhealth.mp3";
      hbLowHealth.loop = false;
    }
  }

  function hbSoundAllowed() {
    const m = R.getMod(HB_MOD_ID);
    return !m || !m.values || m.values.soundFx !== false;
  }

  function hbPlay(audio) {
    if (!audio || !hbSoundAllowed()) return;
    try {
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }

  function hbInjectCss() {
    if (document.getElementById(HB_STYLE_ID)) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    const style = document.createElement("style");
    style.id = HB_STYLE_ID;
    style.textContent = HB_CSS;
    p.appendChild(style);
  }

  function hbTeardown() {
    hbActive = false;
    hbPrevHp = null;
    if (hbRetryTimer !== null) { clearTimeout(hbRetryTimer); hbRetryTimer = null; }
    if (hbTransTimer !== null) { clearTimeout(hbTransTimer); hbTransTimer = null; }
    if (hbObserver) {
      try { hbObserver.disconnect(); } catch (_) {}
      hbObserver = null;
    }
    const svg = document.getElementById(HB_SVG_ID);
    if (svg && typeof svg.remove === "function") svg.remove();
    const css = document.getElementById(HB_STYLE_ID);
    if (css && typeof css.remove === "function") css.remove();
  }

  function hbMount(healthContainer) {
    if (!hbActive || !healthContainer) return;
    if (document.getElementById(HB_SVG_ID)) return;

    const svg = hbCreateEl("svg");
    const pokeGym = hbCreateEl("rect");
    const pokeBall = hbCreateEl("path");
    const greatBall = hbCreateEl("path");
    const ultraBall = hbCreateEl("path");
    const masterBall = hbCreateEl("rect");
    const fillOverlay = hbCreateEl("rect");

    svg.setAttribute("id", HB_SVG_ID);
    svg.id = HB_SVG_ID;
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", "0 0 530 80");
    svg.setAttribute("width", "530px");
    svg.setAttribute("height", "76px");

    pokeGym.setAttribute("width", "530px");
    pokeGym.setAttribute("height", "76px");
    pokeGym.setAttribute("y", "3");
    pokeGym.setAttribute("rx", "30.08");
    pokeGym.classList.add("cls-2");

    pokeBall.setAttribute(
      "d",
      "M1055.8,388a15.09,15.09,0,0,1,15.08,15.08v15.84A15.09,15.09,0,0,1,1055.8,434H586a15.09,15.09,0,0,1-15.08-15.08V403.08A15.09,15.09,0,0,1,586,388H1055.8m0-15H586a30.17,30.17,0,0,0-30.08,30.08v15.84A30.17,30.17,0,0,0,586,449H1055.8a30.17,30.17,0,0,0,30.08-30.08V403.08A30.17,30.17,0,0,0,1055.8,373Z"
    );
    pokeBall.classList.add("cls-3");

    greatBall.setAttribute(
      "d",
      "M1055.8,371H586a30.17,30.17,0,0,0-30.08,30.08v5A30.17,30.17,0,0,1,586,376H1055.8a30.17,30.17,0,0,1,30.08,30.08v-5A30.17,30.17,0,0,0,1055.8,371Z"
    );
    greatBall.classList.add("cls-4");

    ultraBall.setAttribute(
      "d",
      "M1055.8,445H586a30.17,30.17,0,0,1-30.08-30.08v6A30.17,30.17,0,0,0,586,451H1055.8a30.17,30.17,0,0,0,30.08-30.08v-6A30.17,30.17,0,0,1,1055.8,445Z"
    );
    ultraBall.classList.add("cls-5");

    masterBall.setAttribute("width", "500px");
    masterBall.setAttribute("height", "46px");
    masterBall.setAttribute("y", "19");
    masterBall.setAttribute("x", "15");
    masterBall.setAttribute("rx", "15.08");
    masterBall.classList.add("fill", "cls-6");

    fillOverlay.setAttribute("width", "500px");
    fillOverlay.setAttribute("height", "46px");
    fillOverlay.setAttribute("y", "19");
    fillOverlay.setAttribute("x", "15");
    fillOverlay.setAttribute("rx", "15.08");
    fillOverlay.classList.add("fill-overlay");

    svg.appendChild(pokeGym);
    svg.appendChild(pokeBall);
    svg.appendChild(greatBall);
    svg.appendChild(ultraBall);
    svg.appendChild(masterBall);
    svg.appendChild(fillOverlay);
    healthContainer.appendChild(svg);

    hbEnsureAudio();
    const healthNode = document.getElementById("healthHp");
    if (!healthNode || typeof MutationObserver !== "function") return;

    const initialHp = Number(healthNode.textContent);
    if (Number.isFinite(initialHp)) {
      hbPrevHp = initialHp;
      masterBall.style.setProperty("width", (initialHp >= 100 ? 94.5 : Math.max(0, initialHp)) + "%");
    }

    const applyUpdate = (prevHp, curHp) => {
      if (!Number.isFinite(curHp)) return;
      masterBall.style.setProperty("width", (curHp >= 100 ? 94.5 : Math.max(0, curHp)) + "%");
      if (prevHp !== null && prevHp < 30 && prevHp > 0 && curHp < 30) {
        masterBall.style.setProperty("animation", "sh-hb-shift-two 1s infinite alternate");
        hbPlay(hbLowHealth);
      } else if (curHp < 30 && curHp > 0) {
        masterBall.style.setProperty("animation", "sh-hb-shift-two 1s infinite alternate");
        if (prevHp === null || prevHp >= 30) hbPlay(hbLowHealth);
      } else {
        masterBall.style.setProperty("animation", "sh-hb-shift 3s infinite alternate");
      }
      if (prevHp === 40 && curHp === 41) {
        hbPlay(hbHealthGain);
        masterBall.style.setProperty("transition", "width .1s");
        if (hbTransTimer !== null) clearTimeout(hbTransTimer);
        hbTransTimer = setTimeout(() => {
          hbTransTimer = null;
          masterBall.style.setProperty("transition", "width 1s");
        }, 3000);
      }
    };

    hbObserver = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const rec = mutations[i];
        let prevHp = hbPrevHp;
        if (rec.removedNodes && rec.removedNodes.length === 1 && rec.removedNodes[0].nodeType === 3) {
          const parsed = Number(rec.removedNodes[0].nodeValue);
          if (Number.isFinite(parsed)) prevHp = parsed;
        }
        const curHp = Number(healthNode.textContent);
        if (Number.isFinite(curHp)) {
          applyUpdate(prevHp, curHp);
          hbPrevHp = curHp;
        }
      }
    });
    hbObserver.observe(healthNode, { childList: true, characterData: true, subtree: true });
  }

  function hbStart() {
    hbTeardown();
    hbActive = true;
    hbInjectCss();
    const tryMount = () => {
      if (!hbActive) return;
      const el = document.getElementById("healthContainer");
      if (el) {
        hbMount(el);
      } else {
        hbRetryTimer = setTimeout(tryMount, 150);
      }
    };
    tryMount();
  }

  R.registerMod({
    id: HB_MOD_ID,
    section: "shell_helper",
    name: "Health-Bar Mod",
    description: "Replaces the default egg health display with an animated SVG health bar and low-health/heal sound FX. Credits: flygOn LiTe.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "soundFx", label: "Health Sound FX", type: "bool", def: true }
    ],
    onEnable: hbStart,
    onDisable: hbTeardown
  });
})();

// ===== 09b-mods-themes.js =====
// 09b-mods-themes.js — Solas Theme Engine, Minimalist Presets & Multi-Format Theme Uploader

window.SolasThemes = (function () {
  const STATE_KEY = "solas-theme-state-v1";
  const CSS_KEY = "solas-uploaded-themes-v1";
  const WP_KEY = "solas-theme-wallpaper-v1";

  const PRESETS = {
    solas_midnight: {
      name: "Solas Midnight",
      vars: {
        bg: "rgba(10, 14, 22, 0.92)",
        sidebar: "rgba(8, 11, 18, 0.90)",
        surface: "rgba(20, 27, 42, 0.78)",
        surfaceHover: "rgba(28, 38, 58, 0.88)",
        surfaceOn: "rgba(18, 34, 52, 0.88)",
        border: "rgba(148, 163, 184, 0.14)",
        borderHi: "rgba(56, 189, 248, 0.42)",
        text: "#f1f5f9",
        muted: "#94a3b8",
        dim: "#5b6b84",
        accent: "#38bdf8",
        accentInk: "#04131c",
        accentSoft: "rgba(56, 189, 248, 0.14)",
        radius: "12px",
        blur: "22px"
      }
    },
    solas_frost: {
      name: "Solas Frost",
      vars: {
        bg: "rgba(11, 17, 28, 0.88)",
        sidebar: "rgba(9, 14, 24, 0.86)",
        surface: "rgba(24, 34, 52, 0.72)",
        surfaceHover: "rgba(34, 48, 72, 0.84)",
        surfaceOn: "rgba(26, 44, 68, 0.86)",
        border: "rgba(186, 230, 253, 0.16)",
        borderHi: "rgba(186, 230, 253, 0.45)",
        text: "#f8fafc",
        muted: "#a5bdd4",
        dim: "#627b96",
        accent: "#bae6fd",
        accentInk: "#071724",
        accentSoft: "rgba(186, 230, 253, 0.15)",
        radius: "12px",
        blur: "24px"
      }
    },
    solas_eclipse: {
      name: "Solas Eclipse",
      vars: {
        bg: "rgba(12, 10, 22, 0.92)",
        sidebar: "rgba(9, 8, 18, 0.90)",
        surface: "rgba(24, 20, 42, 0.78)",
        surfaceHover: "rgba(33, 28, 56, 0.88)",
        surfaceOn: "rgba(31, 23, 56, 0.88)",
        border: "rgba(167, 139, 250, 0.16)",
        borderHi: "rgba(167, 139, 250, 0.44)",
        text: "#f5f3ff",
        muted: "#a79ec4",
        dim: "#685f85",
        accent: "#a78bfa",
        accentInk: "#110826",
        accentSoft: "rgba(167, 139, 250, 0.15)",
        radius: "12px",
        blur: "22px"
      }
    },
    obsidian: {
      name: "Obsidian",
      vars: {
        bg: "#0b0b0d",
        sidebar: "#0e0e11",
        surface: "#141418",
        surfaceHover: "#1a1a20",
        surfaceOn: "#18181d",
        border: "rgba(255, 255, 255, 0.08)",
        borderHi: "rgba(255, 255, 255, 0.16)",
        text: "#ededf0",
        muted: "#9a9aa6",
        dim: "#5e5e69",
        accent: "#ededf0",
        accentInk: "#09090b",
        accentSoft: "rgba(237, 237, 240, 0.09)",
        radius: "10px",
        blur: "18px"
      }
    },
    graphite_ice: {
      name: "Graphite Ice",
      vars: {
        bg: "#0a0d12",
        sidebar: "#0c1016",
        surface: "#121720",
        surfaceHover: "#181f2b",
        surfaceOn: "#141d29",
        border: "rgba(148, 163, 184, 0.12)",
        borderHi: "rgba(125, 211, 252, 0.34)",
        text: "#e6edf7",
        muted: "#8ea0b8",
        dim: "#546378",
        accent: "#7dd3fc",
        accentInk: "#07131d",
        accentSoft: "rgba(125, 211, 252, 0.11)",
        radius: "10px",
        blur: "20px"
      }
    },
    vanta_rose: {
      name: "Vanta Rose",
      vars: {
        bg: "#0d090c",
        sidebar: "#100b0f",
        surface: "#171116",
        surfaceHover: "#1f171e",
        surfaceOn: "#1c131a",
        border: "rgba(244, 114, 182, 0.12)",
        borderHi: "rgba(244, 114, 182, 0.32)",
        text: "#f5edf2",
        muted: "#a9929f",
        dim: "#685360",
        accent: "#f472b6",
        accentInk: "#1a0711",
        accentSoft: "rgba(244, 114, 182, 0.11)",
        radius: "10px",
        blur: "20px"
      }
    },
    matcha: {
      name: "Emerald Sage",
      vars: {
        bg: "#090d0b",
        sidebar: "#0b100d",
        surface: "#111815",
        surfaceHover: "#17211c",
        surfaceOn: "#131e19",
        border: "rgba(110, 231, 183, 0.11)",
        borderHi: "rgba(110, 231, 183, 0.30)",
        text: "#e8f1ec",
        muted: "#8ea69a",
        dim: "#51665b",
        accent: "#6ee7b7",
        accentInk: "#061710",
        accentSoft: "rgba(110, 231, 183, 0.10)",
        radius: "10px",
        blur: "18px"
      }
    },
    amber_carbon: {
      name: "Amber Carbon",
      vars: {
        bg: "#0d0b08",
        sidebar: "#100e0a",
        surface: "#17140f",
        surfaceHover: "#201c15",
        surfaceOn: "#1b1710",
        border: "rgba(245, 158, 11, 0.12)",
        borderHi: "rgba(245, 158, 11, 0.34)",
        text: "#f4efe6",
        muted: "#a69c8b",
        dim: "#686053",
        accent: "#f59e0b",
        accentInk: "#171104",
        accentSoft: "rgba(245, 158, 11, 0.11)",
        radius: "10px",
        blur: "18px"
      }
    },
    frosted_glass: {
      name: "Frosted Glass",
      vars: {
        bg: "rgba(12, 12, 16, 0.62)",
        sidebar: "rgba(10, 10, 14, 0.45)",
        surface: "rgba(255, 255, 255, 0.045)",
        surfaceHover: "rgba(255, 255, 255, 0.08)",
        surfaceOn: "rgba(255, 255, 255, 0.075)",
        border: "rgba(255, 255, 255, 0.12)",
        borderHi: "rgba(255, 255, 255, 0.24)",
        text: "#f8fafc",
        muted: "#b8c0cc",
        dim: "#768090",
        accent: "#ffffff",
        accentInk: "#09090b",
        accentSoft: "rgba(255, 255, 255, 0.12)",
        radius: "12px",
        blur: "28px"
      }
    },
    cyber_neon: {
      name: "Cyber Neon",
      vars: {
        bg: "#070910",
        sidebar: "#090c15",
        surface: "#0f1523",
        surfaceHover: "#151d30",
        surfaceOn: "#121c2e",
        border: "rgba(34, 211, 238, 0.13)",
        borderHi: "rgba(34, 211, 238, 0.36)",
        text: "#ecfeff",
        muted: "#89a7bd",
        dim: "#4e677a",
        accent: "#22d3ee",
        accentInk: "#04161b",
        accentSoft: "rgba(34, 211, 238, 0.12)",
        radius: "11px",
        blur: "22px"
      }
    },
    midnight_sapphire: {
      name: "Midnight Sapphire",
      vars: {
        bg: "#080b14",
        sidebar: "#0a0e1a",
        surface: "#101728",
        surfaceHover: "#161f36",
        surfaceOn: "#131c33",
        border: "rgba(96, 165, 250, 0.13)",
        borderHi: "rgba(96, 165, 250, 0.36)",
        text: "#eff6ff",
        muted: "#8fa2c4",
        dim: "#526382",
        accent: "#60a5fa",
        accentInk: "#061124",
        accentSoft: "rgba(96, 165, 250, 0.12)",
        radius: "12px",
        blur: "20px"
      }
    },
    crimson_eclipse: {
      name: "Crimson Eclipse",
      vars: {
        bg: "#0d0709",
        sidebar: "#11090c",
        surface: "#190f13",
        surfaceHover: "#22141a",
        surfaceOn: "#1f1117",
        border: "rgba(251, 113, 133, 0.13)",
        borderHi: "rgba(251, 113, 133, 0.35)",
        text: "#fff1f2",
        muted: "#b09098",
        dim: "#6e5159",
        accent: "#fb7185",
        accentInk: "#1c050a",
        accentSoft: "rgba(251, 113, 133, 0.12)",
        radius: "10px",
        blur: "20px"
      }
    }
  };

  function numOr(v, fallback) {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  function applyColorAlpha(colorStr, alpha) {
    const a = Math.max(0.35, Math.min(1, numOr(alpha, 1)));
    const s = String(colorStr || "").trim();
    if (a >= 0.999) return s;
    const hex6 = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(s);
    if (hex6) {
      return `rgba(${parseInt(hex6[1], 16)}, ${parseInt(hex6[2], 16)}, ${parseInt(hex6[3], 16)}, ${a.toFixed(2)})`;
    }
    const rgb = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*[\d.]+)?\s*\)$/i.exec(s);
    if (rgb) {
      return `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${a.toFixed(2)})`;
    }
    return s;
  }

  function defaultState() {
    return {
      preset: "solas_midnight",
      customVars: {},
      bgOpacity: 1,
      wallpaperOpacity: 0.35,
      homeWallpaper: false
    };
  }

  let state = Object.assign(defaultState(), window.__shLSJson(STATE_KEY, {}) || {});
  let uploadedThemes = window.__shLSJson(CSS_KEY, []);
  if (!Array.isArray(uploadedThemes)) uploadedThemes = [];
  let wallpaperDataUrl = window.__shLSRead(WP_KEY, "") || "";

  // Optional IndexedDB mirror for multi-megabyte wallpapers / CSS themes
  function idbOpen() {
    return new Promise((resolve) => {
      if (typeof indexedDB === "undefined") return resolve(null);
      try {
        const req = indexedDB.open("SolasThemesDB", 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains("kv")) req.result.createObjectStore("kv");
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function idbSet(key, val) {
    const db = await idbOpen();
    if (!db) return;
    try {
      const tx = db.transaction("kv", "readwrite");
      tx.objectStore("kv").put(val, key);
    } catch (_) {}
  }

  async function idbGet(key) {
    const db = await idbOpen();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction("kv", "readonly");
        const req = tx.objectStore("kv").get(key);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  function saveState() {
    window.__shLSWrite(STATE_KEY, JSON.stringify(state), "solas.theme.state");
  }

  function saveUploadedThemes() {
    window.__shLSWrite(CSS_KEY, JSON.stringify(uploadedThemes), "solas.theme.css");
    idbSet(CSS_KEY, uploadedThemes);
  }

  function saveWallpaper(dataUrl) {
    wallpaperDataUrl = String(dataUrl || "");
    if (!wallpaperDataUrl) {
      try { localStorage.removeItem(WP_KEY); } catch (_) {}
    } else if (wallpaperDataUrl.length < 2500000) {
      window.__shLSWrite(WP_KEY, wallpaperDataUrl, "solas.theme.wp");
    }
    idbSet(WP_KEY, wallpaperDataUrl);
  }

  function effectiveVars() {
    const base = (PRESETS[state.preset] || PRESETS.solas_midnight || PRESETS.obsidian).vars;
    return Object.assign({}, base, state.customVars || {});
  }

  function applyThemeVars() {
    const root = document.documentElement;
    if (!root || !root.style) return;
    const v = effectiveVars();
    const bgOp = Math.max(0.35, Math.min(1, numOr(state.bgOpacity, 1)));
    const wpOp = Math.max(0.05, Math.min(1, numOr(state.wallpaperOpacity, 0.35)));
    const map = {
      "--solas-bg": applyColorAlpha(v.bg, bgOp),
      "--solas-sidebar": applyColorAlpha(v.sidebar, bgOp),
      "--solas-surface": v.surface,
      "--solas-surface-hover": v.surfaceHover,
      "--solas-surface-on": v.surfaceOn,
      "--solas-border": v.border,
      "--solas-border-hi": v.borderHi,
      "--solas-text": v.text,
      "--solas-muted": v.muted,
      "--solas-dim": v.dim,
      "--solas-accent": v.accent,
      "--solas-accent-ink": v.accentInk,
      "--solas-accent-soft": v.accentSoft,
      "--solas-radius": v.radius,
      "--solas-blur": v.blur,
      "--solas-bg-opacity": String(bgOp),
      "--solas-wallpaper-opacity": String(wpOp)
    };
    Object.keys(map).forEach((prop) => {
      if (typeof root.style.setProperty === "function") root.style.setProperty(prop, map[prop]);
    });
    syncWallpaperDom();
    document.dispatchEvent(new Event("solas:theme-changed"));
  }

  function syncWallpaperDom() {
    const wpOp = Math.max(0.05, Math.min(1, numOr(state.wallpaperOpacity, 0.35)));
    const shell = document.getElementById("sh-client-shell");
    if (shell && shell.classList && typeof shell.classList.toggle === "function") {
      shell.classList.toggle("solas-has-wallpaper", !!wallpaperDataUrl);
    }
    const wpEl = document.getElementById("solas-shell-wallpaper");
    if (wpEl) {
      if (wallpaperDataUrl) {
        wpEl.style.backgroundImage = `url("${wallpaperDataUrl}")`;
        wpEl.style.opacity = String(wpOp);
        wpEl.style.display = "block";
      } else {
        wpEl.style.backgroundImage = "none";
        wpEl.style.display = "none";
      }
    }

    const head = document.head || document.documentElement;
    if (!head) return;
    let homeStyle = document.getElementById("solas-home-wallpaper-css");
    if (wallpaperDataUrl && state.homeWallpaper) {
      if (!homeStyle) {
        homeStyle = document.createElement("style");
        homeStyle.id = "solas-home-wallpaper-css";
        head.appendChild(homeStyle);
      }
      const scrimTop = (1 - wpOp * 0.72).toFixed(2);
      const scrimBot = (1 - wpOp * 0.62).toFixed(2);
      homeStyle.textContent = `
        #home_screen, #equip_screen, .main-menu-bg {
          background-image: linear-gradient(rgba(8,10,16,${scrimTop}), rgba(8,10,16,${scrimBot})), url("${wallpaperDataUrl}") !important;
          background-size: cover !important;
          background-position: center !important;
        }
      `;
    } else if (homeStyle) {
      homeStyle.remove();
    }
  }

  function syncUploadedCssTags() {
    const head = document.head || document.documentElement;
    if (!head) return;
    const activeIds = new Set(uploadedThemes.filter((t) => t.enabled).map((t) => t.id));
    document.querySelectorAll("style[data-solas-uploaded-theme]").forEach((el) => {
      if (!activeIds.has(el.getAttribute("data-solas-uploaded-theme"))) el.remove();
    });
    uploadedThemes.forEach((t) => {
      if (!t.enabled) return;
      let el = document.querySelector(`style[data-solas-uploaded-theme="${t.id}"]`);
      if (!el) {
        el = document.createElement("style");
        el.setAttribute("data-solas-uploaded-theme", t.id);
        head.appendChild(el);
      }
      if (el.textContent !== t.css) el.textContent = t.css;
    });
  }

  function applyPreset(presetId) {
    if (!PRESETS[presetId]) return false;
    state.preset = presetId;
    state.customVars = {};
    state.bgOpacity = presetId === "frosted_glass" ? 0.62 : 1;
    saveState();
    applyThemeVars();
    return true;
  }

  function setBgOpacity(alpha) {
    state.bgOpacity = Math.max(0.35, Math.min(1, numOr(alpha, 1)));
    saveState();
    applyThemeVars();
  }

  function setCustomVar(varKey, value) {
    state.customVars = state.customVars || {};
    state.customVars[varKey] = value;
    if (varKey === "accent") {
      state.customVars.accentSoft = /^#([0-9a-f]{6})$/i.test(value)
        ? `rgba(${parseInt(value.slice(1, 3), 16)}, ${parseInt(value.slice(3, 5), 16)}, ${parseInt(value.slice(5, 7), 16)}, 0.12)`
        : "rgba(255,255,255,0.10)";
    }
    saveState();
    applyThemeVars();
  }

  function addCssTheme(name, cssText, enabled = true) {
    const cleanName = String(name || "Custom Theme").trim() || "Custom Theme";
    const id = "thm_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const entry = {
      id,
      name: cleanName,
      css: String(cssText || ""),
      enabled: !!enabled,
      createdAt: Date.now()
    };
    uploadedThemes.unshift(entry);
    saveUploadedThemes();
    syncUploadedCssTags();
    document.dispatchEvent(new Event("solas:theme-changed"));
    return entry;
  }

  function toggleCssTheme(id, enabled) {
    const t = uploadedThemes.find((x) => x.id === id);
    if (!t) return false;
    t.enabled = enabled === undefined ? !t.enabled : !!enabled;
    saveUploadedThemes();
    syncUploadedCssTags();
    document.dispatchEvent(new Event("solas:theme-changed"));
    return t.enabled;
  }

  function updateCssTheme(id, cssText) {
    const t = uploadedThemes.find((x) => x.id === id);
    if (!t) return false;
    t.css = String(cssText || "");
    saveUploadedThemes();
    syncUploadedCssTags();
    return true;
  }

  function removeCssTheme(id) {
    uploadedThemes = uploadedThemes.filter((x) => x.id !== id);
    saveUploadedThemes();
    syncUploadedCssTags();
    document.dispatchEvent(new Event("solas:theme-changed"));
  }

  function importJsonTheme(jsonText, fallbackName) {
    const pkg = typeof jsonText === "string" ? JSON.parse(jsonText) : jsonText;
    if (!pkg || typeof pkg !== "object") throw new Error("Invalid JSON theme");
    if (pkg.preset && PRESETS[pkg.preset]) state.preset = pkg.preset;
    if (pkg.vars && typeof pkg.vars === "object") {
      state.customVars = Object.assign({}, pkg.vars);
    }
    if (typeof pkg.bgOpacity === "number") state.bgOpacity = Math.max(0.35, Math.min(1, pkg.bgOpacity));
    if (typeof pkg.wallpaperOpacity === "number") state.wallpaperOpacity = pkg.wallpaperOpacity;
    if (typeof pkg.homeWallpaper === "boolean") state.homeWallpaper = pkg.homeWallpaper;
    if (typeof pkg.wallpaperDataUrl === "string") saveWallpaper(pkg.wallpaperDataUrl);
    if (typeof pkg.gameCss === "string" && pkg.gameCss.trim()) {
      addCssTheme(pkg.name || fallbackName || "Imported Theme", pkg.gameCss, true);
    }
    saveState();
    applyThemeVars();
    return true;
  }

  function exportThemePackage() {
    const v = effectiveVars();
    const activeCss = uploadedThemes.filter((t) => t.enabled).map((t) => `/* ${t.name} */\n${t.css}`).join("\n\n");
    return JSON.stringify({
      name: `Solas ${(PRESETS[state.preset] || PRESETS.obsidian).name} Custom`,
      version: 1,
      preset: state.preset,
      vars: v,
      bgOpacity: numOr(state.bgOpacity, 1),
      wallpaperOpacity: numOr(state.wallpaperOpacity, 0.35),
      homeWallpaper: state.homeWallpaper,
      wallpaperDataUrl: wallpaperDataUrl || undefined,
      gameCss: activeCss || undefined
    }, null, 2);
  }

  function setWallpaper(dataUrl) {
    saveWallpaper(dataUrl);
    syncWallpaperDom();
    document.dispatchEvent(new Event("solas:theme-changed"));
  }

  function setWallpaperOpts(opts) {
    if (opts && typeof opts.opacity === "number") state.wallpaperOpacity = Math.max(0.05, Math.min(1, numOr(opts.opacity, 0.35)));
    if (opts && typeof opts.homeWallpaper === "boolean") state.homeWallpaper = opts.homeWallpaper;
    saveState();
    applyThemeVars();
  }

  // Apply immediately at boot + hydrate large IDB entries asynchronously
  applyThemeVars();
  syncUploadedCssTags();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      applyThemeVars();
      syncUploadedCssTags();
    }, { once: true });
  }
  Promise.all([idbGet(CSS_KEY), idbGet(WP_KEY)]).then(([idbCss, idbWp]) => {
    if (Array.isArray(idbCss) && idbCss.length > uploadedThemes.length) {
      uploadedThemes = idbCss;
      syncUploadedCssTags();
    }
    if (typeof idbWp === "string" && idbWp && !wallpaperDataUrl) {
      wallpaperDataUrl = idbWp;
      syncWallpaperDom();
    }
  });

  function resetCustomVars() {
    state.customVars = {};
    state.bgOpacity = state.preset === "frosted_glass" ? 0.62 : 1;
    saveState();
    applyThemeVars();
    return true;
  }

  return {
    PRESETS,
    applyPreset,
    resetCustomVars,
    setCustomVar,
    setBgOpacity,
    addCssTheme,
    toggleCssTheme,
    updateCssTheme,
    removeCssTheme,
    importJsonTheme,
    exportThemePackage,
    setWallpaper,
    setWallpaperOpts,
    syncWallpaperDom,
    getState: () => ({
      preset: state.preset,
      vars: effectiveVars(),
      bgOpacity: numOr(state.bgOpacity, 1),
      wallpaperOpacity: numOr(state.wallpaperOpacity, 0.35),
      homeWallpaper: state.homeWallpaper,
      hasWallpaper: !!wallpaperDataUrl,
      uploadedThemes: uploadedThemes.slice()
    })
  };
})();

// ===== 09c-mods-spotify.js =====
// 09c-mods-spotify.js — Spotify Music Link, Persistent WebView Session & In-Game Mini-Player

(function () {
  const R = window.ShellHelperRegistry;
  if (!R) return;

  const STORE_KEY = "solas-spotify-v1";
  const LOGIN_URL = "https://accounts.spotify.com/en/login?continue=https%3A%2F%2Fopen.spotify.com%2F";
  const BROWSE_URL = "https://open.spotify.com/search";
  const ALLOWED_ACTIONS = new Set(["play_pause", "next", "prev", "vol_up", "vol_down"]);

  const PRESETS = [
    { title: "Lo-Fi Beats", type: "playlist", id: "37i9dQZF1DWWQRwui0ExPn", url: "https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn" },
    { title: "Power Gaming", type: "playlist", id: "37i9dQZF1DX6taq20FeuKj", url: "https://open.spotify.com/playlist/37i9dQZF1DX6taq20FeuKj" },
    { title: "Phonk", type: "playlist", id: "37i9dQZF1DWWY64wDtewQt", url: "https://open.spotify.com/playlist/37i9dQZF1DWWY64wDtewQt" },
    { title: "Today's Top Hits", type: "playlist", id: "37i9dQZF1DXcBWIGoYBM5M", url: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M" },
    { title: "Beast Mode", type: "playlist", id: "37i9dQZF1DX76Wlfdnj7AP", url: "https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP" },
    { title: "RapCaviar", type: "playlist", id: "37i9dQZF1DX0XUsuxWHRQd", url: "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd" },
    { title: "Chill Hits", type: "playlist", id: "37i9dQZF1DX4WYpdgoIcn6", url: "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6" },
    { title: "Rock Classics", type: "playlist", id: "37i9dQZF1DWXRqgorJj26U", url: "https://open.spotify.com/playlist/37i9dQZF1DWXRqgorJj26U" },
    { title: "Synthwave", type: "playlist", id: "37i9dQZF1DXdLEN7aqioXM", url: "https://open.spotify.com/playlist/37i9dQZF1DXdLEN7aqioXM" },
    { title: "Anime Now", type: "playlist", id: "37i9dQZF1DWT8aqnwgZh92", url: "https://open.spotify.com/playlist/37i9dQZF1DWT8aqnwgZh92" }
  ];

  const KEY_OPTS = [
    { v: "", l: "Disabled" },
    { v: "F6", l: "F6" },
    { v: "F7", l: "F7" },
    { v: "F8", l: "F8" },
    { v: "F9", l: "F9" },
    { v: "F10", l: "F10" },
    { v: "BracketLeft", l: "[" },
    { v: "BracketRight", l: "]" },
    { v: "Minus", l: "-" },
    { v: "Equal", l: "=" }
  ];

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseSpotifyUrl(raw) {
    const s = String(raw || "").trim();
    if (!s) return null;
    let m = s.match(/^spotify:(track|playlist|album|artist|episode|show):([A-Za-z0-9]{22})$/i);
    if (m) {
      const type = m[1].toLowerCase();
      const id = m[2];
      return { type, id, canonicalUrl: `https://open.spotify.com/${type}/${id}` };
    }
    m = s.match(/^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|playlist|album|artist|episode|show)\/([A-Za-z0-9]{22})(?:[?#].*)?$/i);
    if (m) {
      const type = m[1].toLowerCase();
      const id = m[2];
      return { type, id, canonicalUrl: `https://open.spotify.com/${type}/${id}` };
    }
    return null;
  }

  function buildEmbedUrl(parsed, darkTheme) {
    if (!parsed || !parsed.type || !parsed.id) return "";
    return `https://open.spotify.com/embed/${parsed.type}/${parsed.id}?utm_source=generator&theme=${darkTheme !== false ? 0 : 1}`;
  }

  function defaultState() {
    return {
      activeUrl: PRESETS[0].url,
      activeTitle: PRESETS[0].title,
      collapsed: false,
      linkedHint: false,
      bookmarks: PRESETS.slice(0, 3).map((p) => ({ url: p.url, title: p.title, type: p.type, id: p.id }))
    };
  }

  function loadState() {
    const raw = window.__shLSJson ? window.__shLSJson(STORE_KEY, null) : null;
    if (!raw || typeof raw !== "object") return defaultState();
    const parsed = parseSpotifyUrl(raw.activeUrl) || parseSpotifyUrl(PRESETS[0].url);
    const bookmarks = Array.isArray(raw.bookmarks)
      ? raw.bookmarks.filter((b) => b && parseSpotifyUrl(b.url)).slice(0, 40)
      : defaultState().bookmarks;
    return {
      activeUrl: parsed.canonicalUrl,
      activeTitle: String(raw.activeTitle || `${parsed.type} (${parsed.id.slice(0, 6)})`).slice(0, 120),
      collapsed: !!raw.collapsed,
      linkedHint: !!raw.linkedHint,
      bookmarks
    };
  }

  let state = loadState();
  function saveState() {
    if (window.__shLSWrite) window.__shLSWrite(STORE_KEY, JSON.stringify(state), "spotify.save");
  }

  let hudStyleEl = null;
  let hudEl = null;
  let iframeEl = null;
  let statusEl = null;
  let bookmarksBoxEl = null;
  let pointerListenerInstalled = false;
  let mediaKeyListenerInstalled = false;

  function playerVals() {
    const mod = R.getMod("spotify-player");
    const v = (mod && mod.values) || {};
    return {
      hudOverlay: v.hudOverlay !== false,
      hudPos: v.hudPos || "bottom-left",
      compact: v.compact !== false,
      hudOpacity: Number(v.hudOpacity) || 95,
      hideWhenLocked: v.hideWhenLocked !== false,
      darkTheme: v.darkTheme !== false
    };
  }

  function ensureHudStyles() {
    if (hudStyleEl && hudStyleEl.isConnected) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    hudStyleEl = document.createElement("style");
    hudStyleEl.id = "solas-spotify-css";
    hudStyleEl.textContent = `
      #solas-spotify-hud {
        position: fixed; z-index: 2147483580; width: 320px;
        border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
        background: rgba(13, 13, 17, 0.94); color: #ededf0;
        box-shadow: 0 18px 46px rgba(0,0,0,0.62); overflow: hidden;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        transition: opacity 0.16s ease;
      }
      #solas-spotify-hud.sp-hidden { opacity: 0 !important; pointer-events: none !important; }
      #solas-spotify-hud[data-pos="bottom-left"] { left: 16px; bottom: 16px; }
      #solas-spotify-hud[data-pos="bottom-right"] { right: 16px; bottom: 56px; }
      #solas-spotify-hud[data-pos="top-left"] { left: 16px; top: 56px; }
      #solas-spotify-hud[data-pos="top-right"] { right: 16px; top: 56px; }
      .sp-hud-bar {
        display: flex; align-items: center; gap: 6px; padding: 6px 8px;
        background: rgba(255,255,255,0.03); border-bottom: 1px solid rgba(255,255,255,0.08);
      }
      .sp-dot { width: 8px; height: 8px; border-radius: 50%; background: #1db954; flex: none; }
      .sp-hud-title {
        flex: 1; min-width: 0; font-size: 11.5px; font-weight: 600;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #ededf0;
      }
      .sp-hbtn {
        height: 22px; padding: 0 7px; border-radius: 5px;
        border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.04);
        color: #d4d4dc; font-size: 10.5px; font-weight: 600; cursor: pointer;
      }
      .sp-hbtn:hover { background: rgba(29,185,84,0.18); border-color: rgba(29,185,84,0.5); color: #ffffff; }
      #solas-spotify-iframe { width: 100%; border: 0; display: block; background: #0d0d11; }
      .sp-presets-row, .sp-actions-row { display: flex; flex-wrap: wrap; gap: 6px; }
      .sp-bm-list { display: flex; flex-direction: column; gap: 5px; max-height: 170px; overflow-y: auto; }
      .sp-bm-row {
        display: flex; align-items: center; gap: 6px; padding: 6px 8px;
        border-radius: 7px; border: 1px solid var(--solas-border, rgba(255,255,255,0.08));
        background: rgba(255,255,255,0.02);
      }
      .sp-bm-name {
        flex: 1; min-width: 0; font-size: 12px; color: var(--solas-text, #ededf0);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .sp-status-txt { font-size: 11px; color: var(--solas-muted, #9a9aa6); }
    `;
    p.appendChild(hudStyleEl);
  }

  function syncHudVisibility() {
    if (!hudEl) return;
    const v = playerVals();
    const lockedHidden = !!(v.hideWhenLocked && document.pointerLockElement);
    const hideChrome = !v.hudOverlay || lockedHidden;
    if (hudEl.classList) hudEl.classList.toggle("sp-hidden", hideChrome);
    hudEl.setAttribute("data-pos", v.hudPos);
    hudEl.style.opacity = hideChrome ? "0" : String(Math.max(0.35, Math.min(1, v.hudOpacity / 100)));
    if (iframeEl) {
      iframeEl.style.display = state.collapsed ? "none" : "block";
      iframeEl.height = v.compact ? "80" : "352";
    }
  }

  function updateStatusText() {
    if (!statusEl || !statusEl.isConnected) return;
    const parsed = parseSpotifyUrl(state.activeUrl);
    const sess = state.linkedHint ? "Spotify session linked" : "Preview/Public until logged in";
    statusEl.textContent = `Active: ${state.activeTitle} (${parsed ? parsed.type : "playlist"}) | ${sess}`;
  }

  function refreshEmbed() {
    const parsed = parseSpotifyUrl(state.activeUrl) || parseSpotifyUrl(PRESETS[0].url);
    const v = playerVals();
    const src = buildEmbedUrl(parsed, v.darkTheme);
    if (iframeEl && src) iframeEl.src = src;
    const tEl = hudEl && hudEl.querySelector(".sp-hud-title");
    if (tEl) tEl.textContent = state.activeTitle || "Solas Spotify";
    updateStatusText();
    syncHudVisibility();
  }

  function mountHud() {
    const p = document.body || document.documentElement;
    if (!p) return;
    ensureHudStyles();
    if (!hudEl || !hudEl.isConnected) {
      hudEl = document.createElement("div");
      hudEl.id = "solas-spotify-hud";
      hudEl.innerHTML = `
        <div class="sp-hud-bar">
          <span class="sp-dot"></span>
          <span class="sp-hud-title">${escHtml(state.activeTitle)}</span>
          <button type="button" class="sp-hbtn" data-sp-act="prev" title="Previous track">Prev</button>
          <button type="button" class="sp-hbtn" data-sp-act="play_pause" title="Play / Pause">Play</button>
          <button type="button" class="sp-hbtn" data-sp-act="next" title="Next track">Next</button>
          <button type="button" class="sp-hbtn" data-sp-ui="collapse">${state.collapsed ? "Show" : "Hide"}</button>
          <button type="button" class="sp-hbtn" data-sp-ui="open">Open</button>
        </div>
        <iframe id="solas-spotify-iframe" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
      `;
      p.appendChild(hudEl);
      iframeEl = hudEl.querySelector("#solas-spotify-iframe");
      hudEl.querySelectorAll("[data-sp-act]").forEach((btn) => {
        btn.onclick = () => sendMediaKey(btn.getAttribute("data-sp-act"));
      });
      const colBtn = hudEl.querySelector('[data-sp-ui="collapse"]');
      if (colBtn) {
        colBtn.onclick = () => {
          state.collapsed = !state.collapsed;
          colBtn.textContent = state.collapsed ? "Show" : "Hide";
          saveState();
          syncHudVisibility();
        };
      }
      const openBtn = hudEl.querySelector('[data-sp-ui="open"]');
      if (openBtn) openBtn.onclick = () => openSpotifyLogin(state.activeUrl || "https://open.spotify.com/");
    }
    if (!pointerListenerInstalled) {
      pointerListenerInstalled = true;
      document.addEventListener("pointerlockchange", syncHudVisibility);
    }
    refreshEmbed();
  }

  function unmountHud() {
    if (hudEl) {
      if (typeof hudEl.remove === "function") hudEl.remove();
      else if (hudEl.parentNode && typeof hudEl.parentNode.removeChild === "function") hudEl.parentNode.removeChild(hudEl);
    }
    hudEl = null;
    iframeEl = null;
  }

  async function fetchSpotifyMeta(canonicalUrl) {
    try {
      const res = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(canonicalUrl)}`);
      if (res && res.ok) {
        const j = await res.json();
        if (j && j.title) return String(j.title).slice(0, 120);
      }
    } catch (_) {}
    return "";
  }

  function setActiveUrl(rawUrl, explicitTitle) {
    const parsed = parseSpotifyUrl(rawUrl);
    if (!parsed) return null;
    state.activeUrl = parsed.canonicalUrl;
    state.activeTitle = String(explicitTitle || `${parsed.type.toUpperCase()} ${parsed.id.slice(0, 8)}`).slice(0, 120);
    saveState();
    const mod = R.getMod("spotify-player");
    if (mod && mod.enabled) mountHud();
    else updateStatusText();
    if (!explicitTitle) {
      fetchSpotifyMeta(parsed.canonicalUrl).then((t) => {
        if (t && state.activeUrl === parsed.canonicalUrl) {
          state.activeTitle = t;
          saveState();
          refreshEmbed();
          renderBookmarksBox();
        }
      });
    }
    return { ...parsed, title: state.activeTitle };
  }

  function addBookmark(rawUrl, explicitTitle) {
    const parsed = parseSpotifyUrl(rawUrl);
    if (!parsed) return null;
    const title = String(explicitTitle || `${parsed.type.toUpperCase()} ${parsed.id.slice(0, 8)}`).slice(0, 120);
    const existing = state.bookmarks.find((b) => b.url === parsed.canonicalUrl);
    if (!existing) {
      state.bookmarks.unshift({ url: parsed.canonicalUrl, title, type: parsed.type, id: parsed.id });
      if (state.bookmarks.length > 40) state.bookmarks.length = 40;
      saveState();
    }
    if (!explicitTitle) {
      fetchSpotifyMeta(parsed.canonicalUrl).then((t) => {
        if (t) {
          const item = state.bookmarks.find((b) => b.url === parsed.canonicalUrl);
          if (item) { item.title = t; saveState(); renderBookmarksBox(); }
        }
      });
    }
    return parsed;
  }

  function removeBookmark(url) {
    const before = state.bookmarks.length;
    state.bookmarks = state.bookmarks.filter((b) => b.url !== url);
    if (state.bookmarks.length !== before) { saveState(); return true; }
    return false;
  }

  function openSpotifyLogin(rawUrl) {
    const u = String(rawUrl || "").trim();
    const safeUrl = (u.startsWith("https://accounts.spotify.com/") || u.startsWith("https://open.spotify.com/"))
      ? u
      : LOGIN_URL;
    if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
      try {
        solasHost.ipc.postMessage(JSON.stringify({ cmd: "open_spotify_window", url: safeUrl }));
        return true;
      } catch (_) {}
    }
    if (typeof window.open === "function") {
      window.open(safeUrl, "_blank", "noopener,width=520,height=720");
      return true;
    }
    return false;
  }

  function sendMediaKey(action) {
    if (!ALLOWED_ACTIONS.has(action)) return false;
    if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
      try {
        solasHost.ipc.postMessage(JSON.stringify({ cmd: "spotify_media_key", action }));
        return true;
      } catch (_) {}
    }
    if (window.__shToast && !document.pointerLockElement) {
      window.__shToast("Media hotkeys work in the native desktop client; use the player bar in browser mode.", { ms: 2400 });
    }
    return false;
  }

  function openSpotifyBrowse() {
    return openSpotifyLogin(BROWSE_URL);
  }

  function searchSpotify(query) {
    const q = String(query || "").trim();
    return openSpotifyLogin(q ? `${BROWSE_URL}/${encodeURIComponent(q)}` : BROWSE_URL);
  }

  function cleanPickedTitle(rawTitle) {
    return String(rawTitle || "")
      .replace(/\s*\|\s*Spotify.*$/i, "")
      .replace(/\s*-\s*song and lyrics by\s+/i, " — ")
      .trim()
      .slice(0, 120);
  }

  function receivePickedUrl(rawUrl, rawTitle) {
    const cleanTitle = cleanPickedTitle(rawTitle);
    const parsed = setActiveUrl(rawUrl, cleanTitle || undefined);
    if (!parsed) return null;
    addBookmark(parsed.canonicalUrl, cleanTitle || parsed.title);
    const mod = R.getMod("spotify-player");
    if (mod && !mod.enabled) R.setEnabled("spotify-player", true, true);
    const inp = typeof document !== "undefined" ? document.getElementById("sh-sp-url-inp") : null;
    if (inp) inp.value = parsed.canonicalUrl;
    renderBookmarksBox();
    if (window.__shToast && !document.pointerLockElement) {
      window.__shToast(`Loaded from Spotify: ${parsed.title}`, { type: "ok", ms: 2200 });
    }
    return parsed;
  }

  function onAuthWindowClosed() {
    state.linkedHint = true;
    saveState();
    const mod = R.getMod("spotify-player");
    if (mod && mod.enabled) refreshEmbed();
    else updateStatusText();
    if (window.__shToast && !document.pointerLockElement) {
      window.__shToast("Spotify session synced.", { type: "ok", ms: 2000 });
    }
  }

  function renderBookmarksBox() {
    if (!bookmarksBoxEl || !bookmarksBoxEl.isConnected) return;
    bookmarksBoxEl.innerHTML = "";
    if (!state.bookmarks.length) {
      const empty = document.createElement("div");
      empty.className = "sp-status-txt";
      empty.textContent = "No saved links yet. Paste any open.spotify.com link above.";
      bookmarksBoxEl.appendChild(empty);
      return;
    }
    state.bookmarks.forEach((b) => {
      const row = document.createElement("div");
      row.className = "sp-bm-row";
      row.innerHTML = `<span class="sp-bm-name">${escHtml(b.title)}</span><span class="sh-badge">${escHtml(b.type)}</span>`;
      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "sh-btn sh-btn-xs sh-btn-gold";
      playBtn.textContent = "Load";
      playBtn.onclick = () => {
        setActiveUrl(b.url, b.title);
        if (!R.getMod("spotify-player").enabled) R.setEnabled("spotify-player", true, true);
      };
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "sh-btn sh-btn-xs";
      delBtn.textContent = "Remove";
      delBtn.onclick = () => { removeBookmark(b.url); renderBookmarksBox(); };
      row.append(playBtn, delBtn);
      bookmarksBoxEl.appendChild(row);
    });
  }

  function installMediaKeyListener() {
    if (mediaKeyListenerInstalled) return;
    mediaKeyListenerInstalled = true;
    document.addEventListener("keydown", (e) => {
      const mod = R.getMod("spotify-media-keys");
      if (!mod || !mod.enabled) return;
      const ae = document.activeElement;
      if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT" || ae.isContentEditable)) return;
      const v = mod.values || {};
      if (v.prevKey && e.code === v.prevKey) { e.preventDefault(); sendMediaKey("prev"); }
      else if (v.playPauseKey && e.code === v.playPauseKey) { e.preventDefault(); sendMediaKey("play_pause"); }
      else if (v.nextKey && e.code === v.nextKey) { e.preventDefault(); sendMediaKey("next"); }
    });
  }

  R.registerMod({
    id: "spotify-player",
    section: "spotify",
    name: "Spotify Music Link & Player",
    description: "Connect your Spotify account and stream any linked track, album, or playlist directly inside Solas Client.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "hudOverlay", label: "Show Floating Mini-Player Overlay", type: "bool", def: true },
      {
        key: "hudPos", label: "Overlay Corner Position", type: "select", def: "bottom-left",
        options: [
          { v: "bottom-left", l: "Bottom Left" },
          { v: "bottom-right", l: "Bottom Right" },
          { v: "top-left", l: "Top Left" },
          { v: "top-right", l: "Top Right" }
        ]
      },
      { key: "compact", label: "Compact 80px Player Bar (Off = 352px Tracklist)", type: "bool", def: true },
      { key: "hudOpacity", label: "Overlay Opacity (%)", type: "range", min: 40, max: 100, step: 5, def: 95 },
      { key: "hideWhenLocked", label: "Auto-Hide Chrome During Pointer Lock", type: "bool", def: true },
      { key: "darkTheme", label: "Dark Spotify Embed Theme", type: "bool", def: true }
    ],
    onEnable() { mountHud(); },
    onDisable() { unmountHud(); },
    onSettingChange(k) {
      if (k === "darkTheme") refreshEmbed();
      else syncHudVisibility();
    },
    renderCustomPanel(container) {
      ensureHudStyles();
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:9px;";

      statusEl = document.createElement("div");
      statusEl.className = "sp-status-txt";
      updateStatusText();
      box.appendChild(statusEl);

      const authRow = document.createElement("div");
      authRow.className = "sp-actions-row";
      const linkAccBtn = document.createElement("button");
      linkAccBtn.type = "button";
      linkAccBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      linkAccBtn.textContent = state.linkedHint ? "Spotify Account" : "Log In to Spotify";
      linkAccBtn.onclick = () => openSpotifyLogin(LOGIN_URL);

      const browseBtn = document.createElement("button");
      browseBtn.type = "button";
      browseBtn.className = "sh-btn sh-btn-sm";
      browseBtn.textContent = "Browse Spotify (No Login)";
      browseBtn.onclick = () => openSpotifyBrowse();

      const openWebBtn = document.createElement("button");
      openWebBtn.type = "button";
      openWebBtn.className = "sh-btn sh-btn-sm";
      openWebBtn.textContent = "Open Current";
      openWebBtn.onclick = () => openSpotifyLogin(state.activeUrl);

      const refBtn = document.createElement("button");
      refBtn.type = "button";
      refBtn.className = "sh-btn sh-btn-sm";
      refBtn.textContent = "Refresh Embed";
      refBtn.onclick = () => refreshEmbed();
      authRow.append(linkAccBtn, browseBtn, openWebBtn, refBtn);
      box.appendChild(authRow);

      const searchRow = document.createElement("div");
      searchRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
      const searchInp = document.createElement("input");
      searchInp.type = "text";
      searchInp.className = "sh-input";
      searchInp.placeholder = "Search Spotify songs, artists, or playlists (no login needed)...";
      searchInp.style.cssText = "flex:1;min-width:220px;";
      const searchBtn = document.createElement("button");
      searchBtn.type = "button";
      searchBtn.className = "sh-btn sh-btn-sm";
      searchBtn.textContent = "Search";
      searchBtn.onclick = () => searchSpotify(searchInp.value);
      searchRow.append(searchInp, searchBtn);
      box.appendChild(searchRow);

      const urlRow = document.createElement("div");
      urlRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
      const urlInp = document.createElement("input");
      urlInp.id = "sh-sp-url-inp";
      urlInp.type = "text";
      urlInp.className = "sh-input";
      urlInp.placeholder = "Paste https://open.spotify.com/playlist/... or spotify:track:...";
      urlInp.value = state.activeUrl;
      urlInp.style.cssText = "flex:1;min-width:220px;";

      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      loadBtn.textContent = "Load Link";
      loadBtn.onclick = () => {
        const res = setActiveUrl(urlInp.value);
        if (!res) {
          if (window.__shToast) window.__shToast("Enter a valid open.spotify.com or spotify: link.", { type: "err" });
          return;
        }
        if (!R.getMod("spotify-player").enabled) R.setEnabled("spotify-player", true, true);
        if (window.__shToast) window.__shToast("Loaded Spotify link.", { type: "ok" });
      };

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "sh-btn sh-btn-sm";
      saveBtn.textContent = "Save Bookmark";
      saveBtn.onclick = () => {
        const res = addBookmark(urlInp.value);
        if (!res) {
          if (window.__shToast) window.__shToast("Enter a valid Spotify link first.", { type: "err" });
          return;
        }
        renderBookmarksBox();
      };
      urlRow.append(urlInp, loadBtn, saveBtn);
      box.appendChild(urlRow);

      const ctrlRow = document.createElement("div");
      ctrlRow.className = "sp-actions-row";
      [
        ["prev", "Previous Track"],
        ["play_pause", "Play / Pause"],
        ["next", "Next Track"],
        ["vol_down", "Vol -"],
        ["vol_up", "Vol +"]
      ].forEach(([act, lbl]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-xs";
        b.textContent = lbl;
        b.onclick = () => sendMediaKey(act);
        ctrlRow.appendChild(b);
      });
      box.appendChild(ctrlRow);

      const preRow = document.createElement("div");
      preRow.className = "sp-presets-row";
      PRESETS.forEach((p) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-xs";
        b.textContent = p.title;
        b.onclick = () => {
          urlInp.value = p.url;
          setActiveUrl(p.url, p.title);
          if (!R.getMod("spotify-player").enabled) R.setEnabled("spotify-player", true, true);
        };
        preRow.appendChild(b);
      });
      box.appendChild(preRow);

      bookmarksBoxEl = document.createElement("div");
      bookmarksBoxEl.className = "sp-bm-list";
      renderBookmarksBox();
      box.appendChild(bookmarksBoxEl);

      container.appendChild(box);
    }
  });

  R.registerMod({
    id: "spotify-media-keys",
    section: "spotify",
    name: "Spotify In-Game Media Hotkeys",
    description: "Bind Prev / Play-Pause / Next hotkeys to control Spotify natively without leaving Shell Shockers.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "prevKey", label: "Previous Track Hotkey", type: "select", def: "F7", options: KEY_OPTS },
      { key: "playPauseKey", label: "Play / Pause Hotkey", type: "select", def: "F8", options: KEY_OPTS },
      { key: "nextKey", label: "Next Track Hotkey", type: "select", def: "F9", options: KEY_OPTS }
    ],
    onEnable() { installMediaKeyListener(); }
  });

  window.SolasSpotify = {
    parseSpotifyUrl,
    buildEmbedUrl,
    getState: () => ({ ...state, bookmarks: state.bookmarks.map((b) => ({ ...b })) }),
    setActiveUrl,
    addBookmark,
    removeBookmark,
    openSpotifyLogin,
    openSpotifyBrowse,
    searchSpotify,
    receivePickedUrl,
    sendMediaKey,
    refreshEmbed,
    onAuthWindowClosed,
    PRESETS: PRESETS.map((p) => ({ ...p }))
  };
})();

// ===== 09d-mods-friends.js =====
// 09d-mods-friends.js — Custom Friends Chat Tab (credits to saad)

(function () {
  "use strict";

  const R = window.ShellHelperRegistry;

  // === Exact Shell Shockers | Friends code (credits to saad) ===
  var pageWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
  function waitForElement(selector) {
    return new Promise((resolve) => {
      const intervalId = setInterval(() => {
        const element = document.getElementById(selector);
        if (element) {
          console.dir(`found: ${element}`);
          clearInterval(intervalId);
          resolve(element);
        }
      }, 100);
    });
  }
  var STYLE_ID = "shell-chat-styles";
  var CHAT_ID = "shell-chat-panel";
  var cfg = {
    activeFriend: null,
    chat: null,
    ws: null,
    registered: false
  };
  var WS_URL = "wss://188.245.41.10";
  var notificationAudioContext = null;
  var lastNotificationSoundAt = 0;
  function unlockNotificationSound() {
    try {
      notificationAudioContext ??= new AudioContext();
      if (notificationAudioContext.state === "suspended") notificationAudioContext.resume().catch(() => {});
    } catch (error) {
      console.warn("Could not initialise notification sound:", error);
    }
  }
  function playNotificationSound() {
    unlockNotificationSound();
    const ctx = notificationAudioContext;
    if (!ctx || ctx.state !== "running") return;
    const nowMs = Date.now();
    if (nowMs - lastNotificationSoundAt < 600) return;
    lastNotificationSoundAt = nowMs;
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const volume = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(880, now);
    oscillator.frequency.setValueAtTime(660, now + 0.12);
    volume.gain.setValueAtTime(1e-4, now);
    volume.gain.exponentialRampToValueAtTime(0.15, now + 0.02);
    volume.gain.exponentialRampToValueAtTime(1e-4, now + 0.3);
    oscillator.connect(volume);
    volume.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.3);
  }
  var unreadCounts = new Map();
  var BADGE_STYLE_ID = "shellchat-badge-style";
  function addBadgeCSS() {
    if (document.getElementById(BADGE_STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = BADGE_STYLE_ID;
    style.textContent = `
        .friend-chat { position: relative; }

        /* The game clips table cells, which would cut the badge off */
        .friends-table td.friend-actions { overflow: visible; }

        .friend-chat-unread,
        .shellchat-unread-total {
            position: absolute;
            top: -.3em;
            min-width: 1.3em;
            height: 1.3em;
            padding: 0 .2em;
            border-radius: .65em;
            background: var(--ss-red0);
            color: var(--ss-white);
            font: 700 .7em/1.3em Nunito, sans-serif;
            text-align: center;
            text-shadow: none;
            pointer-events: none;
        }

        .friend-chat-unread { right: -.5em; }

        /* Top left: the game uses top right for requests, bottom left for invites */
        .shellchat-unread-total { left: -.3em; }
    `;
    document.head.appendChild(style);
  }
  function setBadge(button, className, count) {
    let badge = button.querySelector(`.${className}`);
    if (count <= 0) {
      badge?.remove();
      return;
    }
    addBadgeCSS();
    if (!badge) {
      badge = document.createElement("span");
      badge.className = className;
      button.appendChild(badge);
    }
    const label = count > 99 ? "99+" : String(count);
    if (badge.textContent !== label) badge.textContent = label;
  }
  function syncUnreadBadge(button, friendId) {
    button.dataset.friendId = String(friendId);
    setBadge(button, "friend-chat-unread", unreadCounts.get(friendId) ?? 0);
    updateMainBadge();
  }
  function updateMainBadge() {
    const total = [...unreadCounts.values()].reduce((sum, count) => sum + count, 0);
    document.querySelectorAll(".btn-peeps").forEach((button) => {
      setBadge(button, "shellchat-unread-total", total);
    });
  }
  function updateFriendBadges() {
    document.querySelectorAll(".friend-chat[data-friend-id]").forEach((button) => {
      const id = Number(button.dataset.friendId);
      setBadge(button, "friend-chat-unread", unreadCounts.get(id) ?? 0);
    });
  }
  function incrementUnread(friendId) {
    unreadCounts.set(friendId, (unreadCounts.get(friendId) ?? 0) + 1);
    updateFriendBadges();
    updateMainBadge();
    playNotificationSound();
  }
  function clearUnread(friendId) {
    unreadCounts.delete(friendId);
    updateFriendBadges();
    updateMainBadge();
  }
  function addMessage({ author, content, own = false }) {
    const current = getChat();
    if (!current) return;
    const list = current.messages;
    list.querySelector(".friends-status")?.remove();
    const follow = own || list.scrollHeight - list.scrollTop - list.clientHeight < 60;
    const last = list.lastElementChild;
    const key = `${own}:${author}`;
    const message = document.createElement("div");
    message.className = "sc-message" + (own ? " own" : "");
    if (last?.dataset.key === key) message.classList.add("grouped");
    message.dataset.key = key;
    const name = document.createElement("span");
    name.className = "sc-message-author";
    name.textContent = author;
    const body = document.createElement("span");
    body.className = "sc-message-content";
    body.textContent = content;
    message.append(name, body);
    list.appendChild(message);
    if (follow) list.scrollTop = list.scrollHeight;
  }
  function emit(type, detail) {
    window.dispatchEvent(new CustomEvent(type, { detail }));
  }
  function openChat(friend) {
    const current = getChat();
    if (!current) return;
    cfg.activeFriend = friend;
    clearUnread(Number(friend.id));
    current.element.hidden = false;
    restorePosition(current.element);
    current.input.disabled = false;
    current.send.disabled = false;
    current.messages.replaceChildren();
    current.status.textContent = "Conversation with " + friend.name + " · credits to saad";
    current.input.focus();
    try { pageWindow.BAWK && pageWindow.BAWK.play("ui_popupopen"); } catch (_) {}
    emit("shellchat:open", {
      friendId: friend.id,
      friendName: friend.name
    });
  }
  function startObserver() {
    const observer = new MutationObserver((mutations) => {
      if (mutations.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && (n.matches(".friend-row") || n.querySelector(".friend-row"))))) {
        const popup = document.querySelector("#friendsPopup");
        if (popup) installButtons(popup);
      }
    });
    const startObservingPopup = () => {
      const popup = document.querySelector("#friendsPopup");
      if (!popup) return false;
      installButtons(popup);
      observer.observe(popup, {
        childList: true,
        subtree: true
      });
      return true;
    };
    if (!startObservingPopup()) {
      const bodyObserver = new MutationObserver(() => {
        if (startObservingPopup()) bodyObserver.disconnect();
      });
      bodyObserver.observe(document.body, {
        childList: true,
        subtree: true
      });
    }
  }
  var pendingMessages = [];
  function connectWS() {
    if (cfg.ws && (cfg.ws.readyState === WebSocket.OPEN || cfg.ws.readyState === WebSocket.CONNECTING)) return;
    cfg.ws = new WebSocket(`${WS_URL}/`);
    cfg.ws.addEventListener("open", () => {
      console.log("WS OPENED");
    });
    cfg.ws.addEventListener("message", handleMessage);
    cfg.ws.addEventListener("close", () => {
      console.log("WS CLOSED");
      cfg.registered = false;
    });
    cfg.ws.addEventListener("error", (e) => {
      console.error(e);
    });
  }
  function handleMessage(ev) {
    try {
      let data = JSON.parse(ev.data);
      console.log("server", data);
      switch (data.type) {
        case "connected":
          cfg.ws?.send(JSON.stringify({
            type: "register",
            playerId: pageWindow.vueData.id,
            display_name: pageWindow.vueData.friends?.profile?.display_name ?? pageWindow.vueData.id.toString()
          }));
          break;
        case "registered":
          cfg.registered = true;
          flushMessages();
          break;
        case "message":
          emit("shellchat:incoming", {
            friendId: data.message.senderId,
            content: data.message.content
          });
          break;
        case "message_sent":
          emit("shellchat:sent", {
            content: data.message.content,
            friendId: data.message.receiverId
          });
          break;
        case "history":
          emit("shellchat:history", {
            friendId: data.friendId,
            messages: data.messages
          });
          break;
      }
    } catch (e) {
      console.log(e);
      return;
    }
  }
  pageWindow.addEventListener("shellchat:send", (event) => {
    const { friendId, content } = event.detail;
    if (!friendId || !content.trim()) return;
    pendingMessages.push({
      receiverId: friendId,
      content: content.trim()
    });
    connectWS();
    flushMessages();
    try { pageWindow.BAWK && pageWindow.BAWK.play("ui_click"); } catch (_) {}
  });
  pageWindow.addEventListener("shellchat:sent", (event) => {
    const { content } = event.detail;
    addMessage({
      author: "You",
      content,
      own: true
    });
  });
  pageWindow.addEventListener("shellchat:open", (event) => {
    const { friendId } = event.detail;
    connectWS();
    getHistory(friendId);
  });
  pageWindow.addEventListener("shellchat:history", (event) => {
    const { friendId, messages } = event.detail;
    if (cfg.activeFriend?.id !== friendId) return;
    const friend = getFriend(friendId);
    const chat = getChat();
    if (!chat) return;
    chat.messages.replaceChildren();
    if (messages.length === 0) {
      chat.messages.textContent = "No messages yet. Say hello!";
      return;
    }
    for (const message of messages) {
      const own = message.senderId === pageWindow.vueData.id;
      addMessage({
        author: own ? "You" : friend?.nickname || friend?.display_name || "Friend",
        content: message.content,
        own
      });
    }
  });
  pageWindow.addEventListener("shellchat:incoming", (event) => {
    const { content, friendId } = event.detail;
    const current = getChat();
    if (String(cfg.activeFriend?.id) === String(friendId) && current !== null && !current.element.hidden) {
      const friend = getFriend(friendId);
      addMessage({
        author: friend?.nickname || friend?.display_name || `Friend ${friendId}`,
        content,
        own: false
      });
      return;
    }
    incrementUnread(Number(friendId));
  });
  function flushMessages() {
    if (!cfg.ws || cfg.ws.readyState !== 1 || !cfg.registered) return;
    while (pendingMessages.length > 0) {
      const message = pendingMessages.shift();
      if (!message?.receiverId) return;
      const friend = getFriend(message?.receiverId);
      cfg.ws.send(JSON.stringify({
        type: "sendMessage",
        content: message?.content.trim(),
        receiverId: message?.receiverId,
        name: friend?.display_name ?? String(message?.receiverId),
        myName: pageWindow.vueData.friends?.profile?.display_name
      }));
    }
  }
  function getHistory(id) {
    if (!cfg.ws || cfg.ws.readyState !== WebSocket.OPEN || !cfg.registered) return;
    cfg.ws.send(JSON.stringify({
      type: "getHistory",
      receiverId: id
    }));
  }
  function getFriend(id) {
    return pageWindow.vueData?.friends?.friends?.find((a) => a.friend_id === id);
  }
  function buildUI() {
    addCSS();
    buildPanel();
    startObserver();
    connectWS();
    installButtons(pageWindow.document);
  }
  function addCSS() {
    if (document.getElementById("shell-chat-styles")) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    const c = `#${CHAT_ID}`;
    style.textContent = `
	#friendsPopup .friend-chat { margin-left: 4px; }

	/* The game sets font-size on every element (*), so sizes here are relative to that */
	${c} {
		position: fixed; right: 24px; bottom: 24px; z-index: 100000;
		width: 20em; height: 24em;
		min-width: 260px; min-height: 260px;
		max-width: calc(100vw - 20px); max-height: calc(100vh - 20px);
		display: flex; flex-direction: column; gap: var(--ss-space-md);
		margin: 0; padding: var(--ss-space-lg);
		overflow: hidden; resize: both; text-align: left;
		color: var(--ss-white); font-family: Nunito, sans-serif;
		background: var(--ss-popupbackground);
		border: var(--ss-common-border-width) solid var(--ss-blue5);
		border-radius: var(--ss-space-md);
		box-shadow: var(--ss-box-shadow-1);
	}
	${c}[hidden] { display: none; }

	${c} .sc-header {
		position: relative; flex-shrink: 0; padding: 0 2em; text-align: center;
		cursor: grab; user-select: none; touch-action: none;
	}
	${c} .sc-header:active { cursor: grabbing; }
	${c} .sc-title {
		margin: 0; font-size: 1.3em; line-height: 1.2;
		color: var(--ss-white); text-shadow: var(--ss-box-shadow-2);
	}
	${c} .sc-status { font-size: .65em; font-weight: 700; }
	${c} .sc-close { top: 0; right: -.3em; cursor: pointer; }
	${c} .sc-close i { font-size: 1.4em; }

	${c} .sc-messages {
		flex: 1; min-height: 0; overflow-y: auto;
		display: flex; flex-direction: column; gap: var(--ss-space-md);
		padding: var(--ss-space-md);
		background: var(--ss-blue4); border-radius: var(--ss-space-sm);
	}
	${c} .friends-status { margin: auto; text-align: center; font-weight: 700; }

	${c} .sc-message {
		align-self: flex-start; max-width: 85%; flex-shrink: 0;
		padding: var(--ss-space-sm) var(--ss-space-md);
		background: var(--ss-blue6); color: var(--ss-blue5);
		border-radius: var(--ss-space-md);
		box-shadow: none; text-shadow: none;
	}
	${c} .sc-message.own {
		align-self: flex-end;
		background: var(--ss-yolk); color: var(--ss-blue5);
	}
	${c} .sc-message.grouped { margin-top: calc(-1 * var(--ss-space-sm)); }
	${c} .sc-message-author {
		display: block; font-size: .65em; font-weight: 800; color: var(--ss-blue5); text-shadow: none;
	}
	${c} .sc-message.grouped .sc-message-author { display: none; }
	${c} .sc-message-content {
		display: block; font-size: .8em; font-weight: 700; line-height: 1.35;
		white-space: pre-wrap; overflow-wrap: anywhere;
	}

	${c} .sc-form {
		display: flex; align-items: stretch; gap: var(--ss-space-md);
		flex-shrink: 0; margin: 0;
	}
	${c} .sc-input { flex: 1; min-width: 0; margin: 0 !important; font-size: .8em; }
	${c} .sc-send { margin: 0; min-width: 5em; font-size: .8em; }
	`;
    document.head.appendChild(style);
  }
  function buildPanel() {
    const panel = document.createElement("section");
    panel.id = CHAT_ID;
    panel.hidden = true;
    panel.innerHTML = `
      <div class="sc-header">
        <h3 class="sc-title">FRIEND CHAT</h3>
        <div class="sc-status">Chat is ready. · credits to saad</div>
        <button class="popup_close clickme roundme_sm sc-close" type="button"
                title="Close chat" aria-label="Close chat">
          <i class="fas fa-times text_white"></i>
        </button>
      </div>
      <div class="sc-messages v_scroll" aria-live="polite">
        <div class="friends-status">Select a friend to start chatting.</div>
      </div>
      <form class="sc-form">
        <input class="ss_field sc-input" type="text" maxlength="4000"
               placeholder="Write a message..." aria-label="Message"
               autocomplete="off" disabled>
        <button class="ss_button btn_green bevel_green sc-send"
                type="submit" disabled>Send</button>
      </form>
    `;
    const refs = {
      element: panel,
      input: panel.querySelector(".sc-input"),
      send: panel.querySelector(".sc-send"),
      messages: panel.querySelector(".sc-messages"),
      status: panel.querySelector(".sc-status")
    };
    panel.querySelector(".sc-close")?.addEventListener("click", () => {
      panel.hidden = true;
      cfg.activeFriend = null;
      try { pageWindow.BAWK && pageWindow.BAWK.play("ui_popupclose"); } catch (_) {}
    });
    panel.querySelector(".sc-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const content = refs.input?.value?.trim();
      if (!content || !cfg.activeFriend) return;
      const friend = getFriend(cfg.activeFriend.id);
      emit("shellchat:send", {
        friendId: cfg.activeFriend.id,
        content,
        displayName: friend?.display_name ?? String(cfg.activeFriend.id)
      });
      refs.input.value = "";
    });
    return refs;
  }
  var POSITION_KEY = "shellchat-position";
  function placePanel(panel, left, top) {
    const maxLeft = Math.max(0, window.innerWidth - panel.offsetWidth);
    const maxTop = Math.max(0, window.innerHeight - panel.offsetHeight);
    panel.style.left = `${Math.min(Math.max(0, left), maxLeft)}px`;
    panel.style.top = `${Math.min(Math.max(0, top), maxTop)}px`;
    panel.style.right = "auto";
    panel.style.bottom = "auto";
  }
  function savePosition(panel) {
    const { left, top } = panel.getBoundingClientRect();
    try {
      localStorage.setItem(POSITION_KEY, JSON.stringify({
        left,
        top
      }));
    } catch {}
  }
  function restorePosition(panel) {
    try {
      const saved = JSON.parse(localStorage.getItem(POSITION_KEY) ?? "null");
      if (Number.isFinite(saved?.left) && Number.isFinite(saved?.top)) placePanel(panel, saved.left, saved.top);
    } catch {}
  }
  function makePanelDraggable(panel) {
    const header = panel.querySelector(".sc-header");
    if (!header || header.dataset.dragReady) return;
    header.dataset.dragReady = "true";
    let activePointer = null;
    let offsetX = 0;
    let offsetY = 0;
    header.addEventListener("pointerdown", (event) => {
      if (event.target instanceof Element && event.target.closest("button")) return;
      if (event.button !== 0) return;
      const rect = panel.getBoundingClientRect();
      placePanel(panel, rect.left, rect.top);
      offsetX = event.clientX - rect.left;
      offsetY = event.clientY - rect.top;
      activePointer = event.pointerId;
      header.setPointerCapture(event.pointerId);
      header.style.cursor = "grabbing";
      event.preventDefault();
    });
    header.addEventListener("pointermove", (event) => {
      if (activePointer !== event.pointerId) return;
      placePanel(panel, event.clientX - offsetX, event.clientY - offsetY);
    });
    const stopDragging = (event) => {
      if (activePointer !== event.pointerId) return;
      activePointer = null;
      header.style.cursor = "grab";
      savePosition(panel);
    };
    header.addEventListener("pointerup", stopDragging);
    header.addEventListener("pointercancel", stopDragging);
  }
  function getChat() {
    if (!cfg.chat || !cfg.chat.element.isConnected) {
      cfg.chat = buildPanel();
      document.body.appendChild(cfg.chat.element);
      makePanelDraggable(cfg.chat.element);
    }
    return cfg.chat;
  }
  function installButtons(root) {
    const popup = root.querySelector("#friendsPopup") ?? document.querySelector("#friendsPopup");
    if (!popup) return;
    cfg.chat = getChat();
    const friendsApi = pageWindow.extern?.friends;
    const friends = pageWindow.vueData?.friends?.friends;
    if (!Array.isArray(friends) || !friendsApi) return;
    const sortedFriends = friendsApi.sortRows(friends);
    const friendsBody = popup.querySelector(".friends-tab-body .friends-table tbody");
    if (!friendsBody) return;
    const rows = Array.from(friendsBody.querySelectorAll(":scope > .friend-row"));
    if (rows.length !== sortedFriends.length) {
      console.warn("Friends list mismatch:", {
        domRows: rows.length,
        dataRows: sortedFriends.length
      });
      return;
    }
    rows.forEach((row, index) => {
      const friendData = sortedFriends[index];
      if (!friendData || friendData.friend_id == null) return;
      const actions = row.querySelector(".friend-actions");
      if (!actions) return;
      if (actions.querySelector(".friend-chat")) return;
      const friend = {
        id: friendData.friend_id,
        name: friendsApi.label(friendData)
      };
      row.dataset.friendId = String(friendData.friend_id ?? friend.id);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "friend-chat friend-invite clickme";
      button.title = `Chat with ${friend.name}`;
      button.setAttribute("aria-label", `Chat with ${friend.name}`);
      button.dataset.friendId = String(friend.id);
      button.innerHTML = "<i class=\"fas fa-comments\"></i>";
      syncUnreadBadge(button, friend.id);
      button.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log("Opening friend chat:", {
          id: friend.id,
          name: friend.name,
          rowFriendId: row.dataset.friendId
        });
        openChat(friend);
      });
      actions.appendChild(button);
    });
  }
  waitForElement("crosshairContainer").then(() => {
    const interval = setInterval(() => {
      const vueData = pageWindow?.vueData;
      if (!vueData) return;
      if (typeof vueData?.id === "number") {
        clearInterval(interval);
        buildUI();
      }
    }, 500);
  });

  // Bridge for Solas Client custom Friends tab
  window.__shOpenFriendChat = function (friend) {
    if (!friend || friend.id == null) return;
    addCSS();
    if (typeof window.__shCloseGui === "function") {
      try { window.__shCloseGui(); } catch (_) {}
    }
    openChat({ id: friend.id, name: friend.name || String(friend.id) });
  };

  function getSortedFriends() {
    const list = pageWindow.vueData?.friends?.friends;
    if (!Array.isArray(list)) return [];
    const api = pageWindow.extern?.friends;
    if (api && typeof api.sortRows === "function") {
      try { return api.sortRows(list); } catch (_) {}
    }
    return list;
  }

  function friendLabel(f) {
    const api = pageWindow.extern?.friends;
    if (api && typeof api.label === "function") {
      try { return api.label(f); } catch (_) {}
    }
    return f.nickname || f.display_name || `Friend ${f.friend_id}`;
  }

  if (R) {
    R.registerMod({
      id: "sh-friends-chat",
      section: "friends",
      name: "Friends Chat",
      description: "Send direct messages to your Shell Shockers friends — credits to saad.",
      defaultEnabled: true,
      defaultBind: "",
      showInArray: false,
      renderCustomPanel(container) {
        const wrap = document.createElement("div");
        wrap.className = "sh-subpanel";
        wrap.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:7px;background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.28);margin-bottom:10px;">
            <div>
              <div style="font-size:12px;font-weight:700;color:#7dd3fc;">Shell Shockers Friend Chat</div>
              <div style="font-size:11px;color:var(--solas-muted);">Direct messaging over friend relay · <b style="color:var(--solas-text);">credits to saad</b></div>
            </div>
            <span id="sh-fr-status" style="font-size:10.5px;font-family:'JetBrains Mono',monospace;padding:3px 8px;border-radius:999px;background:rgba(255,255,255,0.06);color:var(--solas-muted);">Checking...</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <input id="sh-fr-search" class="sh-input" placeholder="Search friends..." style="flex:1;min-width:160px;">
            <button type="button" class="sh-btn sh-btn-sm" id="sh-fr-refresh">Refresh Friends</button>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-fr-open-native">Open Friends Popup</button>
          </div>
          <div id="sh-fr-list" style="display:flex;flex-direction:column;gap:5px;max-height:320px;overflow-y:auto;"></div>
          <div style="margin-top:8px;font-size:10.5px;color:var(--solas-dim);text-align:right;">credits to saad</div>
        `;
        container.appendChild(wrap);

        const statusEl = wrap.querySelector("#sh-fr-status");
        const searchEl = wrap.querySelector("#sh-fr-search");
        const listEl = wrap.querySelector("#sh-fr-list");

        function updateStatus() {
          const totalUnread = [...unreadCounts.values()].reduce((s, c) => s + c, 0);
          const connected = cfg.ws && cfg.ws.readyState === WebSocket.OPEN && cfg.registered;
          statusEl.textContent = connected
            ? `Connected${totalUnread ? ` · ${totalUnread} unread` : ""}`
            : `Standby${totalUnread ? ` · ${totalUnread} unread` : ""}`;
          statusEl.style.color = connected ? "#4ade80" : "var(--solas-muted)";
        }

        function renderList() {
          updateStatus();
          const q = (searchEl.value || "").trim().toLowerCase();
          const friends = getSortedFriends().filter((f) => {
            if (!f || f.friend_id == null) return false;
            if (!q) return true;
            return friendLabel(f).toLowerCase().includes(q) || String(f.friend_id).includes(q);
          });
          listEl.innerHTML = "";
          if (!friends.length) {
            const empty = document.createElement("div");
            empty.style.cssText = "font-size:11.5px;color:var(--solas-muted);padding:12px;text-align:center;";
            empty.textContent = Array.isArray(pageWindow.vueData?.friends?.friends)
              ? "No friends match your search."
              : "Sign in on the Shell Shockers home menu to load your friends list.";
            listEl.appendChild(empty);
            return;
          }
          friends.forEach((f) => {
            const name = friendLabel(f);
            const unread = unreadCounts.get(Number(f.friend_id)) ?? 0;
            const row = document.createElement("div");
            row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:7px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);";
            const info = document.createElement("div");
            info.style.cssText = "min-width:0;flex:1;";
            const nm = document.createElement("div");
            nm.style.cssText = "font-size:12.5px;font-weight:600;color:var(--solas-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
            nm.textContent = name;
            const meta = document.createElement("div");
            meta.style.cssText = "font-size:10.5px;color:var(--solas-muted);";
            meta.textContent = `ID: ${f.friend_id}${unread > 0 ? ` · ${unread} unread` : ""}`;
            info.append(nm, meta);

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "sh-btn sh-btn-xs sh-btn-gold";
            btn.textContent = unread > 0 ? `Chat (${unread})` : "Chat";
            btn.onclick = () => window.__shOpenFriendChat({ id: f.friend_id, name });

            row.append(info, btn);
            listEl.appendChild(row);
          });
        }

        searchEl.addEventListener("input", renderList);
        wrap.querySelector("#sh-fr-refresh").onclick = () => {
          connectWS();
          renderList();
        };
        wrap.querySelector("#sh-fr-open-native").onclick = () => {
          if (typeof window.__shCloseGui === "function") window.__shCloseGui();
          const btn = document.querySelector(".btn-peeps");
          if (btn) btn.click();
          else if (window.__shToast) window.__shToast("Friends button not found yet — wait for home screen.", { type: "warn" });
        };

        renderList();
      }
    });
  }
})();

// ===== 10-gui-right-shift.js =====
// 10-gui-right-shift.js — Performance Section, Solas Minimalist Right-Shift GUI & Theme Uploader Studio

(function () {
  const R = window.ShellHelperRegistry;
  const GM = ShellHelperGM;
  const T = window.SolasThemes;

  // ---------------------------------------------------------------------------
  // 1. Performance & Client Section Mods
  // ---------------------------------------------------------------------------
  function syncNativeUncap(on) {
    if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
      try {
        solasHost.ipc.postMessage(JSON.stringify({ cmd: "set_uncap_fps", enabled: !!on }));
      } catch (_) {}
    }
  }

  R.registerMod({
    id: "builtin-adblock",
    section: "performance",
    name: "Built-In In-Game AdBlocker",
    description: "Blocks banner & video ads cleanly at network/DOM level and centers menus with 0 ad RAM.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    onEnable() {
      window.__shPerfState.adblock = true;
      window.__shApplyAdBlock && window.__shApplyAdBlock(true);
    },
    onDisable() {
      window.__shPerfState.adblock = false;
      window.__shApplyAdBlock && window.__shApplyAdBlock(false);
    }
  });

  R.registerMod({
    id: "uncap-fps",
    section: "performance",
    name: "Uncap FPS & Frame Pacer",
    description: "Laptop-safe FPS uncapper: matches monitor refresh rate when off; when on, uses 1ms Windows timer precision + adaptive anti-lag pacing so laptops stay smooth with zero input lag.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "defaultFpsCap", label: "Capped Limit When Off (0 = Auto Monitor Hz)", type: "range", min: 0, max: 360, step: 15, def: 0 },
      { key: "targetFps", label: "Uncapped Target FPS (0 = Unlimited)", type: "range", min: 0, max: 500, step: 10, def: 0 },
      { key: "menuFps", label: "Menu FPS Cap (0 = Auto Laptop Cooldown)", type: "range", min: 0, max: 240, step: 15, def: 0 },
      { key: "laptopLowLatency", label: "Laptop Anti-Lag Adaptive Pacing", type: "bool", def: true },
      { key: "laptopMenuCap", label: "Auto Menu FPS Cap on Laptops (Cool Thermals)", type: "bool", def: true }
    ],
    onEnable(vals) {
      window.__shPerfState.uncapFps = true;
      window.__shPerfState.defaultFpsCap = Math.max(0, Math.min(360, Number(vals && vals.defaultFpsCap) || 0));
      window.__shPerfState.targetFps = Number(vals && vals.targetFps) || 0;
      window.__shPerfState.menuFps = Number(vals && vals.menuFps) || 0;
      window.__shPerfState.laptopLowLatency = !vals || vals.laptopLowLatency !== false;
      window.__shPerfState.laptopMenuCap = !vals || vals.laptopMenuCap !== false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
      syncNativeUncap(true);
    },
    onDisable(vals) {
      const capVal = (vals && vals.defaultFpsCap !== undefined)
        ? vals.defaultFpsCap
        : (R.getMod("uncap-fps") && R.getMod("uncap-fps").values && R.getMod("uncap-fps").values.defaultFpsCap);
      window.__shPerfState.uncapFps = false;
      window.__shPerfState.defaultFpsCap = Math.max(0, Math.min(360, Number(capVal) || 0));
      window.__shSyncRustWorker && window.__shSyncRustWorker();
      syncNativeUncap(false);
    },
    onSettingChange(k, v) {
      if (k === "defaultFpsCap") {
        window.__shPerfState.defaultFpsCap = Math.max(0, Math.min(360, Number(v) || 0));
        window.__shSyncRustWorker && window.__shSyncRustWorker();
        return;
      }
      if (k === "laptopLowLatency" || k === "laptopMenuCap") {
        window.__shPerfState[k] = !!v;
        window.__shSyncRustWorker && window.__shSyncRustWorker();
        return;
      }
      window.__shPerfState[k] = Number(v) || 0;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    renderCustomPanel(container, mod) {
      const info = document.createElement("div");
      info.className = "sh-subpanel";
      const S = window.__shPerfState;
      const hz = window.__shEffectiveMonitorHz ? window.__shEffectiveMonitorHz() : 0;
      const man = Math.max(0, Math.min(360, Number(mod.values && mod.values.defaultFpsCap) || 0));
      const hwTxt = S.isLaptop
        ? (S.onBattery ? `Laptop (Battery${S.batteryPct <= 100 ? " " + S.batteryPct + "%" : ""})` : `Laptop (AC${S.batteryPct <= 100 ? " " + S.batteryPct + "%" : ""})`)
        : "Desktop / AC";
      const modeText = mod.enabled
        ? (S.targetFps > 0
            ? `Uncapped (Target ${S.targetFps} FPS, adaptive pacing)`
            : (S.nativeUncapActive
                ? (S.isLaptop && S.laptopLowLatency ? "Native Compositor Uncap (Laptop Anti-Lag)" : "Native Compositor Uncap")
                : "Live Adaptive Soft Uncap (Click Relaunch below for native GPU uncap)"))
        : (man >= 30 ? `Capped (${man} FPS manual override)` : `Auto Monitor Refresh Rate (${hz >= 30 ? hz + " Hz / " + hz + " FPS" : "Hardware VSync"})`);
      const needsRelaunch = !!(window.__SH_NATIVE_CLIENT__ && mod.enabled !== S.nativeUncapActive);
      info.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;color:var(--solas-muted);flex-wrap:wrap;">
          <span>Display: <strong style="font-family:'JetBrains Mono',monospace;color:var(--solas-accent);">${hz >= 30 ? hz + " Hz" : "VSync"}</strong></span>
          <span>Power: <strong style="font-family:'JetBrains Mono',monospace;color:var(--solas-text);">${hwTxt}</strong></span>
        </div>
        <div style="margin-top:5px;font-size:11px;color:var(--solas-muted);">Active Mode: <span style="color:var(--solas-text);">${modeText}</span></div>
        ${window.__SH_NATIVE_CLIENT__ ? `<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="sh-btn sh-btn-xs ${needsRelaunch ? "sh-btn-gold" : ""}" id="sh-uncap-relaunch">${mod.enabled ? "Apply Native Uncap & Relaunch" : "Apply Capped Mode & Relaunch"}</button></div>` : ""}
      `;
      container.appendChild(info);
      const rlBtn = info.querySelector("#sh-uncap-relaunch");
      if (rlBtn) {
        rlBtn.onclick = () => {
          if (solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
            solasHost.ipc.postMessage(JSON.stringify({ cmd: "relaunch_client", enabled: !!mod.enabled }));
          }
        };
      }
    }
  });

  R.registerMod({
    id: "render-scale",
    section: "performance",
    name: "3D Resolution & Ultrawide Scaler",
    description: "Lowers GPU load with native Rust/WASM 3D resolution scaling & Auto Smart HiDPI, plus Ultrawide 21:9/32:9 HUD centering.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "scalePct", label: "3D Render Resolution (% — 0 = Auto Low-GPU HiDPI)", type: "range", min: 0, max: 100, step: 5, def: 0 },
      { key: "ultrawideHud", label: "Ultrawide 21:9 / 32:9 Centered HUD Safe-Zone", type: "bool", def: true }
    ],
    onEnable(vals) {
      window.__shPerfState.renderScaleEnabled = true;
      window.__shPerfState.renderScalePct = Number(vals.scalePct) || 0;
      window.__shPerfState.ultrawideHud = vals.ultrawideHud !== false;
      window.__shApplyRenderScale && window.__shApplyRenderScale();
    },
    onDisable() {
      window.__shPerfState.renderScaleEnabled = false;
      window.__shApplyRenderScale && window.__shApplyRenderScale();
    },
    onSettingChange(k, v) {
      if (k === "scalePct") window.__shPerfState.renderScalePct = Number(v) || 0;
      if (k === "ultrawideHud") window.__shPerfState.ultrawideHud = !!v;
      window.__shApplyRenderScale && window.__shApplyRenderScale();
    }
  });

  R.registerMod({
    id: "fast-map-drawing",
    section: "performance",
    name: "Faster Map Drawing",
    description: "Draws only visible map sections nearest-first using spatial chunking and frustum culling to boost FPS with identical visuals.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.fastMap = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.fastMap = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    }
  });

  R.registerMod({
    id: "fast-screen-clearing",
    section: "performance",
    name: "Faster Screen Clearing",
    description: "Skips redundant color/depth clears and framebuffer invalidations on NVIDIA Direct3D11 GPUs for higher FPS with no visual change.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.fastClear = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.fastClear = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    }
  });

  const MAX_SYS_RAM_MB = Math.max(1024, Number(window.__shTotalRamMb) || 8192);
  const DEFAULT_RAM_MB = Math.min(MAX_SYS_RAM_MB, Math.max(300, Number(window.__shPerfState.maxRamMb) || 2048));
  let ramWatchdogId = null;

  function formatRamMb(mb) {
    const n = Math.round(Number(mb) || 300);
    return n >= 1024 ? `${(n / 1024).toFixed(1)} GB (${n} MB)` : `${n} MB`;
  }

  function applyRamLimit(mb, forceTrim) {
    const clamped = Math.max(300, Math.min(MAX_SYS_RAM_MB, Math.round(Number(mb) || DEFAULT_RAM_MB)));
    window.__shPerfState.maxRamMb = clamped;
    if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
      try { solasHost.ipc.postMessage(JSON.stringify({ cmd: "set_ram_limit", ram_limit_mb: clamped })); } catch (_) {}
    }
    const pm = typeof performance !== "undefined" && performance.memory;
    const heapOver = !!(pm && pm.usedJSHeapSize > clamped * 1024 * 1024 * 0.85);
    if (forceTrim || heapOver) {
      if (window.__shClearThumbCaches) window.__shClearThumbCaches();
      if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
        try { solasHost.ipc.postMessage(JSON.stringify({ cmd: "trim_ram" })); } catch (_) {}
      }
    }
    const label = typeof document !== "undefined" ? document.getElementById("sh-ram-cap-lbl") : null;
    if (label) label.textContent = `${formatRamMb(clamped)} / ${formatRamMb(MAX_SYS_RAM_MB)} Max`;
    return clamped;
  }

  let trimmedWhileHidden = false;
  function startRamWatchdog() {
    if (ramWatchdogId) return;
    ramWatchdogId = setInterval(() => {
      const m = R.getMod("ram-optimizer");
      if (!m || !m.enabled) return;
      if (!document.hidden) trimmedWhileHidden = false;
      if (document.pointerLockElement) return;
      const clamped = Math.max(300, Math.min(MAX_SYS_RAM_MB, Math.round(Number(window.__shPerfState.maxRamMb) || DEFAULT_RAM_MB)));
      const pm = typeof performance !== "undefined" && performance.memory;
      const heapHigh = !!(pm && pm.usedJSHeapSize > clamped * 1024 * 1024 * 0.92);
      const shouldTrimHidden = !!(document.hidden && !trimmedWhileHidden);
      if (shouldTrimHidden || heapHigh) {
        if (shouldTrimHidden) trimmedWhileHidden = true;
        if (window.__shClearThumbCaches) window.__shClearThumbCaches();
        if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
          try { solasHost.ipc.postMessage(JSON.stringify({ cmd: "trim_ram" })); } catch (_) {}
        }
      }
    }, 30000);
  }

  function stopRamWatchdog() {
    if (ramWatchdogId) {
      clearInterval(ramWatchdogId);
      ramWatchdogId = null;
    }
  }

  window.SolasRamLimiter = {
    minMb: 300,
    getMaxSystemMb: () => MAX_SYS_RAM_MB,
    getLimitMb: () => window.__shPerfState.maxRamMb,
    setLimitMb(mb) {
      const c = applyRamLimit(mb, false);
      R.setValue("ram-optimizer", "maxRamMb", c);
      return c;
    }
  };

  R.registerMod({
    id: "ram-optimizer",
    section: "performance",
    name: "RAM & Background GPU Optimizer",
    description: "Caps maximum RAM allocation (300 MB up to your PC's max RAM), drops GPU to ~0% when minimized, and trims working-set memory.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "maxRamMb", label: "Max RAM Allocation (300 MB - System Max)", type: "range", min: 300, max: MAX_SYS_RAM_MB, step: 64, def: DEFAULT_RAM_MB }
    ],
    onEnable(vals) {
      window.__shPerfState.bgGpuSaver = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
      applyRamLimit((vals && vals.maxRamMb) || window.__shPerfState.maxRamMb || DEFAULT_RAM_MB, false);
      startRamWatchdog();
    },
    onDisable() {
      window.__shPerfState.bgGpuSaver = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
      stopRamWatchdog();
    },
    onSettingChange(k, v) {
      if (k === "maxRamMb") applyRamLimit(v, false);
    },
    renderCustomPanel(container, mod) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      const curLim = Math.max(300, Math.min(MAX_SYS_RAM_MB, Number((mod.values && mod.values.maxRamMb) || window.__shPerfState.maxRamMb) || DEFAULT_RAM_MB));
      const presets = [300, 1024, 2048, 4096, 8192, MAX_SYS_RAM_MB].filter((v, i, arr) => v >= 300 && v <= MAX_SYS_RAM_MB && arr.indexOf(v) === i);
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="color:var(--solas-muted);">RAM Allocation Limiter</span>
          <strong id="sh-ram-cap-lbl" style="font-family:'JetBrains Mono',monospace;color:var(--solas-accent);">${formatRamMb(curLim)} / ${formatRamMb(MAX_SYS_RAM_MB)} Max</strong>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" id="sh-ram-presets">
          ${presets.map((p) => `<button type="button" class="sh-btn sh-btn-xs" data-ram-preset="${p}">${p === MAX_SYS_RAM_MB ? "Max" : (p >= 1024 ? (p / 1024).toFixed(0) + " GB" : p + " MB")}</button>`).join("")}
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span style="font-size:11px;color:var(--solas-muted);">Working-set trim applies live; V8 heap flag applies on relaunch.</span>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-trim-ram-btn">Optimize / Trim RAM Now</button>
        </div>
      `;
      container.appendChild(box);
      box.querySelectorAll("[data-ram-preset]").forEach((btn) => {
        btn.onclick = () => {
          const val = window.SolasRamLimiter.setLimitMb(Number(btn.getAttribute("data-ram-preset")));
          const sl = container.querySelector('input[type="range"]');
          if (sl) sl.value = String(val);
        };
      });
      box.querySelector("#sh-trim-ram-btn").onclick = () => {
        if (window.__shClearThumbCaches) window.__shClearThumbCaches();
        if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
          try { solasHost.ipc.postMessage(JSON.stringify({ cmd: "trim_ram" })); } catch (_) {}
        }
        if (window.__shToast) window.__shToast("Memory caches cleared & RAM trimmed.", { type: "ok" });
      };
    }
  });

  // ---------------------------------------------------------------------------
  // 1b. Playtime FPS, Ping & Map Analytics Mod (Performance Section)
  // ---------------------------------------------------------------------------
  const TELEMETRY_KEY = "solas-playtime-telemetry-v1";
  function loadTelemetryStore() {
    const d = window.__shLSJson ? window.__shLSJson(TELEMETRY_KEY, null) : null;
    if (d && typeof d === "object") {
      return {
        totalPlayMs: Number(d.totalPlayMs) || 0,
        fpsSum: Number(d.fpsSum) || 0,
        fpsSamples: Number(d.fpsSamples) || 0,
        pingSum: Number(d.pingSum) || 0,
        pingSamples: Number(d.pingSamples) || 0,
        maps: d.maps && typeof d.maps === "object" ? d.maps : {}
      };
    }
    return { totalPlayMs: 0, fpsSum: 0, fpsSamples: 0, pingSum: 0, pingSamples: 0, maps: {} };
  }

  let telemetry = loadTelemetryStore();
  let telemetryTimer = null;
  let telemetryRafId = 0;
  let telemetryRafFrames = 0;
  let telemetryRafWindowStart = 0;
  let lastTickAt = 0;
  let lastSavedAt = 0;
  let activeMapSession = { mapName: "", lastActiveAt: 0 };
  let telemetryHudEl = null;

  function saveTelemetry() {
    lastSavedAt = Date.now();
    if (window.__shLSWrite) {
      window.__shLSWrite(TELEMETRY_KEY, JSON.stringify(telemetry), "perf.telemetry");
    }
  }

  function fmtTelemetryTime(ms) {
    const s = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
  }

  function detectActiveMatchAndMap() {
    const gs = typeof document !== "undefined" ? document.getElementById("game_screen") : null;
    const gsVisible = !!(gs && (!gs.classList || !gs.classList.contains("hidden")) && (!gs.style || gs.style.display !== "none"));
    const inGame = !!(
      (typeof document !== "undefined" && document.pointerLockElement) ||
      (window.extern && window.extern.inGame) ||
      gsVisible
    );

    let mapName = "";
    if (inGame) {
      if (window.__shState && typeof window.__shState.mapName === "string" && window.__shState.mapName.trim()) {
        mapName = window.__shState.mapName.trim();
      }
      if (!mapName && window.vueApp) {
        try {
          const vd = window.vueApp.$data || window.vueApp;
          if (vd && vd.game && vd.game.map && typeof vd.game.map.name === "string" && vd.game.map.name.trim()) {
            mapName = vd.game.map.name.trim();
          } else if (vd && Array.isArray(vd.maps) && typeof window.mapIdx === "number" && vd.maps[window.mapIdx]) {
            const mn = vd.maps[window.mapIdx].name;
            if (typeof mn === "string" && mn.trim()) mapName = mn.trim();
          }
        } catch (_) {}
      }
      if (!mapName && typeof document !== "undefined" && document.querySelector) {
        try {
          const el = document.querySelector("#pausePopupWrap .map-name, #mapName, #mapText");
          const t = el && el.textContent ? el.textContent.trim() : "";
          if (t) mapName = t;
        } catch (_) {}
      }
      if (!mapName) mapName = "Unknown Map";
    }
    return { inGame, mapName };
  }

  function sampleLiveFps(now) {
    const S = window.__shState;
    if (S && S.liveFps > 0 && now - S.lastFpsAt < 2500) return S.liveFps;
    if (typeof document !== "undefined") {
      const el = document.getElementById("FPS");
      if (el) {
        const v = parseFloat(el.textContent || "");
        if (v > 0 && v < 5000) {
          return window.__shPerfState && window.__shPerfState.showMs ? (1000 / v) : v;
        }
      }
    }
    const elapsed = now - telemetryRafWindowStart;
    if (elapsed >= 350 && telemetryRafFrames > 0) {
      const measured = (telemetryRafFrames * 1000) / elapsed;
      telemetryRafFrames = 0;
      telemetryRafWindowStart = now;
      if (measured > 0 && measured < 5000) return measured;
    }
    telemetryRafFrames = 0;
    telemetryRafWindowStart = now;
    return 0;
  }

  function sampleLivePing(inGame) {
    if (typeof document !== "undefined") {
      const el = document.getElementById("ping") || document.getElementById("PING");
      if (el) {
        const v = parseFloat(el.textContent || "");
        if (v > 0 && v < 5000) return v;
      }
      if (!inGame && document.querySelector) {
        const sel = document.querySelector("#regionSelect, select.region_select, .server-select select");
        const opt = sel && sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex] : null;
        const m = opt && opt.textContent ? /(\d+)\s*ms/i.exec(opt.textContent) : null;
        if (m) {
          const p = parseInt(m[1], 10);
          if (p > 0 && p < 5000) return p;
        }
      }
    }
    return 0;
  }

  function recordTelemetrySlice({ fps = 0, ping = 0, mapName = "", dtMs = 1000, inGame = true, forceNewSession = null } = {}) {
    const now = Date.now();
    const safeDt = Math.max(0, Math.min(300000, Number(dtMs) || 0));
    if (safeDt > 0) telemetry.totalPlayMs += safeDt;
    if (fps > 0 && fps < 5000) {
      telemetry.fpsSum += fps;
      telemetry.fpsSamples += 1;
    }
    if (ping > 0 && ping < 5000) {
      telemetry.pingSum += ping;
      telemetry.pingSamples += 1;
    }
    if (inGame && mapName) {
      const mEntry = (telemetry.maps[mapName] = telemetry.maps[mapName] || { totalMs: 0, sessions: 0, lastSeenAt: now });
      const timedOut = now - activeMapSession.lastActiveAt > 8000;
      const shouldStartNew =
        forceNewSession === true ||
        (forceNewSession !== false && (activeMapSession.mapName !== mapName || timedOut || mEntry.sessions === 0));
      if (shouldStartNew) mEntry.sessions += 1;
      mEntry.totalMs += safeDt;
      mEntry.lastSeenAt = now;
      activeMapSession = { mapName, lastActiveAt: now };
    }
  }

  function renderTelemetryMiniHud() {
    if (typeof document === "undefined" || !document.body) return;
    const mod = R.getMod("playtime-telemetry");
    const show = !!(mod && mod.enabled && mod.values && mod.values.showMiniHud);
    if (!show) {
      if (telemetryHudEl) telemetryHudEl.style.display = "none";
      return;
    }
    if (!telemetryHudEl || !telemetryHudEl.isConnected) {
      telemetryHudEl = document.createElement("div");
      telemetryHudEl.id = "sh-telemetry-hud";
      telemetryHudEl.style.cssText = "position:fixed;bottom:12px;left:12px;z-index:2147482999;padding:5px 10px;border-radius:8px;background:var(--solas-bg,rgba(11,11,13,0.86));border:1px solid var(--solas-border-hi,rgba(255,255,255,0.14));color:var(--solas-text,#ededf0);font-family:'JetBrains Mono',Consolas,monospace;font-size:10.5px;pointer-events:none;backdrop-filter:blur(10px);";
      document.body.appendChild(telemetryHudEl);
    }
    const sum = getTelemetrySummary();
    telemetryHudEl.style.display = "block";
    telemetryHudEl.textContent = `AVG FPS ${sum.avgFps != null ? sum.avgFps.toFixed(0) : "--"}  |  AVG PING ${sum.avgPing != null ? Math.round(sum.avgPing) + "ms" : "--"}  |  AVG MAP ${sum.overallAvgMapMs ? fmtTelemetryTime(sum.overallAvgMapMs) : "--:--"}`;
  }

  function tickTelemetry() {
    const mod = R.getMod("playtime-telemetry");
    if (!mod || !mod.enabled || (typeof document !== "undefined" && document.hidden)) {
      lastTickAt = 0;
      return;
    }
    const now = Date.now();
    const dt = lastTickAt > 0 ? Math.min(2500, Math.max(0, now - lastTickAt)) : 1000;
    lastTickAt = now;

    const { inGame, mapName } = detectActiveMatchAndMap();
    if (mod.values && mod.values.inMatchOnly && !inGame) return;

    const fps = sampleLiveFps(now);
    const ping = sampleLivePing(inGame);
    recordTelemetrySlice({ fps, ping, mapName, dtMs: dt, inGame });

    if (now - lastSavedAt >= 10000) saveTelemetry();
    renderTelemetryMiniHud();

    const box = typeof document !== "undefined" ? document.getElementById("sh-telemetry-summary") : null;
    if (box && guiOpen) renderTelemetryBox(box);
  }

  function startTelemetryLoop() {
    stopTelemetryLoop();
    lastTickAt = Date.now();
    telemetryRafFrames = 0;
    telemetryRafWindowStart = Date.now();

    const rafFn = (window.__shNativeRAF && window.__shNativeRAF.request) || window.requestAnimationFrame;
    const step = () => {
      const m = R.getMod("playtime-telemetry");
      if (!m || !m.enabled) {
        telemetryRafId = 0;
        return;
      }
      telemetryRafFrames++;
      if (typeof rafFn === "function") telemetryRafId = rafFn(step);
    };
    if (typeof rafFn === "function") telemetryRafId = rafFn(step);
    telemetryTimer = setInterval(tickTelemetry, 1000);
    renderTelemetryMiniHud();
  }

  function stopTelemetryLoop() {
    if (telemetryTimer) {
      clearInterval(telemetryTimer);
      telemetryTimer = null;
    }
    const cancelFn = (window.__shNativeRAF && window.__shNativeRAF.cancel) || window.cancelAnimationFrame;
    if (telemetryRafId && typeof cancelFn === "function") {
      try { cancelFn(telemetryRafId); } catch (_) {}
      telemetryRafId = 0;
    }
    lastTickAt = 0;
    renderTelemetryMiniHud();
  }

  function getTelemetrySummary() {
    const avgFps = telemetry.fpsSamples > 0 ? telemetry.fpsSum / telemetry.fpsSamples : null;
    const avgPing = telemetry.pingSamples > 0 ? telemetry.pingSum / telemetry.pingSamples : null;
    const mapsOut = {};
    let totalMapMs = 0;
    let totalMapSessions = 0;
    Object.entries(telemetry.maps || {}).forEach(([name, entry]) => {
      const tot = Number(entry.totalMs) || 0;
      const sess = Math.max(1, Number(entry.sessions) || 1);
      totalMapMs += tot;
      totalMapSessions += sess;
      mapsOut[name] = {
        totalMs: tot,
        sessions: sess,
        avgMs: tot / sess
      };
    });
    return {
      totalPlayMs: telemetry.totalPlayMs,
      avgFps,
      fpsSamples: telemetry.fpsSamples,
      avgPing,
      pingSamples: telemetry.pingSamples,
      overallAvgMapMs: totalMapSessions > 0 ? totalMapMs / totalMapSessions : 0,
      maps: mapsOut
    };
  }

  function renderTelemetryBox(box) {
    const sum = getTelemetrySummary();
    const mapEntries = Object.entries(sum.maps).sort((a, b) => b[1].totalMs - a[1].totalMs);
    const fpsStr = sum.avgFps != null ? sum.avgFps.toFixed(1) : "--";
    const pingStr = sum.avgPing != null ? `${Math.round(sum.avgPing)} ms` : "--";
    const avgMapStr = sum.overallAvgMapMs > 0 ? fmtTelemetryTime(sum.overallAvgMapMs) : "--:--";
    box.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:8px;">
        <div style="padding:7px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);">
          <div style="font-size:10px;color:var(--solas-muted);">Avg FPS</div>
          <div style="font-size:14px;font-weight:700;color:var(--solas-accent);font-family:'JetBrains Mono',monospace;">${fpsStr}</div>
        </div>
        <div style="padding:7px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);">
          <div style="font-size:10px;color:var(--solas-muted);">Avg Ping</div>
          <div style="font-size:14px;font-weight:700;color:var(--solas-accent);font-family:'JetBrains Mono',monospace;">${pingStr}</div>
        </div>
        <div style="padding:7px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);">
          <div style="font-size:10px;color:var(--solas-muted);">Avg Time / Map</div>
          <div style="font-size:14px;font-weight:700;color:var(--solas-accent);font-family:'JetBrains Mono',monospace;">${avgMapStr}</div>
        </div>
      </div>
      <div style="font-size:10.5px;color:var(--solas-muted);margin-bottom:6px;">Session Play Time Recorded: <b style="color:var(--solas-text);">${fmtTelemetryTime(sum.totalPlayMs)}</b></div>
      <div style="max-height:120px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;margin-bottom:8px;">
        ${mapEntries.length
          ? mapEntries.map(([name, m]) => `
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;padding:4px 7px;border-radius:5px;background:rgba(0,0,0,0.22);">
              <span style="color:var(--solas-text);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${name}</span>
              <span style="color:var(--solas-muted);font-family:'JetBrains Mono',monospace;">Avg ${fmtTelemetryTime(m.avgMs)} · ${m.sessions}x (${fmtTelemetryTime(m.totalMs)})</span>
            </div>
          `).join("")
          : `<div style="font-size:11px;color:var(--solas-dim);padding:4px 0;">Join a match to record per-map average play time.</div>`}
      </div>
    `;
  }

  window.SolasTelemetry = {
    getSummary: getTelemetrySummary,
    fmtDuration: fmtTelemetryTime,
    recordSampleForTest: (opts) => {
      recordTelemetrySlice({
        fps: opts && opts.fps,
        ping: opts && opts.ping,
        mapName: (opts && opts.mapName) || "",
        dtMs: (opts && opts.dtMs) || 1000,
        inGame: opts && opts.inGame !== undefined ? !!opts.inGame : true,
        forceNewSession: opts && opts.newSession !== undefined ? !!opts.newSession : null
      });
      return getTelemetrySummary();
    },
    reset: () => {
      telemetry = { totalPlayMs: 0, fpsSum: 0, fpsSamples: 0, pingSum: 0, pingSamples: 0, maps: {} };
      activeMapSession = { mapName: "", lastActiveAt: 0 };
      saveTelemetry();
      renderTelemetryMiniHud();
      return getTelemetrySummary();
    }
  };

  window.addEventListener("pagehide", saveTelemetry);

  R.registerMod({
    id: "playtime-telemetry",
    section: "performance",
    name: "Playtime FPS, Ping & Map Analytics",
    description: "Records average FPS, average Ping, and average play time per map across your sessions.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "inMatchOnly", label: "Record FPS & Ping Only During Matches", type: "bool", def: false },
      { key: "showMiniHud", label: "Show Compact Corner Avg Readout", type: "bool", def: false }
    ],
    onEnable() { startTelemetryLoop(); },
    onDisable() { saveTelemetry(); stopTelemetryLoop(); },
    onSettingChange() { renderTelemetryMiniHud(); },
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const summaryDiv = document.createElement("div");
      summaryDiv.id = "sh-telemetry-summary";
      renderTelemetryBox(summaryDiv);
      wrap.appendChild(summaryDiv);

      const actRow = document.createElement("div");
      actRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;";
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      copyBtn.textContent = "Copy Report";
      copyBtn.onclick = () => {
        const s = getTelemetrySummary();
        const lines = [
          `Solas Playtime Telemetry`,
          `Play Time: ${fmtTelemetryTime(s.totalPlayMs)}`,
          `Avg FPS: ${s.avgFps != null ? s.avgFps.toFixed(1) : "N/A"} (${s.fpsSamples} samples)`,
          `Avg Ping: ${s.avgPing != null ? Math.round(s.avgPing) + " ms" : "N/A"} (${s.pingSamples} samples)`,
          `Avg Map Time: ${s.overallAvgMapMs ? fmtTelemetryTime(s.overallAvgMapMs) : "N/A"}`
        ];
        Object.entries(s.maps).forEach(([n, m]) => {
          lines.push(`- ${n}: Avg ${fmtTelemetryTime(m.avgMs)} (${m.sessions} match(es), Total ${fmtTelemetryTime(m.totalMs)})`);
        });
        const txt = lines.join("\n");
        if (window.__shCopyText) window.__shCopyText(txt);
        else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(() => {});
        if (window.__shToast) window.__shToast("Telemetry report copied to clipboard.", { type: "ok" });
      };

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "sh-btn sh-btn-sm";
      resetBtn.textContent = "Reset Stats";
      resetBtn.onclick = () => {
        window.SolasTelemetry.reset();
        renderTelemetryBox(summaryDiv);
        if (window.__shToast) window.__shToast("Playtime telemetry reset.", { type: "ok" });
      };

      actRow.append(copyBtn, resetBtn);
      wrap.appendChild(actRow);
      container.appendChild(wrap);
    }
  });

  R.registerMod({
    id: "disable-aa",
    section: "performance",
    name: "Disable Anti-Aliasing",
    description: "Forces WebGL2 antialias:false on the Rust renderer and minimizes AA overhead.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.disableAA = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.disableAA = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    }
  });

  R.registerMod({
    id: "gpu-high-perf",
    section: "performance",
    name: "High-Performance Discrete GPU",
    description: "Requests powerPreference: high-performance on all WebGL/OffscreenCanvas contexts.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.gpuHighPerf = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.gpuHighPerf = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    }
  });

  R.registerMod({
    id: "audio-optimizer",
    section: "performance",
    name: "BAWK 3D Audio CPU Optimizer",
    description: "Skips redundant micro-distance spatial panner updates & throttles distant channels.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() { window.__shPerfState.audioOptimizer = true; },
    onDisable() { window.__shPerfState.audioOptimizer = false; }
  });

  R.registerMod({
    id: "active-mods-hud",
    section: "performance",
    name: "Active Mods HUD Overlay",
    description: "Shows subtle top-left list of enabled modules while in-match.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    onEnable() { R.setUiConfig("activeHud", true); },
    onDisable() { R.setUiConfig("activeHud", false); }
  });

  R.registerMod({
    id: "fps-diagnostic",
    section: "performance",
    name: "FPS & GPU Diagnostic Check",
    description: "Measures live frame rate, detects GPU renderer, AA state & WebView environment.",
    kind: "action",
    defaultBind: "",
    onEnable: async () => {
      if (window.__shToast) window.__shToast("Running 1s FPS & GPU check...");
      const rep = await window.__shFpsDiagnostic();
      const box = document.getElementById("sh-fps-diag-out");
      const text = `FPS: ${rep.fps}  |  Engine: ${rep.engine}  |  GPU: ${rep.renderer}  |  AA: ${rep.aa}  |  Uncap: ${rep.uncapFps ? "ON" : "OFF"}  |  Host: ${rep.nativeClient ? "Solas Desktop" : "Browser"}`;
      if (box) box.textContent = text;
      if (window.__shToast) window.__shToast(text, { type: "ok", ms: 6000 });
    },
    renderCustomPanel(container) {
      const out = document.createElement("div");
      out.id = "sh-fps-diag-out";
      out.className = "sh-subpanel";
      out.style.cssText = "font-size:11.5px;color:var(--solas-muted);font-family:'JetBrains Mono',Consolas,monospace;";
      out.textContent = "Click Run above to benchmark live FPS & GPU renderer.";
      container.appendChild(out);
    }
  });

  if (window.__SH_NATIVE_CLIENT__) {
    const isMac = /mac/i.test(String(window.__SH_NATIVE_CLIENT__.platform || navigator.platform || ""));
    const fsLabel = isMac ? "Toggle Fullscreen (Cmd+Ctrl+F)" : "Borderless Fullscreen (F11)";
    const appLabel = isMac ? "Launch Chrome / Brave App-Mode" : "Launch Edge App-Mode";
    R.registerMod({
      id: "rust-client-controls",
      section: "performance",
      name: "Solas Native Client Controls",
      description: isMac
        ? "Native macOS Fullscreen, userscripts folder, Chrome/Brave App-Mode & quick reload."
        : "Borderless Fullscreen, userscripts folder, Edge App-Mode & quick reload.",
      defaultEnabled: true,
      defaultBind: "",
      showInArray: false,
      renderCustomPanel(container) {
        const box = document.createElement("div");
        box.className = "sh-subpanel";
        box.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
        box.innerHTML = `
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" data-cmd="toggle_fullscreen">${fsLabel}</button>
          <button type="button" class="sh-btn sh-btn-sm" data-cmd="fit_screen">Fit Window to Screen</button>
          <button type="button" class="sh-btn sh-btn-sm" data-cmd="open_userscripts_folder">Open userscripts/ Folder</button>
          <button type="button" class="sh-btn sh-btn-sm" data-cmd="launch_browser_app">${appLabel}</button>
          <button type="button" class="sh-btn sh-btn-sm" data-cmd="reload">Reload Game</button>
        `;
        container.appendChild(box);
        box.querySelectorAll("button[data-cmd]").forEach((btn) => {
          const command = btn.dataset.cmd;
          btn.onclick = event => {
            if (event.isTrusted && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
              solasHost.ipc.postMessage(JSON.stringify({ cmd: command }));
            }
          };
        });
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 1c. Built-In In-App Auto-Updater & Old-Version Handoff
  // ---------------------------------------------------------------------------
  const RELEASES_API = "https://api.github.com/repos/RibosOn/Solas-Shellshockers-Client/releases?per_page=5";
  const DOWNLOAD_PREFIX = "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/download/";
  const updState = { checked: false, checking: false, latest: null, statusText: "", statusErr: false };

  function compareSemver(a, b) {
    const pa = String(a || "").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    const pb = String(b || "").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i++) {
      if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    }
    return 0;
  }

  function detectEdition() {
    if (window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.edition) return window.__SH_NATIVE_CLIENT__.edition;
    return R.getBySection("shell_helper").some((m) => /account/i.test(m.name)) ? "normal" : "clean";
  }

  function pickReleaseAsset(releases, edition) {
    if (!Array.isArray(releases)) return null;
    const suffix = edition === "normal" ? "Normal-Version.zip" : "Clean-No-Account-Switcher.zip";
    let best = null;
    for (const rel of releases) {
      if (!rel || rel.draft) continue;
      const ver = String(rel.tag_name || "").replace(/^v/i, "").trim();
      if (!/^\d+\.\d+\.\d+$/.test(ver)) continue;
      if (best && compareSemver(ver, best.version) <= 0) continue;
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const match = assets.find((a) => a && typeof a.browser_download_url === "string"
        && a.browser_download_url.startsWith(DOWNLOAD_PREFIX)
        && a.browser_download_url.endsWith(".zip")
        && String(a.name || "").endsWith(suffix))
        || assets.find((a) => a && typeof a.browser_download_url === "string"
          && a.browser_download_url.startsWith(DOWNLOAD_PREFIX)
          && a.browser_download_url.endsWith(".zip"));
      const digestRaw = match && typeof match.digest === "string" ? match.digest.trim() : "";
      const shaMatch = /^sha256:([a-f0-9]{64})$/i.exec(digestRaw);
      best = {
        version: ver,
        tag: rel.tag_name,
        htmlUrl: String(rel.html_url || "https://github.com/RibosOn/Solas-Shellshockers-Client/releases"),
        downloadUrl: match ? match.browser_download_url : "",
        sha256: shaMatch ? shaMatch[1].toLowerCase() : "",
        name: match ? String(match.name || "") : "",
        notes: String(rel.body || "").slice(0, 600)
      };
    }
    return best;
  }

  function syncUpdaterUi() {
    const curVer = String(window.SH_VERSION || "1.4.0");
    const avail = !!(updState.latest && compareSemver(updState.latest.version, curVer) > 0);
    const topBtn = typeof document !== "undefined" ? document.getElementById("sh-top-update-btn") : null;
    if (topBtn) {
      topBtn.style.display = avail ? "inline-flex" : "none";
      topBtn.textContent = avail ? `Update v${updState.latest.version}` : "Update";
    }
    const statusEl = typeof document !== "undefined" ? document.getElementById("sh-upd-status") : null;
    if (statusEl) {
      statusEl.textContent = updState.statusText || (avail
        ? `Update available: v${updState.latest.version} (you have v${curVer})`
        : `Up to date (v${curVer})`);
      statusEl.style.color = updState.statusErr ? "#f87171" : (avail ? "var(--solas-accent)" : "var(--solas-muted)");
    }
    const instBtn = typeof document !== "undefined" ? document.getElementById("sh-upd-install-btn") : null;
    if (instBtn) {
      instBtn.disabled = !avail && !(updState.latest && updState.latest.downloadUrl);
      instBtn.textContent = avail ? `Update to v${updState.latest.version} & Relaunch` : "Reinstall / Update Now";
    }
  }

  function triggerNativeUpdate(url, version, sha256) {
    if (window.__SH_NATIVE_CLIENT__?.dev) return false;
    const cleanUrl = String(url || "").trim();
    if (!cleanUrl.startsWith(DOWNLOAD_PREFIX) || !cleanUrl.endsWith(".zip")) {
      updState.statusText = "Blocked invalid update URL.";
      updState.statusErr = true;
      syncUpdaterUi();
      return false;
    }
    const cleanSha = String(sha256 || (updState.latest && updState.latest.sha256) || "").trim().toLowerCase();
    if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
      try {
        updState.statusText = `Launching verified updater for v${version || "latest"}...`;
        updState.statusErr = false;
        syncUpdaterUi();
        solasHost.ipc.postMessage(JSON.stringify({
          cmd: "install_update",
          url: cleanUrl,
          version: String(version || ""),
          sha256: /^[a-f0-9]{64}$/.test(cleanSha) ? cleanSha : ""
        }));
        return true;
      } catch (_) {}
    }
    const fallbackUrl = (updState.latest && updState.latest.htmlUrl) || "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/latest";
    if (typeof window.open === "function") window.open(fallbackUrl, "_blank", "noopener");
    return false;
  }

  async function checkForUpdates(manual) {
    if (window.__SH_NATIVE_CLIENT__?.dev) return null;
    if (updState.checking) return updState.latest;
    updState.checking = true;
    updState.statusErr = false;
    updState.statusText = "Checking GitHub Releases...";
    syncUpdaterUi();
    try {
      const res = await fetch(RELEASES_API);
      if (!res || !res.ok) throw new Error(`HTTP ${(res && res.status) || 0}`);
      const list = await res.json();
      const picked = pickReleaseAsset(list, detectEdition());
      updState.latest = picked;
      updState.checked = true;
      const curVer = String(window.SH_VERSION || "1.4.0");
      const avail = !!(picked && compareSemver(picked.version, curVer) > 0);
      updState.statusText = avail
        ? `Update available: v${picked.version} (${detectEdition()} edition)`
        : `You are running the latest version (v${curVer}).`;
      if (avail && !manual && !document.pointerLockElement && window.__shToast) {
        window.__shToast(`Solas Client v${picked.version} available — press Right Shift to update.`, { type: "ok", ms: 4200 });
      }
      return picked;
    } catch (e) {
      updState.statusErr = !!manual;
      updState.statusText = manual ? `Update check failed: ${(e && e.message) || e}` : "Up to date / offline.";
      return null;
    } finally {
      updState.checking = false;
      syncUpdaterUi();
    }
  }

  window.SolasUpdater = {
    compareSemver,
    detectEdition,
    pickReleaseAsset,
    checkForUpdates,
    triggerNativeUpdate,
    getLatest: () => updState.latest,
    onNativeStatus(msg, isErr) {
      updState.statusText = String(msg || "");
      updState.statusErr = !!isErr;
      syncUpdaterUi();
      if (window.__shToast && !document.pointerLockElement) {
        window.__shToast(updState.statusText, { type: isErr ? "err" : "ok", ms: 3200 });
      }
    }
  };

  let autoCheckScheduled = false;
  if (!window.__SH_NATIVE_CLIENT__?.dev) R.registerMod({
    id: "auto-updater",
    section: "performance",
    name: "In-App Auto-Updater",
    description: "Checks GitHub Releases for new versions, installs updates in-place & automatically cleans up old-version locks.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    onEnable() {
      if (!autoCheckScheduled && typeof window !== "undefined" && !window.__SH_VERIFY_MODE__) {
        autoCheckScheduled = true;
        setTimeout(() => {
          const m = R.getMod("auto-updater");
          if (m && m.enabled) checkForUpdates(false);
        }, 4000);
      }
    },
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:8px;";
      const st = document.createElement("div");
      st.id = "sh-upd-status";
      st.style.cssText = "font-size:11.5px;color:var(--solas-muted);font-family:'JetBrains Mono',Consolas,monospace;";
      const row = document.createElement("div");
      row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
      const chkBtn = document.createElement("button");
      chkBtn.type = "button";
      chkBtn.className = "sh-btn sh-btn-sm";
      chkBtn.textContent = "Check for Updates";
      chkBtn.onclick = () => checkForUpdates(true);
      const instBtn = document.createElement("button");
      instBtn.id = "sh-upd-install-btn";
      instBtn.type = "button";
      instBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      instBtn.textContent = "Update & Relaunch Now";
      instBtn.onclick = async () => {
        const latest = updState.latest || (await checkForUpdates(true));
        if (latest && latest.downloadUrl) triggerNativeUpdate(latest.downloadUrl, latest.version, latest.sha256);
      };
      const relBtn = document.createElement("button");
      relBtn.type = "button";
      relBtn.className = "sh-btn sh-btn-sm";
      relBtn.textContent = "Open Releases";
      relBtn.onclick = () => window.open("https://github.com/RibosOn/Solas-Shellshockers-Client/releases", "_blank", "noopener");
      row.append(chkBtn, instBtn, relBtn);
      box.append(st, row);
      container.appendChild(box);
      syncUpdaterUi();
    }
  });

  function computeAutoUiScale(vw, vh) {
    const w = Math.max(320, Number(vw) || 1536);
    const h = Math.max(240, Number(vh) || 864);
    const effW = Math.min(w, h * (16 / 9));
    const ratio = Math.min(effW / 1536, h / 864);
    const raw = Math.pow(ratio, 0.42);
    return Math.round(Math.max(0.85, Math.min(1.32, raw)) * 100) / 100;
  }

  let rootEl = null;
  let resReadoutEl = null;

  function computeGuiMetrics() {
    const vw = Math.max(
      320,
      Number(window.innerWidth) ||
        Number(document.documentElement && document.documentElement.clientWidth) ||
        Number(window.screen && window.screen.availWidth) ||
        1536
    );
    const vh = Math.max(
      240,
      Number(window.innerHeight) ||
        Number(document.documentElement && document.documentElement.clientHeight) ||
        Number(window.screen && window.screen.availHeight) ||
        864
    );
    const dpr = Number(window.devicePixelRatio) || 1;
    const scalerMod = R.getMod("ui-resolution-scaler");
    let scale = 1;
    let isAuto = false;
    if (!scalerMod || scalerMod.enabled) {
      const pct = scalerMod && scalerMod.values ? Number(scalerMod.values.uiScalePct) || 0 : 0;
      if (pct > 0) {
        scale = Math.max(0.75, Math.min(1.4, pct / 100));
      } else {
        scale = computeAutoUiScale(vw, vh);
        isAuto = true;
      }
    }
    const availW = Math.floor(vw * 0.94);
    const availH = Math.floor(vh * 0.90);
    const isUltrawide = vw / vh >= 2.0;
    const targetLocalW = isUltrawide ? 1280 : vw >= 2000 ? 1180 : 1060;
    const targetLocalH = vh >= 1120 ? 760 : 700;
    const localW = Math.max(300, Math.min(targetLocalW, Math.floor(availW / scale)));
    const localH = Math.max(240, Math.min(targetLocalH, Math.floor(availH / scale)));
    return { vw, vh, dpr, scale, isAuto, isUltrawide, localW, localH };
  }

  function applyGuiResolution() {
    const m = computeGuiMetrics();
    const docStyle = document.documentElement && document.documentElement.style;
    if (docStyle && typeof docStyle.setProperty === "function") {
      docStyle.setProperty("--solas-ui-scale", String(m.scale));
    }
    const shell = rootEl ? rootEl.querySelector("#sh-client-shell") : document.getElementById("sh-client-shell");
    if (shell) {
      shell.style.width = m.localW + "px";
      shell.style.height = m.localH + "px";
      shell.style.zoom = String(m.scale);
      if (shell.classList && typeof shell.classList.toggle === "function") {
        shell.classList.toggle("sh-compact", m.localW <= 860);
        shell.classList.toggle("sh-mini", m.localW <= 660);
        shell.classList.toggle("sh-short", m.localH <= 580);
        shell.classList.toggle("sh-wide", m.localW >= 1140);
        shell.classList.toggle("sh-ultrawide", m.isUltrawide && m.localW >= 1180);
      }
    }
    const readout = resReadoutEl && resReadoutEl.isConnected ? resReadoutEl : document.getElementById("sh-res-readout");
    if (readout) {
      readout.textContent = `Viewport: ${m.vw}x${m.vh}  |  DPR: ${m.dpr.toFixed(2).replace(/\.00$/, "")}x  |  UI Scale: ${Math.round(m.scale * 100)}% (${m.isAuto ? "Auto" : "Manual"})`;
    }
    return m;
  }

  window.SolasResolution = {
    computeAutoUiScale,
    applyGuiResolution,
    getMetrics: computeGuiMetrics
  };

  R.registerMod({
    id: "ui-resolution-scaler",
    section: "performance",
    name: "Display & Resolution Scaling",
    description: "Automatically adapts Solas GUI, overlays & game viewport to your screen resolution and DPI.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "uiScalePct", label: "GUI Scale (% — 0 = Auto Screen Fit)", type: "range", min: 0, max: 140, step: 5, def: 0 },
      { key: "autoCanvasSync", label: "Auto-Sync Game Canvas on Resize / DPI Change", type: "bool", def: true }
    ],
    onEnable() {
      applyGuiResolution();
    },
    onDisable() {
      applyGuiResolution();
    },
    onSettingChange() {
      applyGuiResolution();
    },
    renderCustomPanel(container, mod) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:8px;";
      const m = computeGuiMetrics();
      const readout = document.createElement("div");
      readout.id = "sh-res-readout";
      readout.style.cssText = "font-size:11.5px;color:var(--solas-muted);font-family:'JetBrains Mono',Consolas,monospace;";
      readout.textContent = `Viewport: ${m.vw}x${m.vh}  |  DPR: ${m.dpr.toFixed(2).replace(/\.00$/, "")}x  |  UI Scale: ${Math.round(m.scale * 100)}% (${m.isAuto ? "Auto" : "Manual"})`;
      resReadoutEl = readout;
      box.appendChild(readout);

      const row = document.createElement("div");
      row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
      const autoBtn = document.createElement("button");
      autoBtn.type = "button";
      autoBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      autoBtn.textContent = "Auto Scale";
      autoBtn.onclick = () => {
        R.setValue(mod.id, "uiScalePct", 0);
        renderContent();
        applyGuiResolution();
      };
      row.appendChild(autoBtn);

      if (window.__SH_NATIVE_CLIENT__) {
        const fitBtn = document.createElement("button");
        fitBtn.type = "button";
        fitBtn.className = "sh-btn sh-btn-sm";
        fitBtn.textContent = "Fit Window to Screen";
        fitBtn.onclick = () => {
          if (solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
            solasHost.ipc.postMessage(JSON.stringify({ cmd: "fit_screen" }));
          }
        };
        row.appendChild(fitBtn);
      }
      box.appendChild(row);
      container.appendChild(box);
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Monochrome 1.65px Stroke SVG Icon Dictionary (Zero Emojis, Self-Closing Children)
  // ---------------------------------------------------------------------------
  const svgIcon = (inner, size = 14) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

  const SOLAS_ICONS = {
    logo: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15.4 4.2A8.2 8.2 0 1 0 19.8 16.4A6.4 6.4 0 1 1 15.4 4.2Z" fill="currentColor"/><path d="M17.2 6.6L18 8.8L20.2 9.6L18 10.4L17.2 12.6L16.4 10.4L14.2 9.6L16.4 8.8L17.2 6.6Z" fill="currentColor"/></svg>`,
    hudEdit: svgIcon('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>', 13),
    combat: svgIcon('<circle cx="12" cy="12" r="7"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>'),
    world: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><ellipse cx="12" cy="12" rx="4" ry="9"/>'),
    hud_stats: svgIcon('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
    automation: svgIcon('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    fun: svgIcon('<path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z"/>'),
    shell_helper: svgIcon('<path d="M12 3c-4 0-7 5.5-7 10a7 7 0 0 0 14 0c0-4.5-3-10-7-10z"/>'),
    friends: svgIcon('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    spotify: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M7.5 9.8c3-1 6.5-.8 9.2.6"/><path d="M8.3 13c2.4-.7 5.2-.5 7.4.6"/><path d="M9.1 16c1.8-.5 3.9-.3 5.5.5"/>'),
    themes: svgIcon('<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0-1 19.95 1.8 1.8 0 0 0 1.8-1.8v-.7a1.8 1.8 0 0 1 1.8-1.8h2.2A5.2 5.2 0 0 0 22 12.4 10.4 10.4 0 0 0 12 2z"/>'),
    userscripts: svgIcon('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
    performance: svgIcon('<path d="M12 13l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>'),
    search: svgIcon('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>', 13),
    sliders: svgIcon('<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>', 13),
    trash: svgIcon('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>', 13),
    upload: svgIcon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>', 16),
    download: svgIcon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>', 13),
    close: svgIcon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 13),
    feedback: svgIcon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 12),
    pin: svgIcon('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', 12),
    edit: svgIcon('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>', 12),
    play: svgIcon('<polygon points="6 4 20 12 6 20 6 4"/>', 11),
    shield: svgIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', 12),
    reset: svgIcon('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>', 11)
  };

  // ---------------------------------------------------------------------------
  // 3. Solas Studio v1.6 — Redesigned Right-Shift GUI Overlay
  // ---------------------------------------------------------------------------
  let guiOpen = false;
  let activeSection = "combat";
  let searchQuery = "";
  let activeFilter = "all"; // "all" | "enabled" | "pinned" | "bound"
  const expandedCards = new Set();
  const editingCssIds = new Set();
  let scriptDraft = { code: "", filename: "" };
  let pillEl = null;
  let styleEl = null;
  let profileModalEl = null;
  let topTeleTimer = null;

  // Smooth zoom-safe pointer-driven range slider helper
  function updateRangeFill(rng) {
    const min = Number(rng.min);
    const max = Number(rng.max);
    const val = Number(rng.value);
    const lo = Number.isFinite(min) ? min : 0;
    const hi = Number.isFinite(max) && max > lo ? max : 100;
    const pct = Math.max(0, Math.min(100, ((val - lo) / (hi - lo)) * 100));
    rng.style.setProperty("--solas-pct", pct.toFixed(2) + "%");
  }

  function attachSmoothSlider(rng, onLive, onCommit) {
    if (!rng || rng.__solasSmoothAttached) {
      if (rng) updateRangeFill(rng);
      return;
    }
    rng.__solasSmoothAttached = true;
    rng.classList.add("sh-range");
    updateRangeFill(rng);
    let dragging = false;
    let pendingVal = null;
    let rafId = null;

    function computeFromClientX(clientX) {
      const rect = rng.getBoundingClientRect ? rng.getBoundingClientRect() : null;
      if (!rect || !rect.width) return null;
      const shell = document.getElementById("sh-client-shell");
      const z = shell && shell.style ? (parseFloat(shell.style.zoom) || 1) : 1;
      const ow = Number(rng.offsetWidth) || rect.width;
      const rectIsScaled = z === 1 || Math.abs(rect.width - ow * z) <= Math.abs(rect.width - ow);
      const effX = rectIsScaled ? clientX : clientX / z;
      const min = Number.isFinite(Number(rng.min)) ? Number(rng.min) : 0;
      const max = Number.isFinite(Number(rng.max)) ? Number(rng.max) : 100;
      const step = Number(rng.step) > 0 ? Number(rng.step) : 1;
      const ratio = Math.max(0, Math.min(1, (effX - rect.left) / rect.width));
      let next = min + ratio * (max - min);
      next = Math.round((next - min) / step) * step + min;
      next = Math.max(min, Math.min(max, next));
      const decimals = (String(step).split(".")[1] || "").length;
      return Number(next.toFixed(decimals));
    }

    function flush() {
      rafId = null;
      if (pendingVal === null) return;
      const v = pendingVal;
      pendingVal = null;
      if (onLive) onLive(v);
    }

    function schedule(v) {
      pendingVal = v;
      rng.value = String(v);
      updateRangeFill(rng);
      if (rafId === null) {
        if (typeof requestAnimationFrame === "function") rafId = requestAnimationFrame(flush);
        else flush();
      }
    }

    rng.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      e.stopPropagation();
      dragging = true;
      try { if (typeof rng.setPointerCapture === "function") rng.setPointerCapture(e.pointerId); } catch (_) {}
      const v = computeFromClientX(e.clientX);
      if (v !== null) schedule(v);
      e.preventDefault();
    });

    rng.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      e.stopPropagation();
      const v = computeFromClientX(e.clientX);
      if (v !== null) schedule(v);
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      e.stopPropagation();
      try { if (typeof rng.releasePointerCapture === "function") rng.releasePointerCapture(e.pointerId); } catch (_) {}
      const v = computeFromClientX(e.clientX);
      if (v !== null) {
        rng.value = String(v);
        updateRangeFill(rng);
        pendingVal = null;
        if (onLive) onLive(v);
        if (onCommit) onCommit(v);
      } else {
        flush();
        if (onCommit) onCommit(Number(rng.value));
      }
    };
    rng.addEventListener("pointerup", endDrag);
    rng.addEventListener("pointercancel", endDrag);

    rng.oninput = () => {
      const v = Number(rng.value);
      updateRangeFill(rng);
      if (onLive) onLive(v);
    };
    rng.onchange = () => {
      const v = Number(rng.value);
      updateRangeFill(rng);
      if (onLive) onLive(v);
      if (onCommit) onCommit(v);
    };
  }

  function enhanceAnyCustomPanelSliders(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("input").forEach((inp) => {
      if (inp.type === "range" && !inp.__solasSmoothAttached) {
        const prevInput = inp.oninput;
        const prevChange = inp.onchange;
        attachSmoothSlider(
          inp,
          () => {
            if (typeof prevInput === "function") prevInput.call(inp);
            inp.dispatchEvent(new Event("input"));
          },
          () => {
            if (typeof prevChange === "function") prevChange.call(inp);
            inp.dispatchEvent(new Event("change"));
          }
        );
      }
    });
  }

  const CSS = `
    #sh-client-root {
      position: fixed; inset: 0; z-index: 2147483640;
      display: none; align-items: center; justify-content: center;
      background: radial-gradient(circle at 50% 35%, rgba(8, 11, 18, 0.56) 0%, rgba(4, 5, 9, 0.74) 100%);
      backdrop-filter: blur(var(--solas-blur, 18px));
      color-scheme: dark;
      accent-color: var(--solas-accent, #ededf0);
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      font-size: 13px !important; line-height: 1.38 !important; letter-spacing: normal !important;
      text-transform: none !important; text-align: left !important;
      color: var(--solas-text, #ededf0);
      -webkit-font-smoothing: antialiased;
      overscroll-behavior: contain;
    }
    @keyframes solasShellIn {
      from { opacity: 0; transform: translate3d(0, 8px, 0) scale(0.982); }
      to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
    }
    @keyframes solasPulseBind {
      0%, 100% { box-shadow: 0 0 0 0 var(--solas-accent-soft, rgba(255, 255, 255, 0.18)); }
      50% { box-shadow: 0 0 0 3px var(--solas-accent-soft, rgba(255, 255, 255, 0.28)); }
    }
    #sh-client-root *, #sh-client-root :is(div, span, p, h1, h2, h3, button, input, select, textarea, label, aside, section, code, b, strong, small, em, a) {
      box-sizing: border-box !important;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      letter-spacing: normal;
      text-shadow: none !important;
      text-transform: none;
    }
    #sh-client-root :where(span, b, strong, small, em, a, code) {
      font-size: inherit !important;
      line-height: inherit !important;
    }
    #sh-client-root :is(.sh-badge, .sh-status-dot, .sh-tele-pill, .sh-group-lbl, .sh-tab-cnt, .sh-bind, .sh-kbd-hint, code, #sh-res-readout, #sh-fps-diag-out) {
      font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace !important;
    }
    #sh-client-shell {
      position: relative;
      width: min(1090px, 94vw);
      height: min(720px, 90vh);
      max-width: 96vw;
      max-height: 94vh;
      border-radius: var(--solas-radius, 11px);
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.14));
      background: var(--solas-bg, #0b0b0d);
      backdrop-filter: blur(var(--solas-blur, 18px));
      box-shadow: 0 32px 96px rgba(0, 0, 0, 0.76), 0 0 0 1px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      display: flex; flex-direction: column; overflow: hidden;
      contain: layout style;
      will-change: transform, opacity;
    }
    #sh-client-shell::before {
      content: "";
      position: absolute; top: 0; left: 0; right: 0; height: 140px;
      pointer-events: none; z-index: 0;
      background: radial-gradient(62% 110px at 22% 0%, var(--solas-accent-soft, rgba(255, 255, 255, 0.08)), transparent 78%);
    }
    @supports not (zoom: 1) {
      #sh-client-shell {
        transform: scale(var(--solas-ui-scale, 1));
        transform-origin: center center;
      }
    }
    #solas-shell-wallpaper {
      position: absolute; inset: 0; z-index: 0; pointer-events: none;
      background-size: cover; background-position: center;
      display: none;
    }
    #sh-client-shell.solas-has-wallpaper .sh-sidebar { background: rgba(9, 11, 16, 0.58); }
    #sh-client-shell.solas-has-wallpaper .sh-card { background: rgba(15, 18, 25, 0.64); }
    #sh-client-shell.solas-has-wallpaper .sh-subpanel,
    #sh-client-shell.solas-has-wallpaper .solas-preset-btn { background: rgba(12, 15, 21, 0.60); }
    .sh-topbar, .sh-main { position: relative; z-index: 1; }

    /* Top Command Bar */
    .sh-topbar {
      height: 52px; flex: none;
      display: flex; align-items: center; gap: 8px;
      padding: 0 15px;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.032) 0%, rgba(255, 255, 255, 0.008) 100%);
      border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-brand {
      display: flex; align-items: center; gap: 8px;
      color: var(--solas-text, #ededf0);
      font-size: 13px !important; font-weight: 700 !important; line-height: 1.2 !important;
      letter-spacing: 0.17em !important; text-transform: uppercase !important;
      white-space: nowrap !important;
    }
    .sh-brand-mark {
      width: 26px; height: 26px; border-radius: 7px;
      display: inline-flex; align-items: center; justify-content: center;
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.09));
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.18));
      color: var(--solas-accent, #ededf0);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    }
    #sh-client-root .sh-badge {
      font-size: 10px !important; font-weight: 600 !important; line-height: 1.2 !important; letter-spacing: 0.02em;
      padding: 2px 6px; border-radius: 5px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      color: var(--solas-muted, #9a9aa6);
      text-transform: none;
    }
    #sh-client-root .sh-status-dot {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 3px 8px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      font-size: 10px !important; line-height: 1.2 !important; color: var(--solas-muted, #9a9aa6);
      white-space: nowrap;
    }
    .sh-status-dot::before {
      content: ""; width: 6px; height: 6px; border-radius: 50%;
      background: #34d399;
      box-shadow: 0 0 8px rgba(52, 211, 153, 0.7);
    }
    .sh-tele-strip {
      display: inline-flex; align-items: center; gap: 5px;
      margin-left: 2px; flex: none;
    }
    #sh-client-root .sh-tele-pill {
      display: inline-flex; align-items: center; gap: 4px;
      height: 24px; padding: 0 7px; border-radius: 6px;
      background: rgba(0, 0, 0, 0.26);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.07));
      font-size: 10.5px !important; line-height: 1 !important; color: var(--solas-muted, #9a9aa6);
      white-space: nowrap;
    }
    #sh-client-root .sh-tele-pill b {
      color: var(--solas-accent, #ededf0);
      font-weight: 700 !important;
      font-size: 10.5px !important;
    }
    .sh-search-wrap {
      position: relative; flex: 1 1 155px; min-width: 140px; max-width: 235px; margin-left: auto;
      display: flex; align-items: center;
    }
    .sh-search-wrap > svg {
      position: absolute; left: 9px; color: var(--solas-dim, #5e5e69); pointer-events: none;
    }
    .sh-search {
      width: 100%; height: 29px !important;
      background: rgba(0, 0, 0, 0.34);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.09));
      border-radius: calc(var(--solas-radius, 10px) * 0.65); padding: 0 30px 0 28px !important;
      color: var(--solas-text, #ededf0); font-size: 12px !important; line-height: 1.2 !important; outline: none;
      transition: border-color 0.14s ease, background 0.14s ease, box-shadow 0.14s ease;
    }
    .sh-search::placeholder { color: var(--solas-dim, #5e5e69); }
    .sh-search:focus {
      background: rgba(0, 0, 0, 0.5);
      border-color: var(--solas-accent, rgba(255, 255, 255, 0.35));
      box-shadow: 0 0 0 2px var(--solas-accent-soft, rgba(255, 255, 255, 0.1));
    }
    #sh-client-root .sh-kbd-hint {
      position: absolute; right: 7px;
      padding: 1px 5px; border-radius: 4px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.09));
      color: var(--solas-dim, #5e5e69);
      font-size: 9.5px !important; line-height: 1.2 !important; pointer-events: none;
    }
    .sh-search:focus + .sh-kbd-hint { display: none; }

    /* Main Split Layout & Modern Scrollbars */
    .sh-main { flex: 1; display: flex; min-height: 0; }
    .sh-sidebar, .sh-content {
      --solas-sb-thumb: rgba(255, 255, 255, 0.2);
      --solas-sb-track: transparent;
      scrollbar-width: thin;
      scrollbar-color: var(--solas-sb-thumb) var(--solas-sb-track);
    }
    @supports not (scrollbar-color: auto) {
      .sh-sidebar, .sh-content { scrollbar-width: auto; }
      .sh-content::-webkit-scrollbar, .sh-sidebar::-webkit-scrollbar { width: 6px; height: 6px; }
      .sh-content::-webkit-scrollbar-thumb, .sh-sidebar::-webkit-scrollbar-thumb { background: var(--solas-sb-thumb); border-radius: 999px; }
      .sh-content::-webkit-scrollbar-track, .sh-sidebar::-webkit-scrollbar-track { background: var(--solas-sb-track); }
    }

    /* Sidebar Navigation */
    .sh-sidebar {
      width: 202px; flex: none; padding: 10px 9px;
      border-right: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      background: var(--solas-sidebar, #0e0e11);
      display: flex; flex-direction: column; gap: 2px; overflow-y: auto;
    }
    .sh-group-lbl {
      padding: 10px 10px 4px !important; margin: 0 !important;
      font-size: 9.5px !important; font-weight: 700 !important; line-height: 1.2 !important;
      letter-spacing: 0.11em !important;
      color: var(--solas-dim, #5e5e69); text-transform: uppercase !important;
    }
    .sh-group-lbl:first-child { padding-top: 2px !important; }
    .sh-tab {
      position: relative; display: flex !important; align-items: center !important; gap: 9px !important;
      height: 33px !important; min-height: 33px !important; padding: 0 10px !important; margin: 0 !important;
      border-radius: calc(var(--solas-radius, 10px) * 0.65) !important; border: 1px solid transparent !important;
      background: transparent; color: var(--solas-muted, #9a9aa6);
      font-size: 12.5px !important; font-weight: 500 !important; line-height: 1.2 !important;
      cursor: pointer; text-align: left !important; white-space: nowrap !important;
      width: 100% !important; min-width: 0 !important; box-shadow: none !important;
      transition: background 0.13s ease, color 0.13s ease, border-color 0.13s ease;
    }
    .sh-tab > span {
      font-size: 12.5px !important; line-height: 1.2 !important;
      white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important;
    }
    .sh-tab:hover { background: rgba(255, 255, 255, 0.042); color: var(--solas-text, #ededf0); }
    .sh-tab:focus-visible { outline: 2px solid var(--solas-accent, #ededf0); outline-offset: -2px; }
    .sh-tab.active {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.09));
      border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.16)) !important;
      color: var(--solas-text, #ededf0); font-weight: 600 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22) !important;
    }
    .sh-tab.active::before {
      content: ""; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2.5px;
      border-radius: 3px; background: var(--solas-accent, #ededf0);
      box-shadow: 0 0 8px var(--solas-accent, #ededf0);
    }
    .sh-tab.active svg { color: var(--solas-accent, #ededf0); }
    #sh-client-root .sh-tab-cnt {
      margin-left: auto !important; flex: none !important;
      padding: 1px 6px !important; border-radius: 999px !important;
      background: rgba(255, 255, 255, 0.04);
      font-size: 10px !important; line-height: 1.25 !important; color: var(--solas-dim, #5e5e69);
    }
    .sh-tab.active .sh-tab-cnt {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.14));
      color: var(--solas-accent, #ededf0);
      font-weight: 600 !important;
    }
    .sh-sidebar-foot {
      margin-top: auto; padding: 10px 6px 2px;
      border-top: 1px solid var(--solas-border, rgba(255, 255, 255, 0.07));
      display: flex; flex-direction: column; gap: 6px;
    }
    .sh-sidebar-meta {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
      font-size: 11px !important; line-height: 1.3 !important; color: var(--solas-muted, #9a9aa6); padding: 0 4px;
      white-space: nowrap;
    }
    .sh-sidebar-meta strong {
      overflow: hidden; text-overflow: ellipsis; max-width: 112px;
      font-size: 11px !important;
    }

    /* Content Area, Header & Filter Chips */
    .sh-content {
      flex: 1; padding: 16px 20px 20px; overflow-y: auto;
      display: flex; flex-direction: column; gap: 12px;
      overscroll-behavior: contain;
    }
    .sh-sec-head {
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      padding-bottom: 11px;
      border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-sec-titles { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .sh-sec-head h2 { margin: 0 !important; padding: 0 !important; font-size: 16px !important; font-weight: 700 !important; line-height: 1.25 !important; letter-spacing: -0.015em !important; color: var(--solas-text, #ededf0); text-transform: none !important; }
    .sh-sec-head span { font-size: 11.5px !important; line-height: 1.35 !important; color: var(--solas-muted, #9a9aa6); }
    .sh-filter-bar {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 3px; border-radius: calc(var(--solas-radius, 10px) * 0.7);
      background: rgba(0, 0, 0, 0.28);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-chip {
      height: 23px !important; padding: 0 9px !important; border-radius: calc(var(--solas-radius, 10px) * 0.5);
      border: 1px solid transparent; background: transparent;
      color: var(--solas-muted, #9a9aa6); font-size: 11px !important; font-weight: 500 !important; line-height: 1 !important;
      cursor: pointer; transition: background 0.12s, color 0.12s;
    }
    .sh-chip:hover { color: var(--solas-text, #ededf0); background: rgba(255, 255, 255, 0.04); }
    .sh-chip.active {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.12));
      border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.2));
      color: var(--solas-text, #ededf0); font-weight: 600;
    }

    /* Solas 3-Column Mod Grid & Elevated Tiles */
    .sh-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(236px, 1fr));
      gap: 11px; align-content: start;
    }
    .sh-card {
      position: relative;
      display: flex; flex-direction: column; gap: 10px;
      min-width: 0 !important;
      border-radius: max(0px, calc(var(--solas-radius, 12px) - 1px));
      border: 1px solid var(--solas-border, rgba(148, 163, 184, 0.14));
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(0, 0, 0, 0.08) 100%), var(--solas-surface, rgba(20, 27, 42, 0.78));
      padding: 13px 14px;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.05);
      transition: border-color 140ms ease, background 140ms ease, box-shadow 140ms ease, transform 140ms ease;
      content-visibility: auto;
      contain-intrinsic-size: auto 240px auto 156px;
    }
    @supports not (content-visibility: auto) {
      .sh-card { contain: layout style paint; }
    }
    @media (prefers-reduced-motion: no-preference) {
      #sh-client-shell { animation: solasShellIn 165ms cubic-bezier(0.16, 1, 0.3, 1); }
      .sh-card:not(.span-2):hover { transform: translateY(-1.5px); }
    }
    @media (prefers-reduced-motion: reduce) {
      #sh-client-shell { animation: none; }
      .sh-card:hover { transform: none; }
    }
    .sh-card:hover {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.055) 0%, rgba(0, 0, 0, 0.06) 100%), var(--solas-surface-hover, rgba(28, 38, 58, 0.88));
      border-color: var(--solas-border-hi, rgba(56, 189, 248, 0.38));
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }
    .sh-card.on {
      background: linear-gradient(180deg, var(--solas-accent-soft, rgba(56, 189, 248, 0.14)) 0%, rgba(0, 0, 0, 0.08) 70%), var(--solas-surface-on, rgba(18, 34, 52, 0.88));
      border-color: var(--solas-border-hi, rgba(56, 189, 248, 0.44));
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.09);
    }
    .sh-card.pinned {
      border-color: var(--solas-border-hi, rgba(56, 189, 248, 0.48));
    }
    .sh-tile-top {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
    }
    .sh-tile-emblem {
      width: 34px; height: 34px; border-radius: 9px; flex: none;
      display: inline-flex; align-items: center; justify-content: center;
      background: rgba(0, 0, 0, 0.32);
      border: 1px solid var(--solas-border, rgba(148, 163, 184, 0.16));
      color: var(--solas-muted, #94a3b8);
      transition: background 140ms ease, color 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
    }
    .sh-card.on .sh-tile-emblem {
      background: var(--solas-accent-soft, rgba(56, 189, 248, 0.18));
      border-color: var(--solas-accent, #38bdf8);
      color: var(--solas-accent, #38bdf8);
      box-shadow: 0 0 16px var(--solas-accent-soft, rgba(56, 189, 248, 0.25));
    }
    .sh-tile-tools {
      display: inline-flex; align-items: center; gap: 4px;
    }
    .sh-tile-body {
      flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px;
    }
    .sh-card:not(.span-2) .sh-card-desc {
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
      line-clamp: 2; overflow: clip;
    }
    .sh-tile-actions {
      display: flex !important; align-items: center !important; gap: 7px !important;
      width: 100% !important; min-width: 0 !important;
      margin-top: auto; padding-top: 2px;
    }
    #sh-client-root .sh-tile-toggle {
      position: relative; flex: 1 1 0 !important; min-width: 0 !important;
      width: auto !important; height: 30px !important; padding: 0 10px !important; margin: 0 !important;
      border-radius: 7px !important;
      border: 1px solid rgba(248, 113, 113, 0.30) !important;
      background: rgba(127, 29, 29, 0.24) !important;
      color: #fca5a5 !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10.5px !important; font-weight: 800 !important; line-height: 1 !important;
      letter-spacing: 0.10em !important; text-transform: uppercase !important;
      display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 6px !important;
      white-space: nowrap !important; overflow: hidden !important;
      cursor: pointer; user-select: none;
      transition: background 140ms ease, border-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
    }
    #sh-client-root .sh-tile-toggle:hover {
      background: rgba(153, 27, 27, 0.36) !important;
      border-color: rgba(248, 113, 113, 0.50) !important;
    }
    #sh-client-root .sh-tile-toggle input {
      position: absolute; opacity: 0; width: 0; height: 0; pointer-events: none;
    }
    #sh-client-root .sh-tile-toggle:has(input:focus-visible) {
      outline: 2px solid var(--solas-accent, #38bdf8); outline-offset: 2px;
    }
    #sh-client-root .sh-tile-toggle.is-on {
      background: rgba(16, 185, 129, 0.20) !important;
      border-color: rgba(52, 211, 153, 0.52) !important;
      color: #6ee7b7 !important;
      box-shadow: 0 0 14px rgba(16, 185, 129, 0.16);
    }
    #sh-client-root .sh-tile-toggle.is-on:hover {
      background: rgba(16, 185, 129, 0.30) !important;
      border-color: rgba(52, 211, 153, 0.72) !important;
    }
    #sh-client-root .sh-tile-opt-btn {
      width: auto !important; min-width: 0 !important; height: 30px !important;
      padding: 0 10px !important; margin: 0 !important; border-radius: 7px !important;
      border: 1px solid var(--solas-border, rgba(148, 163, 184, 0.20)) !important;
      background: rgba(255, 255, 255, 0.05) !important;
      color: var(--solas-muted, #94a3b8) !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10px !important; font-weight: 700 !important; line-height: 1 !important;
      letter-spacing: 0.06em !important; text-transform: uppercase !important;
      display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 5px !important;
      white-space: nowrap !important; overflow: hidden !important;
      cursor: pointer; flex: none !important;
      transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
    }
    #sh-client-root .sh-tile-opt-btn:hover, #sh-client-root .sh-tile-opt-btn.open {
      background: var(--solas-accent-soft, rgba(56, 189, 248, 0.16)) !important;
      border-color: var(--solas-border-hi, rgba(56, 189, 248, 0.44)) !important;
      color: var(--solas-accent, #38bdf8) !important;
    }

    /* Brand-Consistent Range Sliders, Checkboxes & Form Inputs */
    #sh-client-root input[type="range"] {
      -webkit-appearance: none !important; appearance: none !important;
      width: 152px; height: 22px; margin: 0; padding: 0;
      background: transparent !important; border: none !important; outline: none !important;
      cursor: pointer !important; touch-action: none !important; user-select: none !important;
      --solas-pct: 50%;
    }
    #sh-client-root input[type="range"]:focus-visible {
      outline: 2px solid var(--solas-accent, #ededf0) !important;
      outline-offset: 3px !important;
      border-radius: 6px;
    }
    #sh-client-root input[type="range"]::-webkit-slider-runnable-track {
      height: 6px; border-radius: 999px;
      background: linear-gradient(to right, var(--solas-accent, #f59e0b) var(--solas-pct), rgba(255, 255, 255, 0.16) var(--solas-pct));
    }
    #sh-client-root input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none !important; appearance: none !important;
      width: 15px; height: 15px; margin-top: -4.5px; border-radius: 50%;
      background: #ffffff; border: 2.5px solid var(--solas-accent, #f59e0b);
      box-shadow: 0 2px 7px rgba(0, 0, 0, 0.6);
      transition: transform 100ms ease, box-shadow 100ms ease;
    }
    #sh-client-root input[type="range"]:hover::-webkit-slider-thumb,
    #sh-client-root input[type="range"]:active::-webkit-slider-thumb {
      transform: scale(1.18);
      box-shadow: 0 0 0 4px var(--solas-accent-soft, rgba(255, 255, 255, 0.16)), 0 2px 8px rgba(0, 0, 0, 0.7);
    }
    #sh-client-root input[type="range"]::-moz-range-track {
      height: 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.16);
    }
    #sh-client-root input[type="range"]::-moz-range-progress {
      height: 6px; border-radius: 999px; background: var(--solas-accent, #f59e0b);
    }
    #sh-client-root input[type="range"]::-moz-range-thumb {
      width: 15px; height: 15px; border-radius: 50%;
      background: #ffffff; border: 2.5px solid var(--solas-accent, #f59e0b);
      box-shadow: 0 2px 7px rgba(0, 0, 0, 0.6);
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp) {
      -webkit-appearance: none !important; appearance: none !important;
      width: 17px; height: 17px; margin: 0; border-radius: 5px;
      border: 1.5px solid var(--solas-border-hi, rgba(255, 255, 255, 0.24));
      background: rgba(0, 0, 0, 0.35); cursor: pointer;
      display: inline-grid; place-content: center; flex: none;
      transition: background 0.13s ease, border-color 0.13s ease;
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp)::before {
      content: ""; width: 9px; height: 5px;
      border-left: 2px solid var(--solas-accent-ink, #09090b);
      border-bottom: 2px solid var(--solas-accent-ink, #09090b);
      transform: rotate(-45deg) scale(0);
      transition: transform 0.12s cubic-bezier(0.16, 1, 0.3, 1);
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp):checked {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp):checked::before {
      transform: rotate(-45deg) scale(1);
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp):focus-visible {
      outline: 2px solid var(--solas-accent, #ededf0); outline-offset: 2px;
    }
    #sh-client-root input[type="color"] {
      -webkit-appearance: none !important; appearance: none !important;
      width: 34px; height: 24px; padding: 2px; border-radius: 6px;
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.2));
      background: rgba(0, 0, 0, 0.35); cursor: pointer;
    }
    #sh-client-root input[type="color"]::-webkit-color-swatch-wrapper { padding: 0; }
    #sh-client-root input[type="color"]::-webkit-color-swatch { border: none; border-radius: 4px; }

    /* Alerts & Verdicts */
    .sh-anticheat-alert {
      border-radius: calc(var(--solas-radius, 10px) * 0.85);
      border: 1px solid rgba(248, 113, 113, 0.6);
      border-left: 3px solid #f87171;
      background: rgba(127, 29, 29, 0.24);
      color: #fecaca;
      padding: 11px 13px;
      font-size: 12px; line-height: 1.45;
    }
    .sh-anticheat-alert b { color: #fca5a5; }
    .sh-anticheat-ok {
      border-radius: calc(var(--solas-radius, 10px) * 0.85);
      border: 1px solid rgba(52, 211, 153, 0.45);
      border-left: 3px solid #34d399;
      background: rgba(6, 78, 59, 0.22);
      color: #d1fae5;
      padding: 10px 13px;
      font-size: 12px; line-height: 1.45;
    }

    /* Userscript source and permission review */
    .sh-us-editor, .sh-us-item { overflow-wrap: anywhere; content-visibility: visible; }
    .sh-us-row, .sh-us-tools, .sh-us-heading {
      display: flex; flex-wrap: wrap; align-items: center; gap: 7px;
    }
    .sh-us-row { justify-content: space-between; }
    .sh-us-row > .sh-card-info { flex: 1 1 200px; }
    .sh-us-heading { grid-column: 1 / -1; margin: 6px 1px 0; }
    .sh-us-tools[hidden], #sh-gm-review[hidden], #sh-gm-file { display: none !important; }
    .sh-us-editor .sh-card-desc { margin-top: 0 !important; }
    .sh-us-editor button:disabled, .sh-us-item button:disabled { opacity: 0.42; cursor: default; }
    .sh-us-editor.sh-us-drop { border-color: var(--solas-accent); }
    #sh-client-root #sh-gm-code {
      box-sizing: border-box !important; width: 100% !important; height: 138px; min-height: 94px; max-height: 52vh;
      padding: 10px 12px; resize: vertical; tab-size: 2; white-space: pre; overflow: auto;
      font: 12px/1.52 "JetBrains Mono", Consolas, monospace !important; text-align: left !important;
    }
    #sh-gm-source { max-width: 100%; overflow-wrap: anywhere; }
    #sh-gm-review { font-size: 12px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere; }
    .sh-us-review {
      padding: 10px 12px; border-radius: 8px; border: 1px solid var(--solas-border);
      background: rgba(0,0,0,0.22); color: var(--solas-text);
    }
    .sh-us-scope { color: var(--solas-accent); font-weight: 600; margin: 5px 0 2px; }
    .sh-us-caution { color: #ffce72; margin-top: 5px; }
    #sh-client-root .sh-us-status[data-state="Running"] { color: #67e8bb; border-color: rgba(52,211,153,0.35); }
    #sh-client-root .sh-us-status[data-state="Error"], #sh-client-root .sh-us-status[data-state="Unsupported"],
    .sh-us-error { color: #fca5a5; font-size: 12px; overflow-wrap: anywhere; }
    .sh-us-item .sh-switch:focus-within { outline: 2px solid var(--solas-accent); border-radius: 12px; }
    .sh-us-item .sh-us-tools .sh-btn { max-width: 100%; overflow: hidden; text-overflow: ellipsis; }

    /* Card Controls */
    .sh-card.span-2 { grid-column: 1 / -1; }
    .sh-card-row { display: flex; align-items: center; gap: 7px; }
    .sh-card-info { flex: 1; min-width: 0; }
    .sh-card-title { font-size: 13px !important; font-weight: 600 !important; line-height: 1.3 !important; color: var(--solas-text, #ededf0); letter-spacing: -0.01em !important; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .sh-card-desc { font-size: 11.2px !important; line-height: 1.4 !important; color: var(--solas-muted, #9a9aa6); margin-top: 2px !important; }
    .sh-bind {
      height: 23px !important; min-width: 34px; padding: 0 7px !important; border-radius: 5px;
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      background: rgba(0, 0, 0, 0.26);
      color: var(--solas-muted, #9a9aa6);
      font-size: 10px !important; font-weight: 600 !important; line-height: 1 !important; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
      transition: border-color 0.12s, color 0.12s, background 0.12s;
    }
    .sh-bind:hover { border-color: var(--solas-border-hi); color: var(--solas-text); background: rgba(255, 255, 255, 0.05); }
    .sh-bind.bound { color: var(--solas-accent, #ededf0); border-color: var(--solas-border-hi); }
    .sh-bind.recording { border-color: var(--solas-accent); color: var(--solas-accent); animation: solasPulseBind 1s infinite; }
    .sh-gear:not(.sh-tile-opt-btn), .sh-pin {
      width: 25px !important; height: 25px !important; padding: 0 !important; border-radius: 6px;
      border: 1px solid transparent; background: transparent;
      color: var(--solas-dim, #5e5e69); cursor: pointer; flex: none;
      display: inline-flex; align-items: center; justify-content: center;
      transition: background 0.12s, color 0.12s, border-color 0.12s;
    }
    .sh-gear:not(.sh-tile-opt-btn) { color: var(--solas-muted, #9a9aa6); }
    .sh-gear:not(.sh-tile-opt-btn):hover, .sh-pin:hover { background: rgba(255, 255, 255, 0.065); color: var(--solas-text, #ededf0); border-color: var(--solas-border); }
    .sh-gear:not(.sh-tile-opt-btn).open, .sh-pin.active {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.12));
      color: var(--solas-accent, #ededf0);
      border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.2));
    }
    .sh-pin.active svg { fill: currentColor; }

    /* Accessible Switch */
    .sh-switch { position: relative; width: 34px; height: 19px; flex: none; }
    .sh-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
    .sh-slider {
      position: absolute; inset: 0; border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.12));
      cursor: pointer; transition: background 0.16s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.16s;
    }
    .sh-slider::before {
      content: ""; position: absolute; width: 13px; height: 13px; left: 2px; top: 2px;
      border-radius: 50%; background: var(--solas-muted, #9a9aa6);
      transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), background 0.16s;
    }
    .sh-switch input:focus-visible + .sh-slider {
      outline: 2px solid var(--solas-accent, #ededf0);
      outline-offset: 2px;
    }
    .sh-switch input:checked + .sh-slider {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
    }
    .sh-switch input:checked + .sh-slider::before {
      transform: translateX(15px);
      background: var(--solas-accent-ink, #09090b);
    }

    /* Drawers, Inputs, Buttons & Subpanels */
    .sh-drawer {
      margin-top: 11px; padding-top: 11px;
      border-top: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      display: flex; flex-direction: column; gap: 8px;
    }
    .sh-drawer-foot {
      display: flex; align-items: center; justify-content: flex-end; gap: 6px;
      padding-top: 4px;
    }
    .sh-setting-row {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      font-size: 12px !important; line-height: 1.35 !important; color: var(--solas-muted, #9a9aa6);
      padding: 2px 0;
    }
    #sh-client-root .sh-val-pill {
      min-width: 42px; padding: 2px 6px; border-radius: 5px;
      background: rgba(0, 0, 0, 0.32);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      text-align: center; font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10.5px !important; font-weight: 600 !important; line-height: 1.2 !important; color: var(--solas-accent, #ededf0);
    }
    .sh-input {
      background: rgba(0, 0, 0, 0.36);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.11));
      border-radius: calc(var(--solas-radius, 10px) * 0.6); padding: 5px 9px;
      color: var(--solas-text, #ededf0); font-size: 12px !important; line-height: 1.3 !important; outline: none;
      transition: border-color 0.13s ease, box-shadow 0.13s ease;
    }
    .sh-input:focus {
      border-color: var(--solas-accent, rgba(255, 255, 255, 0.32));
      box-shadow: 0 0 0 2px var(--solas-accent-soft, rgba(255, 255, 255, 0.1));
    }
    .sh-btn {
      height: 28px !important; padding: 0 11px !important; border-radius: calc(var(--solas-radius, 10px) * 0.6);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.11));
      background: rgba(255, 255, 255, 0.045);
      color: var(--solas-text, #ededf0);
      font-size: 11.5px !important; font-weight: 500 !important; line-height: 1 !important; cursor: pointer; white-space: nowrap;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      transition: background 0.12s, border-color 0.12s, transform 0.08s;
    }
    .sh-btn:hover { background: rgba(255, 255, 255, 0.095); border-color: var(--solas-border-hi); }
    .sh-btn:active { transform: translateY(0.5px); }
    .sh-btn:focus-visible { outline: 2px solid var(--solas-accent, #ededf0); outline-offset: 2px; }
    .sh-btn-sm { height: 26px !important; padding: 0 9px !important; font-size: 11px !important; }
    .sh-btn-xs { height: 23px !important; padding: 0 7px !important; font-size: 10.5px !important; }
    .sh-btn-gold {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
      color: var(--solas-accent-ink, #09090b);
      font-weight: 600;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    }
    .sh-btn-gold:hover { filter: brightness(0.93); background: var(--solas-accent, #ededf0); }
    .sh-subpanel {
      background: rgba(0, 0, 0, 0.26);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 2px)); padding: 11px;
    }

    /* Theme Studio Cards */
    .solas-preset-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .solas-preset-btn {
      display: flex; align-items: center; gap: 10px; padding: 9px 11px;
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 2px)); border: 1px solid var(--solas-border);
      background: var(--solas-surface); color: var(--solas-text);
      font-size: 12px; font-weight: 500; cursor: pointer; text-align: left;
      transition: border-color 0.12s, background 0.12s, transform 0.1s;
    }
    .solas-preset-btn:hover { background: var(--solas-surface-hover); border-color: rgba(255, 255, 255, 0.16); }
    .solas-preset-btn.active {
      border-color: var(--solas-accent);
      background: var(--solas-accent-soft);
      box-shadow: inset 0 0 0 1px var(--solas-accent);
    }
    .solas-swatch { width: 20px; height: 20px; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.22); flex: none; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35); }
    .solas-dropzone {
      border: 1.5px dashed var(--solas-border-hi, rgba(255, 255, 255, 0.22));
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 2px)); padding: 18px; text-align: center; cursor: pointer;
      background: rgba(255, 255, 255, 0.018); color: var(--solas-muted);
      font-size: 12px; display: flex; flex-direction: column; align-items: center; gap: 6px;
      transition: border-color 0.14s, background 0.14s;
    }
    .solas-dropzone:hover, .solas-dropzone.drag {
      border-color: var(--solas-accent); background: var(--solas-accent-soft); color: var(--solas-text);
    }

    /* Corner Dock & Modals */
    #sh-corner-dock {
      position: fixed; bottom: 12px; right: 12px; z-index: 2147483000;
      display: flex; align-items: center; gap: 6px;
    }
    #sh-feedback-btn, #sh-hint-pill {
      height: 28px !important; padding: 0 11px !important; border-radius: 999px !important;
      background: var(--solas-bg, rgba(10, 11, 15, 0.9)) !important;
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.16)) !important;
      color: var(--solas-muted, #9a9aa6) !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10.5px !important; font-weight: 600 !important; letter-spacing: 0.05em !important;
      line-height: 1 !important; text-transform: uppercase !important;
      display: inline-flex !important; align-items: center !important; gap: 6px !important;
      cursor: pointer; backdrop-filter: blur(var(--solas-blur, 12px));
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.44);
      transition: color 0.14s, border-color 0.14s, transform 0.1s;
    }
    #sh-feedback-btn:hover, #sh-hint-pill:hover {
      color: var(--solas-text, #ededf0) !important;
      border-color: var(--solas-accent, #ededf0) !important;
      transform: translateY(-1px);
    }
    #sh-hint-pill b { color: var(--solas-accent, #ededf0); font-weight: 700 !important; }
    #sh-feedback-btn span, #sh-hint-pill span, #sh-hint-pill b { font-size: inherit !important; line-height: inherit !important; }
    #sh-feedback-modal, #sh-profile-modal {
      position: fixed; inset: 0; z-index: 2147483645;
      display: none; align-items: center; justify-content: center; padding: 16px;
      background: rgba(4, 5, 9, 0.68); backdrop-filter: blur(var(--solas-blur, 12px));
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      overscroll-behavior: contain;
    }
    #sh-feedback-modal *, #sh-feedback-modal :is(div, span, h3, label, input, select, textarea, button),
    #sh-profile-modal *, #sh-profile-modal :is(div, span, h3, label, input, select, textarea, button) {
      box-sizing: border-box !important;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      letter-spacing: normal; text-shadow: none !important; text-transform: none;
    }
    .sh-fb-panel {
      width: min(460px, 94vw);
      background: var(--solas-bg, #0b0b0d);
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.18));
      border-radius: var(--solas-radius, 11px);
      box-shadow: 0 28px 72px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      color: var(--solas-text, #ededf0);
      padding: 18px; display: flex; flex-direction: column; gap: 11px;
    }
    .sh-fb-head {
      display: flex; align-items: center; justify-content: space-between;
      padding-bottom: 10px; border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-fb-head h3 { margin: 0 !important; font-size: 14.5px !important; font-weight: 600 !important; color: var(--solas-text, #ededf0); }
    .sh-fb-lbl { font-size: 11.5px !important; font-weight: 500 !important; color: var(--solas-muted, #9a9aa6); margin-bottom: 4px; display: block; }
    .sh-fb-status { font-size: 11.5px !important; min-height: 16px; color: var(--solas-muted, #9a9aa6); }
    .sh-fb-status.err { color: #f87171 !important; }
    .sh-fb-status.ok { color: #4ade80 !important; }
    .solas-color-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-bottom: 10px; }
    .solas-slider-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }

    /* Responsive Breakpoints */
    #sh-client-shell.sh-wide .sh-sidebar { width: 214px; }
    #sh-client-shell.sh-wide .sh-content { padding: 18px 22px; }
    #sh-client-shell.sh-ultrawide .sh-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }

    #sh-client-shell.sh-compact .sh-grid { grid-template-columns: 1fr; }
    #sh-client-shell.sh-compact .sh-sidebar { width: 156px; padding: 8px 6px; }
    #sh-client-shell.sh-compact .solas-preset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    #sh-client-shell.sh-compact .sh-search-wrap { max-width: 185px; }
    #sh-client-shell.sh-compact .sh-tele-strip { display: none; }

    #sh-client-shell.sh-mini .sh-topbar { height: 42px; padding: 0 10px; gap: 6px; }
    #sh-client-shell.sh-mini .sh-status-dot,
    #sh-client-shell.sh-mini .sh-tele-strip,
    #sh-client-shell.sh-mini .sh-sec-head span { display: none; }
    #sh-client-shell.sh-mini .sh-sidebar { width: 122px; }
    #sh-client-shell.sh-mini .sh-tab { font-size: 11.5px; padding: 0 7px; gap: 6px; }
    #sh-client-shell.sh-mini .sh-tab-cnt { display: none; }
    #sh-client-shell.sh-mini .sh-content { padding: 10px 12px; }
    #sh-client-shell.sh-mini .solas-preset-grid { grid-template-columns: 1fr; }

    #sh-client-shell.sh-short .sh-topbar { height: 42px; }
    #sh-client-shell.sh-short .sh-tab { height: 28px !important; min-height: 28px !important; }
    #sh-client-shell.sh-short .sh-content { padding: 10px 14px; gap: 8px; }

    @media (max-width: 920px) {
      #sh-client-shell .sh-tele-strip { display: none; }
    }
    @media (max-width: 860px) {
      #sh-client-shell .sh-grid { grid-template-columns: 1fr; }
      #sh-client-shell .sh-sidebar { width: 156px; padding: 8px 6px; }
      #sh-client-shell .solas-preset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      #sh-client-shell .sh-search-wrap { max-width: 185px; }
    }
    @media (max-width: 640px) {
      #sh-client-shell .sh-topbar { height: 42px; padding: 0 10px; gap: 6px; }
      #sh-client-shell .sh-status-dot,
      #sh-client-shell .sh-sec-head span { display: none; }
      #sh-client-shell .sh-sidebar { width: 122px; }
      #sh-client-shell .sh-tab { font-size: 11.5px; padding: 0 7px; gap: 6px; }
      #sh-client-shell .sh-tab-cnt { display: none; }
      #sh-client-shell .sh-content { padding: 10px 12px; }
      #sh-client-shell .solas-preset-grid { grid-template-columns: 1fr; }
    }
    @media (max-height: 600px) {
      #sh-client-shell { height: 94vh; }
      #sh-client-shell .sh-topbar { height: 42px; }
      #sh-client-shell .sh-tab { height: 28px !important; min-height: 28px !important; }
      #sh-client-shell .sh-content { padding: 10px 14px; gap: 8px; }
    }
  `;

  function ensureGuiStyles() {
    if (styleEl && styleEl.isConnected) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    styleEl = document.createElement("style");
    styleEl.id = "sh-client-gui-css";
    styleEl.textContent = CSS;
    p.appendChild(styleEl);
  }

  function updateTopTelemetryStrip() {
    if (!rootEl || !guiOpen) return;
    const strip = rootEl.querySelector("#sh-top-tele");
    if (!strip) return;
    const now = Date.now();
    const fpsRaw = sampleLiveFps(now);
    const { inGame } = detectActiveMatchAndMap();
    const pingRaw = sampleLivePing(inGame);
    const hzRaw = window.__shEffectiveMonitorHz ? window.__shEffectiveMonitorHz() : 0;
    const activeCount = R.getMods().filter((m) => m.enabled && m.kind !== "action").length;
    const fpsTxt = fpsRaw > 0 ? Math.round(fpsRaw) : "--";
    const pingTxt = pingRaw > 0 ? Math.round(pingRaw) + "ms" : "--";
    const hzTxt = hzRaw >= 30 ? hzRaw + "Hz" : "VSync";
    strip.innerHTML = `
      <span class="sh-tele-pill">FPS <b>${fpsTxt}</b></span>
      <span class="sh-tele-pill">PING <b>${pingTxt}</b></span>
      <span class="sh-tele-pill">DISP <b>${hzTxt}</b></span>
      <span class="sh-tele-pill">ON <b>${activeCount}</b></span>
    `;
  }

  function modMatchesFilter(mod) {
    if (activeFilter === "enabled") return !!mod.enabled && mod.kind !== "action";
    if (activeFilter === "pinned") return !!(R.isPinned && R.isPinned(mod.id));
    if (activeFilter === "bound") return !!mod.bind;
    return true;
  }

  function sortModsWithPinnedFirst(list) {
    if (!R.isPinned) return list;
    return list.slice().sort((a, b) => {
      const pa = R.isPinned(a.id) ? 1 : 0;
      const pb = R.isPinned(b.id) ? 1 : 0;
      return pb - pa;
    });
  }

  function renderModCard(mod) {
    const card = document.createElement("div");
    const hasDrawer = (Array.isArray(mod.settings) && mod.settings.length > 0) || typeof mod.renderCustomPanel === "function";
    const autoExpand = (mod.section === "shell_helper" && !searchQuery) || (mod.section === "friends" && !searchQuery) || (mod.section === "spotify" && !searchQuery && mod.id === "spotify-player") || (mod.section === "fun" && mod.id === "troll-redeemer");
    const isExpanded = expandedCards.has(mod.id) || autoExpand;
    const spanFull = isExpanded || mod.section === "shell_helper" || mod.section === "friends" || mod.section === "spotify" || mod.id === "troll-redeemer";
    const pinned = !!(R.isPinned && R.isPinned(mod.id));

    card.className = "sh-card" + (mod.enabled ? " on" : "") + (spanFull ? " span-2" : "") + (pinned ? " pinned" : "");
    card.setAttribute("data-mod-id", mod.id);

    const emblem = document.createElement("div");
    emblem.className = "sh-tile-emblem";
    emblem.innerHTML = SOLAS_ICONS[mod.section] || SOLAS_ICONS.logo;

    const pinBtn = typeof R.togglePin === "function" ? document.createElement("button") : null;
    if (pinBtn) {
      pinBtn.type = "button";
      pinBtn.className = "sh-pin" + (pinned ? " active" : "");
      pinBtn.innerHTML = SOLAS_ICONS.pin;
      pinBtn.title = pinned ? "Unpin module" : "Pin module to top";
      pinBtn.onclick = () => {
        R.togglePin(mod.id);
        renderContent();
      };
    }

    const bindBtn = document.createElement("button");
    bindBtn.type = "button";
    bindBtn.className = "sh-bind" + (mod.bind ? " bound" : "");
    bindBtn.textContent = mod.bind ? R.formatKeyCode(mod.bind) : "—";
    bindBtn.title = "Click to bind hotkey (Esc/Backspace to clear)";
    bindBtn.onclick = () => {
      bindBtn.textContent = "...";
      bindBtn.classList.add("recording");
      R.startBindCapture((code) => {
        R.setBind(mod.id, code);
        renderContent();
      });
    };

    let gearBtn = null;
    if (hasDrawer) {
      gearBtn = document.createElement("button");
      gearBtn.type = "button";
      gearBtn.className = "sh-gear sh-tile-opt-btn" + (isExpanded ? " open" : "");
      gearBtn.innerHTML = `${SOLAS_ICONS.sliders}<span>${isExpanded ? "DONE" : "OPTIONS"}</span>`;
      gearBtn.title = isExpanded ? "Collapse settings" : "Configure mod options";
      gearBtn.onclick = () => {
        if (expandedCards.has(mod.id)) expandedCards.delete(mod.id);
        else expandedCards.add(mod.id);
        renderContent();
      };
    }

    const pinBadge = pinned ? `<span class="sh-badge" style="color:var(--solas-accent);border-color:var(--solas-border-hi);">PINNED</span>` : "";

    if (spanFull) {
      // Expanded Options Header Layout
      const row = document.createElement("div");
      row.className = "sh-card-row";
      row.appendChild(emblem);

      const info = document.createElement("div");
      info.className = "sh-card-info";
      info.innerHTML = `<div class="sh-card-title"><span>${mod.name}</span>${pinBadge}</div><div class="sh-card-desc">${mod.description}</div>`;
      row.appendChild(info);

      if (pinBtn) row.appendChild(pinBtn);
      row.appendChild(bindBtn);
      if (gearBtn) row.appendChild(gearBtn);

      if (mod.kind === "action") {
        const actBtn = document.createElement("button");
        actBtn.type = "button";
        actBtn.className = "sh-btn sh-btn-xs sh-btn-gold";
        actBtn.innerHTML = `${SOLAS_ICONS.play} <span>Run</span>`;
        actBtn.onclick = () => R.setEnabled(mod.id, true);
        row.appendChild(actBtn);
      } else {
        const sw = document.createElement("label");
        sw.className = "sh-switch";
        sw.innerHTML = `<input class="sh-sw-inp" type="checkbox" ${mod.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
        sw.querySelector("input").onchange = (e) => {
          const next = e.target.checked;
          card.classList.toggle("on", next);
          R.setEnabled(mod.id, next, true);
          updateTopTelemetryStrip();
        };
        row.appendChild(sw);
      }
      card.appendChild(row);
    } else {
      // Solas Mod Tile Layout
      const top = document.createElement("div");
      top.className = "sh-tile-top";
      const tools = document.createElement("div");
      tools.className = "sh-tile-tools";
      if (pinBtn) tools.appendChild(pinBtn);
      tools.appendChild(bindBtn);
      top.append(emblem, tools);

      const body = document.createElement("div");
      body.className = "sh-tile-body";
      body.innerHTML = `<div class="sh-card-title"><span>${mod.name}</span>${pinBadge}</div><div class="sh-card-desc">${mod.description}</div>`;

      const actions = document.createElement("div");
      actions.className = "sh-tile-actions";
      if (mod.kind === "action") {
        const actBtn = document.createElement("button");
        actBtn.type = "button";
        actBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
        actBtn.style.flex = "1";
        actBtn.innerHTML = `${SOLAS_ICONS.play} <span>RUN ACTION</span>`;
        actBtn.onclick = () => R.setEnabled(mod.id, true);
        actions.appendChild(actBtn);
      } else {
        const tog = document.createElement("label");
        tog.className = "sh-tile-toggle" + (mod.enabled ? " is-on" : "");
        tog.innerHTML = `<input class="sh-sw-inp" type="checkbox" ${mod.enabled ? "checked" : ""}><span class="sh-tile-tog-lbl">${mod.enabled ? "ENABLED" : "DISABLED"}</span>`;
        const inp = tog.querySelector("input");
        const lbl = tog.querySelector(".sh-tile-tog-lbl");
        inp.onchange = (e) => {
          const next = e.target.checked;
          card.classList.toggle("on", next);
          tog.classList.toggle("is-on", next);
          if (lbl) lbl.textContent = next ? "ENABLED" : "DISABLED";
          R.setEnabled(mod.id, next, true);
          updateTopTelemetryStrip();
        };
        actions.appendChild(tog);
      }
      if (gearBtn) actions.appendChild(gearBtn);
      card.append(top, body, actions);
    }

    if (hasDrawer && isExpanded) {
      const drawer = document.createElement("div");
      drawer.className = "sh-drawer";
      (mod.settings || []).forEach((s) => {
        const sr = document.createElement("div");
        sr.className = "sh-setting-row";
        const val = mod.values[s.key] ?? s.def;
        sr.innerHTML = `<span>${s.label}</span>`;
        if (s.type === "bool") {
          const inp = document.createElement("input");
          inp.type = "checkbox";
          inp.checked = !!val;
          inp.onchange = () => R.setValue(mod.id, s.key, inp.checked);
          sr.appendChild(inp);
        } else if (s.type === "range") {
          const box = document.createElement("div");
          box.style.cssText = "display:flex;align-items:center;gap:8px;";
          const rng = document.createElement("input");
          rng.type = "range";
          rng.min = s.min; rng.max = s.max; rng.step = s.step; rng.value = val;
          const lbl = document.createElement("span");
          lbl.className = "sh-val-pill";
          lbl.textContent = String(val);
          attachSmoothSlider(
            rng,
            (v) => { lbl.textContent = String(v); R.setValue(mod.id, s.key, v); },
            (v) => { lbl.textContent = String(v); R.setValue(mod.id, s.key, v); }
          );
          box.append(rng, lbl);
          sr.appendChild(box);
        } else if (s.type === "color") {
          const inp = document.createElement("input");
          inp.type = "color";
          inp.value = val;
          inp.oninput = () => R.setValue(mod.id, s.key, inp.value);
          inp.onchange = () => R.setValue(mod.id, s.key, inp.value);
          sr.appendChild(inp);
        } else if (s.type === "select") {
          const sel = document.createElement("select");
          sel.className = "sh-input";
          sel.innerHTML = (s.options || []).map((o) => `<option value="${o.v}">${o.l}</option>`).join("");
          sel.value = val;
          sel.onchange = () => R.setValue(mod.id, s.key, sel.value);
          sr.appendChild(sel);
        } else {
          const inp = document.createElement("input");
          inp.className = "sh-input";
          inp.type = "text";
          inp.value = String(val || "");
          inp.style.width = "210px";
          inp.onchange = () => R.setValue(mod.id, s.key, inp.value);
          sr.appendChild(inp);
        }
        drawer.appendChild(sr);
      });
      if (typeof mod.renderCustomPanel === "function") {
        try {
          mod.renderCustomPanel(drawer, mod);
          enhanceAnyCustomPanelSliders(drawer);
        } catch (e) {
          window.__shErr("gui.panel." + mod.id, e);
        }
      }
      if (Array.isArray(mod.settings) && mod.settings.length > 0 && typeof R.resetMod === "function") {
        const foot = document.createElement("div");
        foot.className = "sh-drawer-foot";
        const rstBtn = document.createElement("button");
        rstBtn.type = "button";
        rstBtn.className = "sh-btn sh-btn-xs";
        rstBtn.innerHTML = `${SOLAS_ICONS.reset} <span>Reset Defaults</span>`;
        rstBtn.onclick = () => {
          R.resetMod(mod.id);
          renderContent();
          if (window.__shToast) window.__shToast(`Reset ${mod.name} to defaults.`, { type: "ok" });
        };
        foot.appendChild(rstBtn);
        drawer.appendChild(foot);
      }
      card.appendChild(drawer);
    }

    return card;
  }

  function renderThemesSection(container) {
    if (!T) return;
    const st = T.getState();

    // 1. Designer Presets
    const presetCard = document.createElement("div");
    presetCard.className = "sh-card span-2";
    presetCard.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:9px;gap:8px;flex-wrap:wrap;">
        <div class="sh-card-title">Studio Theme Presets <span class="sh-badge">${Object.keys(T.PRESETS).length} palettes</span></div>
        <span style="font-size:11px;color:var(--solas-muted);">Active: <b style="color:var(--solas-accent);">${(T.PRESETS[st.preset] && T.PRESETS[st.preset].name) || st.preset}</b></span>
      </div>
      <div class="solas-preset-grid">
        ${Object.entries(T.PRESETS).map(([id, p]) => `
          <button type="button" class="solas-preset-btn ${st.preset === id ? "active" : ""}" data-preset="${id}">
            <span class="solas-swatch" style="background:linear-gradient(135deg, ${p.vars.bg} 48%, ${p.vars.accent} 52%);"></span>
            <span>${p.name}</span>
          </button>
        `).join("")}
      </div>
    `;
    presetCard.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.onclick = () => {
        T.applyPreset(btn.dataset.preset);
        renderSidebar();
        renderContent();
      };
    });
    container.appendChild(presetCard);

    // 2. Multi-Format Theme & Wallpaper Uploader
    const uploadCard = document.createElement("div");
    uploadCard.className = "sh-card span-2";
    uploadCard.innerHTML = `
      <div class="sh-card-title" style="margin-bottom:4px;">Theme & Wallpaper Uploader</div>
      <div class="sh-card-desc" style="margin-bottom:10px;">Upload Shell Shockers <code>.css</code> stylesheets, Solas <code>.json</code> theme packages, or <code>.png/.jpg/.webp</code> background wallpapers.</div>
      <div class="solas-dropzone" id="solas-dropzone">
        ${SOLAS_ICONS.upload}
        <div><b style="color:var(--solas-text);">Drop .css, .json, or image files here</b> or click to browse</div>
        <input type="file" id="solas-file-input" accept=".css,.json,image/*" multiple style="display:none;">
      </div>
      <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;">
        <input id="solas-url-inp" class="sh-input" placeholder="Import .css or .json from URL..." style="flex:1;min-width:180px;">
        <button type="button" class="sh-btn" id="solas-url-btn">Fetch URL</button>
      </div>
      <div style="margin-top:10px;">
        <div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <input id="solas-raw-name" class="sh-input" placeholder="Custom CSS Theme Name" style="width:210px;">
          <button type="button" class="sh-btn sh-btn-gold" id="solas-raw-add">Add CSS Theme</button>
        </div>
        <textarea id="solas-raw-css" class="sh-input" rows="3" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;" placeholder="/* Paste custom CSS stylesheet here */"></textarea>
      </div>
    `;
    container.appendChild(uploadCard);

    const dropzone = uploadCard.querySelector("#solas-dropzone");
    const fileInput = uploadCard.querySelector("#solas-file-input");

    function handleFiles(files) {
      Array.from(files || []).forEach((file) => {
        const name = file.name || "theme";
        if (/^image\//i.test(file.type) || /\.(png|jpe?g|webp|gif)$/i.test(name)) {
          const reader = new FileReader();
          reader.onload = () => {
            T.setWallpaper(reader.result);
            if (window.__shToast) window.__shToast(`Wallpaper applied: ${name}`, { type: "ok" });
            renderContent();
          };
          reader.readAsDataURL(file);
        } else {
          const reader = new FileReader();
          reader.onload = () => {
            const text = String(reader.result || "");
            if (/\.json$/i.test(name)) {
              try {
                T.importJsonTheme(text, name.replace(/\.json$/i, ""));
                if (window.__shToast) window.__shToast(`Imported theme: ${name}`, { type: "ok" });
              } catch (err) {
                if (window.__shToast) window.__shToast(`Invalid JSON theme: ${err.message}`, { type: "err" });
              }
            } else {
              T.addCssTheme(name.replace(/\.css$/i, ""), text, true);
              if (window.__shToast) window.__shToast(`Uploaded & enabled CSS: ${name}`, { type: "ok" });
            }
            renderSidebar();
            renderContent();
          };
          reader.readAsText(file);
        }
      });
    }

    dropzone.onclick = () => fileInput.click();
    fileInput.onchange = () => handleFiles(fileInput.files);
    dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("drag"); });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("drag"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("drag");
      if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files);
    });

    uploadCard.querySelector("#solas-url-btn").onclick = async () => {
      const url = uploadCard.querySelector("#solas-url-inp").value.trim();
      if (!url) return;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const text = await res.text();
        const seg = url.split("/").pop().split("?")[0] || "URL Theme";
        if (/\.json$/i.test(seg) || text.trim().startsWith("{")) {
          T.importJsonTheme(text, seg);
        } else {
          T.addCssTheme(seg.replace(/\.css$/i, ""), text, true);
        }
        uploadCard.querySelector("#solas-url-inp").value = "";
        if (window.__shToast) window.__shToast("Loaded theme from URL", { type: "ok" });
        renderSidebar();
        renderContent();
      } catch (err) {
        if (window.__shToast) window.__shToast(`Failed to fetch theme: ${err.message}`, { type: "err" });
      }
    };

    uploadCard.querySelector("#solas-raw-add").onclick = () => {
      const css = uploadCard.querySelector("#solas-raw-css").value;
      if (!css.trim()) return;
      const name = uploadCard.querySelector("#solas-raw-name").value.trim() || "Custom Stylesheet";
      T.addCssTheme(name, css, true);
      uploadCard.querySelector("#solas-raw-css").value = "";
      uploadCard.querySelector("#solas-raw-name").value = "";
      if (window.__shToast) window.__shToast(`Added theme: ${name}`, { type: "ok" });
      renderSidebar();
      renderContent();
    };

    // 3. Live Customizer, Wallpaper Controls, Reset & Export
    const customCard = document.createElement("div");
    customCard.className = "sh-card span-2";
    const parsePx = (raw, fb) => { const n = parseInt(raw, 10); return Number.isFinite(n) ? n : fb; };
    const blurNum = parsePx(st.vars.blur, 18);
    const radNum = parsePx(st.vars.radius, 10);
    const bgOpPct = Math.round((Number.isFinite(Number(st.bgOpacity)) ? Number(st.bgOpacity) : 1) * 100);
    const wpPct = Math.round((Number.isFinite(Number(st.wallpaperOpacity)) ? Number(st.wallpaperOpacity) : 0.35) * 100);
    customCard.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <div class="sh-card-title">Live Customizer & Wallpaper</div>
        <div style="display:flex;gap:6px;align-items:center;">
          <button type="button" class="sh-btn sh-btn-sm" id="solas-reset-custom">${SOLAS_ICONS.reset} Reset Tweaks</button>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="solas-export-theme">${SOLAS_ICONS.download} Export .solas.json</button>
        </div>
      </div>
      <div class="solas-color-grid">
        <label class="sh-setting-row"><span>Accent</span><input type="color" data-cvar="accent" value="${/^#/.test(st.vars.accent) ? st.vars.accent : "#ededf0"}"></label>
        <label class="sh-setting-row"><span>Background</span><input type="color" data-cvar="bg" value="${/^#/.test(st.vars.bg) ? st.vars.bg : "#0b0b0d"}"></label>
        <label class="sh-setting-row"><span>Surface</span><input type="color" data-cvar="surface" value="${/^#/.test(st.vars.surface) ? st.vars.surface : "#141418"}"></label>
        <label class="sh-setting-row"><span>Text</span><input type="color" data-cvar="text" value="${/^#/.test(st.vars.text) ? st.vars.text : "#ededf0"}"></label>
      </div>
      <div class="solas-slider-grid">
        <div class="sh-setting-row"><span id="solas-rad-lbl">Corner Radius (${radNum}px)</span><input id="solas-rad-rng" type="range" min="0" max="24" step="1" value="${radNum}"></div>
        <div class="sh-setting-row"><span id="solas-blur-lbl">Glass Blur (${blurNum}px)</span><input id="solas-blur-rng" type="range" min="0" max="32" step="1" value="${blurNum}"></div>
        <div class="sh-setting-row"><span id="solas-bgop-lbl">Menu Opacity (${bgOpPct}%)</span><input id="solas-bgop-rng" type="range" min="35" max="100" step="1" value="${bgOpPct}"></div>
        <div class="sh-setting-row"><span id="solas-wpop-lbl">Wallpaper Opacity (${wpPct}%)${st.hasWallpaper ? "" : " — upload image above"}</span><input id="solas-wpop-rng" type="range" min="5" max="100" step="1" value="${wpPct}"></div>
        <div class="sh-setting-row">
          <span>Apply Wallpaper to Home Menu</span>
          <div style="display:flex;align-items:center;gap:6px;">
            <input type="checkbox" id="solas-wp-home" ${st.homeWallpaper ? "checked" : ""}>
            ${st.hasWallpaper ? `<button type="button" class="sh-btn sh-btn-xs" id="solas-wp-clear">Clear Image</button>` : ""}
          </div>
        </div>
      </div>
    `;
    customCard.querySelectorAll("[data-cvar]").forEach((inp) => {
      inp.oninput = () => T.setCustomVar(inp.dataset.cvar, inp.value);
    });
    const radLbl = customCard.querySelector("#solas-rad-lbl");
    const blurLbl = customCard.querySelector("#solas-blur-lbl");
    const bgOpLbl = customCard.querySelector("#solas-bgop-lbl");
    const wpOpLbl = customCard.querySelector("#solas-wpop-lbl");
    attachSmoothSlider(customCard.querySelector("#solas-rad-rng"), (v) => {
      T.setCustomVar("radius", v + "px");
      if (radLbl) radLbl.textContent = `Corner Radius (${v}px)`;
    });
    attachSmoothSlider(customCard.querySelector("#solas-blur-rng"), (v) => {
      T.setCustomVar("blur", v + "px");
      if (blurLbl) blurLbl.textContent = `Glass Blur (${v}px)`;
    });
    attachSmoothSlider(customCard.querySelector("#solas-bgop-rng"), (v) => {
      T.setBgOpacity(Number(v) / 100);
      if (bgOpLbl) bgOpLbl.textContent = `Menu Opacity (${v}%)`;
    });
    attachSmoothSlider(customCard.querySelector("#solas-wpop-rng"), (v) => {
      T.setWallpaperOpts({ opacity: Number(v) / 100 });
      if (wpOpLbl) wpOpLbl.textContent = `Wallpaper Opacity (${v}%)${T.getState().hasWallpaper ? "" : " — upload image above"}`;
    });
    customCard.querySelector("#solas-wp-home").onchange = function () { T.setWallpaperOpts({ homeWallpaper: this.checked }); };
    const clrBtn = customCard.querySelector("#solas-wp-clear");
    if (clrBtn) clrBtn.onclick = () => { T.setWallpaper(""); renderContent(); };
    customCard.querySelector("#solas-reset-custom").onclick = () => {
      if (typeof T.resetCustomVars === "function") T.resetCustomVars();
      else T.applyPreset(st.preset);
      renderContent();
      if (window.__shToast) window.__shToast("Reset theme tweaks to active preset.", { type: "ok" });
    };
    customCard.querySelector("#solas-export-theme").onclick = () => {
      const data = T.exportThemePackage();
      const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `solas-theme-${st.preset}.solas.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (window.__shToast) window.__shToast("Exported Solas theme package!", { type: "ok" });
    };
    container.appendChild(customCard);

    // 4. Uploaded CSS Themes List
    if (st.uploadedThemes.length) {
      st.uploadedThemes.forEach((item) => {
        const card = document.createElement("div");
        card.className = "sh-card span-2" + (item.enabled ? " on" : "");
        const row = document.createElement("div");
        row.className = "sh-card-row";
        row.innerHTML = `
          <div class="sh-card-info">
            <div class="sh-card-title"><span>${String(item.name).replace(/</g, "&lt;")}</span><span class="sh-badge">CSS</span></div>
            <div class="sh-card-desc">${item.css.length.toLocaleString()} chars</div>
          </div>
        `;
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "sh-gear" + (editingCssIds.has(item.id) ? " open" : "");
        editBtn.innerHTML = SOLAS_ICONS.sliders;
        editBtn.title = "Edit CSS";
        editBtn.onclick = () => {
          if (editingCssIds.has(item.id)) editingCssIds.delete(item.id);
          else editingCssIds.add(item.id);
          renderContent();
        };

        const dlBtn = document.createElement("button");
        dlBtn.type = "button";
        dlBtn.className = "sh-gear";
        dlBtn.innerHTML = SOLAS_ICONS.download;
        dlBtn.title = "Download .css";
        dlBtn.onclick = () => {
          const url = URL.createObjectURL(new Blob([item.css], { type: "text/css" }));
          const a = document.createElement("a");
          a.href = url;
          a.download = `${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.css`;
          a.click();
        };

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "sh-gear";
        delBtn.innerHTML = SOLAS_ICONS.trash;
        delBtn.title = "Delete theme";
        delBtn.onclick = () => { T.removeCssTheme(item.id); renderSidebar(); renderContent(); };

        const sw = document.createElement("label");
        sw.className = "sh-switch";
        sw.innerHTML = `<input class="sh-sw-inp" type="checkbox" ${item.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
        sw.querySelector("input").onchange = (e) => { T.toggleCssTheme(item.id, e.target.checked); renderSidebar(); renderContent(); };

        row.append(editBtn, dlBtn, delBtn, sw);
        card.appendChild(row);

        if (editingCssIds.has(item.id)) {
          const drawer = document.createElement("div");
          drawer.className = "sh-drawer";
          drawer.innerHTML = `
            <textarea class="sh-input" rows="5" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;">${item.css.replace(/</g, "&lt;")}</textarea>
            <div style="display:flex;justify-content:flex-end;">
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold">Save CSS Changes</button>
            </div>
          `;
          drawer.querySelector("button").onclick = () => {
            T.updateCssTheme(item.id, drawer.querySelector("textarea").value);
            if (window.__shToast) window.__shToast("Updated theme CSS", { type: "ok" });
          };
          card.appendChild(drawer);
        }
        container.appendChild(card);
      });
    }
  }

  function renderUserscriptsSection(container) {
    const card = document.createElement("div");
    card.className = "sh-card span-2 sh-us-editor";
    card.innerHTML = `
      <div class="sh-us-row">
        <label class="sh-card-title" for="sh-gm-code">${scriptDraft.id ? "Edit userscript" : "Add a userscript"}</label>
        <div class="sh-us-tools">
          <button type="button" class="sh-btn sh-btn-sm" id="sh-gm-upload">Choose file</button>
          <input type="file" id="sh-gm-file" accept=".js,.user.js,text/javascript,application/javascript" hidden>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-gm-sample">Load example</button>
        </div>
      </div>
      <div class="sh-card-desc">Paste the complete Tampermonkey source or drop a .user.js file here. Check the code and permissions before enabling it.</div>
      <textarea id="sh-gm-code" class="sh-input" spellcheck="false" autocomplete="off" rows="6" placeholder="// ==UserScript==&#10;// @name    My overlay&#10;// @match   https://shellshock.io/*&#10;// ==/UserScript=="></textarea>
      <div class="sh-us-row">
        <span class="sh-card-desc" id="sh-gm-source"></span>
        <div class="sh-us-tools">
          <button type="button" class="sh-btn" id="sh-gm-clear">${scriptDraft.id ? "Cancel edit" : "Clear"}</button>
          <button type="button" class="sh-btn sh-btn-gold" id="sh-gm-scan">${SOLAS_ICONS.shield} Review script</button>
        </div>
      </div>
      <div id="sh-gm-review" role="status" aria-live="polite" hidden></div>
      <div class="sh-us-tools" id="sh-gm-actions" hidden>
        <button type="button" class="sh-btn" id="sh-gm-install">${scriptDraft.id ? "Save disabled" : "Install disabled"}</button>
        <button type="button" class="sh-btn sh-btn-gold" id="sh-gm-enable">${scriptDraft.id ? "Save & enable" : "Install & enable"}</button>
      </div>`;
    container.appendChild(card);
    const find = id => card.querySelector("#sh-gm-" + id);
    const area = find("code"), review = find("review"), file = find("file");
    const button = (label, onclick, style = "sh-btn sh-btn-sm") => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = style;
      b.textContent = label;
      b.onclick = event => { if (event.isTrusted) onclick(); };
      return b;
    };
    const text = (parent, tag, value, cls = "") => {
      const el = document.createElement(tag);
      el.className = cls;
      el.textContent = value;
      parent.appendChild(el);
      return el;
    };
    const reset = () => { scriptDraft = { code: "", filename: "" }; };
    const warn = message => {
      scriptDraft.error = message;
      scriptDraft.reviewed = false;
      review.hidden = false;
      review.className = "sh-anticheat-alert";
      review.textContent = message;
      find("actions").hidden = true;
    };
    function renderReview() {
      const source = scriptDraft.code;
      find("source").textContent = scriptDraft.filename || (source ? "Pasted source" : "One script · 512 KiB max");
      find("clear").disabled = !source && !scriptDraft.id;
      find("scan").disabled = !source.trim();
      find("actions").hidden = true;
      review.hidden = true;
      if (scriptDraft.error) return warn(scriptDraft.error);
      if (!scriptDraft.reviewed) return;
      const check = GM.inspect(source);
      if (check.blocked) {
        const reason = check.categories?.length ? "Blocked by Solas Anti-Cheat. " : "";
        return warn(reason + check.reasons.join(" "));
      }
      const m = check.meta;
      if (GM.list().some(s => s.id !== scriptDraft.id && s.meta.name === m.name && s.meta.namespace === m.namespace)) {
        return warn("Already installed. Choose Edit on the existing script to update it.");
      }
      review.hidden = false;
      review.className = "sh-us-review";
      review.textContent = "";
      text(review, "strong", m.name + (m.version ? " · v" + m.version : ""));
      if (m.description) text(review, "div", m.description, "sh-card-desc");
      text(review, "div", (check.matchesPage ? "Matches this page" : "Does not match this page") + " · " + m.runAt, "sh-us-scope");
      const scopes = [...m.matches, ...m.includes];
      const exclusions = [...m.excludes, ...m.excludeMatches];
      text(review, "div", "Where · " + (scopes.join(", ") || "Supported game sites") +
        (exclusions.length ? " · Except " + exclusions.join(", ") : ""));
      text(review, "div", "Grants · " + (m.grants.join(", ") || "Standard Solas helpers, no network grant"));
      const dependencies = [...m.requires, ...Object.values(m.resources)];
      if (m.connects.length) text(review, "div", "Anonymous GET · " + m.connects.join(", "));
      if (dependencies.length) {
        text(review, "div", "External assets load on each run. Only enable sources you trust.", "sh-us-caution");
        for (const url of m.requires) text(review, "div", "@require · " + url);
        for (const [name, url] of Object.entries(m.resources)) text(review, "div", "@resource " + name + " · " + url);
      }
      text(review, "div", "Scripts see their own overlay document. They can’t read the game page, login or native tools.", "sh-card-desc");
      find("actions").hidden = false;
    }
    function fill(code, filename, id = null) {
      // Textareas normalize CRLF (including Windows .user.js files) to LF.
      scriptDraft = { code: code.replace(/\r\n?/g, "\n"), filename, id, reviewed: true };
      renderContent();
      const input = rootEl.querySelector("#sh-gm-code");
      input?.scrollIntoView?.({ block: "nearest" });
    }

    area.value = scriptDraft.code;
    area.oninput = () => {
      scriptDraft.code = area.value;
      scriptDraft.error = "";
      scriptDraft.reviewed = false;
      renderReview();
    };
    find("clear").onclick = () => { reset(); renderContent(); };
    find("scan").onclick = () => {
      scriptDraft.code = area.value;
      scriptDraft.error = "";
      scriptDraft.reviewed = true;
      renderReview();
      review.scrollIntoView?.({ block: "nearest" });
    };
    find("sample").onclick = () => fill(solasUserscriptSample, "overlay-badge.user.js");
    find("upload").onclick = () => file.click();
    async function readFile(files) {
      if (!files?.length) return;
      if (files.length !== 1) return warn("Choose one userscript at a time.");
      const f = files[0];
      if (!/\.js$/i.test(f.name) || f.size > GM.maxBytes) return warn("Choose a .user.js or .js file up to 512 KiB.");
      const draft = scriptDraft, original = draft.code;
      try {
        const source = await f.text();
        if (draft === scriptDraft && original === draft.code) fill(source, f.name, draft.id);
      } catch (_) { warn("Could not read that file. Try pasting its source."); }
    }
    file.onchange = () => { readFile(Array.from(file.files)); file.value = ""; };
    card.addEventListener("dragover", e => {
      if (Array.from(e.dataTransfer?.types || []).includes("Files")) { e.preventDefault(); card.classList.add("sh-us-drop"); }
    });
    card.addEventListener("dragleave", () => card.classList.remove("sh-us-drop"));
    card.addEventListener("drop", e => {
      card.classList.remove("sh-us-drop");
      if (e.dataTransfer?.files?.length) {
        e.preventDefault();
        e.stopPropagation();
        readFile(Array.from(e.dataTransfer.files));
      }
    });
    function save(event, enabled) {
      if (!event.isTrusted || !scriptDraft.reviewed || scriptDraft.code !== area.value) return;
      const { id, code, filename } = scriptDraft;
      const result = id ? GM.updateCode(id, code, enabled) : GM.install(code, { filename, enabled });
      if (!result || result.blocked) return warn(result?.reasons?.join(" ") || "This script was removed.");
      reset();
      window.__shToast?.((id ? "Saved " : "Installed ") + result.meta.name + (enabled ? "" : " · Disabled"), { type: "ok" });
      renderSidebar();
      renderContent();
    }
    find("install").onclick = e => save(e, false);
    find("enable").onclick = e => save(e, true);
    renderReview();

    // Status changes should not replace the textarea or interrupt typing, file
    // selection, undo history and screen-reader focus while a script starts.
    card.addEventListener("sh:refresh-scripts", renderInventory);
    renderInventory();
    function renderInventory() {
      while (card.nextElementSibling) card.nextElementSibling.remove();
      const imports = GM.diskImports();
      if (imports.length) {
        const shelf = document.createElement("div");
        shelf.className = "sh-card span-2";
        text(shelf, "div", "Available from userscripts/", "sh-card-title");
        text(shelf, "div", "Review a file to import a copy. The original stays on disk.", "sh-card-desc");
        for (const f of imports) {
          const row = text(shelf, "div", "", "sh-us-row");
          text(row, "span", f.filename, "sh-card-desc");
          row.appendChild(button("Review file", () => fill(f.code, f.filename)));
        }
        container.appendChild(shelf);
      }

      const scripts = GM.list();
      const heading = text(container, "div", "", "sh-us-heading");
      text(heading, "span", "Installed scripts", "sh-card-title");
      text(heading, "span", String(scripts.length), "sh-badge");
      if (!scripts.length) {
        text(container, "div", "No scripts yet. Load the example to try a small on-screen badge.", "sh-card span-2 sh-card-desc");
        return;
      }
      for (const s of scripts) {
        const item = text(container, "div", "", "sh-card span-2 sh-us-item" + (s.enabled ? " on" : ""));
        const row = text(item, "div", "", "sh-us-row");
        const info = text(row, "div", "", "sh-card-info");
        const title = text(info, "div", "", "sh-card-title");
        const name = s.meta.name || s.filename || "Untitled script";
        text(title, "span", name);
        if (s.meta.version) text(title, "span", "v" + s.meta.version, "sh-badge");
        const badge = text(title, "span", s.status, "sh-badge sh-us-status");
        badge.setAttribute("data-state", s.status);
        text(info, "div", [s.meta.runAt, s.meta.description || s.filename].filter(Boolean).join(" · "), "sh-card-desc");
        const tools = text(row, "div", "", "sh-us-tools");
        const runBtn = button("", () => GM.runNow(s.id), "sh-gear");
        runBtn.innerHTML = SOLAS_ICONS.play;
        runBtn.title = "Run again";
        runBtn.setAttribute("aria-label", "Run " + name + " again");
        runBtn.disabled = !s.enabled || !GM.urlMatches(s.meta) || GM.isLoading(s.id);
        const editBtn = button("", () => fill(s.code, s.filename, s.id), "sh-gear");
        editBtn.innerHTML = SOLAS_ICONS.edit;
        editBtn.title = "Edit";
        editBtn.setAttribute("aria-label", "Edit " + name);
        const bindBtn = button(s.bind ? R.formatKeyCode(s.bind) : "Bind", () => {
          bindBtn.textContent = "...";
          bindBtn.classList.add("recording");
          R.startBindCapture(code => GM.setBind(s.id, code));
        }, "sh-bind" + (s.bind ? " bound" : ""));
        bindBtn.title = "Press a key to toggle this script. Escape clears the binding.";
        const delBtn = button("", () => {
          const bar = text(item, "div", "", "sh-us-row sh-us-remove");
          text(bar, "span", "Remove this copy and its saved values?", "sh-card-desc");
          const actions = text(bar, "div", "", "sh-us-tools");
          actions.append(button("Cancel", () => { bar.remove(); delBtn.disabled = false; }),
            button("Remove", () => {
              if (GM.remove(s.id) && scriptDraft.id === s.id) { reset(); renderContent(); }
            }));
          delBtn.disabled = true;
        }, "sh-gear");
        delBtn.innerHTML = SOLAS_ICONS.trash;
        delBtn.title = "Remove";
        delBtn.setAttribute("aria-label", "Remove " + name);
        const sw = document.createElement("label");
        sw.className = "sh-switch";
        sw.innerHTML = '<input class="sh-sw-inp" type="checkbox"><span class="sh-slider"></span>';
        const checkbox = sw.querySelector("input");
        checkbox.checked = s.enabled;
        checkbox.disabled = s.reviewRequired || s.issues.length > 0;
        checkbox.setAttribute("aria-label", "Enable " + name);
        checkbox.onclick = e => {
          if (!e.isTrusted || !GM.setEnabled(s.id, e.target.checked)) e.preventDefault();
        };
        tools.append(runBtn, editBtn, bindBtn, delBtn, sw);
        if (s.reviewRequired) {
          const note = text(item, "div", "Imported from an older version. Review before enabling. ", "sh-us-caution");
          note.appendChild(button("Review copy", () => fill(s.code, s.filename, s.id)));
        }
        if (s.lastError) text(item, "div", s.lastError, "sh-us-error");
        if (s.status === "URL excluded") text(item, "div", "Enabled, but this page is outside the script’s scope.", "sh-card-desc");
        const commands = GM.getMenuCommands(s.id);
        if (commands.length) {
          const bar = text(item, "div", "", "sh-us-tools");
          for (const cmd of commands) bar.appendChild(button(cmd.caption, cmd.fn));
        }
      }
    }
  }

  function renderSidebar() {
    if (!rootEl) return;
    const sb = rootEl.querySelector(".sh-sidebar");
    if (!sb) return;
    sb.innerHTML = "";
    let lastGroup = "";
    R.SECTIONS.forEach((sec) => {
      if (sec.group && sec.group !== lastGroup) {
        lastGroup = sec.group;
        const grp = document.createElement("div");
        grp.className = "sh-group-lbl";
        grp.textContent = sec.group;
        sb.appendChild(grp);
      }
      const list = R.getBySection(sec.id);
      const onCount = sec.id === "userscripts"
        ? GM.list().filter((s) => s.enabled).length
        : sec.id === "themes"
        ? (T ? T.getState().uploadedThemes.filter((t) => t.enabled).length : 0)
        : list.filter((m) => m.enabled && m.kind !== "action").length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sh-tab" + (activeSection === sec.id && !searchQuery ? " active" : "");
      btn.setAttribute("data-section-tab", sec.id);
      btn.innerHTML = `${SOLAS_ICONS[sec.id] || ""}<span>${sec.label}</span><span class="sh-tab-cnt">${onCount}</span>`;
      btn.onclick = () => {
        activeSection = sec.id;
        searchQuery = "";
        const sInp = rootEl.querySelector(".sh-search");
        if (sInp) sInp.value = "";
        renderSidebar();
        renderContent();
      };
      sb.appendChild(btn);
    });

    const foot = document.createElement("div");
    foot.className = "sh-sidebar-foot";
    const presetName = T && T.PRESETS && T.getState() ? ((T.PRESETS[T.getState().preset] && T.PRESETS[T.getState().preset].name) || "Custom") : "Solas Midnight";
    foot.innerHTML = `
      <div class="sh-sidebar-meta"><span>Theme</span><strong style="color:var(--solas-accent);font-weight:600;">${presetName}</strong></div>
      <div style="display:flex;gap:5px;">
        <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" id="sh-sb-hud" style="flex:1;" title="Drag Solas HUD overlays live">HUD Edit</button>
        <button type="button" class="sh-btn sh-btn-xs" id="sh-sb-themes" style="flex:1;" title="Open Theme Studio">Themes</button>
      </div>
      <button type="button" class="sh-btn sh-btn-xs" id="sh-sb-collapse" style="width:100%;" title="Collapse expanded setting drawers">Collapse Open Options</button>
    `;
    foot.querySelector("#sh-sb-hud").onclick = () => {
      if (window.SolasHudPack && window.SolasHudPack.getMountedIds().length > 0) {
        window.SolasHudPack.setEditMode(true);
      } else {
        activeSection = "hud_stats";
        expandedCards.add("hud-customizer");
        renderSidebar();
        renderContent();
      }
    };
    foot.querySelector("#sh-sb-collapse").onclick = () => {
      expandedCards.clear();
      renderContent();
    };
    foot.querySelector("#sh-sb-themes").onclick = () => {
      activeSection = "themes";
      searchQuery = "";
      const sInp = rootEl.querySelector(".sh-search");
      if (sInp) sInp.value = "";
      renderSidebar();
      renderContent();
    };
    sb.appendChild(foot);
  }

  function buildFilterBar() {
    const bar = document.createElement("div");
    bar.className = "sh-filter-bar";
    [
      ["all", "All"],
      ["enabled", "Enabled"],
      ["pinned", "Pinned"],
      ["bound", "Bound"]
    ].forEach(([id, lbl]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sh-chip" + (activeFilter === id ? " active" : "");
      b.textContent = lbl;
      b.onclick = () => {
        activeFilter = id;
        renderContent();
      };
      bar.appendChild(b);
    });
    return bar;
  }

  function renderContent() {
    if (!rootEl) return;
    const ct = rootEl.querySelector(".sh-content");
    if (!ct) return;
    const prevScroll = ct.scrollTop || 0;
    ct.innerHTML = "";
    updateTopTelemetryStrip();

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const matches = sortModsWithPinnedFirst(
        R.getMods().filter((m) => (`${m.name} ${m.description} ${m.section}`).toLowerCase().includes(q) && modMatchesFilter(m))
      );
      const head = document.createElement("div");
      head.className = "sh-sec-head";
      const titles = document.createElement("div");
      titles.className = "sh-sec-titles";
      titles.innerHTML = `<h2>Search Results</h2><span>${matches.length} module${matches.length === 1 ? "" : "s"} matching "${String(searchQuery).replace(/</g, "&lt;")}"</span>`;
      head.append(titles, buildFilterBar());
      ct.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "sh-grid";
      if (!matches.length) {
        const empty = document.createElement("div");
        empty.className = "sh-card span-2";
        empty.innerHTML = `<div class="sh-card-desc">No modules match your current search and filter.</div>`;
        grid.appendChild(empty);
      } else {
        matches.forEach((m) => grid.appendChild(renderModCard(m)));
      }
      ct.appendChild(grid);
      ct.scrollTop = prevScroll;
      return;
    }

    const sec = R.SECTIONS.find((s) => s.id === activeSection) || R.SECTIONS[0];
    const head = document.createElement("div");
    head.className = "sh-sec-head";
    const titles = document.createElement("div");
    titles.className = "sh-sec-titles";
    titles.innerHTML = `<h2>${sec.label}</h2><span>${sec.desc}</span>`;
    head.appendChild(titles);

    const showFilterChips = !["themes", "userscripts", "friends", "spotify", "shell_helper"].includes(sec.id);
    if (showFilterChips) head.appendChild(buildFilterBar());
    ct.appendChild(head);

    const grid = document.createElement("div");
    grid.className = "sh-grid";
    ct.appendChild(grid);

    if (sec.id === "themes") {
      renderThemesSection(grid);
      ct.scrollTop = prevScroll;
      return;
    }
    if (sec.id === "userscripts") {
      renderUserscriptsSection(grid);
      ct.scrollTop = prevScroll;
      return;
    }

    const rawMods = R.getBySection(sec.id);
    const filtered = showFilterChips
      ? sortModsWithPinnedFirst(rawMods.filter(modMatchesFilter))
      : sortModsWithPinnedFirst(rawMods);
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "sh-card span-2";
      empty.innerHTML = `<div class="sh-card-desc">No modules in ${sec.label} match the "${activeFilter}" filter.</div>`;
      grid.appendChild(empty);
    } else {
      filtered.forEach((m) => grid.appendChild(renderModCard(m)));
    }
    ct.scrollTop = prevScroll;
  }

  function openProfileModal() {
    if (!document.body) return;
    ensureGuiStyles();
    if (!profileModalEl || !profileModalEl.isConnected) {
      profileModalEl = document.createElement("div");
      profileModalEl.id = "sh-profile-modal";
      profileModalEl.innerHTML = `
        <div class="sh-fb-panel">
          <div class="sh-fb-head">
            <h3>Solas Profile Manager</h3>
            <button type="button" class="sh-btn sh-btn-xs" id="sh-prof-close">${SOLAS_ICONS.close}</button>
          </div>
          <div style="font-size:11px;color:var(--solas-muted);">1-Click Hardware &amp; Performance Quick Profiles:</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;" id="sh-prof-quick-row">
            <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" data-qp="laptop_smooth">Laptop Smooth Uncap</button>
            <button type="button" class="sh-btn sh-btn-xs" data-qp="laptop_battery">Laptop Quiet / Battery</button>
            <button type="button" class="sh-btn sh-btn-xs" data-qp="potato_max_fps">Ultra-Low Potato FPS</button>
            <button type="button" class="sh-btn sh-btn-xs" data-qp="desktop_max">Desktop Max Uncap</button>
          </div>
          <div style="font-size:11.5px;color:var(--solas-muted);">Paste an exported Solas profile JSON below, upload a <code>.json</code> backup file, or download your current configuration.</div>
          <textarea id="sh-prof-json" class="sh-input" rows="6" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;" placeholder='{"mods": ...}'></textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="sh-btn sh-btn-sm" id="sh-prof-file-btn">Load .json File</button>
              <input type="file" id="sh-prof-file" accept=".json,application/json" style="display:none;">
              <button type="button" class="sh-btn sh-btn-sm" id="sh-prof-dl-btn">${SOLAS_ICONS.download} Download Backup</button>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-prof-reset-btn">${SOLAS_ICONS.reset} Reset All</button>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="sh-btn sh-btn-sm" id="sh-prof-cancel">Cancel</button>
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-prof-apply">Import Profile</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(profileModalEl);
      const close = () => { profileModalEl.style.display = "none"; };
      profileModalEl.addEventListener("mousedown", (e) => { if (e.target === profileModalEl) close(); });
      profileModalEl.querySelector("#sh-prof-close").onclick = close;
      profileModalEl.querySelector("#sh-prof-cancel").onclick = close;
      profileModalEl.querySelectorAll("[data-qp]").forEach((btn) => {
        btn.onclick = () => {
          if (window.SolasHardwareProfiles && typeof window.SolasHardwareProfiles.apply === "function") {
            window.SolasHardwareProfiles.apply(btn.getAttribute("data-qp"));
            profileModalEl.querySelector("#sh-prof-json").value = R.exportJson();
            renderSidebar();
            renderContent();
          }
        };
      });
      ["keydown", "keyup", "keypress"].forEach((evName) => {
        profileModalEl.addEventListener(evName, (e) => {
          if (evName === "keydown" && e.key === "Escape") { close(); return; }
          e.stopPropagation();
        });
      });
      const fInp = profileModalEl.querySelector("#sh-prof-file");
      profileModalEl.querySelector("#sh-prof-file-btn").onclick = () => fInp.click();
      fInp.onchange = () => {
        const f = fInp.files && fInp.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => { profileModalEl.querySelector("#sh-prof-json").value = String(r.result || ""); };
        r.readAsText(f);
        fInp.value = "";
      };
      profileModalEl.querySelector("#sh-prof-dl-btn").onclick = () => {
        const data = R.exportJson();
        const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = `solas-profile-v${window.SH_VERSION || "1.7.1"}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        if (window.__shToast) window.__shToast("Downloaded Solas profile backup.", { type: "ok" });
      };
      profileModalEl.querySelector("#sh-prof-reset-btn").onclick = () => {
        R.resetAll();
        renderSidebar();
        renderContent();
        close();
        if (window.__shToast) window.__shToast("All modules reset to factory defaults.", { type: "ok" });
      };
      profileModalEl.querySelector("#sh-prof-apply").onclick = () => {
        const txt = (profileModalEl.querySelector("#sh-prof-json").value || "").trim();
        if (!txt) return;
        try {
          R.importJson(txt);
          renderSidebar();
          renderContent();
          close();
          if (window.__shToast) window.__shToast("Profile imported.", { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast("Invalid profile JSON: " + err.message, { type: "err" });
        }
      };
    }
    profileModalEl.querySelector("#sh-prof-json").value = R.exportJson();
    profileModalEl.style.display = "flex";
  }

  function ensureGuiMounted() {
    if (!document.body) return;
    ensureGuiStyles();
    if (!rootEl || !rootEl.isConnected) {
      rootEl = document.createElement("div");
      rootEl.id = "sh-client-root";
      const nativeLabel = window.__SH_NATIVE_CLIENT__?.dev ? "Dev" : window.__SH_NATIVE_CLIENT__
        ? (window.__shPerfState && window.__shPerfState.isLaptop ? "Laptop" : "Native")
        : "Browser";
      rootEl.innerHTML = `
        <div id="sh-client-shell">
          <div id="solas-shell-wallpaper"></div>
          <div class="sh-topbar">
            <div class="sh-brand"><span class="sh-brand-mark">${SOLAS_ICONS.logo}</span><span>SOLAS</span><span class="sh-badge">v${window.SH_VERSION || "1.7.1"}</span></div>
            <span class="sh-status-dot">${nativeLabel}</span>
            <div class="sh-tele-strip" id="sh-top-tele"></div>
            <div class="sh-search-wrap">
              ${SOLAS_ICONS.search}
              <input class="sh-search" type="search" placeholder="Search mods...">
              <span class="sh-kbd-hint">/</span>
            </div>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-top-update-btn" style="display:none;">Update</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-top-hud-btn" title="Edit Solas & Game HUD Layout">${SOLAS_ICONS.hudEdit} HUD</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-top-fb-btn">${SOLAS_ICONS.feedback} Feedback</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-export-btn">Export</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-import-btn">Profiles</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-close-btn">${SOLAS_ICONS.close} R-SHIFT</button>
          </div>
          <div class="sh-main">
            <aside class="sh-sidebar"></aside>
            <section class="sh-content"></section>
          </div>
        </div>
      `;
      document.body.appendChild(rootEl);
      if (T) T.syncWallpaperDom();

      rootEl.addEventListener("mousedown", (e) => {
        if (e.target === rootEl) setGuiOpen(false);
      });
      const shellEl = rootEl.querySelector("#sh-client-shell");
      if (shellEl) {
        ["mousedown", "pointerdown", "mousemove", "pointermove", "mouseup", "pointerup", "wheel"].forEach((evt) => {
          shellEl.addEventListener(evt, (e) => e.stopPropagation());
        });
      }
      rootEl.querySelector("#sh-close-btn").onclick = () => setGuiOpen(false);
      rootEl.querySelector("#sh-top-update-btn").onclick = () => {
        if (updState.latest && updState.latest.downloadUrl) {
          triggerNativeUpdate(updState.latest.downloadUrl, updState.latest.version, updState.latest.sha256);
        } else {
          activeSection = "performance";
          expandedCards.add("auto-updater");
          renderSidebar();
          renderContent();
        }
      };
      rootEl.querySelector("#sh-top-hud-btn").onclick = () => {
        if (window.SolasHudPack && window.SolasHudPack.getMountedIds().length > 0) {
          window.SolasHudPack.setEditMode(true);
        } else {
          activeSection = "hud_stats";
          expandedCards.add("hud-customizer");
          renderSidebar();
          renderContent();
        }
      };
      rootEl.querySelector("#sh-top-fb-btn").onclick = () => {
        setGuiOpen(false);
        openFeedbackModal();
      };
      const searchInp = rootEl.querySelector(".sh-search");
      searchInp.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderSidebar();
        renderContent();
      });
      searchInp.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (searchInp.value) {
            searchInp.value = "";
            searchQuery = "";
            renderSidebar();
            renderContent();
          } else {
            setGuiOpen(false);
          }
        }
      });
      rootEl.querySelector("#sh-export-btn").onclick = () => {
        const json = R.exportJson();
        if (window.__shCopyText) window.__shCopyText(json);
        else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).catch(() => {});
        if (window.__shToast) window.__shToast("Solas profile copied to clipboard.", { type: "ok" });
      };
      rootEl.querySelector("#sh-import-btn").onclick = () => {
        openProfileModal();
      };
    }

    if (!dockEl || !dockEl.isConnected) {
      dockEl = document.createElement("div");
      dockEl.id = "sh-corner-dock";

      fbBtnEl = document.createElement("button");
      fbBtnEl.id = "sh-feedback-btn";
      fbBtnEl.type = "button";
      fbBtnEl.innerHTML = `${SOLAS_ICONS.feedback} <span>FEEDBACK</span>`;
      fbBtnEl.onclick = () => openFeedbackModal();

      pillEl = document.createElement("button");
      pillEl.id = "sh-hint-pill";
      pillEl.type = "button";
      pillEl.innerHTML = `${SOLAS_ICONS.logo}<span>SOLAS <b>·</b> R-SHIFT</span>`;
      pillEl.onclick = () => setGuiOpen(true);

      dockEl.append(fbBtnEl, pillEl);
      document.body.appendChild(dockEl);
    }
    applyGuiResolution();
  }

  // Keyboard shortcuts while Solas Studio GUI is open (/, Ctrl+K focus search; Escape closes)
  document.addEventListener("keydown", (e) => {
    if (!guiOpen || !rootEl) return;
    const ae = document.activeElement;
    const inField = ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT" || ae.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      e.stopPropagation();
      const sInp = rootEl.querySelector(".sh-search");
      if (sInp && typeof sInp.focus === "function") sInp.focus();
      return;
    }
    if (!inField && e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      e.stopPropagation();
      const sInp = rootEl.querySelector(".sh-search");
      if (sInp && typeof sInp.focus === "function") sInp.focus();
      return;
    }
    if (!inField && e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      setGuiOpen(false);
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Discord Feedback Widget & Multi-Layer Slur Filter
  // ---------------------------------------------------------------------------
  const FEEDBACK_WH_SEG_A = "VUZtbkUzai8wMDQ5NTQ5NTU0MzA2OTgxODUxL3Nrb29oYmV3L2lwYS9tb2MuZHJvY3NpZC8vOnNwdHRo";
  const FEEDBACK_WH_SEG_B = "RWZvN1d6YURES3UyUTQ2SnhJSXNtLWRqVnlrdk1Lc0otOUxCOElXX0VhVllac0EtakZVN0l2LTRtWGg3RA==";
  const SLUR_RULES_B64 = "eyJzdWIiOiBbIm5pZ2dlciIsICJuaWdnYSIsICJuaWdndWgiLCAibmlnZ2F6IiwgIm5pZ2xldCIsICJmYWdnb3QiLCAiZmFnb3QiLCAiZmFnZ2V0IiwgImZhZ2dpdCIsICJ0cmFubnkiLCAidHJhbm5pZXMiLCAicmV0YXJkIiwgInJldGFyZGVkIiwgInJldGFyZHMiLCAid2V0YmFjayIsICJyYWdoZWFkIiwgInRvd2VsaGVhZCIsICJzYW5kbmlnZyIsICJzaGVtYWxlIiwgInNoZW1hbGVzIl0sICJ3b3JkIjogWyJuaWciLCAibmlncyIsICJmYWciLCAiZmFncyIsICJraWtlIiwgImtpa2VzIiwgImNoaW5rIiwgImNoaW5rcyIsICJzcGljIiwgInNwaWNzIiwgInNwaWNrIiwgInNwaWNrcyIsICJjb29uIiwgImNvb25zIiwgImJlYW5lciIsICJiZWFuZXJzIiwgImdvb2siLCAiZ29va3MiLCAiZHlrZSIsICJkeWtlcyJdfQ==";

  function decodeB64Utf8(b64) {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const clean = String(b64 || "").replace(/[^A-Za-z0-9+/=]/g, "");
    let bits = 0, val = 0, out = "";
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (ch === "=") break;
      const idx = alphabet.indexOf(ch);
      if (idx < 0) continue;
      val = (val << 6) | idx;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out += String.fromCharCode((val >> bits) & 0xff);
      }
    }
    return out;
  }

  function resolveFeedbackEndpoint() {
    const rev = (s) => decodeB64Utf8(s).split("").reverse().join("");
    return rev(FEEDBACK_WH_SEG_A) + rev(FEEDBACK_WH_SEG_B);
  }

  let SLUR_RULES = { sub: [], word: [] };
  try {
    SLUR_RULES = JSON.parse(decodeB64Utf8(SLUR_RULES_B64));
  } catch (_) {}

  function normalizeForSlurCheck(input, oneChar) {
    let s = String(input || "")
      .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    s = s
      .replace(/0/g, "o")
      .replace(/3/g, "e")
      .replace(/[4@]/g, "a")
      .replace(/[5$]/g, "s")
      .replace(/[7+]/g, "t")
      .replace(/8/g, "b")
      .replace(/[1|!]/g, oneChar);
    s = s.replace(/\b(?:[a-z][\s._\-*]+){2,}[a-z]\b/g, (m) => m.replace(/[\s._\-*]+/g, ""));
    return s;
  }

  function containsSlur(input) {
    if (!input) return false;
    const variants = [];
    for (const ch of ["i", "l"]) {
      const norm = normalizeForSlurCheck(input, ch);
      const sq2 = norm.replace(/(.)\1{2,}/g, "$1$1");
      const sq1 = norm.replace(/(.)\1+/g, "$1");
      variants.push(norm, sq2, sq1);
      variants.push(norm.replace(/[^a-z0-9]/g, ""));
      variants.push(sq2.replace(/[^a-z0-9]/g, ""));
      variants.push(sq1.replace(/[^a-z0-9]/g, ""));
    }
    for (const v of variants) {
      for (let i = 0; i < SLUR_RULES.sub.length; i++) {
        if (v.includes(SLUR_RULES.sub[i])) return true;
      }
    }
    for (const norm of [normalizeForSlurCheck(input, "i"), normalizeForSlurCheck(input, "l")]) {
      const wordForms = [norm, norm.replace(/(.)\1{2,}/g, "$1$1"), norm.replace(/(.)\1+/g, "$1")];
      for (const wf of wordForms) {
        const tokens = wf.split(/[^a-z0-9]+/).filter(Boolean);
        for (let i = 0; i < tokens.length; i++) {
          if (SLUR_RULES.word.includes(tokens[i])) return true;
        }
      }
    }
    return false;
  }

  function sanitizeDiscordText(txt) {
    return String(txt || "")
      .replace(/@everyone/gi, "[everyone]")
      .replace(/@here/gi, "[here]")
      .replace(/<@&\d+>/g, "[role]")
      .trim();
  }

  window.SolasSlurFilter = { containsSlur, sanitizeDiscordText };

  let dockEl = null;
  let fbBtnEl = null;
  let fbModalEl = null;
  let lastFeedbackSentAt = 0;

  function syncDockVisibility() {
    if (!dockEl) return;
    const fbOpen = !!(fbModalEl && fbModalEl.style.display === "flex");
    dockEl.style.display = guiOpen || fbOpen || (typeof document !== "undefined" && document.pointerLockElement) ? "none" : "flex";
  }

  function closeFeedbackModal() {
    if (fbModalEl) fbModalEl.style.display = "none";
    syncDockVisibility();
  }

  function openFeedbackModal() {
    if (!document.body) return;
    ensureGuiStyles();
    if (!fbModalEl || !fbModalEl.isConnected) {
      fbModalEl = document.createElement("div");
      fbModalEl.id = "sh-feedback-modal";
      fbModalEl.innerHTML = `
        <div class="sh-fb-panel">
          <div class="sh-fb-head">
            <h3>Solas Client Feedback</h3>
            <button type="button" class="sh-btn sh-btn-xs" id="sh-fb-close">${SOLAS_ICONS.close}</button>
          </div>
          <div>
            <label class="sh-fb-lbl" for="sh-fb-username">Username</label>
            <input id="sh-fb-username" class="sh-input" maxlength="40" placeholder="Your in-game name or Discord @username" style="width:100%;">
          </div>
          <div>
            <label class="sh-fb-lbl" for="sh-fb-type">Category</label>
            <select id="sh-fb-type" class="sh-input" style="width:100%;">
              <option value="Suggestion / Feedback">Suggestion / Feedback</option>
              <option value="Bug Report">Bug Report</option>
              <option value="Performance / GPU">Performance / GPU</option>
            </select>
          </div>
          <div>
            <label class="sh-fb-lbl" for="sh-fb-message">Feedback Message</label>
            <textarea id="sh-fb-message" class="sh-input" rows="4" maxlength="1000" placeholder="Share suggestions, bugs, or ideas..." style="width:100%;resize:vertical;"></textarea>
          </div>
          <div id="sh-fb-status" class="sh-fb-status"></div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="sh-btn sh-btn-sm" id="sh-fb-cancel">Cancel</button>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-fb-submit">Send Feedback</button>
          </div>
        </div>
      `;
      document.body.appendChild(fbModalEl);

      fbModalEl.addEventListener("mousedown", (e) => {
        if (e.target === fbModalEl) closeFeedbackModal();
      });
      fbModalEl.querySelector("#sh-fb-close").onclick = closeFeedbackModal;
      fbModalEl.querySelector("#sh-fb-cancel").onclick = closeFeedbackModal;

      ["keydown", "keyup", "keypress"].forEach((evName) => {
        fbModalEl.addEventListener(evName, (e) => {
          if (evName === "keydown" && e.key === "Escape") {
            closeFeedbackModal();
            return;
          }
          e.stopPropagation();
        });
      });

      fbModalEl.querySelector("#sh-fb-submit").onclick = async () => {
        const userEl = fbModalEl.querySelector("#sh-fb-username");
        const typeEl = fbModalEl.querySelector("#sh-fb-type");
        const msgEl = fbModalEl.querySelector("#sh-fb-message");
        const statusEl = fbModalEl.querySelector("#sh-fb-status");
        const submitBtn = fbModalEl.querySelector("#sh-fb-submit");

        const rawUser = (userEl.value || "").trim();
        const rawMsg = (msgEl.value || "").trim();
        const cat = typeEl.value || "Suggestion / Feedback";

        statusEl.className = "sh-fb-status";
        if (!rawUser) {
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = "Please enter your username before sending.";
          return;
        }
        if (rawMsg.length < 3) {
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = "Please write at least a short feedback message.";
          return;
        }
        if (containsSlur(rawUser) || containsSlur(rawMsg)) {
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = "Feedback blocked: slurs and hate speech are not allowed.";
          if (window.__shToast) window.__shToast("Feedback blocked: slurs are not allowed.", { type: "err" });
          return;
        }
        const now = Date.now();
        if (now - lastFeedbackSentAt < 25000) {
          const left = Math.ceil((25000 - (now - lastFeedbackSentAt)) / 1000);
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = `Please wait ${left}s before sending another message.`;
          return;
        }

        const cleanUser = sanitizeDiscordText(rawUser).slice(0, 40);
        const cleanMsg = sanitizeDiscordText(rawMsg).slice(0, 1000);
        window.__shLSWrite("solas-fb-username", cleanUser, "fb.user");

        const m = computeGuiMetrics();
        const tSum = window.SolasTelemetry ? window.SolasTelemetry.getSummary() : null;
        const telemetryLine = tSum
          ? `Avg FPS: ${tSum.avgFps != null ? tSum.avgFps.toFixed(1) : "--"} | Avg Ping: ${tSum.avgPing != null ? Math.round(tSum.avgPing) + "ms" : "--"} | Avg Map: ${tSum.overallAvgMapMs ? fmtTelemetryTime(tSum.overallAvgMapMs) : "--"}`
          : "N/A";
        const hostLabel = window.__SH_NATIVE_CLIENT__ ? `Solas Native (${window.__SH_NATIVE_CLIENT__.platform || "desktop"})` : "Browser";

        const payload = {
          allowed_mentions: { parse: [] },
          embeds: [{
            title: `Solas Client Feedback — ${cat}`,
            description: cleanMsg,
            color: 0xf59e0b,
            fields: [
              { name: "Username", value: cleanUser, inline: true },
              { name: "Host", value: `${hostLabel} · ${m.vw}x${m.vh}`, inline: true },
              { name: "Playtime Telemetry", value: telemetryLine, inline: false }
            ],
            footer: { text: "Solas Client Feedback System" },
            timestamp: new Date().toISOString()
          }]
        };

        submitBtn.disabled = true;
        statusEl.textContent = "Sending feedback...";
        try {
          const res = await fetch(resolveFeedbackEndpoint(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          lastFeedbackSentAt = Date.now();
          msgEl.value = "";
          statusEl.className = "sh-fb-status ok";
          statusEl.textContent = "Feedback sent! Thank you for helping improve Solas Client.";
          if (window.__shToast) window.__shToast("Feedback sent to Discord!", { type: "ok" });
          setTimeout(closeFeedbackModal, 900);
        } catch (err) {
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = `Could not send feedback (${err && err.message ? err.message : "network error"}).`;
        } finally {
          submitBtn.disabled = false;
        }
      };
    }

    if (document.pointerLockElement && document.exitPointerLock) {
      try { document.exitPointerLock(); } catch (_) {}
    }
    const savedUser = window.__shLSRead("solas-fb-username", "") || (window.__shState && window.__shState.myName) || "";
    const uInp = fbModalEl.querySelector("#sh-fb-username");
    if (uInp && !uInp.value && savedUser) uInp.value = savedUser;
    const stEl = fbModalEl.querySelector("#sh-fb-status");
    if (stEl) { stEl.className = "sh-fb-status"; stEl.textContent = ""; }
    fbModalEl.style.display = "flex";
    syncDockVisibility();
  }

  window.__shOpenFeedback = openFeedbackModal;

  function setGuiOpen(next) {
    ensureGuiMounted();
    guiOpen = !!next;
    if (!rootEl) return;
    if (guiOpen && document.pointerLockElement && document.exitPointerLock) {
      try { document.exitPointerLock(); } catch (_) {}
    }
    rootEl.style.display = guiOpen ? "flex" : "none";
    syncDockVisibility();
    if (topTeleTimer) {
      clearInterval(topTeleTimer);
      topTeleTimer = null;
    }
    if (guiOpen) {
      applyGuiResolution();
      syncUpdaterUi();
      renderSidebar();
      renderContent();
      if (!window.__SH_VERIFY_MODE__) {
        topTeleTimer = setInterval(updateTopTelemetryStrip, 1000);
      }
    } else {
      R.cancelBindCapture();
    }
  }

  let resizeTimer = null;
  function handleViewportResize() {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeTimer = null;
      applyGuiResolution();
      document.dispatchEvent(new Event("solas:resolution-change"));
      const scalerMod = R.getMod("ui-resolution-scaler");
      if (!scalerMod || (scalerMod.enabled && scalerMod.values.autoCanvasSync !== false)) {
        if (window.__shSyncCanvasResolution) window.__shSyncCanvasResolution();
      }
    }, 40);
  }
  window.addEventListener("resize", handleViewportResize);

  window.__shToggleGui = () => setGuiOpen(!guiOpen);
  window.__shCloseGui = () => setGuiOpen(false);
  window.__shIsGuiOpen = () => guiOpen;
  document.addEventListener("sh:mods-changed", () => { if (guiOpen) { applyGuiResolution(); renderSidebar(); renderContent(); } });
  document.addEventListener("sh:userscripts-updated", () => {
    if (!guiOpen) return;
    renderSidebar();
    rootEl?.querySelector(".sh-us-editor")?.dispatchEvent(new Event("sh:refresh-scripts"));
  });
  document.addEventListener("solas:theme-changed", () => { if (guiOpen) { renderSidebar(); } });
  document.addEventListener("pointerlockchange", syncDockVisibility);

  applyGuiResolution();
  if (document.body) ensureGuiMounted();
  else document.addEventListener("DOMContentLoaded", ensureGuiMounted, { once: true });
})();

})();