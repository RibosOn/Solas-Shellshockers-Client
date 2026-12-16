// ==UserScript==
// @name         Solas Core
// @namespace    https://github.com/lanrad/solas-client
// @version      1.4.0
// @description  Solas Client core mod for Shell Shockers: Right-Shift GUI, Theme Studio & Uploader, built-in Tampermonkey userscript engine, FPS/GPU/Audio optimizer, Lanrad Stats Mod v3.0, Crosshair Pro, Shell Helper Item Organizer, 3D Photobooth, Account Switcher, and Fun Tools.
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
// @icon         data:image/png;base64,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
// @grant        none
// @run-at       document-start
// ==/UserScript==
(function () {
"use strict";
if (typeof window !== "undefined" && window.top && window.self && window.self !== window.top) return;
const __SOLAS_SUN_ICON__ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAALcUlEQVR42u2be4xcdRXHP7/7mNfO7HuBtvQBpVQUYoAoVKJEBRFBSE3ECCSYCP6hIf5l1Ghi5GEMGh4xBhSIiJKg0cSoMQEUiGkbqCX4wAIVaJd22263233MzmPnPn7+ce5l7tzu7L0z2+6COMnkzuPeO+d3zvd8z+N3RgGaFXgowDCar7UGT6+MHCuigLfLw1p2jSux9po+uPUjYvWcBXuOwE92LL9FrJWC3EgRbr4YGj70ZuHZ/4gC/ucRED5cH45VwfHBdWF2/l3iAlEkmAb4wdFUb2MFmEbkzQqxdSccY0SUqTX4eokK8Px3Dqt3Gk6tJLbuy8E3LoOcLUg4UoYfPgMNV77vFgw6UGz49JeIqhCl566CL22BqgPFDGzbC4/tElQs9BuJCChk4LoLoJQF24DXJuCOJ5t+3LXvKejPCwmWMlDMLk0BIUqHe+ALFwnBDhfks8d2tZc1UQGehmMVcLyAuEx44DoYm4a7npbP0yBBEfimAhMYnYYvPi7XWgZMzLUSoSYdKkLLn7cKbtkCgwU4NAM1R+5dnl8iCRqBpXpzMFMXS33uAtgzDrd3gAQdKDPU1FQV/vDS0n0+tPxAAW66SIxVcyBvw1BB3GBJqXDOhg+dAaeW4JuXSdamgco87NoPB6bhe09JXI/fzAgYWWtY1Qdf+1hTG0rJM3wfcoIfZIa7x+H+7U0uIoaI0KfPWwVf+bAY6cK10PDESDvegF/sEqT+42D7hSYioO7A03sEAbddKVnbzDwUc/DZ8+HVcfj+nxe+1o+EINuAredG4BARKFyg1qKEUhaezMKPt7U3jwpWtKoXbrgQpmoia9YU35+swp92tyKwKxcIqzbPh1t+BaeV4FuXg23C5JxAOWoVFVjmtF5BjGmA48JQHxRXh5qJCRUqIECAbcL5Cu6+RgTImfDPg/DT55uIMBR4iMWPVmBuXoy0Yy88shMOlwN+SAiLVtpwVWlIvj6QhzuvgoItgvbmWgkzXIyp4Jr3iRCuC9kCDPTHFKBbf0j7weIMsBV8+hw5tdeGjAEPPNe8v+8FyDJhMC8KGeoRJDzxykkoh0MkZC344DpZmKFEMTtHYbgI375CoO64MFiCK7cEiPDA7IHS5sXxqP2AHwxoTMPsK3KqbcL+CfjL30WQvAUvjsFDO+V3379aOMg2JQLsHk+fsVqdJi7VBjz72sIKuvocEcJ1IJuH/oHwQqAIDCYoOUSQAVkDBnpBB0S6Abhys7hIbxb8wF2OlOGpV5e5IWIakbK2RzhhpA+uuFhQ4rtgFqB4TkR7JqieRbQbPzbAn5WXyoTGFEzvaRLqviPw/Mvw4iH42a6mPEm5/wmpBj2/GYZyNlz1XigVoX8oOKEB9AADsUX6CQqIvrfBGGoqLwMMlAQdhgEbFAwHJnzIb5/qntRy2FAi30wNtA2DDqgcsDGwuBvDWpLl/cgxqjAHlA3WJvDK4B6CegOma5Lzh9GH5VRAmP7WGgFxhb6uQA3EFkQH0G+DCGWBOShE6Xlyb6Xlta+776NZ3fb0hovw3U+K7595NthFUGeLv4aKSAX1+DFqeR37zAUzC8bZMDAlGePH83B/DnYdhId3tmaOJ0cBgTx5Gz6xWXy/NACqAPSfAMvrxb9XFqh+yPpgFGGthsFNUPe7Y3Wrmzo+9P3pmtxhyAHDDXzeSFiwjvl83OIkfB98ph3wXJh3RI56ozsusLr1/boT8f1QUNWF5XUXiKBVQYpmXtApF1gd+34P3PkpGO6DszaD3QPGZoHmcQrwY0ed4nOV8H2gcDMPubNgaFoyw8tzUgTtHIOH/5Y+LHaMgKwNl26Evl4o9YKR5Ptxq+gE1tcpzgujQgmyLlCA1QPQeybMNpaAAKWSEaA1zNbBzMCQK4xvRH1/MR+PJ0T+IohIOi9wOe1JrdFwYbYWhOUU6wl7EFbcvxfz/Xijo22So1NkfGmQsRgSYpyjIuU4pM8KrdCyvTm4Z6t0VtxoHA/q88NluPW3QjY6LF2DJ36AgHZxPMmyuk008Be5PnLOW7LopmEuOQO+fpkUb1Ek+L6s9XcvwYM7IgiwDbhovezZOV7zIq2lBB49liLG6hTsn8QBi32exC8Ru40Uhatm51vR6vnSK/z3eIwDNNJVyVnHK6BhwVxjgd0WndKn0yCg0+tDDvCb3BRtwTmecFV5AQXYRhDG4xyQteQZ9aUQARkzwdBpLJs2P0jy/RTxPmzeNLzjFZC1pRUPYIXkNlOH6x8Vf9e6lQOUkhuFZbCO8UDb+N0Nu6flCh35zTA71OLjANteh8vvD97H9gotA47MxRDg+fDyeLpaoPuNuw7OS4MA1f4npmowNdZhHmAk5AGe3+y6hCmxjpTBi/qyTunzOqEqTIgCOtKU1Uk61jEFLBY71SJb0B35Lh1EgTTltG7Kp1SL56bKBTruo9gmrOuHNf1w32egtwRrzgAjD/b6JSIgre8DTgXqEzA1A5PjsH0U7t0uHaJD5ZNYDToevD4J03WoVCSk+JVIR1eljN9JGWA7TgjDnwtuFRo1qNVlc/X1Y8vUEVLIxshbe38qwsgqRUaXNgNs5/uqiV+lJORZZjN8dzLQ0VVP0I8kHVp3Udd30iJrhwwdCX2Ro7Fcg5K2Cat74fR+uG8rlHrg9A1Sp2fXpsjpSVHtLaBcpwK1CZgqw9HDsONNuHsb1FwYn1vGrrDjw+iUkE61Knt5XjWwQJwL0uT6OuH8SPnr1pu+P1mBfdMs/5hcGHbykdRZmbIrVHlVure5dScoL1Dg1mDusMR7I9iXNA0h4W58f0kKUJEBZ19LZPCCRMT3wK+3Ib1Os0a/uVfoe2J1pSSV9X0p28PfVV3685JHcy0DTi3CugH40VZhY8+BXB42bAzSbBesHOTXpOgPRCxePhTMJSmYLcPeA/J1wRLfv+uvUHfhaHWZXEBFKq1oIjg2K9vT5aqQo9OQrWm32lSASmpwcLzFnXoQVRXU6zAb3M+3ZTjjwGzTCNEI1cn4Xvr5gKBzNFKER66XjRHLhH2TcPPjcpNTi+KPrg8bBuC+a4MJEQfyBdiwfmES9KN5vZZrynOwd7+8z9vw/H6445nA34F5Tyy/ZT384FrpZfTlZSzmtifSL8zqhPBMJVNXm0aaCtCRBsSBmdbrZiuymIYTIKIW6y8GcI8rwDdgvibXa8DNiMUXSnELGdh8imSmQwUZiLIMkdf1kpVgpbX8UB5+foP0DD0tkyGFjCw8Xk1qYKICN/46GJHx4cxBuOfqBRQQRUBAqrkMvDAG33mqmXnW3dbenmnIAn0tHWHXl1mhD6yF7V+FP+6G21MgwUqb9BSzsHFYEFB1hX0brjRK4rtGISKiFsuYMFNtVYCKKEBHFNBwxeKH55K71L6WJMjzwLBEzpEirBlrdrGiMqbmgOhO0KM3iuUHCmLlfAZGJ+Gmx8T3JuYWvkloPR0Q1WA+1jbQx7tZeN28K7CO9/EXcoG+HFx6Fty9Febqcn15Xoz0+3/JQGfXs8KWAesHpZVcc+SmNQfKdXhjcvEuURwR8VQ1Gk26nUivOdL6Pjgjx4YHGQt6MjK+M1JcXMZUY3KuLwvIWbB/Cm78pWjYVEHk0p3N8vsa3nMKPPR5uXfRhp1vwpd/E0FI2lAW9Cxf2A+X3Asf3QT3bpUdY8dPVqyVZje4Gmw9W4a0mkePySI6zaKibbSwsRJOi49ORSZGO20zaqlJKg04PCst/EpDOGDe7VIBoTBHK3DNg02Gd/1WjljKiM28KwrIGEJ8LLHhqhQ8t0+QEM4xVBuRIc5uEOBrITlO0t9bos8lN5y1hMv6iW6JxYXTb+P/DB0nrz4BecDJWvBb7XV9Yv8sqfU75G9ztin9RNtsLWh4t/xxcqoKjpZp8nJ95QyxIh5tGs1RexUkSuX5//97fNkf/wWP5Dyv0DkH3QAAAABJRU5ErkJggg==";
const __SH_PHOTOBOOTH_HTML__ = "<!doctype html>\n<script>\n    /*\n        Solas 3D Photobooth Studio\n        Rebranded for Solas Client\n    */\n\n    window.LOFT_URL = (function(){ try { return localStorage.getItem(\"sh-asset-cdn\") || \"https://x.yolkbot.xyz\"; } catch(e) { return \"https://x.yolkbot.xyz\"; } })()\n</script>\n<html lang=\"en\">\n\n    <head>\n        <meta charset=\"utf-8\" />\n        <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n        <title>Solas Photobooth</title>\n        <style>\n            :root {\n                --background: oklch(1 0 0);\n                --foreground: oklch(0.145 0 0);\n                --card: oklch(1 0 0);\n                --card-foreground: oklch(0.145 0 0);\n                --popover: oklch(1 0 0);\n                --popover-foreground: oklch(0.145 0 0);\n                --primary: oklch(0.205 0 0);\n                --primary-foreground: oklch(0.985 0 0);\n                --secondary: oklch(0.97 0 0);\n                --secondary-foreground: oklch(0.205 0 0);\n                --muted: oklch(0.97 0 0);\n                --muted-foreground: oklch(0.556 0 0);\n                --accent: oklch(0.97 0 0);\n                --accent-foreground: oklch(0.205 0 0);\n                --destructive: oklch(0.577 0.245 27.325);\n                --destructive-foreground: oklch(0.985 0 0);\n                --border: oklch(0.922 0 0);\n                --input: oklch(0.922 0 0);\n                --input-bg: transparent;\n                --ring: oklch(0.708 0 0);\n                --blue: lab(54.1736% 13.3369 -74.6839);\n                --radius: 0.75rem;\n                --radius-sm: calc(var(--radius) - 4px);\n                --radius-md: calc(var(--radius) - 2px);\n                --radius-lg: var(--radius);\n            }\n\n            @media (prefers-color-scheme: dark) {\n                :root {\n                    --background: oklch(0.145 0 0);\n                    --foreground: oklch(0.985 0 0);\n                    --card: oklch(0.205 0 0);\n                    --card-foreground: oklch(0.985 0 0);\n                    --popover: oklch(0.205 0 0);\n                    --popover-foreground: oklch(0.985 0 0);\n                    --primary: oklch(0.922 0 0);\n                    --primary-foreground: oklch(0.205 0 0);\n                    --secondary: oklch(0.269 0 0);\n                    --secondary-foreground: oklch(0.985 0 0);\n                    --muted: oklch(0.269 0 0);\n                    --muted-foreground: oklch(0.708 0 0);\n                    --accent: oklch(0.269 0 0);\n                    --accent-foreground: oklch(0.985 0 0);\n                    --destructive: oklch(0.704 0.191 22.216);\n                    --destructive-foreground: oklch(0.985 0 0);\n                    --border: oklch(1 0 0 / 10%);\n                    --input: oklch(1 0 0 / 15%);\n                    --input-bg: oklch(1 0 0 / 7%);\n                    --ring: oklch(0.556 0 0);\n                }\n            }\n\n            * {\n                box-sizing: border-box;\n                user-select: none;\n                -webkit-user-select: none;\n                scrollbar-width: none;\n                -ms-overflow-style: none;\n            }\n\n            *::-webkit-scrollbar {\n                display: none;\n            }\n\n            @font-face {\n                font-family: 'Nunito';\n                font-style: normal;\n                font-weight: 700;\n                font-display: swap;\n                src: url(\"data:font/woff2;base64,d09GMgABAAAAAJjwABMAAAABUpQAAJh/AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoQAG/5SHIouP0hWQVKGVgZgP1NUQVSBKicyAIUqL3QRCAqBt3iBjzgLhEoAMIKrKAE2AiQDiRAEIAWIAAeMG1u8OlHDpiKo3XO3DQA+6W1an3GwbdiD7igaoOovnI2wYeMAAFGPyf7/z8nJECVxA0S1618JyVOYE4KzMrlnaAixmHluQibnwQx3HtDcq1l3sbLZ0zArCWNBMMshItnlx3LZuDklOqc7JjRIdlMXhshy1YXFcV11I2YQYxN2XWyZEiJKWAieoQQiKEzjt3CJixfsti/I4pG/JoIaqeV/y5Fn5G15vuTWm6L+8jOnbPnVp3d/+GWLAHd2NEXGlT6Em/47IXKBACGIFq8YpS01mXknamz72sEXU+1EGaKlViXb0pAQRjgEGg1DD4GGNKRhzYhG4pFMcmRO2JEVy/Y6RoyDJkjshJ14/cnvmQMOsBP2AG5zwDwKFkZhBT4aH4U8q4ZUm4BVtI2F/+EHj1FgYfQj8q+c1feSBWTZXNAE85cZqjxw2tgTnfZMCD3YWGyUxakEouf9e6r6vD8gIyKSVkImIFI20QrRTriOQFzoq/3I7jc7e3chJAckU57JR8kI42Pzh8ep1T+DLMkCIEuWQSZM4jjQ8ky3A7yA2Iyvd59wEXEQ2k5TTtMmtqzqRK96pcuk0mUcMhLQkGxw8Bqh1PA8HMt/2WWnsYG3Td+AfNbR4ADeUYevq74iUWpW0/OnMWb3X9GndaxPexq7ySqnKzMSDBAvIobezfeuVO9gGnlqEkFqT0yX/IbNI1XB3qB1xKqahiloebkZN/IrADQBWv4X5hZ6eEYz+RkTuSJDbMiQlSH+/0/NqN7c849mUq3jtGIfR6mVWttwdgFdQuwvaeSvrz86O3aKrDilO73bk6Lx1oKCt/UCS0V7FvDgBTAMLQBgOVqI2t+XqnVtkHoQ5EmfdPo9s+Fz4ufElrfmHlI4+nDc2ADRZIOkpAYgSr8bovUBiaomHKpBiVMQNdpagqAs0lEsOQV6uEmT0wNEuj4gy9NKO5jMDTHJ2hTDMcXbdY97ua7//2qaLUARChtDp+1W/Z5edK5jVQMX7+Nh/nzMZIYhKY1CyvM+AAoAhwqZSznHKoRYNa58tmlc+bis7C3d2pf9svISsNXp7KLuiAdUI0Q//va+HzY/B6I9Ln2+NmZTmiJBHHGCiCTy3fTY+5/are/5/f/r9ONn7nM+trHVqFEVVRURsUTU+Rt7rTzU7N5lf7lv5vJrz7WNUQRERIQnoYZ2ve7MgQWoTrqPw3CBYybG6XDnrwCC6QdgAC4D8BZbVJQDQR1riRwcSxwJtfISwAFasTOlIzogOps61WU0f5CxvHLM0SvHBpNyHIOfM8exlppnyG7MXvswB2MBi0w0sNiJF5aECQiCAuoAVpRFX0eawwK9rLsLQWJhIDPh48hkQEaa5nw40pchAZy+yZY9vbi3rXvrA0ABxA3euNfzcHiTrck9daxj1nPnzDl3z70rfxlswm2TtYLksuwq1ahWE5W6M4iyBiUxxYzQlzGnDvO4L0IRiVgkSOwkaA8dZGOvnx1gQ2yEj/EJPiUGxJSYkXvkPjWgDqhD2qJt2mGIuozHIjk25AIuz3v8Aw2FglAUS2JZjCQsk0H06taahhpmDauWU8dtIDaIGyXNimZli6pFjSFixBgN3kSwEIPDZD7wl4+yUzwmf1DBNDLjcdfWhBJppuMBPBpH9U7LcpJvQ6gzy/yNT0xOUH7sxFAvKD8tMtIPynEASo8Qo13ZqR+H+gF291oJ0Kf39KtBOchsLUXDReSlLQO7vcmpAlZSJEkRzolfMRcxo9jnJ/MDhzJgR6+9BVAMp8+sPdhEWA0FvtgYID1DEE24cF+EQH1yyh5SN+WnDqcYi567BCMqSgG72xwCJffqAwC2SPk2aqVF3KQg/X+I9TX9x1PuyW+v06B5MiS0VxjXqCWw/AwAAWBQAFiuiI4R2Ur7/jCtWvrVoPpVxEJuMUg23DhMfcrK/w/h+H5dLPI/Id8+NW27HoHtgm2AEWBRcPpdeP/cUtjh5kevmH9s/u/zv53/MTdvambeTJmxg9KYeWlGp1evtW6qp3BmZnqGcC7GVCyH+6q/+ob6t7Z2Sxtb28Ut7bTm9b0e6e4Ot7tNrYTGzK7oSJst+P7xz/hmdNAnj3FoR/GQjjSXNyjl86+M7hGGT5x7mIZ4ZEdFY9/QOQfY3/UPYJ9XLz22NldfFWh0S6VVfFHqVg3UD7UC5zajTKXM8UH+q49YkTJLMNDf81N60xB9iiONKIxcSiohOLwzhsjDTU3iMULJ3sH5fzmqNdzn768754Xi/r8DGi+7T0avZ+2DhdPADmVrxHRSSxwHy5bY3sAOATshUdD8UHuSUba+/RjY6ug9LxoFelXSOJM7TJPZ4sxdYEWKCALVNf6Ic3KQOJjIbgvh6wQwY/AxtRDzcn8Asi+Gu6khlVsDkIH+G9KOPoNtk/zYKpsKT1+O4OTHJeRfxKM5gM8tD18+7h2A1nc8Y1QLay63wRYbvZMG7tnSbRiZc+fOq+9o7r5XL4c3aOo3tI3e3YNA9gzg1sg657HwN99gfrAeeOEBTeD6aw46HVbg5eLwj0Mv5wYNm2uePEtCRC2IDwcRBw/WuWARec9B3a27UZ6LgIbz9gzl2Su32JeQ92+4Jf7h6soizLnR5umXazh40BZsj1q9ehxgVwlARXdddST54Wq/VlvO3ABhDVHkMtFazDEOnh2ML0VNbtDDTinGaZ19bv3QXvFy5vuiFNv3uT25JBPphRPsYLK2Kg4cfBSA/D8y5/wiUoKLtNTiK1HXy/VvQZjBwdhwIh20axODK1w7skIfKwochnyFzGRFS1detV/9jx5uW2d7jYnrjwB8RM5ddk6VHRWROQpQv6BQcOOktAGVmw94EcFaKKDvzevipn0wlBXQ9/KCXAPIbRR1golhLYWu2ZHtipgTPqDC3My2LkIDL7xI1LdhyrYjAPVriPa9rAxPCo6+E8PClDVK2kFwu+2W3opcShWjAHVHjMy5S06xdo8nwjVo6BHHqNilD6KWpmCsNjm45Dnxs2Bu+JMmwsFKN3kxClB3jwfUMgklIex+NoSA4JKp3vOjf5t6wHnT7hzdR50E4fbylKE2H4gaACQRCWbzGyOf9pyYBfa/FZooBV38F0h03nOgBup3vevZoA6QAeMbNPObqFXvxkuRvQOtOdLCTjDZtD1WE0YMwi+3Bp35wuErbHedJ+zf6r0KYiK2ZZXUhInp494u4+xYE0ty2Pe0I3KtUbfhbP6pIVSLMXJV4TxN4SFpqTrLd9dQ+/9rk/Pjd1cCH+faB+tPLFeSs9L3ZJm3zElr+bwT8Sp+nGasEkq3EnwvyrvT/4r+Gpvs6+Z6mT789IxXP5505KRBzJR/NFu/AT2Dfpg+6/Aopyq3DC6nch/jhGmqsBxZErIs33/Zlbb33Mwzag4ytAH0N54LrxhNUNc6UoZrONjVynxrkXrfjZE9KZ2KZt23n2qC9zgpp1Iahe323cs6nvEmv3RBf+kTRsz+ZCgJzU7VUuacbIu6d7vzk4wrKeUln3PW8tggM9KG62fDK5I13FapdyEnEsFXT5KujJqsHdCd5qEkua+Okkbf849Bcx6fPKRZvC113ggp9m6zV0NShXbg2RefRJ3pcA3KjCeZZ2uoMSz57R+3lVLqmpM/VVPjdEQDZsqAMjr3HYBJZmhC670clH2ZX2090gXq7GT3jHub4E65D7xJsLfL2WCDupF+HOeSlvMzPZW3LbstB/Sj2aPlZ+K2Hqt/tOmHyerPknON+mW4OCntz2MpUyfyyvLyvYj9xls84ztqMfPIdjpAVpz5WqNS1vS6qWkhc0+NZLRPM1pn6SIp18bdnKyeM943CmvpGavEqlCT33rVJ6Q85rm6NAk9IjbLgqQd55cezc9uE9Ws9TdsDI5GorlhhrDHTnPM2ueB6IA+9FdmNVC9ByfsFqRmeQtSfpHGiid8q1WsC69I0owkxfncokE3btebhCmX5S5RJtQYTyIO1LGso7WghWc5t2RSE3xzKWq99jSw+iQwIdO5KmgbNE1R5ntm20Yd4aXNX1TQSoZDWQAKG6tcYFG6BwQ/YwvbePfwzu5p6k01iaAH9LRyO/uoVpTbXZCfK4yRRVyfKivE3UDR5Bwj+iyQKsm3JPGmlqWxtMzubZed8+hUYcqM4h2TNPoFp+7SoNvFI2oN7RHosOFQnfTHt560h3DkEpQ52fjXR4+fiLzKBvNjlPXYQb9U8jXsTeFTIxngT49YIXHbvvqy1sNKOtQrHwaX9OnQoHf5NMyOLRkkkalF5NdyIZtdDqskf1IqRvgsRZcIHTr74V0kXEi7WP4RJViWBmRA9suQ0883tGrLgdWwRzMVHoYyany5OhgV2L4UDuISXLHXoVGhKedcgQ8yLcPcvAX00VE57L+VYOTDkxot02zTCtI7Er/Je1/3895NvuA/N2GdjCYD7B+8LNbt5+pw9mRPAcPqzUjKxJlonYpnbgOZ0RPfrAGzrMuMESYJ3TdUjtYEvbX6BvSRs9DZL6J8O66pTNRdYe9CMUGIvBp9PcYQch3lStnUDeSVWDxHutylFI4EmyJLlWM/Rh/uRfGO8lWuAN77UC+g0ACAXMXcST8JU2WpGHNzocwneZfI5EH5jyhtxIs69n8rIW9aoHcUxVJ0wrrHMkQSnL9rXslArVHZneyx8oVxshFyoM27/gkUHuHc9F0pNT4goySDGy6AO+BipH1Nrl3ylMulnNUt/UlyTrQWDb+njqLL/BGG5LBE+kKs1G4HY2Xau+8RNSkyjf5wnhXrGEQ9kQSNzFGq5GbTglVy5NSxScaZW2GdqdITlHPTUytVXru7H9g4U1LaqcFzddOfEkA0AzhHWI564lLUimz2M9IlwlOgnUS6ANI8tyEv0iM4oHXd1MT7P+cciT6kBzd2ho9MnR2PsLxwZEovp9zxh35mlsefpUeAd0jbKNNpKGGO+COfFucx7gfynzJKz7+PyyAdQUGudnUZRB+mXA5RIBEeGX526feK2elR2TObfMP7hIirzI20uBKxmRWZwP0QZxJolUYdz9mTp73PmqUvS1XsOup85p0Cn0Y4i6gPthnOepBlU44IwaD9vItBWRz3XuaM8j1CB6GaSut8bPf5JVRBG7Fj4ZjiAFZGyJ7LU1lbph9rfPNMVIgriOnn0HzoIWsHxw3w4iFXGlLanapt7hFe2zDfJVKhy8XXjLdLUKOe1t1aivey7BKwXuHNhR30neQ6UwRHOJ7RuzhHMYjATJ/jE3pMiVgKJVVr4C3GF1EDZINvpruqqaVrssdfutw7m1+y757YhrbZt8t60TrasYWUtT2SXQt1DiV45dzSze7zi+B9V9+leXdPQsqdq7efRGWs2/DsUecDRR30pLgwDndymlnSlN4m237u8WYewwlXOuIEShwD5rGNvhERBAcjafI58iSxK/3I1zt/skRNndrHfZk9Bjk4BC5jdB4joX0p60BZpkajB+k7W9TY2sfbNLBI7TReqSDK+V/vjKImePD03XeT1rV4xmxTfmkKsycrwDogPczfGveEq7quJ7ieJDXQUSI9WUKOZb/kIaVwYyKts6M+opvrss+27EJzR590CvSXqZT981I/850umlELr57uqfL/9AqfET3lfsL+iqIFbq9uGodHDjPFDS/vJHisCqSdd0KnZR+cy2ll4HdIoZL0KQW99zqSuz75e3ij1P15hSYnfv6vPPPz1z6P63/gZwf21muq5UgsEUbhJSPmOPLsy7HN9k+kR8J1Yh/C3uHOe5tvSfBKcj8hM933uANvcFl352zVbmRdhcrKY3yVTrZy4C6jVbOrySXWHpzv7mO6WXrCBuMWfXOpAJ6fkpKfzo+6FrzlFiDk1qWmlBvaKOqd21WexyIbsSO+wz/ThqnQGCZLP3ckZsE83tnzPVq3iHtENCaS/DlcBfkPFMi9e0cf1h0amXRghdAV/X3IfxuDRNuornakOjc53p0ecZLHPO48T3rOBV7wksu84iNX+sTX7vCfn+1EIYPBOrWM0IvVEEC+mwFMw3RMRCX6MAtTsRyrEIITDE1YAxM6JATQhcXohxsL4YACDfVYhkZkYIMfUZShFQl4EcMAVFQhjVEw4EOErIL0l/0/i0GxC6DNKr390kbmaW4X7BQgpxGjpVxos1fvd27iCGTdCD5UwiniVDk01eZa/F5YsUInT0hN11MndaAAt8GVnbHxVatgwmAKvpAhrVyVajYSCRi1ksoGdUOAL8LHDZSXxSHhM+HBrExcpRosrpOqCopTHseSqF/u6GtIlrGI89iK0AK3r+IN5daABGfZm7C6RbUa7G+w8hFAQaOWzQgJtFKo8Ngx/HgosagJLMR7c8hFuChWakjo4+eYdM3c2EJDup2WdUhB1oWruCRwIWozecNYhJmSLxSW1ahFKzuJet67TQZgh3pYDB5kdwxUlPH44JzHYoaow2zvVis1VF2/P99IagCRTmdSfwg9w3du4JeygLH4SZd4lm9+h54acnMOWcnhp8oRUWM0BycXNw+vDj4BI0aNy5qwxFKbveigQ4562Tn6JFxsIhO48eC4FB8AHVjLqwQgZksNQBYA0PDNxDltHERpF1Zf03bsvvEGuRLUxE80lZHlcJsRAGaw38MBJ1xwkyeezFtKPyCANPqwdNk8bUmvCOnBpUs4wAEnXHDDAy/8CCCNPiz9KMc1OM9rkM5wAc5JLg3wpnZ1ZJK8jjfwZpaquwQYA/7nqyAGosGElLMzbMCbBaT8nWQD3sG7BSCOLCgtgBN55JFHHnnkkUceeeSRR57yL1VugwuWSbkEeDOex2VPykAzNaKRntgycunIRcfegHBJ3P41PbIs+7wD5m+472wC3XuY1Dysaj+HUXr+fT1EzPAYbK1WL0xmEnFGUyrunenk5cWxb3tHwNixsb4B0Ht/v8f1Z/pA8tQZvAUInJbuigD3aZlYL7ANYNhdfcZo3xCQokgrQIYClVy7Mzo7Byebz0au9R1N3u6EmtkPyweRv4Bf/MZEd2miF2Kb1rCJ12gp+zypjCL4exMzFJKEiBpdyuR0o/bBU3h0oopo1wCP0FkVbmC9oyM7rjmvLaDgqwBybCX9S/vUPIvLBnSSk2iku5u/lEozH3UzUqRr1TDQzWeYAcAPqVw5nLyH6STT5DWIsdR+quY/djuTUA5josMd53FPxh33/OJMSa8RD12niQgipGEe5q0QuJnIbZtrxPmMDe4YObvQd1IHQnpn1cuXvhtpGhYkOYD81lfJc4YhXhAqAztUtiup0whifhky8YSalIy0SwecdmDKUa97K3oaHWZvyDBDYYvt4+1KIwIc6uOwG165m8tdnJONhhz0fr+vJOE5UafRoe9rClG/ysS5OnRq6NLUrUdvRM74gxWYRpPZMBpqgRjgnTQashupvfYNdzA8pui/fwRJEBJPuzSHqXxE6pTFQG8AzJY52KCwSJlqxK0r3zGZHrkh7RoO5BtEroR9rQu3byA7naWaAOZdkao4hkKP2PvaHa6rcoAkX6T3Ue/YPzhPkgLeSdZGx6lcd89oEmzaZu12EiyDbI3XhZSqGIUEi6HKZEsPSWRgBJxlbcxSIcqEkBpatUesj9UI1DTp8Tiqha0VaSa0YFGuE0xpntLBqZb9YKuoUz3uya/7qJg7gIkQ0SjhCr5rWmC7VGmQ514LP1R6JxXdSJ0N6d6Ik8FWpPFOIzydQeKXOgcd0esxfN2oi7Tzz/HC6SCofOzMT4bjFKTna+DRLiehQ/jwE+MnCMAcAAGAiQAA43DwewaKaz22zuqN1mz07FbPbTOzw4bd7dnPgQO9dphLx3rrOO+d4MOTXTvZtVP835kUACiA9FFlXXGsGRv9GwObI1ssJse6bI4L+fBr97x+RarKdaWutrSO3tP7xoAOMYeRNMqa5E2Kr+BDze+/RYOBMFqsHmfAGfEWgoFgJliIVqKd1J+PHaR2spvipLioXmoHzUcPtAYZncwoM85K8voFQ8JR6aKv6PP2qAivHK+wAXpddgAwLp+IHAE68RNYqQBa2TVW5MfU/q2As4D4mNT//7cAfLk1RwC5GwCQT6MDQBRDkhL3JKm7JtELP6dGMvtbjfs5qm9miKjSbiSHkG5jcgAghVcApdGRGmIZGk7OWUKfl6/oQ4ZgaF86K9lPPbQ/i9YGsBPS1gSaGHCKEeJlHn01KOR9twD7AB/Gp1HgeakCURlVfVtpOtNvNYDSkSYSzw1eF/F5w3IBv65NvTaDHuVQ0uDUnIwx1vQWjHGmssQRNLo+usNWbdN27cBu2gN7relALO6yrjDPjfkq43bXwOCBnDAB1jElt92Wbf3SDbu/+RfNAYl+DUo5pWDOfPjAWB2rZr+D2XHoY/IrMik/wTd3YpNLsudD3s1H3oEj/pi8EzDLra3kPlMYm+QuRVwuuc1Eft1bHfORSnd89iEzvccqfEHtlIPecNgR33rtjVIfgxE0NnYmN887Cm8VUSYqrkqNWnXpN26We9X61dq9pNqbPno2WLqMANExsLKxHzI+ml9AUEhYSrcevfplXjmKsQdHeedNuqifwXtyL7ll1JAxAzrjwycg7/ngKf8vgXzunVy74st/PqJJEDdY5n1ZttruZXkoTul7z1u5kvU7wRDk4xegi0lLSKqQ8qsITRpkNWpTbT0FqR7DyCmpaVkYmZh5X/X+ffU6xUVEJcU8cNSwAYOGZKVNIFkZjHEOBhgKxxsaPVWnngmsr3EyYVKIzhfoGpgusC/5kmtKfJ2MkG05D5CR8i1vAZBRWmq/8qHRSkByWBij3AFfI2NV0LVeI+NUMdpExh8irSQeOrNfB+jWzdNAcMFpsT4A/8CA+hPlNkYfAqaQPQOpfbddVFrSlN/TS9eOECMpKxyqDEtEQlxip9t9FmFlBurCyAfrsp17wKrVbWx3QIAhuHZCTEx40ErWRpN6dnRvOBeesUzY7yzl92lJkA5KR/NrpLj/j4X0eHBmpndNrdyKxfY3bdJ7givYLBlf71rzrtmNTam11t2WUgh1s3tLY2HlYTK3qeZsmUxusuruDe7jaj/HksYma/umssnvDH8LNleitFIKdWNUwes0rv4Ou7RkQe08Lds4kafDrBn28gsaLi6pOO6WYnFyRb+fLeD59QDdOZIm2yC8WVE6HVkWfwfHUYesPZLS9ohu3nuc56ChROMkgZ+12KMP3CickjZp2h28JYrLay4rlgKew3FiX8On4wiexn1bWjZh0njmxz2Ei+fnIotVuO5ThO0jQIsUw99+A0xknm2B8XUlXFJF+oGmYadC3lMEGeV/ieKWm1cysvzAusKyzL6cxRZfA81e81zbit9eoW1rZqQ5BpspC2HHszBDdEPsnJnBvM7Ahxbi8rNTUDQQgrPXrkmGEadCYPpd+xVFllUqZiBJ18Hqg4q5g5qmPEJEdDRkRscxqTMl5/WrTJuNx84dV1g5sh1755nQxcC5OKZYJDp1pPBJz2Ka1flmG0KTOQ1KpZ7rkPKix+id/Z1Qb5WuH1vCC/iOdrJM3Jx7S1GW8jx1G22NpRO0reooZGx3Vwa+K5s9dx+ny1pMZEQlXCZvdjjneeR23yLNG+vrDTp4jDP0MCyzW0Yj2g1HcEcb2YDKAev5wSNF2OA/as4zhvY6R9dzlOyr8X2bxhd6rOL023DNxorh4OVrVFXTnGR05pkuxy29Ob21t5K6LGtvMKFfs6C2ump8gjZYw9iGdbpzjAhaN/hM6r6qBeagQtyV5WedfGTP5aECMesRubTb+RjO8SMq7QD2JbxsQ45FK7S5N2/H1qV9V9A0/7Yq1tl/c2GagBv/6g76ATB3Ybyj9fTvwss6ex5Pu5MwQJIeiXD4loaDXbJqZsIb3ryY+uZAXJbQF2mx6Cjmp3jyqsvQDC3EOW1a1ZqoNbdc+n5gcNhfA2MLrjfaFfqoJfDWLKjksJnVLXWTZ8gkhtPDa5esaiG7w2LUPh8D4ipEZIHxpJTBrWRkVw7yoCG0Ysc5hWwbXE3xy11k6NFdcpwL5mg2Ze/LMuy+nFBqxI0Ov1Lq+/ayHlufQsdamJb0Htu+18GFw/UuouZvX4zgjpfeQZQn5basmyDIoPZM/vFx+ZIHit7ks7hBwXWpmVjy+bb+6d28+KFu+lyZ2jz+5UJ4bXgdAeHTM4aAC0k2mtOPErK8coN1X2sxqnUgsztjweWUpDf1Qi7VyZdkWVXpB4EsEXp9FtXPHfMZQ+UhTGxoGU5aNV9zMuv9o+61gilmZBZztoOcVd6RLGqEjjFNKaLnPE6MneD6uk2pWxNd42Kw6HZ2BgHrg+U13z83dsZwByrja8P+REoPJfzCJFhin8tVBAqjpxukTA73FEVzE/0DfG00dhmnNaNhpn6vAyq5HDW0tuS6w6kNTmNFfe4EquE5NNAv84B7mUX8DAOtUBczXbgmWkSJPB6QgX4Pd9ybSCuv8blvoOarI8m1SPrzx2Dv39kGlyfRNtchemaM5uKDfjzrkKY2GuDjAedEN4X9Tmxj67LAbWzs3z34BXg5i1wD1XqsSznjevS6x4/scU5DccqfMQE2eU1SNmXEKUWaYLp2ZWBGFkHCoxjVqpS3SDumv7+7T664GVfz6X2MLXOuFQ+M7jYxZXnuwsQ2+Mm99iQ09+g71XsUDspRzoRvwtI9hS7nrAu5JxDlDPLXLuPms4JqU2NblKH3ldRxG79CUaJLdXeCvwULds7Gjm0ks9cc9kNlo8at2k4D8nrdw3I7LTFwwBn2/9Lr9H0IU9c0QkKxjcI8729RmycHVm3ypgZNCp+oSMIODbOke9C54yw1HFmeBUOwYxlsm5zqAxKbRO/N8ZkQM7Dc+nRJTidZ/xkRF5xFpcPSGUyWSOyihuFARqiiBoq9+PC1bx050LENi9IM4gK1kmMNLxBPvza2dymK123r6RxzLWlk+9BR3jeboVr26oP2/Y2iyACSZrrHtWbkmppRYmV5fF9iR2w8+mV0aSUkH7itrCx3ZfaCAg7zkgrthrM26z8Am2sw6XBmV+QXB/8+90F/d22v+4ECiX2+RGC8fCltcCq+eqHXMq0lW4Uqy2dGdLDJn6xidF91Q41Pd6glNE8yneh0luDUUlozz8NGUhFcj+LlPsfRbDojNwzTvmstR1+kercuc+xJsf1bDbyrrXiS6tyy0rqH56vRJWpobvG4cdajg8QFN2DuB2y+uhuQecpDVQ6BcQdK0NFUy+S35f2PG7bRdR6FJHqvxTBDLWtS/bnOaX40KrRCf/oFMbbjQ7sjnjTjPeHnSi5ABV8ngs7gl6XhfrDB0lbz1u72hzEooenRVCqaRJO2FEn6EYRQuOSqzJKKWT61I42BlLFe0LBdRWXA81Wjx9eurCwopvkpJKyt/9TkSBw4zY/SgQvbH5L3L3UcUgFlq9V0DjwUGGp26ezAxJZrOB/xpcD43ykCDMphktRztlERnDKg5SkMeWZL9/TetcQUgfofp5+jWVSamYWKFFdV3rJujsugE2a8dRTMO1aNtAQ+dUGf/yXlyf3EuLkl4pQrp5Rd8Q0ibGWh2GQdrQl33O2PM85wQ91mPpBaS6gVzuqkXZQAS55mB5EBeecqWiln/BfkC5MsGxydvcJ7rR+A40Jjc5a7AgJinzzMQj5Q1pnhOWbzzHjNaf7L7OUkaPLxAzfrDM529aJ0Y0loDw0EaCG66I4NFviK0d42E7Z6zP7bhLmE+g/dKHhOGuvS3e7LRHLrA9xRwlR1Z+J5yTFBKuUeuNcWIdnH4PTOWYh1JXMmrGjQyfJxVaSvep7WXntlPaTVk5e93DRXTVfn0hdRdFZdNlvzEnXFlziy5pJcx3dJ7xjVgC3/ZPCI2Gyc4IaMBkHTbZTBPRkNgezWGRpoxwxHupKPlKTmHqQ5NzCMlB6ji4TZVFI9E8qjpxdMJd0Ripn0hZW8Qqai4rz77MCuiuGS6GlNQG4X2AE5uVFOumehgVrIgRh2F6bE9wAEAzDEUF0ruGLjMKOupcAyhWUf1ugb4LrH375Wr2xBPLneAEVUFE2f/ZCL6qmMbxwO7Qm1+27nLKPZ8o9jOLg7GPTd8NzBdc438gRFiDkPQ+ClEmTVIm0/dRx0Ii818/SKJqEOW76GU4o3PQFMpyfHJ0bGffZ4sYBzRbQn82/4CwtBb40n8ydxpgKljMLBv0pk4SgqyzcFbZww52FHG2ZIQ83caxlGtYcCA2uccTfzpAgoRPOl8enN3kbsDEbdid/U/74yXyeSQjEPknzzZDn/1aqMa5CD622TSrEWcXHIbXTNGotvVK7nCKptAsjzNN9IKVLLs1bOCbjECc/2sKBoIuNn+L1eKDYgqY7oNGWj4446Jxq7QmAtA4TYbadc5I1K/TAMRc8TQSJNlXUIMyu0xufcy8gHRXm/P7zf76Ec71VcFIj8DQUECHxJDKRRJwc/v4AMWC2z2rjvO7XT6zu1FoS4UzXhyFDs2Sd4ZGouTOcCl9970v6+3fL4v5/xvps8OnNZ3sPj7J1pH/gsf2kbP/fBXJYXMOvurAKsmXQuZ6FdztCbW179+ipv87pv14EZo/b1rvnamb8Xsv/eE9FdX79BaHjXpYirtfNp3PN34E/Ntezv248b/GhotOz4qeRk/9IEDuagII7uL81KlQqZYbd8qK4raq1S+v7wy1X4N0SPU0Yu8l5dw/2Vzzzq9e4CE/nvmJ/uvi5+dSpGZtvFKqtHVVC4Ks/rM4VGw/338PcCAZ3JHNAG7hE+8QUNkDao930CFsFij7sNWwecpOW2wEibQT1CWpWUGtd/ODYSxUjd4wbJU4kkmfJe3OIYdvnYB+uN9YnXB0mWPrqzDceKVdto0x7vUlr7Ifx+0yDBaMaNWjbNpogUGnJK7FWHrSLT7J+d4adkXJDNPUvNjINjTzYlmu38du2yGvCs3DfjNG4dWrPbhSZI+11o4+xZ157UYFk2PZ0tnB0r3/ay90HkPhUhE2fRPlEBNzoi41VgJBepEFs1NtutGv8zPk9tRbz93MrPlMiNytTWfPHj12ht81jnwEckRum/7PUBHIxJQ8Eu6ejnJaWzD22RSaGxKWfjMx2zjXuR8I7Xi/XzlijGkCdeyUtv7SpUU4oaGM1FGDabUxBJLSQemsDTrkLAJfZstQ2INT50E++NR4hyTc01azMYrkte1DYGqKNuP1W5ih0V0ZnCHldgeSMzFatWEQrWucZj2JpxkpZbA4NtuvBat/7FjJJXWIP1tUTnqEHyVPKF1Xn324tFErNrpMCmm4pLldvqRlHb2wJyh1T888PPmwbxRgtuxLJpNrXZyEbtDfHVk9F0NDqKzCc1eZnq+jgYaLfbsW/wY89szH5SJ/Lso777i1HHjLdo4vxlryjc+iNlmCE/vWdeAyYTaTHRKeG4k1Tdfji+a9HQJ9qiNTJCmhv+70uqZtFmoqFMjX/YGbRazOM3/c4PAQfG7CgxNX+ZMJtmCxP3Us26eNyq5OrF7cXRsmCp32Okteh+8egcZR/+rYTUtLIwubOzRSjy4BlahlClNBZGyxLlEZuW3Ky+7asF2FykQqw9hHpDRVQK7Fbu/ydwi3XBlHGMEmrpUm/zxiKbjh7KDgwOZhduElvfNke8aFwGzLmonjMNG4nknTCEqKVxc1XDZt4eBJwWIBwcpfAzQM9FVo/7fE54CIWQtn++peHzjcbd1u6IO6G/2EJ6HYlKLUjRCRTK8PXs1hPlt58Q7Qcr1D1W6B9P9pvD3oI9Mjx31F1O/q3t2p1wuMjm/UaB/MezJ3+Pmmc88YtZ+MW85zJozEUqtNCu+SFv0awMLxv1k476SWc9OhhdT80PrQ9VAQ181ziZ9/Ryz+OoRm7QLoqD5/dFX6Hgc2SrEUeRE7mmqepBEo4Q6y3eR2AoxQK6mkowtQ3peAopUVcxtvxclmqMrfZUUXhaXItZQkFubIVfumnU7L4lJvgSyTDiqHIit3eqKkPDUWK9RfvKGSqxkAHR8DZWyiBUSkl6hG9y3iqqyaJBqMqrlUlIC2hQA6XGxc1FyLUuXPJPEcapobM5FibZJ4XFQxkvRldRk7i1yyAZ/dLV0OoZcJXZS1GmmA9QYFBYl486t0ewdt4PzIgqOKCFlGExK2M2sQc6xUo8x9xGCinjgX5b8XUjqIoH+0EJTBOVsQdNgnrf0/ZmNt5S+50aZZj5IHnlfD1FUXex0sSM+wdd9eevJD+YMaDU31lqAQoZHRazB0xmVia+biUU0f6DMqakN7gf9Xdkn9oWlo+MjvDZXRDE7eLPLyXLjGXpXysD/Y697exlm6LXfRwIrVvMRgbuzm67a/pkG/mNI4MLWcr7ad6RopBG9SnctF1X18PV2rFJrplGcos6AkkbZ/mqcon9vjioh+m6RPx+s4k/EJcqW3WNlFoXt+CANoobRUkwbojOEdq4xKA4Nx7t7SBqymt9Wfyqox4sbgXckUnI1xX4N7GOObLXEXbkPbtpPYk8bvvp1w8y6WiLV6P2KnCZNnWPB2g+wYnXP62iCFe/uPm0rbrNaHZaVyBv3tBpVBExu1fLrfc8ZW1haWK6m6hBv4Q8vSqSHvmWa24j+SSBYK+NY2GQOqRy7T6QTjmLq/KlEalcaCLi7BKsJ7Ems0SrMQdCtrzKusi8FaeR02Kj6C5uKS5pGuJu1tI5iwNzBrGro3YW8eM3mgeSt/7VHqJRj829u2qR6upMpvRFcpD+cH3sv0i4yDYO7oZWfjvbuBaOqHUhbqf9jwI3kDK1Td+YNa+W/E1HfpgFp6qoyvfCZ0EPQtvF91WiJVH1LplEYZIeLvojsKbgaIgYm7SJXVytXGOfLCabPNk86R2N8NikP+x8JDEsYWdMgno/X2FtaRNuyNJSuTvuYe1dUtqPdkl1xPkPlRf9krR0+0qtZWW2TIdV7ObRkvqCA9oQbvB3EcalobP5Zi4xKMqLhvp9OHXs/Vj/7jGpnkFXqb201JL2mlrNDunXkftFdvMO9nfrjk4xm7AGwj2tXwvev4e6zFa4npDGtnf7W1pzz55EDJjMl8w4oOjwK/q17CW+ZjZ5m+0UQZLDMjni8vZd857ClXkOl7YUuRFfI+mumqdUFMrqgrjfWIFXqNsoLZfrHGXfHWwjHbQ0s6m2uhMuqmjmbOJVRSVGomJTWzZ86iiTF/3RJonowCiM4q79I16mrC8YgWkrmkUqFgVjvmuv+Zte8avgS/H7aIKfYbL72u9FyRfZ3VupgSBdjuZgif5L06flzo2Un62yUs4h7DM1g38FU4Vv1rGx9n3Aevuqxq1fdXan/1CeDipYaknFHkQeU81dFVkHgX+EwEjC2SWYWos0miR6ld4XtuaK3kWq/MDwHTCf3qkAfzHUn8B3js1p2ItEMFpOXak+fYW3Golk6vzXXlqTDx7YINFrXnhpnnQ3DJFUuelq7dYLJhQKjRVvvlD74lXhSiTyZhFx7qX5KCQKvWbrlcYdV8Qo8Iq0W5848U3t4c8mCndLcM3I7e8WbX8TegUuu9/BG2Wvf+kbuUOfFQ93Al0GLz1qt8FBUP+n/M1ra6FdPf0qf5UKkRHMAjN8RbvETd9VQKxrqMDFqgSxs40Kte0tZJeVph8C2CTzwvVUp9i0qjBBsVXR2112ndZr9k/3H+zUsphJr+80dvQOJLsuePxX9+VL0p5Rrh1KUvl2gQrqfKeQY6STjGwp0x2iJl3OY+t05J4zkinjeSU/8y2aAgop1/qi8arXcfCvI5Xz+lLXl/vqKyYdxVMdBLmqXslbi65uItS/9lSQAD+Kr74iXH58lSTWY6jDVz2NPVRaAl+jEOcVooBtV+AuYlQ0OkZ5kbgIJZ2WtX5xSWtAKAy00nuFwl5AgY1mXz1ynbMlbbeMjb987BrnRSBmYjS0aXvO3rlYFBu3Z2/rwZzDJ/bcUXVPJ+KFqzrEI2ui8cdg8Cpt7Sm/Zw67uOB/ObmrWT/DFrWleJBdZ+N2YIfGztpOkOZS9tMkSj+51S4k1zm4zgNf/0llDT4UIkw6gt/ppFFWFYxeizRxBRYMUc00hEx+y+q+4E1sA54EtSkcGjM70OJKfjhjkibd/WSR3EdiWHjUJt35OaQ+3xbSidmeaCvYtYmPY30/8oTIW8k13odegcOrtHsFq/qq6VyP3Fj20eVy2Yf5QAmTDBNuqKnGVR8kjkebOTwrhWxh230pG8dB/Jq3G4HUigzqDRFc7Oui3lB4aDFLqgzxWDGVnBON8oESZuu3CmZ7gpgnNeFYm4yRJBM09cb155PljmayNq5nr+vvz7PwfYE2gTzM40YVcm48wlcS2RYa1cbhjGbcm10uBrZb8vK6+I7N6NVuL9+MtleFefO0a3mzgAIz9VL5Lkkbwaht/RWhLDCF5CKeI0FRa+IUxkXkFu0PVxBahKdTL6lR9VBNhGjMaDbHDNFI3IAPJm4MewU2DEVJhzpNblfYBEFhCwCwqUkK3di5ro9pIetiD2bm+/1twrcZkyt4sTBf5uR+4WXkVaeYytrTyy23OX0takv30qzMlvCV1yU25StpHSwvZxBRfBPqAJPlZfANQt9Z3s6fubOwdYWF7TwOy7uqg/XLyksRGwSwInfL8N3qVTOfy/3xs4Sa4ejKH9hOY+s1VRi8/zympVFZvnod6v2a4U9QgrpqRbLx8durokMNODeFsryVh9ygwvXXSWudIGEumzbmq0QM8rVP8zwLqHj2GyAX3tY2H0eulWG7ua8XQbthV0ZLmcgXVG2ZmGbkhuCKbxAH9juBS3C8qmo02bj2RzohVk+1t7Z9T0Y/0+x6FVa+QLxDlH9UHznrQtyVWvBbailh2b8Db8ENtu6IjhA3sDlN11WJwsffXdmUUyVRRDpaYH6ytkmk04sI1I+GKWp6qwKHira2RsHQPDhD551ZUntzE7X4A2qlkrsf/1qGOwtOUbVdxKOm1yPW/IzjmIUy2VjOwX2xBrF+NZWn7qLCsOYIhDnWDcK8TDdisQY63UDbG8FO2vSmw/Yq2U+xqPdeRuFBiQZbOqolJAxswqU1aE6hqFrpStCTyz3+7PV87ro3cgTFA+l5xa7iEufQmF1SzAE9ztSd2cL0kR3OxNIjjX0AbXVJ132Nq1q8uf4+BbcusfTmvNUC+avgXUv+YMb5yGzui/NSr6tBpAWtlvJu1GiWfbCT/Um4kAabQOJLlEQN6XzFnTqmRihhe5ptq37Km985Zk+TRBwLlqKiNdX0Vd1bQmpFLIRtXdR5v/qjHuYMhYwz6X50tpui4ihuIrF/L7npZqMS06rhSzj+JvuSXndoXJ4iE92kZtwRljF3e5ud3mZl0uk2O5PNcNDabKw2htXeCqZ2jOR067PQU/MKXuYgXliirUG47tLYyB++1Yk85UQPPD5S2q3Lup4+JS9ykCY7bh3KSkZG4D5lNq89cd/v4FIuklfbfLAiAr9ozUN2W1IcFgJOe9T8yeamfehPkchz9fVbTvrvQD8YTWjYWRFGHJ8Jq1nUsZCVK1kP4C3H0FdRSF5t4+4TgQfkDrnfnGT8eRJYWb6+YKaj6uefcwE+D8e4sWimYH05XAdA6Opox6/wN5Rh8JsHFBT8gL8uwyqUG9mv0V6VIrwzWJwPHpG0CK6qGD1tNwaMFc9Snm7S8u9eCgrQasLjZY9robInYG6Ivu/iXWA+yLv2sUrq1fhuT0Da8sfxX4CC4KW7fGZ3641BY8U68tPg85I6Jg6dQ+Z+AN8vw+XKBzvIgDxH1MBfX6sjkVcmq3Lrg97aBbXeQENeVbJSrtiwVoCSl+Z+Wdmgyl2V1xBI1SyoSQXrc7MExG+G1tQpK9CAzKPD9ykwhULnkXPIa0lg+o57QjGPg9Po1+mj9KH1VeKFNdNa1bWcKyVek6Wc35NgP7Q+DrgW982PXMC51vEKec7nuMejQ1ad7indk3oZkAeHZPrFzAJ8azR6nFsQ2kKt5f83cBdA4mheFoZ8gb7H8Ly1MPiLnFW4m9m5Qdw7KNyaDEu2DI5skoYG9wfCO/o89Kl2SCDkQRuG1vkEDKMj2G7gD0cVUj7EfRqWv5ZbgXw8SAG15QhsWQtVLsEOGCOe5+Y2J4YOxMLHxhb7j+3eP2xb1rZmtfMbJWu+f4b7zHymRUTrUsifFLVZebSITCWGQClMGSQxDKzmKuVzPfe1QryRSMHJNdhWoQ2StswppDfQVx4gv6I0Be0NyH0CmSwqSoNoa1NJVzZZvxsOo8zo6CrsGpVAeGWCjy+/8TvxsHTvmjCJUz30GPNBa9UNR9XPqn9uraUmwPxKsV/8zG9vpbVzOLT29lbBhfx3zKbKCuR+IVsjqwRfVfP99Z+q6kSrChLXbdVUmqahh0KjyveHaAvvrMXisLrlZv3xRh7L5CVxWV70AydNOHs28Yq1mkRWXjjvH3DnWHttDQ6H0T1/pFy22Ue6Uk5s0DTb8PcX32+yRxtIBVBy2vUnQoFZ2TTNjUS40yYz97FI+DGu2Tw64fDGmU3c6XAEM2HUowyPlzGq0cDxeJBWa3LwaN4/wjb3htLZaDQ9GMJr61aqawUzR67uGKg1tPvbHe0RQ+2ynfShxwtdu7W1K/oyp/ZUVC7Kf8e8pk8jEQogsYJYv+rk5CHTMyi4KM1auP9YgHfPIY9bI0wYhfw7awQc9SL2ieWydiQXTm3ZIykbfN4KOFz8fmTuMuSc8BfPYbgzeXkJuc2YUn9FJRUGViE3zB3kPjirNu0RvHwH7ldrSLT+Ov503rOSiFj5vXGql0bzUikpGi0VzTnUO5ztPfFa0HFVppG+FbR5tMpyQvb+AFEWfkLt3Xw+IGf3Qyy0m6sw4q+tmECcULRvyxMriPa6151Uw8ztlc9/DiYp6x9Wm1oj4Uw75uftiUMzFEr7FQeaeKgXsR+k8Yrx/1taZ6VQa61P3ewq7+qyZU89sNRTKCb0Vxuztq7x8tUnBL5WGg1t3XLyRvl4snJ801dGNIVirv/j3XHGDwKum8sMCATMgJtn42wRlsb6iuACThZ+Qul/R7uQOO2SGGfPjgY78Sa5E0OWUzC3Fc2+UFlHqdujF/C8caYCmPrhtI1Kf09TN0Wrzv+qPJtUerFSV9KlFSgU2sJQWaQsaIP4fHuUKp/37hP4fkzJUI9ctRDpWZ2G7ZPhMjmZJQNTzViSB3pfR3pVk8UvGkgUJoggdMeOa13lZjRN2MESdCHNsBPKBgUmUV57WWCWvv3aZeClk1AmQaprKqSb0OVd13b40BpDJxEoaPlVSiolHBJpseVKJRXfJKU4vRQFK4ZlJgr8u866mm1opt6oN/xH/aok9qLkWIU24U4GUN4G9Q48gXqpOixObpmN7JDv73hfFHlooX41730FDmfQvLsc2DatBDvQHZ7gYviXtR0pzcg58fHkn0ukPxxP4q32fsdeFanpmwAh5wxerYYAaUnyh71OyXPnL150oX07z7li+YWL47ffKBq/cOHDbCIdc547t0jmQeolndYcKbly8TOPTNOj9+97pe8GBQba8Plsvi925b+VgzLmy8+eHz7zsb4UsfkGIH/S4htKEAcvmBLquxmGVw0bXhpQ+pFzYn+jVnhhf0Kc5a9VfnBg+9e1v+yRPsTUrfl7xaVLQT7xEr72ud3UsYq6tX9d+YRXACrxziZxuWloX5yU4gYJTCsKBgL/fZO3E1Z0lsoD4UJYUvqTc5XDFu44WP6mTt97BxHtYwstr5RlwbJK5v+CmkMpXHfp2EQB7+kTK14+P1GvPbVhjTuT0hA6dW1MoyfTpcEvaiYW70VbhR65j49LoS1Cr5szR1PHDvMUsBXYUsXjFHjsfbT8aQRFtKYjM1itY0nH/Y8mCzzn7szZ+1koguw55Ouv0SI/vVIImfbWh1ozUi/iG5YRuvZpGzZ8dF/vO8QTHT/25nOOHZ/Hy5T6+x9taNCCSR5PtOMYvnNzbx5qO74FBPb6vkQgXtgBppH2YUPjB7TGpvoPGhs+rH+UUjY3H8C0nGxuPgnWT4KtUQUPJzfLqvXgj7T681jVyjyY2K/4j7em8sHlzWIqFn6cPDLdgF5srihTumr3Dgz0kOPr6tFPjhZSM0d8woFpLrbv6qMbraJvrsofW0wFGMvOZlVWfHdrXn103f69VRCCR5f+qK4eFVniKZj86H6HY4m2buaIao6Udh1/RzTCX1DRqlmoqIgfRB1/ILvEo8q043pFKfl2Y03gsr8KsRqHt97vsxbUODXXh82ml6dznpTV4SqKmsrhP26LFRCZSLj9Rny+oeRYDNn0YSNmP8h1bYuwmyMHcWR4c8Dirh42LH90xvQUrnn/njf6FESZOffmb3QzFChDvPeurSn0gO5/3DlSB8WfTD9EIL6lowPVGX7f7O5+DPz+/h5tgQ0+Jy84DOUiiRo2mQyxEcpcaHg+TO4rsHm0VgU/Is9FNwp+sVetwmlXV//XTdvrGDmvzL51or8pTlx+3OHwwtrTns25p7/2KR7VVO2pq/ITs5ykxyZH3rS0c7ZLuVcr8Bsvzg8fTl6zCtG275n+bOFAnO8bfV8035fegxIPbIu22f8UNvvdxx93j0kvXdd+hC4+dEq4+chWE/55QDz1rYzB5vsLPzLwdx6dj331ujXKX770OuUXbxwLNwJ697jXCNmd987meHjzpcUPA8xLgxwAgBEffQPgm8EaWgOrsHrWiMVApTn6URSkJ+Agihb20UdaA6tgHlWdlUf87yvzg3wBTzWRwberFovJH+DWwCqs3sLTxA+qWK4YeMlvZNbAKpin+CacnEPXx7u0F0AQtDyQ678gYRJuIiXCwm0BtUprYW2sHVMKChJ6yoCeFJhVWgvWUPtZeWj/pMyX+UV+jUaGUJhSYetJglultbA2TKkMwgoG5IBVWgvWYHxCCykI2ooA0E3h5Y+9AEL6aY6P0Yf1AYBJ8bwwGQb82WqN1s8AyMTIzmRnsbPZOexcdh47n13QduFoyp0ZX5M7NlJnlXdPsvQ5+XihZ/dMxdHx76TM847ka9JuAO2LJ53CK/ErOALeYG/gTfYm3km/Iw3vsnfxvnpfywPX08FHwaj4IZ78M2DZft/Fr+vz6sGIfGSAf1IS7v56Pdf9s+08lj30x4ZV/OOHNyGAtUHkBbZOX4Cx0fMy9q5qca4rNbBcpmp1WcUsH0SEqt1Id64sOaC3RccBDB7K7mJ3JrbKVraYEvouinEn80s/iy0Gp0E5x2AuDXMHuzlTJS/LNLx/RgwRftrmADsYDsPW/LY/Oeyggu3g/amFgHXene/AvjEF+47/L3RvzODbDQ/4hszQz/OdfWOKib8zvaX83rEo2V/r2xJmvygF2uyZpVokuVOnGvsRZlHUj1jsR/ajJytaaHPtjfzI2fdQyTLh9gN+6sLOClzt454Xje+UnrzM8vyDxXMQSjxOySUOpdbOPM9kLo1DEYbXPpooFmpiHuKBnAMaoOlibE44mkbj/YkYuzW9juQapw1s8klhv9GSlibHGJCHmSP6V1tSX9SnkPaq68iLVPtCLzDXvLh8FQ6RfUZjjommL7/xkUqry35i1cg/tYclpP3NYZWL87CUxTg8j+o2j8WMzISLsmW/dsMGzKX8aqBHLN3TfQzf3nimtIWetMVRF7Rn082VfqnP+f/mT6U37wpgIytZ6+ubQaT+gksLKOA7wU+D3wXn7Hm5aeNw/nV51/Na5h+Zv7SQERP4Ifyh8K8gtxevhdcvLaB/uwvyvgh5GnkXyUd9BHVy900orT0a7OHflk+2f6eDQNwjPoj4lIK9BecLSI7rhYVOInWf+hnnOv1e+vP0D+k/Lz9y4HDJ3w9G7KtLP8R+hf3ZwX8cfPLg1UPXlv137qnDNf5rAj40hVdVTIT/L3xK+I7oii3x7mNrVV+SdfkV1U+c+G8qqD2ufWntO2r/j/oJ9fSpW+p+qGf3db2iv76eNgLjO8bvzzx49mjD+8wHztWt99tl+7iTuHHM+cnFlZafXKK9mzFfGz+WgV2F/Q0XwW3CF+Kz22l34l/Dv43/P/ou/S+h8P0ICFnCaWI1kUrMEi+SINIl0nf8dUTuoWApdsoSyn7KDcqX1DKqlNpFPUr9k/YYfQFdR19Nf5P+Kf3bVtCqaF3eOtu6r/UOo4ZBZfjbmtruMCnM31gb2Ab255xWToCT4cxxbnK7eXDeUf4Y/y/BWsHLwgXCVuGE8GNRncgtelb0p9gsXiR+VYKWnJL8JXVKD0uvS/+VEWQh2U7ZP/K3yu8rbIpxxUfKKmVAeVh5XcVSDaquqnEBqy3qcfVB9fea5ZpVUF/oN/SpNtoX2q3az3WrdXHdNt1O3Ru6d3Rf6P7Uo/p9eoo+pd/ehF5TBZhGrwUAvcDktTlN9AJnmVu8SGl4T4QsNttLhVpRRGsO0xbF2phfJN+vvinuA/vYcRa4tYcdnMQ59XYXM5kJ7R2SjK+T5hZkWdCvkz1LzClMftkIDhZfssgadFDYM7Wn1v3lZ8oBSX1VO/pFkU87p4EAdQpGK6HzbDlNT9Z/Q1ExBWq2/PPqqvOR6OnHH/kJ6sMWsx/5yD+nlMEYrHuK1iWLs4//IxoQ/DsmH/phDGf70jtbPuECemVBrBFu3rzKN7fnhXGZ+s3DhvJI63vOK5ago2V+HvD7ic2/AR5k4iz0G5vhXD5HddckjUWb0uBHisTvNmq9atETQtshSX+Eme9kLQv6ZbJzhJxy3p//Tl84t68MSm5/UQ5o8VeINncXGIetfmk0xvza+vGHh/Q+65alAxZw4SKn79+ACWSmYLY/+qkBez209lWyJNFpRC1wR0+cL1p8DEGpPYHbF1dXlTcL048/chJXiYMTXODKk/2pFbiSbDl+nkX1eq3A2cYSWU14P1pawotRS26wBCrZQIilf8gwam4xxChDmPMjzAAaUA2rnaWZHbbdBY+vQm9wc9XFFYOFdUSjITsn678Vfeoe/+r0WxdVn7jV0ovjbwUT2UCUb9xngVFxRlBXeJj64RHmdVBjw7mK9mGKnzxnW7SDd2VaEMoxTItpGQMbSjy0JqWyUV6xEFZJNeAV5ziiQlHHh7CIizNAuHNQUiQx5eRiOkAbT+HqFEjq7lVycsVASq54x8zFmnqF5xgtZtWEeXy4WBAu4tLx/o1qQEZK1hJZv1HAPNxVD5ciMd6lgBq4KQAMk+O0dfebReiN+2nZLGJpCM5J49uh8okS8E4Z9dWekImwO2wJYK6unRiEZ4mgBkSgX1svNaH6zUFqBVtdrUQyespF4WgVhLVUOTiDEEVHqFU5YYEGt2o2kJ1lI1oHEuIhu6y1DGhKiXy2cZ/0B0pyXgFY3Sp1wB0IM3REBH17Tv669iZwlvhoojoj0ikA3FkFYAQVqNa2UC5me/TyuP7o0u5u1cG6q3W2Adqr/6Bbv+pbJ9cbjrsMiKvHu+Xlq/+46OGRliNcvlpnG6D3b8CgW0/pWyfX1RmLTgT2CA24/8ryQQiqIbRXTGK+3yxP2Y/5mH/3GoQwry8KfIDibFD4hww788g+JcWUhu5wNYbJcpo/Ij6zoG/E1wFtkdLuyb6eunvjINHOpTOBpuD+UT/ozCM7qlTcnjxds0k1oRcW+Wwr7xzDSC65PJYagSelynjoVccmEKYA5QZNX2CTdKVOZuijCi5CSGnEGUr87tE9pGfI0Jac4I3nYfVydm2VSvvBI7plAlWR7c5QOurMXNTwkucoHT9apfJ664CejW+LxT1BFYiBKMP8zyFlz7CNjeuYlF23xqjx+8e0ScQMYPvjfUmqS4zxWruSffwkV8XrHyMXkiRz8mEc8M23DBkvj06BcXM3fusD5o5dKNUGCGxrm9XWiVajXdOlrF+gXCz1tNdRGqjEirNh8Z9KkZHF8KK7864J8UPpB3AUYKSWkcvwfO3W6h37J6q3gbtHXfy0m1iP4fRWMAFrCh5cf6CjnJH//96S4TtvS+X0IedEtb10QgsQH7UoQdWzMiAq0NCuSlb2rPtxsMqeWnU7ZcAgVdD5rywf2CCX1Ulm1i5f4pFaD93u4XBqZg4IEOOs51bHCrnU4/6lFkGXo6M4UumcWmvepWsY5anluBOrfWogzlphsufrwSXAaXJzNagEEEiA9LdB+C/8q+z4RzcnKqkuEQo4IDGzXOjH+VeBMWqjheYYCMDXq4NBKGZqVR6dRkIsegrL9Plo5yCVr7IfMXEX4kuXXCntzHfK/uJzIED9eK9XFIGJQ9AvkOXtXjZ/gfyONLmVxycUQ6bgwXW19gOsh01S4xtf5X8lv9rbPB03jE6IP0vSdSBdIosN8c9eKyihoVtsOErlvwop5Lz7A7fN9rjjHVoqV08uKdWr0Ce8MWAb3bS9Mbb4b18lgp2N0BdosDKEMHTlyC5QWU0pP1gpQr9JuVQuC1WgnECwK66AoVz/0AA0D6pR4yzN3acX4WvxFz1fBri4Rt/Axg+J8aPuVXJ70iVL8IMUVrfAaACMYqPKNSNyQCkzxa/+RFqs3iyUkT19iVRuGEESEmezfxgBNYFpZKfg1r7XesvUWHauAzXUtj+rUnz7yYrE9GGh+Lf/U85LmXIcJo3di108tAQJFrB0NnsSwSLnVAf/6lUXktjjafADOfjAYr0CKCYbZ2lwt9YcqVwHzDVju/fAW80uNSnminY2Dg5PAXYKCSaCRX85On4wt3qjd7CHbwI3tfkXj/LsIIBy/fbBo93+anA9B7O6xO/1QH/r4dJULC3ZhjeyeBCr4Z0IJGdRcA0gcG9qdmIozCdSJaiVL7kSO2dHzEv90aHPSQctWM7XwcACIta8rmJLiGTXRgWyV9NYT8BcAaJ49UOdw7tUNG9WvXnBi0v7FysH+yXo7WApmCkA4mhtDzpHCQMs2wT2Qio401+a3AaIuAMazR9Xx1AnA1qIAzT/RudDEHok3Yzy8pUWeFHi+FTxnvaFIuMkd1frrGz5MXbZaq+ZcqrQQCkbYAqsyZ2sBG60T8UzjszWcSOkpAtqcSA9Oe+Hz5z/Sfe9kuukTq7W2e7nflU5t/hiFWC21alyKwhlA4RAA+OEZTbWcGXSodydstWD0HgO6J9BPCuEeYXtRyW+vcpoqwVfMMcN7Q91hVYNiz7msnlFhF4T4jM0s52um2vv0CSWjb4MG+Xq4TG4S2iScuKZ2RcnHF9vJTYDZdleM4x5iui9Ct1cOf2Qjj15QK6g+rO4EEHHnFoRLflqsnmXLlH0jdD341UQMVtSZFY1luJicjAUwcqi76Gm3oPKyWW/l5y51LxdSmvWkPtY1fUUxulXZt+cge3XEpDh73PHoCr+815oKEVqmv46K/MVtDX1+jeTBgjisOQnLGNtgthasrNrhzlktJj6Ll7x5VRhNpRFTdbLZZM0OTFhwBPAlJ/DSlecccBdnXh+82RC3Md/Ug480AYvaMvJsVNw0/WqGg9h6JvZqjp2cTm02R0syyTTyFZsa7OHmUxiA4XKpEUrA3cK2bbXAk1zgQnv9AnDAmOu0fSaEJ/0UuuJej26y8+U0yAXv2xYDiDr2+kLA/509dP03MqBXZIU+slnyb48DesIna4sZJOZtTY26uFqrd8z1E3ZpB9PNunPkqbvotBbd8lJqcIYrFAX0s8mLMNkdOqogadny7HMmNuJmjCac5rAMapjc+BCGKj5xYOwrl8tl4KBzgBroyvW7laO0MqNcncsHpAdfpOnOV4ziw4wiD9mExsSpTortNzAeb4XeJ4q0jAycJG3c66LFp7fvEbJ50/dhvUuXbI2qsj3O54ll8dKOnIFRs8VJpUgYRPQXqYPeV05SqPABTKwKSjPJmSpcjTmH1KCGFB4D9VttTbrzSkh+pZadxwF0OMXqpJEYmkJHCYUmeRj6yYIYpVtEttaaAORzDNmQowXmDtJxkmlOcKmPqyYBxhQqdrf19iEG7DtWbz9IuFkyUxup6XxRvOdpLOSG7aX4KAfLlrAchCSsTzfT4+TtX0w/P4XKcfrNiNkUIP1czYZSWsiwTwhu+wEnU9i/+AWB0ox4wyoNf2XhXdHewuGIRJxdBIPZpGBs1wmI7HfqPNw2V1fCnqDd7h/SYkPWiCnABxfDuUN+RwdRIatR2tPb1wolww5dGYh7eBAy7+ufOCDaplqffBOnY/n1MLiETeGepvxHbFYC1dEIaAjx5mv/Gpk4xZ31K/47uy+APNx5QRmYLRCno73z73G07IKkA6lul7/7V8o+0tHg2Y5oLDXW8GerhYYNv7Hl8bK8V+sXwcliyt+xiYXnt3hTRdEAwHo+QIle6GtUtjZFw4OOxqFU0aRNqvttG52Wdc1pJLPJDJsvJv8SGEAKh16PdD/zHXb0X/We991CvbaQ2PxpHMKN3li/GjpzxROvkJgpJR9NixePHVkWAFEyAosFf+Gl6zhM7thPz/1MaNwaFC60YhJPn9a4KEvA4i91gQmYTp90v3Qb/yTzeugM+6434jIXlSTDoefc8V//GKUPC0ixv+mY+NYbIEbQl9epLIOk6j0nLgg5pt7HS3QI9onfDFy220t8EhtPu4u2TebhYBEPs6S8oB7ojow226l8Jr/pDchG1b5Q4My7a8w9c+dk9iXOX4zn+D7J6X9O4XyNSkFECLXvYZUP1bm8kd96nSae1hTt4M/yXZZVoACSOhrwSYipuDajcO43/+/Yqhc/rL1I4Z35bLx2XcFDa+9xt04falh80MfmiFoGkhBK+s94IHh4jDjHtQXjwbQ1H/OdBB7nlZbpgAi0TS+OB3We1p75IR3NmqOboa1IXgYw1gRXJsPxJlgvf6zJhUgGxrRMz/y9b7gYF3Hf4YSQFmxAGwGOzku/P7d/5vnRpdctX439p4yB558R6j44byrLii2ghRtBwnYUXSGB38W8H9pnCVU8dC8smR4OnPUATBJJLMB/L8HUcTt0eH3Xog14gaMuoit3Z+xhpLlssf5/cTYsuP3v3+eug02G547MNwndMcgdXELoFNxFM0bYAEbMOOQBlCQVto4H4fmWFzdB8MefbC0tMhG4agwVyP0+WoMfYCAglBTXK49DZyEDsGqz5CDzAIBrTcVdHwloqMG0h7sGaCA9RlGYMTn/3hrpUZdYTWNWSx1u1wWyqXGnvVoDm2twvo0wUalDlGXjmWlIFsN3KATZyjjeUGMtmSWDbQKZ6MdOOsgY3xKmogVKAGHKu0KF+P98KzhdmbeuyyjQ4yTfnUy2dp3Y1+XCps9RRpLWeLmyA3JpkOdz750Qw9RdeNOT9nqUQa0QtQUIKzP8SLaQ4zPxu3bOBmzFfzrFxFlebEOz3VPI+HIYvKT+Okb9+61P+Oir+Zd2m4QHSj/jc6H1+ENT6ZqJSpUWZgkjDpMas0ipG08hs9Ku4TASVC9xGZ9r80fp0Q0QNQ76n8fDAgbIk+uTieqElQFTDQNFqFWYMTSOwHb4iKZ24naZi+8JLjJz2vvlUoqzDmBLux2dYFlGjfCOPzxJxIBTzpI5BV8OVNZhWHiiqK0bD6Csm4hxoOWSRhVtmTeqWAzC2KozSHyYI4aQVmSOGU0yAvPiuyRyWpGck3dG6ETZqtErZWMQo7SsUP2s2YxLoCEkeLYktrDFpyblNim/1b7/W9wccgwdImOy1VdvFrsNm8P7/V7PyTe46VIp9kus6Y0oQJG3llfn5gcCEN4lF7rDhehh0JiSQtCYcQvLfaqlajKVSJCCyjzQqO5tEQONFGOs/yqpCkDdyMQf3Le5uDgnBFkzXs7IZ3atKmFe0TuTCp39I1Pkm4nJR7RYvHoYn7RZCbo8wU5v69mp/WYvTzRf97CJXSAwMQpOO/NaUXPTYnAG3cXjQIyeOgypMG39dmaoLc/z4GqXs1VXjbvEw1JByotQ1XWZ3AvnDi2hFouGPnuGKJZmyFA1hVNg0NFAD0IaotSjAudRD0O5CxO9lpyfdpDWq+8ngssOtZlb3wpx20xOhp0PRolyfZbvRI93VNeONKvAmRwN63ozxGXcbVc6rV0CE8BlnAKpEZpN4yC3GjXuc36kxqpBE6ql4rtV74zI2aHvH57MpC0vxOD3lkCwEIYEj79yd5l3jfPswtK9z2zpVtYTY8y0qHUKvpJ3+uvOUiWYG9zh/u2vbFa9HqRKyfxw0d5jinP8wyytbmh60eXXqTLq89tc7XeZeStrQuDe3uHldZh8MZ2zGkEMT18dzTaWFK93iKzkPSk8DQ8f7rMypfRoGlQ5gvF7mFjrLEa/qRitnYnKsAX/JKq+L1lYWWfXiHslq/7EpdeU+enqdODmCVEEoGj0TxNlF8WjDeM9KPtjY2XT3qcQmHjbqfPhTSBVdRqMtXQEcHQQiBQjsz7ukVmzm5Rp6vmancyMsmi9ZcxpVclVhgPpQVshOxEI/vvAW6bkz61FNQWpjYI1Y70cG/nwNjYcEY+Zm4lIv/Xve3vQD0oGs8DrD09YJm2qvNl4RKEwgWv3ZiVLkovrn3/3InjslxVs27EcZPYJAU4WHUhPWzUV/fRGFZ/mXE1zyr/yw45iLvS932FyCAEIZ3mRltRo8w4hpPaHPwhwwdJUkoDvbFA6kDOMojK8oHGEAH0KX0NAOGUCTmGVFSsuQMMac/GnJhnkVlnTcUMlpVmHhX5i4y8USIn5YW1usLojdkzurV+Mh08T9PDW5gmQaat0TAvsDlApDQFwBXHj+RcVNtXbOGkqs0Gq0Bz2qfe+2XmI2abpNtPXNGBThj6hAbEf2X54IWUJKeodgZmjnpa5VY0Mvz6aE3BjUZ7TKHq5spiuuIgA+aaF9EPfxc6FQPWeCP4yliouH6lUmvwCdm7tTgt2VdG8uv1F2bgfVB5uumvx5K22teNKwAVJPry0IAaQBBtfYa0EpyYoaAyIFIsAFfB6ZW9PrSkRdvV+HFLjAHxrHMzIT5RZPLZ3l117pfWrhcwTMLSjEiFehFZ8TgVh4152hzLiIYl/sNc5RXDsKPHodNhKg9t2E3ZwB1SSAt9pLg0csb0nWLHbi53QvRQF6aMC67vII9tge7wU7j5QL/EpVdtQqIu1fqTNszC0VV8IszJMpZRTbbUq13W5Njc4rP9SrUe3dtf62OcAva0divwYO/QYEOWMGfiYjCLry+3W0J4bRT3p7Zc5C4q3CDi7q0Uf+/RfeiL53h5+rfDHjz8xud5JSpeLLRfE4qfgbOIYxZHg3anTXQbb2jTtDdCvNvbGwk7TijUMNX+UCoukc15K3x6P4b9YtL+jZlYMtzd0w26TDq7qcsn9i6+NYgmZNzrmFY3hp1WMZnii9VPZmNjLDsQgnDvOmrN0IKQXNOiEC6gIaCgTMGgeK/lgmWza/yU4zzK5XitXLrkYCxlptRBTr1NS8UjWWEDWz4UvBrdu/6V4QNijzzaUn61XpcWg73cFh65rM8tRlsqUOEAihUqngOmKnPAlhcrVFBtBEEbhRSB89+gfNCBZXxLQccoj+fqPam0/I3yxNSGlsTC4uEKgIqdQv602O0NQqqPzD/BEY6EajiukzHggTD5Ju8wF92gAlAWsL8pTIUeS+fKRycP5wA7CMzwvd7N/QMDxgaFf3nT81xGasAA7iVX0vnyARWetirp0ZgDdnxgahqsasEGnpnlCnOMF/PYqq+oBGPAAcfWWui6HPhmpMc9q5pgekQ4He0iSqybRRXPHLvKptY9GvNBLf6+mN/XAwEB4kEmcmICFglLvN3JoU4Gevc5CcIsBn+g44t3eROj1YucP+jblJWhBbd+96SrInlSWyc65WJjtXqgYBs8oDoSZ4FVV3E2Wgq/uLTMspi5bfKk6vlgAlJptO0hlzTwey7owGMKxovUiHm3TKotGh+XOukj4E8CWciC0OXzi6g7Why0mt3ewrDTX1jpARtLuST2UL/LgwfIgZ4v0k4CPUu2bjIlYi4a8OYsqtq3ZouONsXwQND5QnjtRKi9aGIkmezPZMd6B8fGSTdhp4juHe6Z1K2EeT8X3tjPd28ds9eWcrhf27SY2wtDwxdtVj1Ym6vBPkoIoGrDnYTqoa+xAxA8NaIms1U99DVh4D88ZdFUO+fY1nSWCxQAgXFDs8uvkZxRbvf6annVtSd4LDCmPVOyillOy/NeTCCX88NbeuYGI1aOA0/WEaApzwkiOKDHsAGYvRomOjmA78gDy7+u/MpYeFoCq5ezSBMagkwLNeE9XiX0iqH5jIzGMgV1phCkF9Kbo6fMj541VJVJ1jUgNUeN6/vbDWDdTMHR4JeHoIbMs+/lF0EGbb749B9ZUitzclDQUiXMMLwAm+8ts4n2oMahXB5zj7ZF8hYKeXfrH1twy4bpcWmoiUvC6xqdIViEHu0hnmDWLXWoZ0UUF5lPZPqGjvR6CXfHzJkoMukNmIxc9vsi39YtKJ4+ssmdQk1SmyevEftoPm9VWjsnPTd+QKV6xJfcw3EKLdBTtVY0CjlSgpA2HdpjxRB9e4s1pS5q+VFtLiWGIl4QIv+xg4PqaYg3k4y7y9NcSr3nTZEHc8ibphR20P/+lrQZfFufvTnz9oIqx+ZrVYRIes1IWzh22K1GlWr1D6+3uOTaTJkMpfkBZXO2z4RGTA+8O+Mvs0mvYQkemZycnBzvG82fuEHiZSYXOUZTfu0bYjb/5rmhEdMDv2g0fhKfRDMzVC9aq6UBNYLdmNNQL9m0pQE1zt3QWbA+MTBW1Dct3gyBz7Iju2Rofj3wrVaF2esjhj7tCd42AZHFnh63XAoZhuKZjc5ubiHj8g4316ttY2BOlmFZ6SCqmvVpbzcYQBZvdnell0LC1JN79kcbfElrdnyvEPXXtfp/c1Z5HL6cAhSgxrF/8b85JSyDS264vrryaMRd4WKYjlL26+S+sH9YCajbt7BX6CU3qQDpe5IbAEFiiqjuNSQhE0F/9rb6zZjo0hK7mEEq0zdb/Of6XnJX6X3URWhrGAEjkywviTANOmteqV2CB06iOJaEWsXIWRXm0I6T83hAwM7VysGM7lqhipokKQ1dMYuOwEESWUSlwgnEEESKOK9qlsIjQVpxHKVXaUJbfCAF/Opl2BR6gOirhTlJoaXi4lJdSHR7dfPYIZiiSanQqgmgdhnz779Xn93+W+frIVcnqBid++X/n12/+eWvUCFIAI1U/MNH5y+9tp/baf2JoLC5Yiax2F7DE7BfKZNKxTw6jsCQabWQnFxsBxpHZNim+jJUzgfL8H2SWubDCVyTOyyUSPdlaCLkdRfn2yGgM6wIQW0pXTWMCpW2aotOl9bGreu2U82Kn+4whMl4RNylF11u7a2dvKok0GjPdFSFTlADB23ROjBlWe/+N7cnpQIrzHrB4zN3Ohvp6B2wMoNCiBdz7X1hfyupm7ssm3sdYL392094wlWtuvU9pInWUQfGbvXEJXPPmlnkp/vK4vhn3vZQuurLktnIFY2Jmm44zWbavJ/CUIXZ2RGHe8v+bJISyvGq5lpHbw/H7LqVEIHo6JBMcuB3yRBuiRCu0MjtHCT45gphBQd5BataqbYXxrSKeRfIYTOhZjdVrM99t1LE8cJSDcOFxY4vJg03Z1dxiS15SO1IXDw3Zm8zqh4lWJ89GDEmlWB6K0kaVeflWGZNBPyh7mwmpJxWBZCDZX14M6tn3V6xzFTfTRUxxbGw5mvfeBM9eoqCBhuASvOv5lJhHeLzS3pRiBk9DOwOISRXFDgTbsIoQuPHji/m+JLTt7jW0cCVbvDWsZVv5v4pejp1yLspcSXo9mylj6C3GsVOk4LWUOkwZsxMuK0PZ4OENj09kpq78p7A2z2RiwgNWv6vhCcQRjfWcv4XAP5aeQzAh2LSIp02XWxXxroS7BFuI+LQM1oVFVSt5L+YWJTv+N/s/CIROcmOoI54tbMZrf2D0W39pTlfd8Uv/mCkoAzX+C/0swH9S2Dc+OKvnGicsqFds7riD27i55Wb08TMBBmkvsiprnSmOGuLil57QdYuR4ScekHKeSaknA8KXiXkoYrGwGjYdkEVRdoiUTcp/H7iYe4Y/7rqQby1ZUcnJrHuZz/rI1/A5QB52pdwZqG03j3JaD9lCa22Zsxz/slO5IcHrKqAlYAuNp/8oLwurQJTaO8a1b/4CytWtLrVAb8ddzrNKvVgk+PfvYZ406Upk2L8qP2nh2fKTE09/7+MOQliUeEGSTL0W3utmMxbrE+FINCbTc3PsYmcni4412q5gEiNJO6Xe9wFBPPRzbj3w0tZiBLtmMNexCcx9of3Y0dwbM39RIhNTognMvzBAWqBjWT3er7GqCwUDpr4z08KrzGT4EX1icM6vBgM+gKwscYsvX40jX3sK1WvP4ta/CnblyyVL55lDV57kaNp1tcv8r773RBKJ1GNb1Ayp3zaAOoOc4//xwolCVSSi3ynEmS+fsxvhb+IY6eztQj2yqA+6veDpdfuvFQOeLojfOH7rsZglfcCDx3QIOlWq0FjwS/kAR6scPZvNj/734nD6EwJ0KafDxKQoHVOuHYa+F/LcjIviundRcVU6MEA1LMkeQS4seFFXG8v3TdgxsE1bLtyeaAyqFf8PXzN6vmnPx2YPgMt25eXawt16zXDjwTk9Tl0/+KF6nL3wldNX5y5be0L3LV584MWLbACNihluai/UC+W2itGDVmds2FxfEAaseF6VeJUz/qF1UHanXcB31W9aluuPxz2O60w9RIAzSzFWbmwMOcWgsYieo5oSd3IKYNmNpP1oYn+9gl52tHYZUMGIAhRxigjyMCJw50KQAKXvTbgTSoBCfGIkY+yZjUMzuEyiOdv9RnG5IApR4l/2QzuPO0uqvWBW+/ZCygHW3tC3eGGR0cHelIhoi6wmIVTcNGbxDfWPO2pSXRdzYVVHU8PBhR7fI/Minp+ljTlHlx3g4/IjyfoAoQhx3W4K5CCIyjuK5TGYHuseH0EiiphEmZnF81B1NGN8uKqnFvpra5cS3ScadQizMVzYZOWpUtHoqMHioLDzHlRYmdPoySR8qS5HxChuBpf46dB28TMxOQw5Kw+sxS3G5eL+3onx2LtXYuNL1CMQzIeA2e29s/uCfYaXdeocmQGf4vH/EINyPg2cHLz+v0MIsBAmjOHcXApJWlR9O9JRGJJw6r41u0t5VdvFSdeyJh8Q7OaOJPOAUhGXgdNUxXoLAFP5PqoElKQyvfUjTiqAse3A4f1uhSSS7ehAifyiQzBDTyR6C51ELiu1WgYb9S6xCJKWkkVyfY5Arfx9sQoyLKlGcwxs12d7BKHibt180ZnLbg9Z/T93npXQ8NyoWEA0YGYyS1IZZ683lsloqTXuGY18O4btdLTGHbQLmnAuIBTUzvncdW40+vRoU96lNlyfX7r9Uqc3USVJjK6JEnXRHLGJfuGywyORDlF5CwUKtAcq4A2gDBMRGBSta+T4NEjDoT7E2OPntlyOtGCwRobBFryjBa15pFgE3Q2tCa8S3JjV4qsks0H9tQ51hEuV/rUQA968pjcaGV2B06fkRyeb1IKshZWtyaKyUgSYQwwQeajS1byZB0jV7SWJseOb6eM9SAJmI4BT31/w6B6aPFqomSiTAFLY0IBQihS/7RYkvpH2BFTafFtAAqwyUbljjKEjR8iS6Cgeu0xw5ixEnQgvNc2evxkA8u6zVX0eKnu+aM2E+iViyGV8HoiCkta6RfrhmDKP3poA622v5tdWt9E5431Xghhb7qeljDZgLurcS2gZ6tK4/jy+Zhd4qUYdLCV1E1PVoj/cj59rgpznELwQDpL1r8uTsL/1a+Nui+CVCI6TbI0mTdFcoBBEPg19U9FTpncwRvh1M3Kiq2B2Rb7K0xsxcaYkrMyq4zjW7eoZfuedEtHudQPU/PPvpOklra410v8mVFfLpPGJFoer1TKu1I+JD1WDsykT5qR2ZcY1cen8wV/s/2tyNyy/nu+LK/shryzne7bMPaFoJjZVzZoAGQwBWvVkrfUmO2pFISqMLdYpBLGZMGOxMXBJR7ZUs/0dCoTUlccS2cRpoZwoqKqsqQk7XwxzvJLi8lB0W+O6eLY9BVU19LQKjBXxEHTX4ZEaZuKGt0bC60GNCsejlgDL57yI2l7OrVmrUJMV7/CHWZMptt9LpieaHyFpS7ria7n6c3JxFjCtUWMIlxUb7Wq0eGMOZydgtPmML6z39feHcNcYrxYap17Dr032VsYsc91vs2hg0zf9VW1jttdauj9dUnNbgFJjusxAzIwgU1i3unGkKOJC4PLfz9QIt8hF+ckAuUXbPR4S/9KOAl12w/FoEPZ9NLjDibr8SXKJjISv8LFl/7//3fwJt5Tm5+GTEz9v4ELf/qjLdZogTw5HxL4/MM2GyRj0WhiTcHdI29qUA7kr0m/r5TJG3cWUit5Vgn+FGH60fEjwTKcmC5RC70wpmY/BFpvOMFzBLLWyOZaaoy1oqKJkDEoYjY5mzM15sa7W47No16UFNAWNm82lWkF0S/67XEYS81mLUo5+RKJ+AM6jDmLt19CI/IaETrwfQ4Gbj2gxepZvcksucLWZEUUQ41Ca7HSiQh4aiAmLt2f3ZgYY78bU0p9lh++M+zFFnvk8y5aLF/b6e4LOJ7H4h7+dEwdfOwcln+vt++vNXMUL5JFAbNSgiEY97gqFQwhRkAVqoAPWLgQxRyTo34MzU7N02SB52gUtuMaNzYhKXS9Aj2JZxyFXE4wkNTS0IrHaWQFgzmZDIdVgw3QROBgcxOIJEQyQ1EmdqRoOOlkKrJPGNxYkKgmSoI8f26IQWL91kEMyZ4wxK0WQs5i5sQtIaceyK0jfTVtjRNuClA2xTil3Q87Neps41aJqHuWX/vkFuP1YyFBToWlyhRRfz/qp9EXt77LDgYniW4btcTABBFWpa9ZWt7aWroiyEJ3e8Gsz5Mf3FQnWJyFucbvo1dDYzqMPIPtPFZ6ZQ0s0ZvV7eH/MjHnWjKzt7lvuHRefU2cPYGmYLovNiv2O8USbT8Mv/dpcnSp33rwFKQNY9Ex2bJjL9OlaYqic7YEbu8nou4SXM+TDE6dy0Fa42vg+45qsxz0xuixk16cAZXGV1sl+Xrlo0HWANlpBxGcgvngwCfrUKOM/IF5luAndHsQ1Bbm5NisLWYMN5kMh+isG+NAEPa9sFLhvG9g8E9xUhPUOWVc8D8Fn9ZDrcvm7ElvChDihwlDb/t1p61mKKSTuijbhMZ9B6m/G9HXbW6Iaaf2j4iGwZx5wmFBFSN7h8qnfI3ovFD1KJDlRCn0KhpajQ7KSYrKGaFmtMgzqCqcn9S5iYWYYi9TZABZkazvKrZRGWugZS62thBG58y8aAxWQRdIbcxLJRNplf42gb4SOWZJ5UnLgbfTibpc9MCD5m/yNUgSMyrruqMxR5rSs8u8y1wtPHwnjiscKjhHMxlHs/Y98rNa25wuHDF1lVfchmr5P1ZWLSpH8aKpqcpWuieV+jyXiNj2vsFmhzyzGQ5vSEANam8qsk2tXypwjRgon0IlkTNOh7Je239EbmLNc0ACrH1i1BZRtKvAKDVCtD855n8GDUfKIfTSBktEYdW2ouF6IK46NvC4iRVngNpw4vnl5keNciqTeP7QN4ZuaCH74LT/JurvR4ZgdIaJuu07w5mgOAjt6Q6x7E2DkJ2TvCWvOvG39UF7JMYgvR1X24v3gIS/4vfQ3YSoI7e3rfLxU1lZ04AvsG53hVjxKB3QF0VlT1Ds+fj8VFWzY4qO4LbcUIboss0FG9gkwULysA4/OEaUuGhSDJdmjRJWl4g+HM8Oh/ERJWrgDTfGDBp9gpQq0eWOZxytxB4pjtFx0kpr37N+mQhlaul75IcFWVFqW8gFGVqJSY9CckELGA2D14/9FpVEDW+42cOD0UwtfDl6leOPrNSwNo4mBn0nNvWzorNfQTEMwbCK95cavVuY1kdaa4XJXEqRihEK79AxohH4DMSCnwTr8TKCsWioojNzXJzVWckEXXHL6BYpBd0xnkgTG7J7pJjIqolHijlqlklNYIYxGLi7YvMlwSYRvKWnz2TPF4XMlnEh/eKxqhmTFvjUSowiCutDeZia9fbzKgub42bphuEgq90cW9F50sWRLoPYpanntVs/0w8a60Q2NZg7sbkEueSESyjSMAYAU2YqPo6nF3dRZtb/PxRBZA4BeS6SgUObPBbGaT3+PI/UkzGEFJu65yxCMuo4xdFOKjtJ2snfeodkxS61ZfrIDspw8bZ2IOjXJKnwBiHIe44Rft+sXy2UIwbOPRpMTyp179PnyHnjMuXAt9bdLvDzy5/85KS8okMCkvUZn1FTr0Q1MLrYziHWYBS/A1v7uzXT4qXMn2jcO76q05g3X5pzX8a2ToCwmmqHoRJccadprrHWSxhzScIQ/aQqoP1ODKcSrp9xrBEnuG07iWjctoZhwHq6XavMjGhpExIw8O2CxVbbUERFpz4zg7VZuiDYgtPptIikEYu6dMjyolGPXocxpyfb92hE3sS2hVHkSAI6oVPSlK2lsqUIBesSjomkS+358Dnf1XiOYaSDSpa6iDj0iLlNHCZO7HEu2yOMdSFSI/kglmUWRhjlxJpzFgUZg7QRba0D6cmIyqHTSzFnSG23PaO9P7xOr+aEvst0Cl1WqVhQF3xlAs3S4NQe53jPhk4b9Rcq+XdnarUchTEnYFZ/dMkAd42cxxYszAYMYCCVTrg0q/9C5s7IYrZTFusy+HtXrEl2bh3ZNxFhJW8OX+CxdmUZtnPRwy9x5cuZqPtkrndxsVS0pOf4JUX9pLb/cLbmaoZ/rPlMwgokkxVCF3TJqcwVc9hK1+1Mb0HYMynLPxeB3GUd+NEn1hQ0se8n0USBQhjpplly7MZpwGk5o+acxWak5sSYsxYV41qbpSoNMTWHpp5fvRmKvmSYtyGOCM3lAidDAaYd5FFAP/BVJQ9po8H1CTZLOUqBMNtBjt3dg1uSAqpy/bFRQJQvoZYFI9NMrievfCN060VzAhSl9iewaNtpCMwa6/ROEENxXtONMLs1gmaIynM669iFcBJeb3m+siHySUYYPrPheTUwga7V9pj+Z55s8wZJGIOcUKYN9Ul0DvTlxMYmJN8yjcfwFRpt/RjFGWupyGJkk59tUiGXegp5oszSiykWjOvNZRt84WCrNdETdZk15pieBZ3RH9BVpvgKCxpIp904QGVbM8dmsHOupbFmyqAZBUlNmXbLFwCeGlgf5WtSWizOen+cxgfthRpQcBgTs46z6rnj4yvEC9kK4FG4y7IvefvfL5S/AWytrsDptwDmBbgHLIPcaK6EN5Pv2rR/AXnQABhZ4EqsSwuc38N8gAOLs9Rr7MHI9NgYJvzEW7Tg78/U14NVgLP09npCCTjZAdjzNNgZ2o7y0IRGIBD2lOVT69AiH/SPoRsBHMIphpICwzkpznpX8Vs1Hm2CjjlyCsJwLpeH3got5Q8Ovg99HWAVDv/Y3ujpwPejWXrzyjvwO7gheyEDLigqlWrYsbE2Rdq18iMzM7f1FUxvhezNZj6W9XVfZL+Ta+T3dni2/XXCDdHhGTzXGBgh2CgawxGIpG2MEOEIKvMIKhO9HtxD/e6c1IFlwHlowMo5iC8S0P9fRh+u1/0TXBkZntJJv7Qqp5Utdny3iKKFfW8zX/mi8UPiSKX+jRAf3ypI1b9zgxzEON/U6ZM24WfBb+kYlwOB9E5DuZ2/+8Q/d3lDR8crA5o26H0lJ3eX5kLJOSuqjFYoq2CcHbS/9+vh3Eb1Od6Q/88itH+5gihW4C/d0jkhB2T9BoIhpuBDXix/NEp5yqR484LwKdFUpDAASzLckL0L2Ma6JNFpbBPqbsnEwCwKsoyPgiqxShTVGtRX4IIKpbTUvAQaaEXRwl45O9Douc6Fy1ZvmA5mchqL1EnRwS6vNCOvVbtNActO20yHMwaFrJQ3Hpm31tqFYtq5s6JhyOWDQbL9a1kkGe80MMkL6b7GjYs+b24wn+StvnEF4AGSX2DkWLNZ7SZajYP//7ms0u65YsOhu7bTWF6JPG3h9r6ETy5TL9YlnUhrDrbLso2qaiGh9mGmXxmuKmkanutJrOls2jIop6AOk0o5CTRAHcQPPOUu0GZbbshLU59QQGpE4xyC6QYWpSROz/7iR210LIqguyuTydFWFWMZcjYaY6awezOyeMg/FoGiDtzCFU6L2WGtqiTMXux8TSrsrt7gtQJx3DpKaEnir4qdB6nZapdIpsXlPewI7gxu8QfvIvVFTq+qcXuI0K1fydA+Tg2BBwmbsMHcNpvaERBE/6BmdM4/5G3hoJOXPjUMITw6O3PW7lXQg6UnKJhtxds4RigGbCQ1dViJUSln9utirDISi2hNyoQuw8CO8GuX4iVN4JIHoS9yjPc6tGv5WBajXe8UdQUWQinjBO0F6UIX9fApGW0keFbL4XJfu0AUhg+dM0OF4JO42ibUYBrHubLVMk6AId+MpuKZllXOUR02BGGzTIB7hH9bXJRPbq5ouxIk8eTp03rZx9v0EeERH21J1SfP93EiONl78XBTOo6czzpTY+WhhSJMwxfhi9gIM369WbAVBhcZ21RlpDc1jqSFqQuVZm4cztLdxwha9RHhxeQpb7ggV2Ti0qnHrGaD90/giU+TuNVZjnidwuZzj2OnJyOT+fxZTWZJhA0Je1phZgten9LnIuxU6malqeWDPMWhPjeNV44yMGoO3ZPGMmzqePwWd84R4QUUXjTclTV87zLLlQeJlutPY9HHdgOdFupriFuSTWJ/obt+JaobKUWFdzJ/2cJFZG/VT3f5p6Ypa2uH/vTi2yFbh3az7frzqI+RhXvfDkXNRwoMw/snMNrDQpHk7hoywrZpjroPWdRZjjcrTV08yJu4XZ6nx69VjjoU3hy6J7HzpKozCLe4cyh0rfhCVZhK2bNQVrNEyDSyqp0GEKDI2tKzib4F+QK2LMp3ZL0cEY7zeLZ4e08MXOLHkTCXlexG7xQkuBNPKqUeYv9Cyp+VFkaNTtUi9GriiQmeBuVp+vKmh7i4Hx61b84ujfUEJOrO6uT9Ci/wAngw24kVOde2KF40uVTpzdaeDgGBkwbunRk55Wmk7GYGj3sx1LT9nm414KE0w3kFAswk9Dc1fdnhugtqiLFH9Ao3XMmEEO/WJWag1JLHWJ8wLgSTqnYzokAtw/YXdo/2pLgL3bbkVxW5bI0hGtNXezV4zV8GF/7tjxaaBGiKNgkDNWUuS+zZENdoDNhB0yKMjUlguN3N++ISOw1LvfuNsrPBLJlOLSJEEEIq2//HwiWC+biYGDgc0oo7T7sKvVX+hIE3VVsjCQal0ZaV5uQA66V1a63IjhlODkuj/Sqd3V3HYbjsIisJwIwXduNsrPIM2WW7gSqc+YoVHVKFCUoEv8/hOkcMrltsAELQIEBmBJqduSeOW2dvc+CAXMRFL4kgYMLtZcIuVb6qanHBz1wf5OOnmRN6ouryWc8hqMdUUFtdgjS61Rvtt7veAiXLoub1SlGGQIrDLpuQ2LMGQozPCSA7XguhkT7S6DqRN87+nvvbATKSkLndmgZhoTYqqNvTu8PJwKDo3MyudW/HS44CoqYCgj54cpSXEFMyUIQaRzduQrLY8RqrXbzSPoPZ0av3jFq/zht0lO5hE6YH9JAw6Cz3OEvToeLaIcPU1ftUGHuWGVVCt2ptH85tt9bOPqDXX71g0MelMQUuKGJ3eT1JE8XItbEm+uNeliAvd9kBH3GQbHKxoD9q07e+c/OFEQG5ob+wT5+tAYSv70+RhOFa+69W1je2+FzqDYad5rf+BWMf3L7JDd34Ql8ZM912J9RfDg5vaBcuowo9MC15WTljV2omDHCA7RkGa2mQyVrKJ0HYWrcK1ctNbs8k128yglAUBTRtFJis2+uet9s5lgmif6qKoaURY8CYbQE9qVuGjtmcoSmWewN/3DnMwNt1ezFpQgdl94yH1nlDFnOHu7/nYXvKDlhI2z6kEBCSoEwlyVrho5voq+3sF7D24DrGioOZ26zNatGX9f/9P5k/UZWRgDGbzcczOguDnjTntzbWKvUfJifQBgqvJkQogB5q+Y7DzZ+tXYLBHRGs/ZABo2VsydRD23J6pUlbit6zNQpJrSNnfVLaEZEbn+mF0XKZLAdoA0FHTZJ3Bu7Z2mUqi4J+UknFEu32iLPkefY4I0znPQ+frd3m4KRKQHd/c3AF2hLI/9aI+1aik8eBZzp1xEdnFwQiL4eKfzkFgAlCvEobzPy8LfM8l+s3OR3OmJJV1VZq6kt62qpR1M5LlSR+saE54kWxceuAWVYNQ3/foNSAS76VJhwcE/pU1C2RjQeSWP3655aWJm2HZW1en98hzCRVI1z5ZZQJW/XJD6XlllTp291nVQ24Xuz5i1Fn6wE81aQNtbRkspL5h+Y/YhN2GMek5ESXRlbfFWt7S3lj/e/NdCahlBZ6Zx3EI8+Gp3uiAFCh9W/y8pQCmflZymdlxat0aquMdhWwYLfM0p47kZYKe7jI2ILO7MDknjak3bOTBNvl2nqgPyYHVP7cvgA4hsspQs7+TTjdhqauTDyrFrvOFlxVlGrbT4csnS/N5hit3o3a7ahTVeELK+7piRNL4D2C7JGFkG+Zc97OytLDcztLTufZGV93r68vxPn485h3o5v8R2qv7CrQ++lPtrIrIvb2jDE49RAfBWJgJgHWvCThm0uxGyndpVwQnPbSYrPuABLk45xP/y4Wk7ii+uVtDnYOqSseG5UKK6mJ0XRcATbi+JuasvDp5nKaLta/hdysVQ+vrz2J7X0lUn5evuwIGvV5lKUiH4rduM+gQ9nWdZEVV7xUIPcVz3VgCpOpNC7kaDS1QygajguMEL22WKjxKFtJsFCwQYPzAKzoPOtuuloBojZMbXOcmmZ72PHCjOcKMJfzddFQCJddXbV8TkNVeIlynF0z2VPSaQcymtDT+6GW6RQcVM4xJZyM0qhWebbILmXuzEd9UxPn4hFJRG2pcrfWJFrsNQdFo1Pfo1bCmC62nHKmz+r15RBMTUpfbG5OdH1Wa6lv4k4hMGOvdyjeCAKOxUU7cdeVK9+SNDFbR8qyJnl/cd4fcMiUpXjwVtlwvvMTKl5z4QDHZbaN7hPeRGu76soeJZERwU3dK2v8mTYOVg6ec4ElG9WPqB0cg1O+LMgkars3Tb62TlTmO3x5uLzd7tKigXvC8cL94uCATqMQD4aNpWW6QXZmoImCQxXmKrzmio1VPZTLu22+WfIk3ErPBR/+GoRmlBwIssxmnZKXFFsrjUKTSEpN36dZNeF2QcgS6SKhWDhr5qkJ1TL55oMHAY+cENzhSwu8URr8uUPrtuSsjHeGSnfg0KaTWNnd0HmUroyYuhweSn/FxNILJwQSh3vhqH10SAXiwQUDkPeNI2PB8UkXSzg3Pd4pFVcaThIT88PWEipAgzDznS8hrqYsJtwQTW5Brw8WvSqhmdDyYTFQMHHZ6A6YqDsrJt2tBhV9fTIoxLO9xemH7zQpKs3nWRveyqvlf/1QwHcOmIjUP1R6h8/u89tPG9idb5ixju/lqQwfbX2TvOy6SIrZIbgyuvkEe991L5E189pQAjUom3ni7xoIypvdHDuDHY1PxB9aR5XEGpUbkl7iL6vNiy9UAzYKMqm8PWlWGw0AgjCKqGk2jN75zsyKBtKfY/c9nTQ9GX7veycBnIXzalnEsaBUKC4SMwxzKiWN4UCw6ZQ503FWuyGkI4iyEVQiXyL8VHZby3BNb0U8WODqtm80hnin0O/XtK7LkFj71LODzz2mEzX7oNoxkGJlI9rwnELNcD6dyNAePpmimKB7z0Sv6YCwvZ+SaMug88RfxqgFiV/x8vlcTuXw65qCuRwZS3Imk7ilwFdoWJnd9slwhokw+IGFXlXcqKa1Vc1yy9jC5bzxPYLCs/iQ3xFCOHGxVKyKUjpdOmp1eUurKrUUYwqSg+nU2NA4i8r0sTG8xz401Mnp1zTXLfjja+r9E35fLVZ2JIZAUDmQzZ2vFuDkNpOn03D6pnl32ndqS0or9cVVzai0hsiGZxnI0DWhk+rjKnUWX6wVw7l1IKAxm3Vapi8v19VFFseKdkMXO1xzGfVtFlES/rNXSk1Fi8mE9fBCcUqeWwP3tceZBObRET4OdxuD3RggatTjSJe4pDkUQaFJKB46ylMB5yODurj0jEdwBcgEvMRGe5T1e152YkyFDgEd5sv/hG00ECWMj2CzfK4QAyaV8yQ97pbKOVdpEmg6m9zp/svHbONUrR5M26NMkvL4CL9rcLiBMxJgTs3lNAbqQVslYxIvWD/giFYOJ7n9Qyj0WHlbSocKktl8As6TaqPynGepOjQVJgPSEGjDC0YM3KmYG8kdYI8V0fewRfuV7m4u1JzevW03i3gpSJ0QmncNuy7tbvE9tvlpsWQGgoQIpCtm+oKnnIJDOzucFGDTk7pXpenNJUY3+VjA6I9Y+f0dt0wxtTpDHLvgo21rVWqcBsU03ajEJcPifGzz09EjsHCcDCZhGOJ9+oM+2T/TeZmdaUL00sIeqPpH5P7N1Wx9LF9Hme7P6BL6y8Vc8a7L3viAfCcrlc/QUyn+PtBE4c34VdJwwHR0i9vweDTQS82x1d0aQcEsbO0lQtaJ1eMP7jaigmdfQ0oTa3KBh9jASfdswqQ/QJEDgEd9lgbqY3pK4KXxU7bvY0IL9uSMD9QPfhCZRg4V18SJSNxfxzhknTlykR1WV7tIz2DkuTry8Q1vSikBGelQS8/oQHq3j6RVgJdJ63V8xfrGazMxn10jV4EUpEHGlwvRiuuEbNi9MTx4RFzk23AtOAd6J560foVGnGyOLyHhWh9wksJ55d07D4vxI/9Pyb05otm+kvT7D4rra89kJ+VTFrZ9rPq99UYtie7ESEs9UWE4RZBwIDOecGxJrUOrggZFdj8pqXYlbS3b+rultIjYSiWq+taRFKsNuYBT07DGQoXSMk1juyVs0GDZX7sjRnEMsZa2F8y4u0zPlDEWNFbSJAS2hIlU3lIqCOGyA6gRmhuR7MuTtqU50UsOHxevnRzpTqYrHdb8ezp9BDp1yCpf6Emugl4Ui8sTwUTwWdoL7sZt29aTN87edyRfLl+/lB2w46XP+IbfKhe1mVxixcs/QImzNJ+9HB90aaUUWZkzuaqKV36A925y55rMugNUiGPWuW588x7AEpiWYk0jeG9zrRnEzM5pyDhPTQR+NLZMAQHmVN3G0hoNqCqJrCPoBpf1grAckp0sxFmsMwnHY9h2sUHbki9UVVLGoLBP2hU+miINuB4dMHfhKFqVRlFFaluC9XXKwMfCX5ovkLMpDoSgNikPaeOjUWQyyXU6PloXnOZabKESMLJGzpvY2q7v59sNHXYmalVIdbIwBdd6bioeZIn2S4U3EWVvVAsk8dBJ4EDP1+8UZyfA5T7Wl1ayh+kOhk0U+IqxwRztWcgD1kXXBf+TztStEpW1kdJgNHQEegKtym1hcIYTh1ldCpNVDY3XtMogSIQesptRTX5kLMwjv6X2iblrXMiGgmMwscyrd2rQGJcde0FOeqS2sMpaAVXd0Ecm6axMj/lpuIT/4EGJAT8MtyuVoQm90mAy2vXKbm3Xg+brpCg6zKtUiJ9AlxLJJxQPeOwYw3KCej4zumhmdYey4YxPaPymEF7VvzA7dTA1aqiZcNOLKBFQUE5+qmQ0S6gUPfZCk4wfMi1QshaBcLAnLKWD2hTtMb9tboevvmfY1QxuKThcnnIQcnbDygRzsF1O9Vyg20TV89S2pgaeRDhK50igLwZLRTQna1YUSiRU0Qil0ZhHCl7PMXvJg4WC5xjIgaGr8r1D/YtUqy5soFrUIDFXLXSj3JuaJNoKrCDqVl4rMKwtU2VshpPRlAXfDaJUe6XNer3AD3MeOhU4nIJQNDmacxsqxyjwzqOoPWuZaI3eTYKTt2ijXpv2ptQG5XJ1qLLpS3pZN7Ivtoa5MHw1nJE8GqIfRHvN6vBElAk1Bdf6pIa2I7xQujbSMfCi3dj4i8Va8kl9Ie9yilND6Cp0OYd5Xklo6rBbxU/W7mgkc513mnz71LE9JkjDLPoygsIPUkQ4DJeUMI5aexPuUcd21N5lVfuZCjZtQQu7ht2idG3tFJ6X7JSPXb2zrlEVa8XuptHt0Vgh62zs0VETro5Kesb7gA+5dcNX2TXVi6GWdiSGBG18SQNCHtCswzASzfjEipgSjVe4rW7AHkGafFcGjNkTYB2XJL2gulIF2/FtNrmVXDOHYXzUADfvCXeiQv70aDKe6JsmHNdlnLExvB4hfKKWtTtPnbT70gUFfJoSLV0/QWn0osUKQFqG1bf1nAy+/b8ECflSHnupesekgu4MGZvzwhTU22V/qBR7NqOlC+5T6nGxTHkapXX3eg32qer9sjhiaVGS3/voiWMnrpgpq/K6O3aveFkpPb147OlKQNnejvoyo5kvnG1XWUMJo7BUCvzZukZPPovj+oFMTTlzBm/G+zTtsHgqoKWk54ytk+VEuC9PoPdtnYdSI/gR3sBzTm2FcLcF6iFij0HnSogRt49LEZ0QyCZ0IC9qlECloN0wMBzueL/GbRoP1e5/Xt17NL2iZfG+5+o6ZWEm02CsIs8ro9xdTkG9hYFdxyY3cTvPuducgknw3Dj0NvBM5UujcKUOsYUUsv82NAVU3ozwk/W7lekMqdyyv5BhwXdYhTfSpwc4YQpWy6nOpwZDDqSrjZTZhf9rdzfkHVSHB9vzft78Zm2Pjbri3aKzwHObMt5UAlN+shhnw+Ij1ACuqJ3wPExxy/uPkbHM9n2lDw1PBZnJjghdCpfn8SoXVcaF4LUYPob957ebdUssHtG3a/1jH8PA8fvfOqgA8cgieHb9Ucj2zf7PZxucdvnLHd/kfLbN1V9wgyk/vWAKHlz/EeVC39QeoBaVikz54Jf6yyWr7t+PXtORf34vxfvIldLZebzKxRruwn79XAnUTNeP5i2bjnVBwUgLs4owmcVUOfyAzJpiO8NnOqrsNYpO8WnqGG+n4EuOYob44hPURcSMnPIxqeSTNqFvskA+IXUhmGZPenyMLxkcRFd2HDfwsbMXrSFvFqbpYZmlWFCakr8r5fSij371DTBiXP1zqAjJdfIXuZy+QtiVwUll/94msSuGWT3ME54KiFMrWnWwKjZjXdGqxox1eatUi8AIRv/AodfyPMzjx/sREe2VGuBPIzXqdjfPh3J3Nur8h18CO+NiM/GfI8Hp2t3tC7FcTpFCs2xQjps8hJTCvs+ykkj/4Ps2Sx12b4yD1LvaDfvZ9921itPmzXSKn032ousS89NVDZybvfjBu+7u0d0MxPM8fJNK7R9OosfX4PhvCV1Al9VSH1xzRnY/xzyM+YC5lZSYBCGpNC8lR3MGCWvn8i0VhCKg012hKsTlZ/B7cyoIK0AQjqPVBtGRnEAQLg5dziMlF80AYhDPUkdxhaM5YCydPRCHLasV5gsVqKskxceALWm3hVyqBSHNxb2aeNu/76oIc5AGlKiDMK1Sxumn5yDWqLA7TN1RrtHmTzd2UCXU8o6eyMkZ7N7z0TYQ6qZ2Eq4j1+/dtSvrZWPYPUuT4r5YmnDXJ1LK201VfSIvcbr+tML+G6pt518DHVBIu162SFla6RzuLaZAXfd30maB7jTUw+1GTkQp4tdXLrdxFP56Fgi04Q9xT4QuXM8Q7o9MBWNZ9xBs/+9xSmLX5RfFdGQ6zdRLdWWmanS2/dhjlSrJIRDA827lUikEPj/zVCiUlLK4Mo4U/91dfgM97M+JekxOJl6BJmpz+1tWRu1/a+tVklQgIAxX/V+UQnL9ALluLJHN8EcoQ06cr/6rKuIGKtf2Ra5Px1AWfwRds+Y3H5gWxlPXMyiK46aO1uHQ+Nk5gbO2gdbP5855ay2x2MKpN19kJDJ0KStqZpDOpnQ6Vw7Ml80/LeeooJjVFYNASeFEkDgas1uZQl6WGXmgN7Jg4GFqilS3axypBAcOyp5FvVJreFeHvKOlX/QxCgZmD2TBT5OmvaayzHmN2dQS8YS6bTzJmNULm7DDHx5KLP44v+dezt8z9cIbeRYMIlkQe3XvPWoUMkpg/gZuwX5uJ8/pSauiHe638myJs57xPgve+RnGHQ8I28EwYxJyICe9330wDPW3D7Pz7fsSQfflV3aZCE7BzcEfpHLpv33QnY4PCmf0q7gC8IEvT1ZvZ9BNKld0FVr3dBEkAZnJg/qtvlFkokZYiuRJ0W+0llcRu9x+rmwii6109MxN00DxnL4qxK90kacPoQ8u1m7T2ejbX9dbwusHyZ+9b2NiaW/JvTVudbhbTfiVfQuvPPvg4GDHjeE95lx0sbHxs2QmYB3MhZB16w6dRuJCy0JFl65aVzLVaTHCMRMtRk3GRVwLKHHHEJls+ZUWVy/6Uqrhej783nsdoQSgnhaDEJF60fkYlPlkWLqRBCEiCsRCyXs3Ajq16TOR8onUiDMch7xw05kjMn5LZGNGbhsatUwaTUYviSiaURz95yzZa/SiC3QPNhVtwnBZbT+6JWImO+wcorX7+AVWW9rX0cWF23W09HriuX3g8ApwkJW1Ql8J5jJyaCi8ve6949qKeKWwgUJOCBM185jLvjSgQmdOb4GabB7c/jegs1gqjqvUOKF+tl3EzdCv59p84pGUHlznEwALWLLSCjspRMEi1S9wQ8rZEBte9jwhBox15rFQLe592EMDd6WQ1rue8h6rfY+aWMgw/Jv0p7a+5K/Mw6GrNlSz4M8PE+ujk7VV/PeAdSw0V54BNWo2yZmSoIcVNOEpVmqh9JTyOU9hMbJXzUMrdvIKp78me8ICu13t7zYJMwCtxzLJLVSKvSOhEqfo4Ft6DhrmfpDSdXICtK/KYguMYaLWygI0d/r7h9j6lvoYBwMjgDB4fA9klkRI4jwESQviFmc9DdOL8YFg/5i4xqU+peOwfwiiH0p75jn9Khcz8+jEjiYWxaCDnjmW9ZRdC+Kai6g5WpJaUlQSfOzQG6U0ZC7apgEE0ZdyY8/LoSv7DwYYf47AzzRBDhxZx5OsUmH04qWNiJSghyJiXw4aeGdoLFe7ss1dGcHo/f9FQbKnIB9aosx/xF61hu8JUG0Wp1LoSSo/wRfBOiMzHaYEyqRb/D0FZEWKNcTsFWsudfeD2V9aQKaeDB6mbspZ6OXiOJmFKgtir9NFbYzbEN0qTLgDAbbgXCwCK4bGdomuk6oPQt2t+viKhkzu0gyZ3q5mIWPdjvKDCqQp0H9aTph9hf5TRdv9SS7wkH9MVd5OrlRA/Yj5FKRDJfDQ5pbZpnSCRJQNiDTuYHuRDC6svi7oyZOPiUZh5ZQQnKHOBARynjoQzGzcMp1iamQWqwaKpkhiffFsER/ah0W7+hEOwTXLrF1SOVGUNN9YsFZ0KiXGB6osiwRGc7BEOTNwrvSNSFI/nQF5zhghEoHnMOziWpJdsdIATfGaz5+raauz056owFijTbFUQ87n67VGJKcxwgSHQx43FFRBmBKjnKS2dAArs3ohzLNQklxD6H71leChmQS/k82vve4lTRBlXyvAoHKD4CDVFBEjFCximGCpX5H9cm3SJcRPaDYx1aUqw3AU55zGlIsoliZCxCPDZ54hUmL/+7D5rItJozNQ4xaorfOCEOOgXSsJkABdQMPA2DoY7DI2tK1cYq012nLsPJXxQMQaEQk9jIXhfmlwgHmDkk6QahDdZSgzvgnJo8bxXTRkXZSUcLm5zqF0yoZVI/n6VQY88WLcZFFrtYttyLXe3U4ZywPNy4yNGvbo0kUfWi12rzWa1SyeOUtkHKfF2hxwZCSntYlbJxvLaUnRTAWjOS3ZVWM8BabkUkcxySGZo4ZRyPbhJNpNwuigJ+UCN3I0dEZxvMgFcJLZXDwWJLKvaSW5oxgxZkEwtQdctCdbofMsmUFhD1mQklMudNWIhYo2CRxkndroWueNag4L1cw1zKJS3OxqziHYL1WIJGuzuXoPYTrVg2CzaP/RODwXclqg0XfLa7w4UWk7su5ygu4v3BQwXTEmYZ+NUeRyXRY5LpkfHD78iBk4RYd5uq1XrFBx8kc2VJn5fw9YF7BclYi8lo/Q9nozjQmT0UJFmIwRLgXsv2SO2X66EFmyBU41onflKhNVu7I0GJkVBO8dDSLECbhVTVVsPUdeFmWHUL+uQykm3BNkDp33z0WnuqqyNsat8nI26IxZNRVyiWyx4LXXcxgLB6jytwvhWmNFUfYRJ5B3NeUISt0EZ7Y/oZxSjYUYAUvVSkngZc3US6KM0FuTlwBH4agqmMblbsEJZtXka42XF0VJ1swNpuvqEtolSjEUgec+/3eRrSREn2F12ME6tY0FTCjjR3a545LNVnUyD2pnyY3qjZmocLNpU77dRgZTHMNms/EB9rJX1y6DTM59qr0sL5kS5Py8VCFYV1sZoNzxgyO7bJmlN0uMaX8OcO6WZ5RpfqKC6xjzWVItCfz1OpmMW50n7ZLrpCqSUNBeI34pO1J/ytBSrpj2Yw92yjyMM9A7jye42e+ZJMx75+zKHifss6Xk2TjpfLXQy7yCinXkYiUlOhXUxGEhUyKBpeopgjmPKG8Je8hAlcg4NKsrLKomkeHXx+LPlrGPOIZLAyNJ/IW90AIh6bAvpAxeei4GFHPRgYhoAL4tzTArKneIEVkOOLXm/w7RFgQm+cFlejcqrfahBEtfnsqxx4sUoSp1RCPh+rQWaWp/sITtZOef+3bs+RIt2SZJeZDsCfAK2VpBCUpHzUoMuKg7j3AHoptFok+irfwfrszOicYuZsvoGWdfQKzVnMAu72aDx1H+Zg0HaWvtak5LPO39h6un06jQfQL0u/uUf1+B1Kn362qgA53lOyaXuiKYNcJ7LINAq+uGa1xaFjhsTjqq1YDDLtXJMC8m7KYUFbxW05c/cOQrdNIibKb45QoFGdJHhThyanmfI6wZ67uIJF1Y9w77g33+vEtpwtuMw5exsewSQ5f+NHKyBu5Qkwx4wiGUuHdgWklZ5XcONfbCBjyJEp1/sZWxy6TYyxIF7IV94ZFKYwUlAISOHfO2kSTb1xQhCzYqaFE4zMDOUgsMRSHxSEco4IHvQWuvISI1qy8G2QK2U6b1nb4JMTIKR1/RIi4E7UZEWaPqKL17yGUk7Lw+VWLBQsxyD1ET3kQUUgWPQjrrj16pvsaMYDy8km9PV+qPOwmYjGN+aGxoUAEPIioQsj3xFOVgDU56Pdl2nsxk8T6Bh8+sd4btuzM7teLjHgW6xBcFNbHiQBYkyXw2Q2Izn5jRQnQo0ZVSqVNbnnk1h03tq8LDQxKDdz8TjoWWDynEW2ccIxvLm2S3l6ybmWw0p9VgM5ON57SY3ANkes2ZJTKm09pUTKa3mSUyrtPbTD8ZNU2MDYKTlFtFMkqSZSFkJ53nYiUlaz0AJ2WBQL0Hyumgr3rOUzmcwh6yNCVvzfScTrGg598nsIiMg/a689qBhEBVKPTknJyLoWC/WMFj15j1Nz0509MOxhKMPszJNIvjTScj4Ao1NXNy3vsuvijZEvy5UMXOIfY9gIfXjH3GBGhdhSvnpiytLa9KQvMwnKukApmsCdWRBBVrJKjp1sVKFmUzN5ygu4t8jThDaeiiKs9sE3QrK1rNMt92ZgQjCxiGnc2JgwjUR0Wdn/TbfZIHvrJywrxxYFOAYVtZC46aaqM/iqIlXRzeaR7DYCCKWUaxV57J5NARfEdATPwsJelQY0EYazdHnO0/DLMY+0v7HQplyc83KTBpQ0hTaq/mXaK+e1TEVaSWec31/zijhNCTNJ6o3hVMhB3zykhjNXfgdsJpkUnvBPRRYGbuPmrSm73WVDj3iW/od6xBpZVXHv5V4zRyix7g0UFznxzQ1W9+RZklF37RekIoTaBVqBXkAbznnbZcCux6tqWXCvnRPOIDhIXBI2BYt+uPq9HhBuQbWwLu50f2nzcd8Dv8gPm81UG0wwNoz1sEfB0BgDmrDSBgArO8qh55qqwpcmOIpK5S6IZrNwATYTesO4JwAoWrXd5ExaMMNCw90wexK+16lRh9kfYaR/tlTwIcebNqy9A8TmMMLl7EaTj0lQkYFNo5HTllnqNFWF5SfYtjCBHrWTZtyO0A4wkvqYapMHic8rYtYbZGzIkNke0mMlZSMoUwsZtLtu03wU2tKFlhpdkfNl3Z8MJlOU2ca3CEP0AA7L6D93yu2ZFF4n96xn4BAD4ft/NDAAC+WrKz+fD1/8vyl2EHIKEAgMD/2TBtmVbQjq8LkZzCZLZDZOsNxv9+0O510HUZ4dqIakU+4YBc8mq/VIZIdeq9svb9Bg8g3RRpQ5QYuXiZyMYiLOpMROv/95Dn6XsWp3uFnEpxgiQg9ZScbC/MGrukeYfd5FAbKewNg1Q7wFYf+auH7KG6XCx6nuahN911YCyf6XkTPKyq1kj4sWglycKrfSutZLqPLceKrauaMhiej2kSnW0TUupOyix0EJ7iPfA81dIc605L0GGBaM6oKclnzKoRcZs9WDmAzmAqedH8Trjrpi77qdp78PovEVWPEs5+XAXAawRFvLA2YqIZSW3NQgpaTmZSkpACZFC647okx0ABRRmdqEoExCTiNUIuMpEr21/XTLnrIxy84svs9k3tTtQrWOLt3rcErlOTsCoHWQDZJHuzfEzJWUJqFnVB6UfQyH1mBlDmlyWuX2ZxCD1+VmUq0k3miiUTbVMh2niJTu7ZiNYiRJbjD3MnxmcGRldfojuMql5AWdT42Jzp6qkH3oKrp0FS23rVXyznw8tLjCgkoEKiURltZsykqiQa4ysR5+LRA93zKIHSU5wG6X+0lH6hZfQMdeRnaCR/UB0xaXUch8bUw1zFgCTJgWmrBNBRchxc6R3E4yCGKJqLMbuHeJVrtzry2B+Lyub8wodgQGazBMxGualKcvHgYMYyH+mp2+Drys0k4vnPpPT8YDKtuSPJ1aZFIOcJSWObxulyad+LANbUMSIsblKY0U0GEa64TQ6mBVZ7TQkOv5gyFN+YCgxvmSqEF5STCgfTwOcO00XIOaZJwHbTTcQs04NHv+klKm768BHnqxgCMCCjT0Q/i1H90kZk0PTrFRHTI4tGyC5iSI+UMuUWcdXJSDZOldDHJ6OgCRQvjaKZlAZEV8NptBoaifFL1CWVeTR7IubmTa032vNQTjA9sRrpjeTUuz3GIyHj00Iz8YBhQvXFWI8Zkt6Jkc2g2yp6WWxURFfpTiaBmOj3bGupW+JlG55rRr8mjerkZGSLmTtMZGWhOUW0k/XglTfpCpUaDZhQOisHN8nKaNC0iGmgRBOMaLKhKLpVGdON+4z6R2bcuOMmFb6KV0oro1HRl1wag1xSiCLTbOqVkHTe9mSpVU60pEi9Gp6gbgxtnCKz+aZJrwaOlx1yUMwhz8BJW4bgVzjLj5bzvSJVqVbjDY2aNB9x6GdvsALTO1odd43QYUew/GnmsYj+PB9od8J1c7Tr0Ol3C8IIx3BpPXp169fnRRqQDK0HVhjwxDcZpGdgZPJfV4wZTy62MScPE49kVGQf7zxhoUUmbbXYUe2+OzLQ73IND68lpiyzVAcfv4BvVAkGRhQ8Qxc7XOk/yo6r1D0m0TgodJTAd2ElNqIfK/AO+vQbkH/IDBnmCb/YZXcilhk1ZhyWhElTONmFRdxugeu1uM4FdAUkhp6kcaSc+7xECcVqgTCpXhcZlHrZK1611z6nnZFLSFCdYqXHrfWE6eCsZKEvUZwCSxUnWp8J6P72wSOaxJQ5X8QOilBRUmud9WZsMGujTTabs8VW22y3w0677LbHXhUqValWI6RWnXoNGjVp1qJVm3YdPEXlSTf06WbVn806/63yFNGhxFiiWB+JjY4kOg303kys12JSo/RlGZEefVinwwgb7U8zmM0u1ZUY6ov0x6O9w/Sjq64UpxfVu1Wac+CfWgT/lavXwjP9iVllZLwikZ8HBD/zEScKzi0Wpcd0Bg2ns/ZpkXOu7A85zrka1J/ud/D5r2zNwZlx4OACv3GAFw5w4GDPXOA3LnBwgBd2w2uMFUHOmJtY81SOBZ8dtSN2jxlQYnrVh8pK5ccap2Kns87eJDWVwlm3os77SOiCvBMj5y/44H1toxqz3kZ38tGsWg8rjsl6qVqq63fR/3+63onPQk4iQsELV64a+W5jxEi6N34NlD1Z0uMkYaeRp3LRec4wh4hX5teOrBOpTKYnEs2QWJMfz4ycuLkTLgY1urjf++zmksUONX2CVlh441y76+eCyneu4drSwTgsvOpcgee4DS2qm9+zFloq/6ZT4Xmj6RNrzXOtV+nGaaB/vWb7EXpOe1u0osp9JQA=\") format('woff2');\n            }\n\n            html,\n            body {\n                margin: 0;\n                height: 100%;\n                background: var(--background);\n                color: var(--foreground);\n                font-family: -apple-system, ui-sans-serif, system-ui, \"Segoe UI\", Helvetica, \"Apple Color Emoji\", Arial, sans-serif, \"Segoe UI Emoji\", \"Segoe UI Symbol\";\n                line-height: 1.5\n            }\n\n            body {\n                display: flex;\n                flex-direction: column;\n            }\n\n            #app {\n                flex: 1;\n                min-height: 0;\n            }\n\n            button:not([disabled]) {\n                cursor: pointer;\n            }\n\n            .site-header {\n                flex-shrink: 0;\n                height: 60px;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                padding: 0 20px;\n                border-bottom: 1px solid var(--border);\n                background: var(--background);\n            }\n\n            .site-header .brand {\n                display: flex;\n                align-items: center;\n                gap: 8px;\n                text-decoration: none;\n                color: var(--foreground);\n            }\n\n            .site-header .brand img {\n                width: 30px;\n                object-fit: contain;\n            }\n\n            .site-header .brand .word {\n                font-family: 'Nunito', system-ui, sans-serif;\n                font-weight: 700;\n                font-size: 15.5px;\n                letter-spacing: -0.01em;\n            }\n\n            .site-header .discord-link {\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                width: 34px;\n                height: 34px;\n                border-radius: 8px;\n                color: var(--foreground);\n                text-decoration: none;\n                transition: background-color .1s;\n            }\n\n            .site-header .discord-link:hover {\n                background: var(--accent);\n            }\n\n            .site-header .discord-link svg {\n                width: 18px;\n                height: 18px;\n            }\n\n            .app-row {\n                display: flex;\n                height: 100%;\n                min-width: 0;\n            }\n\n            .panel {\n                display: flex;\n                flex-direction: column;\n                gap: 1.25rem;\n                padding: 1rem;\n                overflow-y: auto;\n                background: var(--background);\n                min-width: 0;\n            }\n\n            .panel.left {\n                width: 224px;\n                flex-shrink: 0;\n                border-right: 1px solid var(--border);\n                gap: 1rem;\n            }\n\n            .panel.right {\n                width: 313px;\n                flex-shrink: 0;\n                border-left: 1px solid var(--border);\n            }\n\n            .stage {\n                position: relative;\n                flex: 1;\n                min-width: 0;\n                cursor: grab;\n            }\n\n            .stage:active {\n                cursor: grabbing;\n            }\n\n            .small {\n                font-size: 12px;\n                color: var(--muted-foreground);\n                font-weight: 500;\n            }\n\n            .row-between {\n                display: flex;\n                justify-content: space-between;\n                margin-bottom: 0.5rem;\n            }\n\n            input[type=\"range\"] {\n                width: 100%;\n                accent-color: var(--foreground);\n                cursor: pointer;\n                margin: 0;\n            }\n\n            .checklist {\n                display: flex;\n                flex-direction: column;\n                gap: 6px;\n            }\n\n            .check-field {\n                display: flex;\n                align-items: center;\n                gap: 8px;\n            }\n\n            .check-field label {\n                font-size: 14px;\n                cursor: pointer;\n            }\n\n            .checkbox {\n                position: relative;\n                display: inline-flex;\n                width: 16px;\n                height: 16px;\n                flex-shrink: 0;\n            }\n\n            .checkbox input {\n                position: absolute;\n                inset: 0;\n                opacity: 0;\n                margin: 0;\n                cursor: pointer;\n            }\n\n            .checkbox .box {\n                width: 16px;\n                height: 16px;\n                border-radius: 4px;\n                border: 1px solid var(--input);\n                background: var(--input-bg);\n                box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n                display: grid;\n                place-content: center;\n                color: var(--primary-foreground);\n                transition: background-color .1s, border-color .1s;\n            }\n\n            .checkbox input:checked~.box {\n                background: var(--primary);\n                border-color: var(--primary);\n            }\n\n            .checkbox .box svg {\n                width: 13px;\n                height: 13px;\n                opacity: 0;\n                transition: opacity .1s;\n            }\n\n            .checkbox input:checked~.box svg {\n                opacity: 1;\n            }\n\n            .checkbox input:focus-visible~.box {\n                outline: 2px solid var(--ring);\n                outline-offset: 2px;\n            }\n\n            .select-wrap {\n                position: relative;\n                width: 100%;\n            }\n\n            .select-trigger {\n                display: flex;\n                width: 100%;\n                align-items: center;\n                justify-content: space-between;\n                gap: 8px;\n                height: 36px;\n                border-radius: var(--radius-md);\n                border: 1px solid var(--input);\n                background: var(--input-bg);\n                color: var(--foreground);\n                font: inherit;\n                font-size: 14px;\n                padding: 0 12px;\n                box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n                text-align: left;\n            }\n\n            .select-trigger[data-placeholder] {\n                color: var(--muted-foreground);\n            }\n\n            .select-trigger:focus-visible {\n                outline: none;\n                border-color: var(--ring);\n                box-shadow: 0 0 0 3px color-mix(in oklch, var(--ring) 50%, transparent);\n            }\n\n            .select-trigger .chevron {\n                width: 16px;\n                height: 16px;\n                color: var(--muted-foreground);\n                opacity: 0.6;\n                flex-shrink: 0;\n            }\n\n            .select-content {\n                position: fixed;\n                z-index: 50;\n                overflow-y: auto;\n                border-radius: var(--radius-md);\n                border: 1px solid var(--border);\n                background: var(--popover);\n                color: var(--popover-foreground);\n                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);\n                padding: 4px;\n            }\n\n            .select-item {\n                position: relative;\n                display: flex;\n                width: 100%;\n                cursor: default;\n                align-items: center;\n                gap: 8px;\n                border-radius: calc(var(--radius-sm) - 2px);\n                padding: 6px 8px 6px 28px;\n                font-size: 14px;\n                user-select: none;\n            }\n\n            .select-item:hover,\n            .select-item.active {\n                background: var(--accent);\n                color: var(--accent-foreground);\n            }\n\n            .select-item .select-item-indicator {\n                position: absolute;\n                left: 8px;\n                top: 50%;\n                transform: translateY(-50%);\n                width: 14px;\n                height: 14px;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n            }\n\n            .select-item .select-item-indicator svg {\n                width: 14px;\n                height: 14px;\n            }\n\n            .upload-box {\n                border: 1px dashed var(--border);\n                border-radius: var(--radius-md);\n                margin-top: 10px;\n                height: 64px;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                cursor: pointer;\n                color: var(--muted-foreground);\n                font-size: 13px;\n            }\n\n            .upload-box:hover {\n                background: var(--accent);\n            }\n\n            .upload-filled {\n                border: 1px solid var(--border);\n                margin-top: 10px;\n                border-radius: var(--radius-md);\n                display: flex;\n                align-items: center;\n                justify-content: space-between;\n                padding: 8px 12px;\n                font-size: 13px;\n            }\n\n            .upload-filled .remove {\n                color: var(--destructive);\n                cursor: pointer;\n                display: inline-flex;\n            }\n\n            .upload-filled .remove svg {\n                width: 16px;\n                height: 16px;\n            }\n\n            .btn {\n                display: inline-flex;\n                align-items: center;\n                justify-content: center;\n                gap: 6px;\n                flex-shrink: 0;\n                font: inherit;\n                border-radius: var(--radius-md);\n                border: 1px solid transparent;\n                font-size: 14px;\n                font-weight: 500;\n                white-space: nowrap;\n                transition: background-color .1s, opacity .1s, border-color .1s;\n                height: 36px;\n                padding: 0 16px;\n            }\n\n            .btn svg {\n                width: 32px;\n                height: 32px;\n                flex-shrink: 0;\n            }\n\n            .btn-default {\n                background: var(--primary);\n                color: var(--primary-foreground);\n            }\n\n            .btn-default:hover {\n                opacity: 0.9;\n            }\n\n            .btn-outline {\n                background: var(--background);\n                border-color: var(--input);\n                color: var(--foreground);\n                box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n            }\n\n            .btn-outline:hover {\n                background: var(--accent);\n                color: var(--accent-foreground);\n            }\n\n            .btn-secondary {\n                background: var(--secondary);\n                color: var(--secondary-foreground);\n            }\n\n            .btn-secondary:hover {\n                background: color-mix(in oklch, var(--secondary) 80%, transparent);\n            }\n\n            .btn-destructive {\n                background: var(--destructive);\n                color: var(--destructive-foreground);\n            }\n\n            .btn-destructive:hover {\n                opacity: 0.9;\n            }\n\n            .btn-ghost {\n                background: transparent;\n                color: var(--foreground);\n                border-color: transparent;\n            }\n\n            .btn-ghost:hover {\n                background: var(--accent);\n                color: var(--accent-foreground);\n            }\n\n            .btn-sm {\n                height: 32px;\n                padding: 0 12px;\n            }\n\n            .btn-icon-lg {\n                height: 40px;\n                width: 40px;\n                padding: 0;\n                border-radius: var(--radius-md);\n            }\n\n            .btn-block {\n                width: 100%;\n            }\n\n            .tooltip-float {\n                position: fixed;\n                z-index: 60;\n                left: 0;\n                top: 0;\n                transform: translate(-50%, calc(-100% - 8px));\n                background: var(--foreground);\n                color: var(--background);\n                font-size: 12px;\n                line-height: 1;\n                padding: 6px 12px;\n                border-radius: var(--radius-md);\n                white-space: nowrap;\n                pointer-events: none;\n            }\n\n            .tooltip-arrow {\n                position: absolute;\n                left: 50%;\n                bottom: -4px;\n                width: 8px;\n                height: 8px;\n                border-radius: 2px;\n                background: var(--foreground);\n                transform: translateX(-50%) rotate(45deg);\n            }\n\n            .search-wrap {\n                position: relative;\n            }\n\n            .search-wrap svg.search-icon {\n                position: absolute;\n                top: 50%;\n                left: 10px;\n                transform: translateY(-50%);\n                width: 16px;\n                height: 16px;\n                color: var(--muted-foreground);\n                pointer-events: none;\n            }\n\n            .search-wrap input {\n                width: 100%;\n                height: 36px;\n                border-radius: var(--radius-md);\n                border: 1px solid var(--input);\n                background: var(--input-bg);\n                color: var(--foreground);\n                font-size: 14px;\n                padding: 0 12px 0 32px;\n                box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n            }\n\n            .search-wrap input::placeholder {\n                color: var(--muted-foreground);\n            }\n\n            .search-wrap input:focus-visible {\n                outline: none;\n                border-color: var(--ring);\n                box-shadow: 0 0 0 3px color-mix(in oklch, var(--ring) 50%, transparent);\n            }\n\n            .tabs-row {\n                display: flex;\n                gap: 8px;\n                align-items: center;\n                justify-content: center;\n                flex-wrap: wrap;\n            }\n\n            .item-grid {\n                display: flex;\n                flex-wrap: wrap;\n                gap: 12px;\n                justify-content: center;\n                align-content: flex-start;\n                overflow-y: auto;\n                flex: 1;\n                min-height: 0;\n            }\n\n            .item-thumb {\n                width: 85px;\n                height: 85px;\n                border-radius: 4px;\n                border: 1px solid var(--border);\n                background: var(--muted);\n                cursor: pointer;\n                object-fit: contain;\n            }\n\n            .item-thumb:hover {\n                border-color: var(--ring);\n            }\n\n            .hat-note {\n                width: 100%;\n                color: var(--muted-foreground);\n                font-size: 11px;\n                text-align: center;\n                margin-top: -4px;\n            }\n\n            .bg-layer {\n                position: absolute;\n                inset: 0;\n                z-index: 0;\n                overflow: hidden;\n            }\n\n            .bg-layer img {\n                width: 100%;\n                height: 100%;\n                object-fit: cover;\n            }\n\n            canvas {\n                position: relative;\n                z-index: 1;\n            }\n\n            .loading-overlay {\n                position: absolute;\n                inset: 0;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                z-index: 10;\n            }\n\n            .loading-box {\n                width: 220px;\n                background: var(--card);\n                padding: 16px;\n                border-radius: var(--radius-md);\n                border: 1px solid var(--border);\n            }\n\n            .loading-head {\n                display: flex;\n                justify-content: space-between;\n                font-size: 11px;\n                color: var(--muted-foreground);\n                margin-bottom: 6px;\n            }\n\n            .loading-track {\n                height: 6px;\n                background: var(--muted);\n                border-radius: 4px;\n                overflow: hidden;\n            }\n\n            .loading-fill {\n                height: 100%;\n                background: var(--foreground);\n                transition: width .15s;\n            }\n\n            .overlay-stack {\n                position: absolute;\n                left: 50%;\n                bottom: 20px;\n                transform: translateX(-50%);\n                display: flex;\n                flex-direction: column;\n                align-items: center;\n                gap: 8px;\n                z-index: 3;\n                max-width: 92vw;\n            }\n\n            .overlay-row {\n                display: flex;\n                gap: 6px;\n                padding: 8px 12px;\n                background: var(--card);\n                border: 1px solid var(--border);\n                border-radius: var(--radius-sm);\n            }\n\n            .color-row {\n                display: grid;\n                grid-template-columns: repeat(7, auto);\n                gap: 6px;\n                justify-content: center;\n            }\n\n            @media (min-width: 1024px) {\n                .color-row {\n                    display: flex;\n                    flex-wrap: nowrap;\n                    gap: 4px;\n                }\n            }\n\n            .gun-row svg {\n                width: 26px;\n                height: 26px;\n                cursor: pointer;\n                flex-shrink: 0;\n            }\n\n            .color-row svg {\n                width: 24px;\n                height: 24px;\n                cursor: pointer;\n                flex-shrink: 0;\n            }\n\n            .mobile-toggle {\n                position: absolute;\n                z-index: 5;\n                display: none;\n            }\n\n            .mobile-toggle.tl {\n                top: 16px;\n                left: 16px;\n            }\n\n            .mobile-toggle.tr {\n                top: 16px;\n                right: 16px;\n            }\n\n            dialog {\n                background: var(--background);\n                color: var(--foreground);\n                border: 1px solid var(--border);\n                border-radius: var(--radius-lg);\n                padding: 24px;\n                max-width: 480px;\n                width: calc(100% - 2rem);\n                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.25);\n            }\n\n            dialog::backdrop {\n                background: rgba(0, 0, 0, 0.5);\n            }\n\n            .dialog-close {\n                position: absolute;\n                top: 16px;\n                right: 16px;\n                background: none;\n                border: none;\n                color: var(--foreground);\n                opacity: 0.7;\n                cursor: pointer;\n                display: flex;\n                padding: 2px;\n            }\n\n            .dialog-close:hover {\n                opacity: 1;\n            }\n\n            .dialog-close svg {\n                width: 16px;\n                height: 16px;\n            }\n\n            .dialog-title {\n                font-size: 18px;\n                font-weight: 600;\n                margin: 0 0 4px;\n                line-height: 1;\n            }\n\n            .dialog-desc {\n                font-size: 14px;\n                color: var(--muted-foreground);\n                margin: 0 0 16px;\n            }\n\n            .dialog-img-wrap {\n                display: flex;\n                justify-content: center;\n                margin-bottom: 16px;\n            }\n\n            .dialog-img-wrap img {\n                max-height: 50vh;\n                max-width: 100%;\n                border-radius: var(--radius-md);\n            }\n\n            .dialog-actions {\n                display: flex;\n                justify-content: space-between;\n                gap: 8px;\n            }\n\n            .dialog-actions .right {\n                display: flex;\n                gap: 8px;\n            }\n\n            @media (max-width: 768px) {\n                .app-row {\n                    flex-direction: column;\n                }\n\n                .panel.left,\n                .panel.right {\n                    width: 100%;\n                    height: 100%;\n                    border: none;\n                }\n\n                .stage {\n                    min-height: 100%;\n                }\n            }\n        </style>\n    </head>\n\n    <body>\n        <header class=\"site-header\">\n            <div class=\"brand\" style=\"display:flex;align-items:center;gap:10px;\">\n                <img src=\"data:image/webp;base64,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\"\n                    alt=\"Solas logo\" />\n                <span class=\"word\">Solas Photobooth</span>\n            </div>\n            <button type=\"button\" id=\"sh-pb-close\" onclick=\"window.parent && window.parent.postMessage({type:'sh-photobooth:close'},'*')\" style=\"margin-left:auto;padding:6px 12px;border-radius:6px;border:1px solid rgba(255,255,255,0.16);background:#141418;color:#ededf0;font-weight:600;font-size:12px;cursor:pointer;\">Back to Game</button>\n        </header>\n        <div id=\"app\"></div>\n\n                <script>\n            window.__SOLAS_CDN_DRACO__ = \"https://www.gstatic.com/draco/versioned/decoders/1.5.7/\";\n        </script>\n        <script type=\"importmap\">\n            {\n                \"imports\": {\n                    \"three\": \"https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js\",\n                    \"three/addons/\": \"https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/\",\n                    \"preact\": \"https://cdn.jsdelivr.net/npm/preact@10.24.3/+esm\",\n                    \"preact/hooks\": \"https://cdn.jsdelivr.net/npm/preact@10.24.3/hooks/+esm\",\n                    \"htm\": \"https://cdn.jsdelivr.net/npm/htm@3.1.1/+esm\"\n                }\n            }\n        </script>\n\n        <script type=\"module\">\n            import * as THREE from 'three';\n            import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';\n            import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';\n            import { clone as cloneRig } from 'three/addons/utils/SkeletonUtils.js';\n\n            import { h, render } from 'preact';\n            import { useState, useEffect, useRef, useMemo } from 'preact/hooks';\n            import htm from 'htm';\n\n            const html = htm.bind(h);\n\n            const MODELS = [\n                'gun_eggk47', 'gun_scrambler', 'gun_freeRanger', 'gun_rpegg', 'gun_whipper',\n                'gun_crackshot', 'gun_triHard', 'gun_secondary', 'hats', 'grenades', 'melees'\n            ];\n\n            const EGG_COLORS = [\n                '#ffffff', '#c4e3e8', '#e2bc8b', '#d48e52', '#cb6d4b', '#8d3213', '#5e260f',\n                '#e70a0a', '#aa24ce', '#E0219A', '#FFD700', '#33a4ea', '#3e7753', '#59db27'\n            ];\n\n            const GUN_PATHS = [\n                'm61.7 51.4.4-1.3 22.4-19.7-.2-1.8 14.6-12.7-3.3-3.3-4.3 3.6C86.7 13.9 83 8.7 83 8.7l-1.9 1.7c3.5 4 5.2 7.5 6.1 9.5l-.9.7-6.1-3-3.4 2.8-1.6-1-11.5 9.5.2 2.2-.5.4-3.6-1.1-5.3 4.8-1.3-.8-1.2 1.2 2.6 3.1-28 23.2.4 6.5-2.7 4.5-3.1-.2L7.1 85l10.5 12.1 14.8-23.3 1.3-.5 8.7 24.1 10.8-9.1-6.4-13.9 7.1-6.7-3-5c2.8 2.7 18.2 16.9 38.8 15.6L91 63.1s-17.8 1.3-29.3-11.7zm24.9-36.3c.2-.2.5-.2.8 0l1.6 1.2c.3.2.3.7 0 1l-.6.5c-.3.2-.7.2-.9-.2l-.9-1.7c-.3-.3-.2-.7 0-.8zM45.5 71.6 44 68.2l4.2-2.1-.5-.9-2.7-.7.9-2 1.4-.3 2.9 4.9-4.7 4.5z',\n                'M94.5 15.3c-.3-.6-.9-1.5-1.8-2.6-.9-1-1.6-1.8-2.2-2.3-.5-.4-1.1-.4-1.6-.1l-3.7 3-2.2-.6-3.1 2.2.5 2.2L46 44.6c-.2.2-.4.4-.7.6l-2.6-2.5-1.7 1.5 2.5 3c-5.2 6.5-10 17.3-10 17.3l-3.3.2L11.4 83l11.3 12.9L41 67.7l2.8 1.5.6-.2c7.9-2.4 9.5-7.5 9.5-7.7l.2-.7-3.9-5.1 10.5-6.8L85.1 28c.8-.7.9-1.8.3-2.7l-.7-1 9.4-7.5c.5-.3.7-1 .4-1.5zM44.1 66.1l-1.5-.8 2.5-3.8h3l.9-1-2.1-1.5 1.2-1.4 2.7 3.5c-.5 1.1-2.3 3.5-6.7 5z',\n                'm76.8 32.6-.1-2.2 22.5-19.3-3.3-3.3-11.4 9.6-4.7-1.3-7.6 6.5-2.2-1-25.7 21.8-3.6-3.5.9-.7 6.5-3.9 2.7.2 1.2-1.1s-1.8-3.4-6.9-8l-1.2 1.3v2.1l-4.6 5.8-8.3 8-3.9 1.7-13.9 11.1-2.9.9s1 2.1 2.4 3.6c2 2 4 3.2 3.7 3l.8-2.6 13.1-11.7 2.5-3.1.2-.2 3.5 3.8-12.4 10.6 1.7 8.9-19 16.5L17 98.2l16.9-17 3.4 7.5 11.3-6.3-5-9.4 9.4-9.8-2.2-3.8 1.5.8 6.6 5.5 8.7-10.8c-7.7-4.6-9.6-8-9.6-8l5.2-2 13.6-12.3zm1.2-12 1.8.6-4.6 4-1-1.1 3.8-3.5zM17.5 89.1l-3.5-5 2.5-2.2 3.8 4.4-2.8 2.8zm8.1-4.2-4.4-7.3L29 71l3.5 7.3-6.9 6.6zm23.9-22.1-7.3 7.6-2.5-4.6 4.9-2.3-.3-2c-1.5.6-2.5-.1-3.2-.7l4.9-3.7.1.1 3.4 5.6z',\n                'm78.1 48.5-5.1-.1.1-1.7 6.2-5.1 1.4-3.2.9 1.1 19.2-13.1s-.9-3.1-3.7-7l.2-1.8c.2-1.2-.7-2.3-1.9-2.4l-1.9-.2c-1.7-1.7-3.7-3.4-6.2-5L70.9 26.6l1.3 1.5-1.5.5-5.5-2.6-4.9 4.1.8 4.4-4.7 3.8-4-4.6.1-.1 1.4.3 7.4-6.9.6.7 4.2-3.4-5.3-6.3-4.2 3.4.4.6-7.8 6v1.5l-12.4 8.6 5.4 6.2 5.7-6 3.4 4.7-1.6-.4-3.7 2.8 1 1.3-22.3 19-1.4-.5-3.5 2.8.2 1.3-8.8 5.2-2.2-.3-3.9 3.5s3.4 11.5 14.7 18.2l4.4-3.5.3-2.2 6-7.5.6-.5 1.3.4 3.2-2.8-.1-1.4 2.9-2.5 11.1 11.6 7.1-6.2-10-12.6 9.5-8.2 8.3.2.2.3-2.1 2.1 5.1 6.8 1.8-1.7 5.8 9 6.5-6.1-4.2-10.8 5.2-5.7-4.6-6.1zm-1.4 2.6 2.5 3.6-3.2 3.4-2-2.5 2.5-1.9-.6-.7-3.1-.1.1-1.9 3.8.1zM63.2 31.2l2.4-2 1.4.7-.3.1-3.3 2.6-.2-1.4z',\n                'm98 16.8-2.9-3.4c-.4-.4-1.1-.5-1.5-.1L90.4 16c-.3.3-.5.7-.3 1.1l-6.4 5.6-5.4-5.7-2-1-4-3.9-.7.5-.5 1.1-1.7-2.1-1 .8 1.7 2.1-1.2.2-1.8 1.4.2 1.1-1.1.8-1.1-.4-1.7 1.3.2 1.2-.9.9-1.1-.4-1.7 1.4.2 1.2-1 .8-1.2-.4-1.6 1.3.2 1.3-1.1.8-1.3-.4-1.7 1.4v1.3l-2.8-3.5-1.8 1.5 3.7 4.5-.8 1.2 1.8 8.1L7.8 78l16 16.3H26l18.4-16 10.5-.5 9.5-5.5 5.2-7.1v-7.4l9-6.2 2.1 4.1 5.3-4.2v-6.9l-3.7-6.2 3.7-3.2 3.9 4.2 4.1-3.3-4.7-6.1h-4l.8-2.2 7.6-6.6c.3.1.7 0 1-.2l3.2-2.7c.4-.4.5-1.1.1-1.5zM58.6 66.1l-6.2 4.5-6.6-7.3 10.6-9c1.5 1.9 4.6 4.9 4.6 4.9l-2.4 6.9zm-.8-29.5-.6-2.3 14.4-12.1 3 .5-16.8 13.9zM74.4 50l-4.1-3.3-.8-3.3 5.5-4.6 4.4 6.2-5 5z',\n                'm97.3 9.6-3.1-3.1-3.6 2-36.2 31.7h-.8l-1.4-1.6 1.4-1.2 4.2-2 3.7-2.8-4.9-5.6-3.6 2.8-3.8 5.3-.4-.5-1.9 1.6.4.5-9.8 8.3-.5-.6-1.9 1.6.5.6-6.6 3.3-1.8 1.8 5.2 5.7 2.1-1.8 4-5.6 1.5 1.8-.5 1.6-1.1-.8-1.6 1.2.6.9-1.9 1.7 2.9 3.2-3.4 6.2-3.9.4-17 14 2.4 2.1-1.5 1.5-2.3-1.9-4.1 3.9 16.6 13.8 3.3-4.2-2.3-1.9 1.2-1.3 1.5 1.3L41 75.4l6 2.4 4-4-5.7-6-.4-2.8 3.3-4.3 2.3 2.4h6.3l3.7-3.2 1-5.7-3.2-3.6 22-19-3.1-4 16.9-14.1 3.2-3.9zM18.1 83.7l3 2.7-1.4 1.3-3.2-2.7 1.6-1.3zm6.2 7.9-2.4-2 1.3-1.3 2.3 2-1.2 1.3zm17.3-42-1-1.1 9.8-8.2 1.1 1.2-9.9 8.1zm17.3 5.6-.4 3.5-2.5 2.4-4.6.3-1.9-2.1.7-.9 1.3 1.4h3.4l.9-.8-2.8-.7-1.4-1.7.2-.3 4.6-4 2.5 2.9z',\n                'm94.3 7.4-2.8.5-1 3-12.1 11.8-1.1-.9-5 4.5 3.8 4.1.6 2.9-2 1.4-5.4-6.5-9-1-12 10.3-.5-.5 2-1.7-3.5-4.3-2.1 2-.7-.7-5.1 4.9.7.7-2 1.8 3.1 3.7 2.4-2 .6.6-6.2 5.2 1.8 1.9 7.9-6.8h1l1.1 1.2.2.7-.3.3.3 2.3-2 1.3-1.2-1.1-28.2 21.2 2.2 2.7-12.1 9.4v4.2l9.4 8.6 1.7-.6 6.2 6.1 5.2-4.6.6-14h2.9l1.5-1.4s2.9 3.2 6.7 6.1c3.8 2.9 10.3 8.1 10.3 8.1L58.3 81v-2.4l-2.7-.6s-8-4.8-11.6-9.1l1.1-1.1-1.1-2.6 7.4-6.5L59 70.5l3.4 1.1 9.5-8-5.7-15.9 1.9-1.4 1.5 1.1 2.3-1.8-1-1.9 1-.8 11.7 10.9 2.7-2.5L77.4 38l4.3-3.3-.7-6.2-.8-1.3.3-1.5L95 15.3l2.8-.5.5-2.9-4-4.5zm-37 31.2-4.3.6.8 2.3-1.8.5-1.1-.3-.9-1.3v-.9l11-9.6 2.3 1.5-.4 2.3-3.2-.1.9 2.2-4.2.4.9 2.4zm11.1 23.6-4.6 4.4-4.6-8 .8-2.4.9-.1-.1-1.6-1.7-2.5 4.3-3.8 5 14z'\n            ];\n\n            const ITEM_TABS = {\n                Primary: 'm48.31 10.74-1.93 1.62a12.45 12.45 0 0 1-3.79-3.42l-.88.75A16.38 16.38 0 0 1 44.45 14l-.39.33L41.32 13l-1.52 1.21-.74-.44-5.23 4.3.12 1-.22.18-1.62-.48-2.39 2.18-.59-.37-.53.54 1.16 1.41L17 33l.2 3-1.2 2-1.39-.08-6.39 5.55L13 49l6.67-10.6.58-.25 3.94 10.91L29.08 45l-2.9-6.32 3.23-3-1.35-2.25c1.25 1.23 8.23 7.67 17.55 7.08l.57-6.88s-8 .58-13.25-5.32l.16-.57 10.15-8.92-.09-.82 6.63-5.72ZM25.62 37.42l-.71-1.56 1.64-.81-.2-.59-2 .14 2.11-1.42 1.34 2.21ZM12.9 20.87a5.82 5.82 0 0 0 1.75 1.31 5.64 5.64 0 0 0 2.15.59h.45a5.82 5.82 0 0 0 2.18-.41 6 6 0 0 0 1.86-1.16 5.85 5.85 0 0 0 1.9-3.92v-.45a6 6 0 0 0-1.58-4 6 6 0 0 0-1.75-1.31 5.87 5.87 0 0 0-2.15-.58h-.45a6 6 0 0 0-2.18.41 6.14 6.14 0 0 0-1.86 1.16 6 6 0 0 0-1.32 1.76 5.78 5.78 0 0 0-.59 2.15v.45a6 6 0 0 0 .42 2.13 6.22 6.22 0 0 0 1.17 1.87Zm2.24-7.79a.76.76 0 0 1 .63-.26h1.55a.83.83 0 0 1 .93.94v6.41a1 1 0 0 1-.26.74.87.87 0 0 1-.67.26 1 1 0 0 1-.7-.26 1 1 0 0 1-.26-.74v-5.61h-.59a.79.79 0 0 1-.63-.26.85.85 0 0 1-.23-.61.87.87 0 0 1 .23-.61Z',\n                Secondary: 'm43.75 16.19.79-.58-2.62-3.29-1.87 1.49-1.52-.81L37 14.12l.53 1.72L29 22.65l-1.39.08-6.38 5.1-.78-.65-1.35 1 .47 1-.7.56a.72.72 0 0 0-.17.93l3.16 5.27 2.22.33 4.33 9.48 2.64 1 4.56-4.37.27-2.72-2.37-5.37 5-4.59-2.25-3.3 2.8-2.4-.34-.89 5.61-4.58-.33-.48.63-.48Zm-7.31 13.27-3.57 3.31-.41-.93 1.67-1.66-2.52-1.47 2.36-2 .57.31Zm-14.38-7.83a5.87 5.87 0 0 0 1.31-1.76 5.68 5.68 0 0 0 .63-2.15v-.45a6 6 0 0 0-3.33-5.35 5.87 5.87 0 0 0-2.15-.58h-.45a6 6 0 0 0-4 1.58 6.16 6.16 0 0 0-1.32 1.75 5.68 5.68 0 0 0-.58 2.15v.45a5.91 5.91 0 0 0 1.58 4 6.16 6.16 0 0 0 1.75 1.32 5.83 5.83 0 0 0 2.15.59H18a6 6 0 0 0 2.18-.41 6.15 6.15 0 0 0 1.88-1.14Zm-5.81-.16a1.45 1.45 0 0 1-.84-.22.81.81 0 0 1-.31-.6 1.4 1.4 0 0 1 .44-.93l.77-.81.1-.1.71-.79.35-.39a3.28 3.28 0 0 0 .23-.28 9.49 9.49 0 0 0 .72-1.09 1.91 1.91 0 0 0 .21-.72.65.65 0 0 0-.2-.53.69.69 0 0 0-.54-.2.61.61 0 0 0-.53.22 2.34 2.34 0 0 0-.34.64 3 3 0 0 1-.33.65.71.71 0 0 1-.54.23.91.91 0 0 1-.65-.23 1 1 0 0 1-.28-.62 2.55 2.55 0 0 1 .38-1.35 2.9 2.9 0 0 1 1-1A3 3 0 0 1 18 13a2.54 2.54 0 0 1 1 .19 2.17 2.17 0 0 1 .85.51 2.39 2.39 0 0 1 .58.8 2.33 2.33 0 0 1 .21 1 2.75 2.75 0 0 1-.26 1.19 4.21 4.21 0 0 1-.58.94 11.56 11.56 0 0 1-.93 1.05 11.15 11.15 0 0 0-.87 1h2a.86.86 0 0 1 .64.25 1.11 1.11 0 0 1 .23.62.79.79 0 0 1-.25.61.78.78 0 0 1-.65.27Z',\n                Hat: 'M45.62 33a17.85 17.85 0 0 0-4.76-.7s-1.71-15.38-6-15.38c-2 0-4.32 2-5.9 2s-3.93-2-5.9-2c-4.25 0-6 15.38-6 15.38a17.85 17.85 0 0 0-4.76.7c-1.94.69-2.6 2.61-1.21 3.91 2.07 1.93 7.81 4 17.83 4.13 10-.16 15.76-2.2 17.83-4.13 1.47-1.28.81-3.2-1.13-3.91Z',\n                Stamp: 'M29 11c-8.2 0-14.86 13-14.86 21.22a14.86 14.86 0 0 0 29.72 0C43.86 24 37.2 11 29 11Zm.18 29.16a8.53 8.53 0 1 1 8.52-8.53 8.53 8.53 0 0 1-8.52 8.49ZM25.08 29.42a1.41 1.41 0 1 0 2.82 0 1.41 1.41 0 0 0-2.82 0Zm5.37 0a1.41 1.41 0 1 0 2.82 0 1.41 1.41 0 0 0-2.82 0Zm2.2 3.13a.91.91 0 0 0-1.11.64 2.4 2.4 0 0 1-4.64 0 .91.91 0 1 0-1.75.47 4.21 4.21 0 0 0 8.14 0 .91.91 0 0 0-.64-1.11Z',\n                Grenade: 'm41.24 26.11 1.95-2a1.91 1.91 0 0 0 0-2.71l-3.29-3.23.21-.21a1 1 0 0 0 0-1.45l-3.33-3.32a1 1 0 0 0-1.46 0l-1.92 1.93a4.57 4.57 0 1 0-5.28 7.31C23.8 23 19 25.21 16.69 27.57A10.18 10.18 0 0 0 17.07 42a10.18 10.18 0 0 0 14.4.3c3-3 6-9.87 5.32-14.68l.14.14a1.89 1.89 0 0 0 1.51.55L40 29.92a1.52 1.52 0 0 1 .29 1.65l-5.21 12.12 1.29.5a.88.88 0 0 0 1.05-.45l6.51-12.28a1.54 1.54 0 0 0-.09-1.59Zm-14.3-7.75a3.21 3.21 0 0 1 6.25-1.05l-2 2a1.91 1.91 0 0 0-.37 2.18 2.93 2.93 0 0 1-.67.07 3.21 3.21 0 0 1-3.21-3.2Z',\n                Melee: 'M12.4 46.3c.7.6 1.7.9 2.6.6.6-.2 1.2-.6 1.6-1.1L25 36c.2-.3.2-.6 0-.9v-.2l2.1-2.1h.1c3.1-.5 12.2-2.2 16.7-6.2 1.6-1.4 2.6-3.3 3-5.4.3-2.1 0-4.2-1.1-6.1-.6-1.2-1.6-2.2-2.8-2.8-1.8-1-4-1.4-6.1-1.1-2.1.3-4 1.4-5.4 3-4.1 4.6-5.8 13.6-6.2 16.7v.1l-2.2 2c-.3-.3-.7-.3-1 0l-9.8 8.4c-.5.4-.9 1-1.1 1.6-.3.9-.1 2 .7 2.7l.5.6zm20.4-31c1.4-1.6 3.4-2.6 5.6-2.6.5 0 .9 0 1.4.1-2.2.8-4.1 2.1-5.7 3.8-2.3 2.4-4.3 5.7-5.8 8.6.9-3.5 2.4-7.5 4.5-9.9zm2.6 2.6c2.3-2.5 4.8-3.6 6.6-3.6h.5L28.9 27.9c1.5-3.1 3.9-7.3 6.5-10zm8.3-2.4c.3 1.8-.8 4.5-3.6 7.1-2.8 2.6-6.9 4.9-10 6.5l13.6-13.6zm-1 9.7c-2.4 2.2-6.4 3.6-9.9 4.6 2.9-1.5 6.2-3.6 8.6-5.8 1.7-1.5 3-3.5 3.8-5.7.2 1.3.1 2.6-.3 3.8-.4 1.1-1.2 2.2-2.2 3.1z'\n            };\n\n            const BABYLON_MIRROR = -1;\n            const SUN_DIR = new THREE.Vector3(-0.2, 1, 0.1).normalize();\n\n            const SHELL_VERT = `\n#include <common>\n#include <skinning_pars_vertex>\nvarying vec3 vColor;\nvarying vec3 vNormal;\nvarying vec3 vObjPos;\nvarying vec3 vObjNrm;\nvoid main() {\n  #ifdef USE_COLOR\n    vColor = color;\n  #else\n    vColor = vec3(1.0);\n  #endif\n  vObjPos = position;\n  vObjNrm = normal;\n  vec3 objectNormal = normal;\n  vec3 transformed = position;\n  #include <skinbase_vertex>\n  #include <skinnormal_vertex>\n  #include <skinning_vertex>\n  vNormal = normalize(normalMatrix * objectNormal);\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);\n}\n`;\n            const STAMP_SIZE = 0.32;\n            const STAMP_TILE = 1 / 32;\n            const STAMP_FACING = -1;\n\n            const SHELL_FRAG = `\nuniform vec3 shellColor;\nuniform float hp;\nuniform vec3 sunDir;\nuniform sampler2D stampMap;\nuniform vec4 stampRect;\nuniform vec2 stampCenter;\nuniform float stampScale;\nuniform float stampEnabled;\nuniform float stampFacing;\nvarying vec3 vColor;\nvarying vec3 vNormal;\nvarying vec3 vObjPos;\nvarying vec3 vObjNrm;\nvoid main() {\n  vec3 mask = pow(clamp((vColor + vec3(0.165) * hp) * 6.0, 0.0, 1.0), vec3(0.5));\n  vec3 base = shellColor * mask;\n  if (stampEnabled > 0.5 && vObjNrm.z * stampFacing > 0.0) {\n    vec2 local = (vec2(-vObjPos.x * stampFacing, vObjPos.y) - stampCenter) / stampScale + 0.5;\n    if (local.x >= 0.0 && local.x <= 1.0 && local.y >= 0.0 && local.y <= 1.0) {\n      vec4 stamp = texture2D(stampMap, stampRect.xy + local * stampRect.zw);\n      base = mix(base, stamp.rgb, stamp.a);\n    }\n  }\n  float diff = max(dot(normalize(vNormal), normalize(sunDir)), 0.0);\n  gl_FragColor = vec4(base * (0.45 + 0.7 * diff), 1.0);\n}\n`;\n            const STAMP_INSET = 0.5 / 4096;\n\n            function stampRect(x, y) {\n                return new THREE.Vector4(\n                    x * STAMP_TILE + STAMP_INSET,\n                    1 - (y + 1) * STAMP_TILE + STAMP_INSET,\n                    STAMP_TILE - 2 * STAMP_INSET,\n                    STAMP_TILE - 2 * STAMP_INSET\n                );\n            }\n\n            function makeShellMat() {\n                return new THREE.ShaderMaterial({\n                    vertexShader: SHELL_VERT,\n                    fragmentShader: SHELL_FRAG,\n                    side: THREE.DoubleSide,\n                    uniforms: {\n                        shellColor: { value: new THREE.Color(1, 1, 1) },\n                        hp: { value: 1.0 },\n                        sunDir: { value: SUN_DIR },\n                        stampMap: { value: null },\n                        stampRect: { value: stampRect(1, 0) },\n                        stampCenter: { value: new THREE.Vector2(0, 0) },\n                        stampScale: { value: STAMP_SIZE },\n                        stampEnabled: { value: 0 },\n                        stampFacing: { value: STAMP_FACING }\n                    }\n                });\n            }\n\n            function applyShellMat(obj) {\n                const mats = [];\n                obj.traverse(child => {\n                    if (!child.isMesh) return;\n                    const geo = child.geometry;\n                    const mat = makeShellMat();\n                    if (geo?.attributes?.color) mat.defines = { USE_COLOR: '' };\n                    child.material = mat;\n                    mats.push(mat);\n                });\n                return mats;\n            }\n\n            function extractRig(src, name) {\n                const rig = new THREE.Group();\n                const mesh = src.getObjectByName(name);\n                if (!mesh) return rig;\n                if (mesh.isSkinnedMesh && mesh.skeleton?.bones.length) {\n                    let joint = mesh.skeleton.bones[0];\n                    while (joint.parent && joint.parent !== src) joint = joint.parent;\n                    rig.add(joint);\n                }\n                rig.add(mesh);\n                return rig;\n            }\n\n            function makeWeapon(scene, name, clips) {\n                const src = cloneRig(scene);\n                const clip = clips?.find(c => c.name === 'fire' || c.name === 'melee') ?? clips?.[0];\n                if (clip) {\n                    const mixer = new THREE.AnimationMixer(src);\n                    mixer.clipAction(clip).play();\n                    mixer.update(0);\n                }\n                const rig = extractRig(src, name);\n                rig.updateMatrixWorld(true);\n                return rig;\n            }\n\n            function makeActor(handsRig, mirrored) {\n                const root = new THREE.Group();\n                const head = new THREE.Group();\n                head.position.y = 0.3;\n                root.add(head);\n                const gunCtr = new THREE.Group();\n                gunCtr.rotation.x = 0.035;\n                if (mirrored) gunCtr.scale.x = -1;\n                head.add(gunCtr);\n                const hands = cloneRig(handsRig);\n                const handMats = applyShellMat(hands);\n                gunCtr.add(hands);\n                return {\n                    root, head, gunCtr, handMats,\n                    grip: hands.getObjectByName('gripHand'),\n                    fore: hands.getObjectByName('foreHand')\n                };\n            }\n\n            const setWeaponSkeleton = (actor, rig) => { actor.weaponGrip = rig.getObjectByName('gripHand'); };\n            const handToWeapon = (actor) => {\n                if (!actor.weaponGrip) return;\n                actor.grip.scale.set(1, -1, 1);\n                actor.grip.position.copy(actor.weaponGrip.position);\n                actor.grip.quaternion.copy(actor.weaponGrip.quaternion);\n            };\n            const freeHand = (bone) => {\n                bone.scale.set(1, 1, 1);\n                bone.position.set(-0.34, -0.1, 0);\n                bone.rotation.set(Math.PI + 0.2, 1.5, 1.2);\n            };\n\n            const applyPose = (d, s) => {\n                if (d.hat) d.hat.visible = s.hat;\n                for (const m of d.stampMats) m.uniforms.stampEnabled.value = s.stamp ? 1 : 0;\n\n                if (d.primary) {\n                    d.primary.visible = s.primary;\n                    if (s.primary) {\n                        setWeaponSkeleton(d.avatar, d.primary);\n                        handToWeapon(d.avatar);\n                        d.dual.fore.scale.setScalar(0);\n                    }\n                }\n                if (d.secondary) {\n                    d.secondary.visible = s.secondary;\n                    if (s.secondary) {\n                        setWeaponSkeleton(d.dual, d.secondary);\n                        handToWeapon(d.dual);\n                        d.avatar.fore.scale.setScalar(0);\n                    }\n                }\n                if (d.grenade) {\n                    d.grenade.visible = s.grenade;\n                    if (s.grenade && s.secondary) {\n                        d.dual.root.add(d.grenade);\n                        d.grenade.position.set(-0.29, 0.17, 0);\n                        d.grenade.rotation.set(0, -(Math.PI + 0.3), 0.3);\n                    } else if (s.grenade) {\n                        d.avatar.fore.add(d.grenade);\n                        d.grenade.position.set(0.01, -0.01, 0.08);\n                        d.grenade.rotation.set(1.56, -(Math.PI + 0.4), 0.15);\n                        d.dual.grip.scale.setScalar(0);\n                        d.avatar.fore.scale.set(1, 1, 1);\n                        d.avatar.fore.position.set(-0.25, -0.11, -0.25);\n                        d.avatar.fore.rotation.set(-1.7 + Math.PI, Math.PI + 0.1, Math.PI);\n                    }\n                }\n                if (d.melee && d.meleeHolder) {\n                    d.melee.visible = s.melee;\n                    if (s.melee && s.primary) {\n                        d.meleeHolder.add(d.melee);\n                        d.melee.position.copy(d.meleeHolder.userData.offset);\n                        d.melee.rotation.set(0, 0, 0);\n                        d.meleeHolder.position.set(0.29, 0.21, 0.06);\n                        d.meleeHolder.rotation.set(1.55, Math.PI + 0.3, -0.3);\n                    } else if (s.melee) {\n                        d.avatar.gunCtr.add(d.melee);\n                        d.melee.position.set(0, 0, 0);\n                        d.melee.rotation.set(0, 0, 0);\n                        setWeaponSkeleton(d.avatar, d.melee);\n                        handToWeapon(d.avatar);\n                        d.dual.fore.scale.setScalar(0);\n                    }\n                }\n                if (!s.grenade && !s.secondary) {\n                    d.dual.grip.scale.setScalar(0);\n                    freeHand(d.avatar.fore);\n                }\n                if (!s.primary && !s.melee) {\n                    d.avatar.grip.scale.setScalar(0);\n                    freeHand(d.dual.fore);\n                } else {\n                    d.avatar.grip.scale.set(1, -1, 1);\n                    d.dual.fore.scale.setScalar(0);\n                }\n            };\n\n            function useLocalStorage(key, def) {\n                const [val, setVal] = useState(def);\n                useEffect(() => {\n                    const stored = localStorage.getItem(`solas-photobooth-${key}`);\n                    if (!stored) return;\n                    try {\n                        setVal(typeof def === 'string' ? stored : JSON.parse(stored));\n                    } catch { }\n                }, []);\n                const set = (v) => {\n                    setVal(prev => {\n                        const next = typeof v === 'function' ? v(prev) : v;\n                        try {\n                            localStorage.setItem(`solas-photobooth-${key}`, typeof next === 'object' ? JSON.stringify(next) : String(next));\n                        } catch (_) {}\n                        return next;\n                    });\n                };\n                return [val, set];\n            }\n\n            // Compressed Low-Resolution PNG/WebP Thumbnail Cache (max 220 tiny thumbnails in RAM)\n            const THUMB_CACHE = new Map();\n            const MAX_THUMBS = 220;\n            let thumbCanvas = null;\n            let thumbCtx = null;\n\n            function setThumbCache(url, val) {\n                if (THUMB_CACHE.has(url)) THUMB_CACHE.delete(url);\n                THUMB_CACHE.set(url, val);\n                while (THUMB_CACHE.size > MAX_THUMBS) {\n                    const first = THUMB_CACHE.keys().next().value;\n                    THUMB_CACHE.delete(first);\n                }\n            }\n\n            function compressItemThumb(url, sizePx = 56) {\n                if (THUMB_CACHE.has(url)) return Promise.resolve(THUMB_CACHE.get(url));\n                return new Promise((resolve) => {\n                    const img = new Image();\n                    img.crossOrigin = 'anonymous';\n                    img.decoding = 'async';\n                    img.onload = () => {\n                        try {\n                            if (!thumbCanvas) {\n                                thumbCanvas = document.createElement('canvas');\n                                thumbCtx = thumbCanvas.getContext('2d');\n                            }\n                            thumbCanvas.width = sizePx;\n                            thumbCanvas.height = sizePx;\n                            thumbCtx.clearRect(0, 0, sizePx, sizePx);\n                            const scale = Math.min(sizePx / img.naturalWidth, sizePx / img.naturalHeight);\n                            const dw = Math.max(1, Math.round(img.naturalWidth * scale));\n                            const dh = Math.max(1, Math.round(img.naturalHeight * scale));\n                            thumbCtx.drawImage(img, (sizePx - dw) >> 1, (sizePx - dh) >> 1, dw, dh);\n                            let out = thumbCanvas.toDataURL('image/webp', 0.62);\n                            if (!out || out.length < 30) out = thumbCanvas.toDataURL('image/png');\n                            setThumbCache(url, out);\n                            resolve(out);\n                        } catch (_) {\n                            setThumbCache(url, url);\n                            resolve(url);\n                        }\n                        img.src = '';\n                    };\n                    img.onerror = () => resolve(url);\n                    img.src = url;\n                });\n            }\n\n            function CompressedThumb({ url, className, style, alt, onMouseEnter, onMouseLeave, onClick }) {\n                const imgRef = useRef(null);\n                const [src, setSrc] = useState(() => THUMB_CACHE.get(url) || '');\n\n                useEffect(() => {\n                    if (THUMB_CACHE.has(url)) {\n                        setSrc(THUMB_CACHE.get(url));\n                        return;\n                    }\n                    const el = imgRef.current;\n                    if (!el) return;\n                    let alive = true;\n                    const loadThumb = () => compressItemThumb(url, 56).then((res) => { if (alive) setSrc(res); });\n                    if (typeof IntersectionObserver !== 'function') {\n                        loadThumb();\n                        return () => { alive = false; };\n                    }\n                    const io = new IntersectionObserver((entries) => {\n                        if (entries.some((en) => en.isIntersecting)) {\n                            io.disconnect();\n                            loadThumb();\n                        }\n                    }, { rootMargin: '120px' });\n                    io.observe(el);\n                    return () => { alive = false; io.disconnect(); };\n                }, [url]);\n\n                return html`\n                  <img ref=${imgRef} src=${src || undefined} alt=${alt || ''} class=${className}\n                    style=${Object.assign({ opacity: src ? 1 : 0.2, transition: 'opacity 0.12s' }, style || {})}\n                    onMouseEnter=${onMouseEnter} onMouseLeave=${onMouseLeave} onClick=${onClick} />\n                `;\n            }\n\n            const lucide = (paths) => (props = {}) => html`\n  <svg xmlns=\"http://www.w3.org/2000/svg\" width=${props.size || 16} height=${props.size || 16} viewBox=\"0 0 24 24\"\n    fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    ${paths.map((p, i) => html`<path key=${i} d=${p} />`)}\n  </svg>\n`;\n            const SearchIconFull = (props) => html`\n  <svg xmlns=\"http://www.w3.org/2000/svg\" width=${props?.size || 16} height=${props?.size || 16} viewBox=\"0 0 24 24\"\n    fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"search-icon\">\n    <path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />\n  </svg>\n`;\n            const XIconSvg = lucide(['M18 6 6 18', 'm6 6 12 12']);\n            const CheckIconSvg = lucide(['M20 6 9 17l-5-5']);\n            const ChevronDownSvg = lucide(['m6 9 6 6 6-6']);\n            const SlidersIcon = (props) => html`\n  <svg xmlns=\"http://www.w3.org/2000/svg\" width=${props?.size || 20} height=${props?.size || 20} viewBox=\"0 0 24 24\"\n    fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M10 5H3\" /><path d=\"M12 19H3\" /><path d=\"M14 3v4\" /><path d=\"M16 17v4\" /><path d=\"M21 12h-9\" />\n    <path d=\"M21 19h-5\" /><path d=\"M21 5h-7\" /><path d=\"M8 10v4\" /><path d=\"M8 12H3\" />\n  </svg>\n`;\n            const ShirtIconSvg = (props) => html`\n  <svg xmlns=\"http://www.w3.org/2000/svg\" width=${props?.size || 20} height=${props?.size || 20} viewBox=\"0 0 24 24\"\n    fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\" />\n  </svg>\n`;\n\n            const uf_filter = (haystack, query) => {\n                const words = query.toLowerCase().trim().split(/\\s+/).filter(Boolean);\n                if (!words.length) return haystack.map((_, i) => i);\n                const out = [];\n                haystack.forEach((h, i) => {\n                    const low = h.toLowerCase();\n                    if (words.every(w => low.includes(w))) out.push(i);\n                });\n                return out;\n            };\n\n            function App() {\n                const mountRef = useRef(null);\n\n                const [active3d, setActive3d] = useState(false);\n                const [ready3d, setReady3d] = useState(false);\n                const [loadingLabel, setLoadingLabel] = useState('');\n                const [selectedPreviewItem, setSelectedPreviewItem] = useState(null);\n                const [activatedSlots, setActivatedSlots] = useState({\n                    primary: false, secondary: false, hat: false, stamp: false, grenade: false, melee: false\n                });\n\n                const [scale, setScale] = useLocalStorage('scale', 1);\n                const [crack, setCrack] = useLocalStorage('crack', 0);\n\n                const [background, setBackground] = useLocalStorage('background', 'none');\n                const [backgroundName, setBackgroundName] = useState('');\n                const [backgroundURL, setBackgroundURL] = useState('');\n\n                const [eggColor, setEggColor] = useLocalStorage('eggColor', '#ffffff');\n                const [itemTab, setItemTab] = useLocalStorage('itemTab', 'Primary');\n\n                const [selectedGunID, setSelectedGunID] = useLocalStorage('gunId', 0);\n\n                const [primaryItems, setPrimaryItems] = useLocalStorage('primaryItems', [3100, 3600, 3400, 3800, 4000, 4200, 4500]);\n                const [secondaryItem, setSecondaryItem] = useLocalStorage('secondaryItem', 3000);\n                const [hatItem, setHatItem] = useLocalStorage('hatItem', 1001);\n                const [stampItem, setStampItem] = useLocalStorage('stampItem', 2001);\n                const [grenadeItem, setGrenadeItem] = useLocalStorage('grenadeItem', 16000);\n                const [meleeItem, setMeleeItem] = useLocalStorage('meleeItem', 15000);\n\n                const [items, setItems] = useState([]);\n                const [backgrounds, setBackgrounds] = useState({});\n                const [searchQuery, setSearchQuery] = useState('');\n\n                const [pose, setPose] = useLocalStorage('pose', {\n                    primary: true, secondary: true, hat: true, stamp: true, grenade: true, melee: true\n                });\n\n                const [previewURL, setPreviewURL] = useState('');\n                const [previewBlob, setPreviewBlob] = useState(null);\n\n                const [isMobile, setIsMobile] = useState(window.innerWidth < 768);\n                const [mobileView, setMobileView] = useState('egg');\n\n                const [bgOpen, setBgOpen] = useState(false);\n                const [bgPos, setBgPos] = useState(null);\n                const bgWrapRef = useRef(null);\n                const bgTriggerRef = useRef(null);\n\n                const [hoverTip, setHoverTip] = useState(null);\n                const itemGridRef = useRef(null);\n                const showTip = (e, text) => {\n                    const rect = e.currentTarget.getBoundingClientRect();\n                    setHoverTip({ text, x: rect.left + rect.width / 2, y: rect.top });\n                };\n                const hideTip = () => setHoverTip(null);\n\n                const dialogRef = useRef(null);\n\n                const positionBgMenu = () => {\n                    const el = bgTriggerRef.current;\n                    if (!el) return;\n                    const rect = el.getBoundingClientRect();\n                    const margin = 8;\n                    const spaceBelow = window.innerHeight - rect.bottom - margin;\n                    const spaceAbove = rect.top - margin;\n                    const openUp = spaceBelow < 220 && spaceAbove > spaceBelow;\n                    setBgPos({\n                        left: rect.left,\n                        width: rect.width,\n                        top: openUp ? undefined : rect.bottom + 4,\n                        bottom: openUp ? (window.innerHeight - rect.top + 4) : undefined,\n                        maxHeight: Math.max(120, (openUp ? spaceAbove : spaceBelow) - 4)\n                    });\n                };\n\n                const toggleBgMenu = () => {\n                    if (!bgOpen) positionBgMenu();\n                    setBgOpen(o => !o);\n                };\n\n                useEffect(() => {\n                    const l = () => setIsMobile(window.innerWidth < 768);\n                    window.addEventListener('resize', l);\n                    return () => window.removeEventListener('resize', l);\n                }, []);\n\n                useEffect(() => {\n                    if (!bgOpen) return;\n                    const onDown = (e) => { if (bgWrapRef.current && !bgWrapRef.current.contains(e.target)) setBgOpen(false); };\n                    const onKey = (e) => { if (e.key === 'Escape') setBgOpen(false); };\n                    const onReflow = () => positionBgMenu();\n                    document.addEventListener('mousedown', onDown);\n                    document.addEventListener('keydown', onKey);\n                    window.addEventListener('resize', onReflow);\n                    return () => {\n                        document.removeEventListener('mousedown', onDown);\n                        document.removeEventListener('keydown', onKey);\n                        window.removeEventListener('resize', onReflow);\n                    };\n                }, [bgOpen]);\n\n                useEffect(() => {\n                    const dlg = dialogRef.current;\n                    if (!dlg) return;\n                    if (previewURL) { if (!dlg.open) dlg.showModal(); }\n                    else if (dlg.open) dlg.close();\n                }, [previewURL]);\n\n                // Only fetch lightweight JSON metadata at startup — zero 3D GLBs, zero WebGL, zero textures!\n                useEffect(() => {\n                    fetch(LOFT_URL + '/data/items.json?ftc=1')\n                        .then(res => res.json())\n                        .then(d => { if (Array.isArray(d)) setItems(d); })\n                        .catch(err => console.error('failed to resolve items.json', err));\n\n                    fetch(LOFT_URL + '/photobooth/backgrounds.json?ftc=1')\n                        .then(res => res.json())\n                        .then(d => { if (d && typeof d === 'object') setBackgrounds(d); })\n                        .catch(err => console.error('failed to resolve backgrounds.json', err));\n                }, []);\n\n                const tabItems = useMemo(\n                    () => items\n                        .filter(e => e.item_type_name === itemTab)\n                        .filter(e => e.item_type_name === 'Primary' ? e.exclusive_for_class === selectedGunID : true),\n                    [items, itemTab, selectedGunID]\n                );\n\n                const itemsById = useMemo(() => new Map(items.map(i => [i.id, i])), [items]);\n\n                const bgOptions = useMemo(() => [\n                    { value: 'none', label: 'None' },\n                    { value: 'custom', label: 'Custom' },\n                    ...Object.entries(backgrounds).map(([id, name]) => ({ value: id, label: name }))\n                ], [backgrounds]);\n\n                const backgroundLabel = bgOptions.find(o => o.value === background)?.label ?? 'None';\n\n                const chooseBackground = (value) => {\n                    setBackground(value);\n                    setBgOpen(false);\n                    if (value !== 'custom' && isMobile) setMobileView('egg');\n                };\n\n                const haystack = tabItems.map(e => {\n                    const tags = e.item_data?.tags?.length ? e.item_data.tags.join(' ') : '';\n                    return `${e.name} ${tags}`.trim();\n                });\n\n                const visibleItems = searchQuery.trim()\n                    ? uf_filter(haystack, searchQuery).map(i => tabItems[i])\n                    : tabItems;\n\n                const TEX_KEYS = [\n                    'map', 'alphaMap', 'aoMap', 'bumpMap', 'displacementMap', 'emissiveMap',\n                    'envMap', 'lightMap', 'metalnessMap', 'normalMap', 'roughnessMap', 'specularMap'\n                ];\n\n                const textureRef = useRef(null);\n                const texturePromiseRef = useRef(null);\n                const dracoRef = useRef(null);\n                const dracoTimerRef = useRef(null);\n                const loaderRef = useRef(null);\n                const mirrorRef = useRef(null);\n                const inflightCountRef = useRef(0);\n                const slotSeqRef = useRef({});\n                const mounted3dRef = useRef(false);\n                const slotsRef = useRef({\n                    primary: false, secondary: false, hat: false, stamp: false, grenade: false, melee: false\n                });\n                const r = useRef({ down: false, rotY: 0, rotX: 0, lastX: 0, lastY: 0 });\n\n                const tryRender = () => {\n                    if (r.current.renderer && r.current.camera && r.current.scene)\n                        r.current.renderer.render(r.current.scene, r.current.camera);\n                };\n\n                const collectResources = (obj, out = new Set()) => {\n                    if (!obj) return out;\n                    obj.traverse(child => {\n                        if (!child.isMesh) return;\n                        if (child.geometry) out.add(child.geometry);\n                        const mats = Array.isArray(child.material) ? child.material : [child.material];\n                        for (const mat of mats) {\n                            if (!mat) continue;\n                            out.add(mat);\n                            for (const tk of TEX_KEYS) {\n                                if (mat[tk]) out.add(mat[tk]);\n                            }\n                            if (mat.uniforms) {\n                                for (const u of Object.values(mat.uniforms)) {\n                                    if (u && u.value && u.value.isTexture) out.add(u.value);\n                                }\n                            }\n                        }\n                    });\n                    return out;\n                };\n\n                const disposeTree = (obj, skipSet = null) => {\n                    if (!obj) return;\n                    obj.traverse(child => {\n                        if (child.isSkinnedMesh) child.skeleton?.dispose();\n                        if (!child.isMesh) return;\n                        if (child.geometry && (!skipSet || !skipSet.has(child.geometry))) {\n                            child.geometry.dispose();\n                        }\n                        const mats = Array.isArray(child.material) ? child.material : [child.material];\n                        for (const mat of mats) {\n                            if (!mat) continue;\n                            if (!skipSet || !skipSet.has(mat)) {\n                                for (const tk of TEX_KEYS) {\n                                    const tex = mat[tk];\n                                    if (tex && (!skipSet || !skipSet.has(tex))) tex.dispose();\n                                }\n                                mat.dispose();\n                            }\n                        }\n                    });\n                    r.current.renderer?.renderLists?.dispose();\n                };\n\n                function getDracoLoader() {\n                    if (!dracoRef.current) {\n                        const dl = new DRACOLoader();\n                        if (window.__DRACO_DECODER_SRC__) {\n                            dl.setDecoderConfig({ type: 'js' });\n                            dl._loadLibrary = (url) => {\n                                if (url === 'draco_decoder.js') return Promise.resolve(window.__DRACO_DECODER_SRC__);\n                                return Promise.reject(new Error('unexpected draco library request: ' + url));\n                            };\n                        } else {\n                            dl.setDecoderPath(window.__SOLAS_CDN_DRACO__ || 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/');\n                        }\n                        dl.setWorkerLimit(1);\n                        dracoRef.current = dl;\n                    }\n                    if (!loaderRef.current) {\n                        loaderRef.current = new GLTFLoader();\n                    }\n                    loaderRef.current.setDRACOLoader(dracoRef.current);\n                    return loaderRef.current;\n                }\n\n                function scheduleDracoCleanup() {\n                    if (dracoTimerRef.current) clearTimeout(dracoTimerRef.current);\n                    dracoTimerRef.current = setTimeout(() => {\n                        if (inflightCountRef.current <= 0 && dracoRef.current) {\n                            dracoRef.current.dispose();\n                            dracoRef.current = null;\n                        }\n                    }, 600);\n                }\n\n                function buildDoll(mirror, hatsScene) {\n                    if (!hatsScene) return null;\n                    const handsRig = extractRig(cloneRig(hatsScene), 'hands');\n                    const avatar = makeActor(handsRig, true);\n                    const dual = makeActor(handsRig, false);\n                    mirror.add(avatar.root, dual.root);\n                    const d = { avatar, dual, stampMats: [], handMats: [...avatar.handMats, ...dual.handMats] };\n                    const eggSrc = hatsScene.getObjectByName('egg');\n                    if (eggSrc) {\n                        const egg = eggSrc.clone();\n                        egg.position.y = 0.32;\n                        d.stampMats = applyShellMat(egg);\n                        avatar.root.add(egg);\n                        d.egg = egg;\n                        if (textureRef.current) for (const m of d.stampMats) m.uniforms.stampMap.value = textureRef.current;\n                    }\n                    const holder = new THREE.Group();\n                    holder.userData.offset = new THREE.Vector3();\n                    avatar.root.add(holder);\n                    d.meleeHolder = holder;\n                    return d;\n                }\n\n                function loadGlbAndExtract(key, slot, seq, extractor) {\n                    setLoadingLabel(`Loading ${key.replace('_', ' ')}...`);\n                    inflightCountRef.current += 1;\n                    const gltfLoader = getDracoLoader();\n                    return new Promise((res) => {\n                        gltfLoader.load(\n                            LOFT_URL + `/models/${key}.glb?ftc=1`,\n                            g => {\n                                inflightCountRef.current = Math.max(0, inflightCountRef.current - 1);\n                                setLoadingLabel('');\n                                const stale = (slotSeqRef.current[slot] !== seq) ||\n                                    (slot !== 'base' && (!mounted3dRef.current || !r.current.doll));\n                                if (stale) {\n                                    disposeTree(g.scene);\n                                    scheduleDracoCleanup();\n                                    res(null);\n                                    return;\n                                }\n                                let extracted = null;\n                                try {\n                                    extracted = extractor(g.scene, g.animations);\n                                } catch (err) {\n                                    console.error('extract failed:', key, err);\n                                }\n                                if (extracted) {\n                                    extracted.traverse(child => {\n                                        const mat = child.material;\n                                        if (!mat) return;\n                                        for (const m of Array.isArray(mat) ? mat : [mat]) m.side = THREE.DoubleSide;\n                                    });\n                                }\n                                const kept = collectResources(extracted);\n                                if (mirrorRef.current) collectResources(mirrorRef.current, kept);\n                                disposeTree(g.scene, kept);\n                                scheduleDracoCleanup();\n                                res(extracted);\n                            },\n                            undefined,\n                            e => {\n                                console.error('failed:', key, e);\n                                inflightCountRef.current = Math.max(0, inflightCountRef.current - 1);\n                                setLoadingLabel('');\n                                scheduleDracoCleanup();\n                                res(null);\n                            }\n                        );\n                    });\n                }\n\n                function ensureStampTexture() {\n                    if (textureRef.current) return Promise.resolve(textureRef.current);\n                    if (texturePromiseRef.current) return texturePromiseRef.current;\n                    setLoadingLabel('Loading stamps atlas...');\n                    texturePromiseRef.current = new Promise((resolve) => {\n                        const img = new Image();\n                        img.crossOrigin = 'anonymous';\n                        img.decoding = 'async';\n                        img.onload = () => {\n                            try {\n                                const c = document.createElement('canvas');\n                                c.width = 2048;\n                                c.height = 2048;\n                                c.getContext('2d').drawImage(img, 0, 0, 2048, 2048);\n                                const tex = new THREE.CanvasTexture(c);\n                                tex.colorSpace = THREE.SRGBColorSpace;\n                                tex.flipY = true;\n                                tex.generateMipmaps = false;\n                                tex.minFilter = THREE.LinearFilter;\n                                tex.needsUpdate = true;\n                                if (!mounted3dRef.current || !slotsRef.current.stamp || !r.current.doll) {\n                                    tex.dispose();\n                                    texturePromiseRef.current = null;\n                                    setLoadingLabel('');\n                                    resolve(null);\n                                    img.src = '';\n                                    return;\n                                }\n                                textureRef.current = tex;\n                                for (const m of r.current.doll.stampMats) m.uniforms.stampMap.value = tex;\n                                setLoadingLabel('');\n                                resolve(tex);\n                            } catch (_) {\n                                setLoadingLabel('');\n                                texturePromiseRef.current = null;\n                                resolve(null);\n                            }\n                            img.src = '';\n                        };\n                        img.onerror = () => { setLoadingLabel(''); texturePromiseRef.current = null; resolve(null); };\n                        img.src = LOFT_URL + '/items/stamps.png?ftc=1';\n                    });\n                    return texturePromiseRef.current;\n                }\n\n                // Initialize WebGLRenderer & base egg rig ONLY once user clicks an item\n                useEffect(() => {\n                    if (!active3d) {\n                        mounted3dRef.current = false;\n                        return;\n                    }\n                    const el = mountRef.current;\n                    if (!el) return;\n\n                    mounted3dRef.current = true;\n                    const renderer = new THREE.WebGLRenderer({\n                        antialias: false, alpha: true, powerPreference: 'low-power', preserveDrawingBuffer: false\n                    });\n                    renderer.setPixelRatio(1);\n                    renderer.setSize(el.clientWidth || 480, el.clientHeight || 480);\n                    renderer.outputColorSpace = THREE.SRGBColorSpace;\n                    renderer.toneMapping = THREE.ACESFilmicToneMapping;\n                    renderer.toneMappingExposure = 1.05;\n                    el.prepend(renderer.domElement);\n                    r.current.renderer = renderer;\n\n                    const scene = new THREE.Scene();\n                    r.current.scene = scene;\n\n                    const camera = new THREE.PerspectiveCamera(\n                        THREE.MathUtils.radToDeg(0.5),\n                        Math.max(0.5, (el.clientWidth || 480) / (el.clientHeight || 480)),\n                        0.1,\n                        10\n                    );\n                    camera.position.set(0, 0.35 + 3.4 * Math.cos(1.5), -3.4 * Math.sin(1.5));\n                    camera.lookAt(0, 0.35, 0);\n                    r.current.camera = camera;\n\n                    scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 1.0));\n                    const sun = new THREE.DirectionalLight(0xffffff, 2.3);\n                    sun.position.copy(SUN_DIR);\n                    scene.add(sun);\n                    const fill = new THREE.DirectionalLight(0xadd8e6, 0.65);\n                    fill.position.set(1, 0.5, -0.5);\n                    scene.add(fill);\n\n                    const mirror = new THREE.Group();\n                    mirror.scale.x = BABYLON_MIRROR;\n                    scene.add(mirror);\n                    mirrorRef.current = mirror;\n\n                    const shadow = new THREE.Mesh(\n                        new THREE.CircleGeometry(0.25, 24),\n                        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.45, depthWrite: false })\n                    );\n                    shadow.rotation.x = -Math.PI / 2;\n                    mirror.add(shadow);\n                    r.current.shadow = shadow;\n\n                    const baseSeq = slotSeqRef.current.base = (slotSeqRef.current.base || 0) + 1;\n                    loadGlbAndExtract('hats', 'base', baseSeq, (hatsScene) => {\n                        if (!mounted3dRef.current) return null;\n                        r.current.doll = buildDoll(mirror, hatsScene);\n                        return mirror;\n                    }).then((built) => {\n                        if (!mounted3dRef.current || !built) return;\n                        setReady3d(true);\n                        tryRender();\n                    });\n\n                    const loop = () => {\n                        r.current.raf = undefined;\n                        const c = r.current;\n                        const d = c.doll;\n                        let stillMoving = false;\n                        if (d) {\n                            for (const actor of [d.avatar, d.dual]) {\n                                const dRY = c.rotY - actor.root.rotation.y;\n                                const dRX = c.rotX - actor.head.rotation.x;\n                                if (Math.abs(dRY) > 0.0001 || Math.abs(dRX) > 0.0001) stillMoving = true;\n                                actor.head.rotation.x += dRX / 5;\n                                actor.root.rotation.y += dRY / 5;\n                                actor.root.rotation.x = actor.head.rotation.x * 0.5;\n                            }\n                        }\n                        renderer.render(scene, camera);\n                        if (stillMoving) r.current.raf = requestAnimationFrame(loop);\n                    };\n\n                    const scheduleRender = () => { if (!r.current.raf) r.current.raf = requestAnimationFrame(loop); };\n                    const cvs = renderer.domElement;\n                    const onMove = (e) => {\n                        if (!r.current.down) return;\n                        const dx = e.clientX - r.current.lastX;\n                        const dy = e.clientY - r.current.lastY;\n                        r.current.rotY -= dx * 0.01;\n                        r.current.rotX = THREE.MathUtils.clamp(r.current.rotX - dy * 0.005, -0.75, 0.75);\n                        r.current.lastX = e.clientX;\n                        r.current.lastY = e.clientY;\n                        scheduleRender();\n                    };\n                    const onDown = (e) => { r.current.down = true; r.current.lastX = e.clientX; r.current.lastY = e.clientY; cvs.setPointerCapture(e.pointerId); };\n                    const onUp = () => { r.current.down = false; };\n                    cvs.addEventListener('pointerdown', onDown);\n                    cvs.addEventListener('pointermove', onMove);\n                    cvs.addEventListener('pointerup', onUp);\n                    cvs.addEventListener('pointerleave', onUp);\n\n                    const ro = new ResizeObserver(() => {\n                        if (!el || !mounted3dRef.current) return;\n                        const w = el.clientWidth || 480;\n                        const h = el.clientHeight || 480;\n                        renderer.setPixelRatio(1);\n                        renderer.setSize(w, h);\n                        camera.aspect = w / h;\n                        camera.updateProjectionMatrix();\n                        renderer.render(scene, camera);\n                    });\n                    ro.observe(el);\n\n                    return () => {\n                        mounted3dRef.current = false;\n                        setReady3d(false);\n                        if (r.current.raf) cancelAnimationFrame(r.current.raf);\n                        if (dracoTimerRef.current) clearTimeout(dracoTimerRef.current);\n                        cvs.removeEventListener('pointerdown', onDown);\n                        cvs.removeEventListener('pointermove', onMove);\n                        cvs.removeEventListener('pointerup', onUp);\n                        cvs.removeEventListener('pointerleave', onUp);\n                        ro.disconnect();\n\n                        disposeTree(mirror);\n                        mirrorRef.current = null;\n                        r.current.doll = null;\n                        r.current.renderer = null;\n                        r.current.scene = null;\n                        r.current.camera = null;\n\n                        shadow.geometry.dispose();\n                        shadow.material.dispose();\n                        textureRef.current?.dispose();\n                        textureRef.current = null;\n                        texturePromiseRef.current = null;\n                        scene.clear();\n                        renderer.renderLists?.dispose();\n                        renderer.dispose();\n                        renderer.forceContextLoss();\n                        dracoRef.current?.dispose();\n                        dracoRef.current = null;\n\n                        if (el.contains(cvs)) el.removeChild(cvs);\n                    };\n                }, [active3d]);\n\n                const unloadAll3d = () => {\n                    for (const k of ['base', 'primary', 'secondary', 'hat', 'stamp', 'grenade', 'melee']) {\n                        slotSeqRef.current[k] = (slotSeqRef.current[k] || 0) + 1;\n                    }\n                    const blank = { primary: false, secondary: false, hat: false, stamp: false, grenade: false, melee: false };\n                    slotsRef.current = blank;\n                    setActivatedSlots(blank);\n                    setSelectedPreviewItem(null);\n                    setLoadingLabel('');\n                    setReady3d(false);\n                    setActive3d(false);\n                };\n\n                const unloadSlot = (slot) => {\n                    slotSeqRef.current[slot] = (slotSeqRef.current[slot] || 0) + 1;\n                    const d = r.current.doll;\n                    if (d) {\n                        if (slot === 'primary' && d.primary) {\n                            d.avatar.gunCtr.remove(d.primary);\n                            disposeTree(d.primary);\n                            d.primary = undefined;\n                        } else if (slot === 'secondary' && d.secondary) {\n                            d.dual.gunCtr.remove(d.secondary);\n                            disposeTree(d.secondary);\n                            d.secondary = undefined;\n                        } else if (slot === 'hat' && d.hat) {\n                            d.egg?.remove(d.hat);\n                            disposeTree(d.hat);\n                            d.hat = undefined;\n                        } else if (slot === 'grenade' && d.grenade) {\n                            d.grenade.parent?.remove(d.grenade);\n                            disposeTree(d.grenade);\n                            d.grenade = undefined;\n                        } else if (slot === 'melee' && d.melee) {\n                            d.melee.parent?.remove(d.melee);\n                            disposeTree(d.melee);\n                            d.melee = undefined;\n                        } else if (slot === 'stamp') {\n                            for (const m of d.stampMats) {\n                                m.uniforms.stampEnabled.value = 0;\n                                m.uniforms.stampMap.value = null;\n                            }\n                            textureRef.current?.dispose();\n                            textureRef.current = null;\n                            texturePromiseRef.current = null;\n                        }\n                    }\n\n                    const nextSlots = { ...slotsRef.current, [slot]: false };\n                    slotsRef.current = nextSlots;\n                    setActivatedSlots(nextSlots);\n                    setPose(p => ({ ...p, [slot]: false }));\n\n                    if (!Object.values(nextSlots).some(Boolean)) {\n                        unloadAll3d();\n                    } else if (d) {\n                        applyPose(d, { ...pose, [slot]: false });\n                        tryRender();\n                    }\n                };\n\n                const swapGun = async (itemId, primaryGunID) => {\n                    const d = r.current.doll;\n                    if (!d) return;\n                    const item = itemsById.get(itemId);\n                    if (!item) return;\n\n                    const isPrimary = typeof primaryGunID === 'number';\n                    const slot = isPrimary ? 'primary' : 'secondary';\n                    const seq = slotSeqRef.current[slot] = (slotSeqRef.current[slot] || 0) + 1;\n                    const glbKey = isPrimary ? MODELS[primaryGunID] : 'gun_secondary';\n                    const parent = d[isPrimary ? 'avatar' : 'dual'].gunCtr;\n                    const current = d[slot];\n                    if (current) {\n                        parent.remove(current);\n                        disposeTree(current);\n                        d[slot] = undefined;\n                    }\n\n                    const next = await loadGlbAndExtract(glbKey, slot, seq, (src, anims) =>\n                        makeWeapon(src, item.item_data.meshName, anims)\n                    );\n                    if (!next || !mounted3dRef.current || !r.current.doll || !slotsRef.current[slot] || slotSeqRef.current[slot] !== seq) {\n                        if (next) disposeTree(next);\n                        return;\n                    }\n                    parent.add(next);\n                    r.current.doll[slot] = next;\n                    applyPose(r.current.doll, pose);\n                    tryRender();\n                };\n\n                const swapMelee = async (itemId) => {\n                    const d = r.current.doll;\n                    if (!d) return;\n                    const item = itemsById.get(itemId);\n                    if (!item) return;\n                    const seq = slotSeqRef.current.melee = (slotSeqRef.current.melee || 0) + 1;\n                    if (d.melee) {\n                        d.melee.parent?.remove(d.melee);\n                        disposeTree(d.melee);\n                        d.melee = undefined;\n                    }\n                    const next = await loadGlbAndExtract('melees', 'melee', seq, (src, anims) =>\n                        makeWeapon(src, item.item_data.meshName, anims)\n                    );\n                    if (!next || !mounted3dRef.current || !r.current.doll || !slotsRef.current.melee || slotSeqRef.current.melee !== seq) {\n                        if (next) disposeTree(next);\n                        return;\n                    }\n                    r.current.doll.melee = next;\n                    if (r.current.doll.meleeHolder) {\n                        const centre = new THREE.Box3().setFromObject(next).getCenter(new THREE.Vector3());\n                        r.current.doll.meleeHolder.userData.offset = centre.clone().negate();\n                    }\n                    applyPose(r.current.doll, pose);\n                    tryRender();\n                };\n\n                const swapHat = async (itemId) => {\n                    const d = r.current.doll;\n                    if (!d || !d.egg) return;\n                    const item = itemsById.get(itemId);\n                    if (!item) return;\n                    const seq = slotSeqRef.current.hat = (slotSeqRef.current.hat || 0) + 1;\n                    if (d.hat) {\n                        d.egg.remove(d.hat);\n                        disposeTree(d.hat);\n                        d.hat = undefined;\n                    }\n                    const hat = await loadGlbAndExtract('hats', 'hat', seq, (src) => {\n                        const hatSrc = src.getObjectByName(item.item_data.meshName);\n                        return hatSrc ? hatSrc.clone() : null;\n                    });\n                    if (!hat || !mounted3dRef.current || !r.current.doll || !slotsRef.current.hat || slotSeqRef.current.hat !== seq) {\n                        if (hat) disposeTree(hat);\n                        return;\n                    }\n                    hat.position.y = -0.02;\n                    r.current.doll.egg.add(hat);\n                    r.current.doll.hat = hat;\n                    applyPose(r.current.doll, pose);\n                    tryRender();\n                };\n\n                const swapGrenade = async (itemId) => {\n                    const d = r.current.doll;\n                    if (!d) return;\n                    const item = itemsById.get(itemId);\n                    if (!item) return;\n                    const seq = slotSeqRef.current.grenade = (slotSeqRef.current.grenade || 0) + 1;\n                    if (d.grenade) {\n                        d.grenade.parent?.remove(d.grenade);\n                        disposeTree(d.grenade);\n                        d.grenade = undefined;\n                    }\n                    const grenade = await loadGlbAndExtract('grenades', 'grenade', seq, (src) => {\n                        const gSrc = src.getObjectByName(item.item_data.meshName);\n                        return gSrc ? gSrc.clone() : null;\n                    });\n                    if (!grenade || !mounted3dRef.current || !r.current.doll || !slotsRef.current.grenade || slotSeqRef.current.grenade !== seq) {\n                        if (grenade) disposeTree(grenade);\n                        return;\n                    }\n                    r.current.doll.dual.root.add(grenade);\n                    r.current.doll.grenade = grenade;\n                    applyPose(r.current.doll, pose);\n                    tryRender();\n                };\n\n                useEffect(() => {\n                    if (!ready3d || !r.current.doll) return;\n                    r.current.doll.avatar.root.scale.setScalar(scale);\n                    r.current.doll.dual.root.scale.setScalar(scale);\n                    r.current.shadow?.scale.setScalar(scale);\n                    tryRender();\n                }, [ready3d, scale]);\n\n                useEffect(() => {\n                    if (!ready3d || !r.current.doll) return;\n                    const hp = 1 - crack / 100;\n                    r.current.doll.stampMats.forEach((mat) => (mat.uniforms?.hp !== undefined) && (mat.uniforms.hp.value = hp));\n                    tryRender();\n                }, [ready3d, crack]);\n\n                useEffect(() => {\n                    if (!ready3d || !r.current.doll) return;\n                    for (const m of r.current.doll.stampMats) m.uniforms.shellColor.value.set(eggColor);\n                    for (const m of r.current.doll.handMats) m.uniforms.shellColor.value.set(eggColor);\n                    tryRender();\n                }, [ready3d, eggColor]);\n\n                useEffect(() => {\n                    if (!ready3d || !r.current.doll || !activatedSlots.stamp) return;\n                    const item = itemsById.get(stampItem);\n                    if (item) {\n                        ensureStampTexture().then((tex) => {\n                            if (!tex || !mounted3dRef.current || !r.current.doll || !slotsRef.current.stamp) return;\n                            for (const m of r.current.doll.stampMats) m.uniforms.stampRect.value = stampRect(item.item_data.x, item.item_data.y);\n                            applyPose(r.current.doll, pose);\n                            tryRender();\n                        });\n                    }\n                }, [ready3d, stampItem, activatedSlots.stamp]);\n\n                useEffect(() => { if (ready3d && activatedSlots.primary) swapGun(primaryItems[selectedGunID], selectedGunID); }, [ready3d, activatedSlots.primary, primaryItems, selectedGunID]);\n                useEffect(() => { if (ready3d && activatedSlots.secondary) swapGun(secondaryItem); }, [ready3d, activatedSlots.secondary, secondaryItem]);\n                useEffect(() => { if (ready3d && activatedSlots.hat) swapHat(hatItem); }, [ready3d, activatedSlots.hat, hatItem]);\n                useEffect(() => { if (ready3d && activatedSlots.grenade) swapGrenade(grenadeItem); }, [ready3d, activatedSlots.grenade, grenadeItem]);\n                useEffect(() => { if (ready3d && activatedSlots.melee) swapMelee(meleeItem); }, [ready3d, activatedSlots.melee, meleeItem]);\n\n                const slotForItem = (item) => {\n                    if (!item) return null;\n                    if (item.item_type_name === 'Hat') return 'hat';\n                    if (item.item_type_name === 'Stamp') return 'stamp';\n                    if (item.item_type_name === 'Primary') return 'primary';\n                    if (item.item_type_name === 'Secondary') return 'secondary';\n                    if (item.item_type_name === 'Grenade') return 'grenade';\n                    if (item.item_type_name === 'Melee') return 'melee';\n                    return null;\n                };\n\n                const isItemLoadedIn3d = (item) => {\n                    const slot = slotForItem(item);\n                    if (!slot || !activatedSlots[slot]) return false;\n                    if (slot === 'hat') return item.id === hatItem;\n                    if (slot === 'stamp') return item.id === stampItem;\n                    if (slot === 'primary') return item.exclusive_for_class === selectedGunID && item.id === primaryItems[selectedGunID];\n                    if (slot === 'secondary') return item.id === secondaryItem;\n                    if (slot === 'grenade') return item.id === grenadeItem;\n                    if (slot === 'melee') return item.id === meleeItem;\n                    return false;\n                };\n\n                const selectAndActivateItem = (item) => {\n                    const slot = slotForItem(item);\n                    if (!slot) return;\n                    const nextSlots = { ...slotsRef.current, [slot]: true };\n                    slotsRef.current = nextSlots;\n                    setActivatedSlots(nextSlots);\n                    setPose(p => ({ ...p, [slot]: true }));\n                    setSelectedPreviewItem(item);\n                    setActive3d(true);\n                    if (slot === 'hat') setHatItem(item.id);\n                    else if (slot === 'stamp') setStampItem(item.id);\n                    else if (slot === 'primary' && typeof item.exclusive_for_class === 'number') {\n                        setSelectedGunID(item.exclusive_for_class);\n                        setPrimaryItems(o => { const next = [...o]; next[item.exclusive_for_class] = item.id; return next; });\n                    } else if (slot === 'secondary') setSecondaryItem(item.id);\n                    else if (slot === 'grenade') setGrenadeItem(item.id);\n                    else if (slot === 'melee') setMeleeItem(item.id);\n                };\n\n                const toggleItemSelection = (item) => {\n                    const slot = slotForItem(item);\n                    if (!slot) return;\n                    if (isItemLoadedIn3d(item)) {\n                        unloadSlot(slot);\n                    } else {\n                        selectAndActivateItem(item);\n                    }\n                };\n\n                useEffect(() => {\n                    const onMsg = (ev) => {\n                        const d = ev && ev.data;\n                        if (!d || typeof d !== 'object') return;\n                        if (d.type === 'sh-photobooth:color' && d.color) setEggColor(d.color);\n                        if (d.type === 'sh-photobooth:equip' && d.item) selectAndActivateItem(d.item);\n                        if (d.type === 'sh-photobooth:unload') unloadAll3d();\n                    };\n                    const onHide = () => { if (document.hidden) unloadAll3d(); };\n                    window.addEventListener('message', onMsg);\n                    window.addEventListener('pagehide', unloadAll3d);\n                    document.addEventListener('visibilitychange', onHide);\n                    return () => {\n                        window.removeEventListener('message', onMsg);\n                        window.removeEventListener('pagehide', unloadAll3d);\n                        document.removeEventListener('visibilitychange', onHide);\n                    };\n                }, []);\n\n                useEffect(() => {\n                    if (!ready3d || !r.current.doll) return;\n                    applyPose(r.current.doll, pose);\n                    tryRender();\n                }, [ready3d, pose, primaryItems, selectedGunID, secondaryItem, hatItem, grenadeItem, meleeItem]);\n\n                const takePhoto = () => {\n                    const el = mountRef.current;\n                    if (!el || !active3d) return;\n                    const rendererCanvas = r.current.renderer?.domElement;\n                    if (!rendererCanvas) return;\n                    tryRender();\n                    const w = rendererCanvas.width;\n                    const h = rendererCanvas.height;\n                    if (!w || !h) return;\n                    const out = document.createElement('canvas');\n                    out.width = w;\n                    out.height = h;\n                    const ctx = out.getContext('2d');\n                    const bgImg = el.querySelector('.bg-layer img');\n                    if (bgImg?.complete && bgImg.naturalWidth > 0) {\n                        const iw = bgImg.naturalWidth, ih = bgImg.naturalHeight;\n                        const cover = Math.max(w / iw, h / ih);\n                        const sw = w / cover, sh = h / cover;\n                        ctx.drawImage(bgImg, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, w, h);\n                    }\n                    ctx.drawImage(rendererCanvas, 0, 0);\n                    out.toBlob(blob => {\n                        if (!blob) return;\n                        setPreviewURL(URL.createObjectURL(blob));\n                        setPreviewBlob(blob);\n                    }, 'image/png');\n                };\n\n                const poseRows = [\n                    ['Primary', 'primary'], ['Secondary', 'secondary'], ['Hat', 'hat'],\n                    ['Stamp', 'stamp'], ['Grenade', 'grenade'], ['Melee', 'melee']\n                ];\n\n                return html`\n    <div class=\"app-row\">\n      <div class=\"panel left\" style=${{ display: !isMobile || mobileView === 'sliders' ? '' : 'none' }}>\n        <div>\n          <div class=\"row-between\">\n            <span class=\"small\">Egg Scale</span>\n            <span class=\"small\">${scale}x</span>\n          </div>\n          <input type=\"range\" min=\"0.75\" max=\"1.5\" step=\"0.01\" value=${scale}\n            onInput=${e => setScale(+e.target.value)}\n            onMouseUp=${() => isMobile && setMobileView('egg')} />\n        </div>\n\n        <div>\n          <div class=\"row-between\">\n            <span class=\"small\">Cracks</span>\n            <span class=\"small\">${crack}%</span>\n          </div>\n          <input type=\"range\" min=\"0\" max=\"100\" value=${crack}\n            onInput=${e => setCrack(+e.target.value)}\n            onMouseUp=${() => isMobile && setMobileView('egg')} />\n        </div>\n\n        <div>\n          <p class=\"small\" style=\"margin-bottom:8px;margin-top:0px\">Show/Hide</p>\n          <div class=\"checklist\">\n            ${poseRows.map(([label, key]) => html`\n              <div class=\"check-field\" key=${label}>\n                <span class=\"checkbox\">\n                  <input type=\"checkbox\" id=${`cb-${label}`} checked=${activatedSlots[key] && pose[key]}\n                    onChange=${e => {\n                      const on = e.target.checked;\n                      if (!on) {\n                        unloadSlot(key);\n                      } else {\n                        const nextSlots = { ...slotsRef.current, [key]: true };\n                        slotsRef.current = nextSlots;\n                        setActivatedSlots(nextSlots);\n                        setPose(p => ({ ...p, [key]: true }));\n                        setActive3d(true);\n                      }\n                      if (isMobile) setMobileView('egg');\n                    }} />\n                  <span class=\"box\"><${CheckIconSvg}/></span>\n                </span>\n                <label for=${`cb-${label}`}>${label}</label>\n              </div>\n            `)}\n          </div>\n        </div>\n\n        <div>\n          <p class=\"small\" style=\"margin-bottom:8px;margin-top:0px\">Background</p>\n          <div class=\"select-wrap\" ref=${bgWrapRef}>\n            <button type=\"button\" class=\"select-trigger\" ref=${bgTriggerRef} aria-haspopup=\"listbox\" aria-expanded=${bgOpen}\n              onClick=${toggleBgMenu}>\n              <span>${backgroundLabel}</span>\n              <${ChevronDownSvg} class=\"chevron\"/>\n            </button>\n\n            ${bgOpen && bgPos && html`\n              <div class=\"select-content\" role=\"listbox\" style=${{\n                            left: `${bgPos.left}px`, width: `${bgPos.width}px`,\n                            top: bgPos.top !== undefined ? `${bgPos.top}px` : 'auto',\n                            bottom: bgPos.bottom !== undefined ? `${bgPos.bottom}px` : 'auto',\n                            maxHeight: `${bgPos.maxHeight}px`\n                        }}>\n                ${bgOptions.map(opt => html`\n                  <div key=${opt.value} class=${`select-item${background === opt.value ? ' active' : ''}`} role=\"option\"\n                    aria-selected=${background === opt.value}\n                    onClick=${() => chooseBackground(opt.value)}>\n                    <span class=\"select-item-indicator\">${background === opt.value ? html`<${CheckIconSvg}/>` : ''}</span>\n                    <span>${opt.label}</span>\n                  </div>\n                `)}\n              </div>\n            `}\n          </div>\n\n          ${background === 'custom' && (backgroundName\n                        ? html`\n              <div class=\"upload-filled\">\n                <span>${backgroundName}</span>\n                <span class=\"remove\" onClick=${() => { setBackgroundName(''); setBackgroundURL(''); }}><${XIconSvg}/></span>\n              </div>`\n                        : html`\n              <div class=\"upload-box\" onClick=${() => {\n                                const input = document.createElement('input');\n                                input.type = 'file';\n                                input.accept = 'image/*';\n                                input.onchange = (e) => {\n                                    const file = e.target.files?.[0];\n                                    if (!file) return;\n                                    setBackgroundName(file.name);\n                                    setBackgroundURL(o => { URL.revokeObjectURL(o); return URL.createObjectURL(file); });\n                                    setMobileView('egg');\n                                };\n                                input.click();\n                            }}>click to upload</div>`\n                    )}\n        </div>\n\n        ${isMobile && html`<button class=\"btn btn-outline btn-block\" onClick=${() => setMobileView('egg')}>back to egg</button>`}\n      </div>\n\n      <div class=\"stage\" ref=${mountRef} style=${{ display: !isMobile || mobileView === 'egg' ? '' : 'none' }}>\n        ${isMobile && html`<button class=\"btn btn-secondary btn-icon-lg mobile-toggle tl\" style=\"display:flex\" onClick=${() => setMobileView('sliders')}><${SlidersIcon}/></button>`}\n        ${isMobile && html`<button class=\"btn btn-secondary btn-icon-lg mobile-toggle tr\" style=\"display:flex\" onClick=${() => setMobileView('items')}><${ShirtIconSvg}/></button>`}\n\n        <div class=\"bg-layer\">\n          ${(background !== 'none' && (background !== 'custom' || backgroundURL)) && html`\n            <img crossorigin=\"anonymous\" src=${background === 'custom' ? backgroundURL : LOFT_URL + `/photobooth/backgrounds/${background}.webp`} />\n          `}\n        </div>\n\n        ${!active3d && html`\n          <div style=\"position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;max-width:360px;gap:12px;border-radius:12px;border:1px solid var(--border);background:rgba(16,16,20,0.88);backdrop-filter:blur(8px);\">\n            <div style=\"font-size:13px;font-weight:700;color:var(--foreground);\">Picture Mode (0% 3D GPU)</div>\n            <div style=\"font-size:12px;color:var(--muted-foreground);line-height:1.45;\">\n              Click any item to load its 3D model; click again to unload.\n            </div>\n            ${selectedPreviewItem && html`<img src=${LOFT_URL + `/items/${selectedPreviewItem.id}.png`} style=\"width:112px;height:112px;object-fit:contain;\" />`}\n          </div>\n        `}\n\n        ${active3d && html`\n          <button type=\"button\" class=\"btn btn-outline btn-sm\"\n            style=\"position:absolute;top:14px;right:14px;z-index:6;background:rgba(12,12,16,0.86);\"\n            onClick=${unloadAll3d}>Unload 3D / Back to Pictures</button>\n        `}\n\n        ${active3d && loadingLabel && html`\n          <div style=\"position:absolute;top:14px;left:50%;transform:translateX(-50%);z-index:5;padding:6px 12px;border-radius:999px;background:rgba(12,12,16,0.88);border:1px solid var(--border);font-size:11px;color:var(--foreground);\">\n            ${loadingLabel}\n          </div>\n        `}\n\n        <div class=\"overlay-stack\">\n          <div class=\"overlay-row gun-row\">\n            ${GUN_PATHS.map((path, idx) => html`\n              <svg key=${idx} viewBox=\"0 0 106 106\" xmlns=\"http://www.w3.org/2000/svg\"\n                fill=${selectedGunID == idx ? 'var(--blue)' : 'var(--foreground)'}\n                onClick=${() => setSelectedGunID(idx)}>\n                <path d=${path} />\n              </svg>\n            `)}\n          </div>\n\n          <div class=\"overlay-row color-row\">\n            ${EGG_COLORS.map(c => html`\n              <svg key=${c} xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=${c} onClick=${() => { setEggColor(c); }}>\n                <path d=\"M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12Z\" />\n              </svg>\n            `)}\n          </div>\n        </div>\n      </div>\n\n      <div class=\"panel right\" style=${{ display: !isMobile || mobileView === 'items' ? '' : 'none' }}>\n        <div class=\"tabs-row\">\n          ${Object.entries(ITEM_TABS).map(([tabName, path]) => html`\n            <button key=${tabName} class=${`btn btn-icon-lg ${itemTab === tabName ? 'btn-secondary' : 'btn-outline'}`}\n              onClick=${() => { setItemTab(tabName); setSearchQuery(''); hideTip(); }}>\n              <svg viewBox=\"0 0 58 58\" xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\"><path d=${path} /></svg>\n            </button>\n          `)}\n        </div>\n\n        <div class=\"search-wrap\">\n          <${SearchIconFull}/>\n          <input type=\"search\" placeholder=\"Search Items...\" value=${searchQuery} onInput=${e => setSearchQuery(e.target.value)} />\n        </div>\n\n        <div class=\"item-grid\" ref=${itemGridRef} onScroll=${hideTip}>\n          ${itemTab === 'Hat' && html`<span class=\"hat-note\">bug reports for mispositioned hats are accepted only if at least half of the hat is hidden.</span>`}\n\n          ${visibleItems.map(item => {\n            const loaded = isItemLoadedIn3d(item);\n            return html`\n              <${CompressedThumb} key=${item.id} url=${LOFT_URL + `/items/${item.id}.png`}\n                className=\"item-thumb\"\n                style=${{\n                  padding: item.item_type_name === 'Stamp' ? '16px' : item.item_type_name === 'Grenade' ? '12px' : item.item_type_name === 'Melee' ? '8px' : '4px',\n                  borderColor: loaded ? 'var(--blue)' : undefined,\n                  boxShadow: loaded ? '0 0 0 1px var(--blue)' : undefined\n                }}\n                onMouseEnter=${e => showTip(e, `${item.name} #${item.id}${loaded ? ' (Loaded — Click to Unload)' : ' (Picture — Click for 3D)'}`)}\n                onMouseLeave=${hideTip}\n                onClick=${() => {\n                  toggleItemSelection(item);\n                  hideTip();\n                  setMobileView('egg');\n                }} />\n            `;\n          })}\n        </div>\n\n        <div style=\"display:flex;flex-direction:column;gap:8px\">\n          <button class=\"btn btn-default btn-block\" disabled=${!active3d} onClick=${takePhoto}>${active3d ? 'take photo' : 'select an item for 3d'}</button>\n          ${isMobile && html`<button class=\"btn btn-outline btn-block\" onClick=${() => setMobileView('egg')}>back to egg</button>`}\n        </div>\n      </div>\n    </div>\n\n    <dialog ref=${dialogRef} onClose=${() => { URL.revokeObjectURL(previewURL); setPreviewURL(''); }}>\n      <button class=\"dialog-close\" onClick=${() => dialogRef.current?.close()}><${XIconSvg}/></button>\n      <p class=\"dialog-title\">photo snapped!</p>\n      <p class=\"dialog-desc\">you can export it below:</p>\n\n      <div class=\"dialog-img-wrap\">${previewURL && html`<img src=${previewURL} />`}</div>\n\n      <div class=\"dialog-actions\">\n        <button class=\"btn btn-destructive btn-sm\" onClick=${() => dialogRef.current?.close()}>discard</button>\n        <div class=\"right\">\n          <button class=\"btn btn-default btn-sm\" onClick=${() => { if (previewBlob) navigator.clipboard.write([new ClipboardItem({ [previewBlob.type]: previewBlob })]); }}>copy image</button>\n          <button class=\"btn btn-default btn-sm\" onClick=${() => {\n                        const a = document.createElement('a');\n                        a.href = previewURL;\n                        a.download = `solas-photobooth-${Date.now()}.png`;\n                        document.body.appendChild(a);\n                        a.click();\n                        a.remove();\n                    }}>download image</button>\n        </div>\n      </div>\n    </dialog>\n\n    ${hoverTip && html`\n      <div class=\"tooltip-float\" style=${{ left: `${hoverTip.x}px`, top: `${hoverTip.y}px` }}>\n        ${hoverTip.text}\n        <span class=\"tooltip-arrow\"></span>\n      </div>\n    `}\n  `;\n            }\n\n            render(html`<${App} />`, document.getElementById('app'));\n        </script>\n    </body>\n\n</html>";

// ===== 01-engine-patches.js =====
// 01-engine-patches.js — Engine Backbone, Performance Optimizations & Rust/WASM Worker Bridge

const SH_CORE_VER = "1.4.0";
window.SH_VERSION = SH_CORE_VER;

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

// Lightweight global toast system (also usable before GUI mounts)
(function initToast() {
  let stack = null;
  function ensureCss() {
    if (document.getElementById("sh-toast-css")) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    const s = document.createElement("style");
    s.id = "sh-toast-css";
    s.textContent = `
      #sh-toast-stack { position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 2147483646; display: flex; flex-direction: column; align-items: center; gap: 6px; pointer-events: none; font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif; }
      .sh-toast { pointer-events: auto; cursor: pointer; max-width: min(480px, 92vw); padding: 8px 14px; border-radius: var(--solas-radius, 8px); border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.14)); background: var(--solas-bg, rgba(11, 11, 13, 0.94)); color: var(--solas-text, #ededf0); font-size: 12.5px; font-weight: 500; line-height: 1.4; text-align: center; white-space: pre-line; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.52); backdrop-filter: blur(12px); animation: sh-toast-in 0.14s ease; transition: opacity 0.16s ease, transform 0.16s ease; }
      .sh-toast.ok { border-color: var(--solas-accent, rgba(255, 255, 255, 0.28)); }
      .sh-toast.err { border-color: rgba(239, 68, 68, 0.55); background: rgba(28, 12, 14, 0.95); color: #fecaca; }
      .sh-toast.warn { border-color: rgba(245, 158, 11, 0.55); }
      .sh-toast.out { opacity: 0; transform: translateY(-4px); }
      @keyframes sh-toast-in { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
    `;
    p.appendChild(s);
  }
  window.__shToast = function (msg, opts) {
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
  };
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
  defaultFpsCap: 0,
  monitorHz: Math.round(Number(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.monitorHz) || 0),
  detectedHz: 0,
  targetFps: 0,
  menuFps: 0,
  disableAA: false,
  gpuHighPerf: true,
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
  hideFps: false
};

// Lunar-style Loading Splash + Required Attribution
(function initBootSplash() {
  if (typeof document === "undefined" || !document.documentElement) return;
  if (document.getElementById("solas-boot-splash")) return;

  const splash = document.createElement("div");
  splash.id = "solas-boot-splash";
  splash.style.cssText = [
    "position:fixed", "inset:0", "z-index:2147483647",
    "background:#0b0b0d", "color:#ededf0",
    "display:flex", "flex-direction:column", "align-items:center", "justify-content:center",
    "gap:14px", "padding:24px", "box-sizing:border-box",
    "font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",
    "transition:opacity 0.28s ease", "opacity:1", "pointer-events:auto"
  ].join(";");

  const iconSrc = typeof __SOLAS_SUN_ICON__ === "string" && __SOLAS_SUN_ICON__ ? __SOLAS_SUN_ICON__ : "";
  splash.innerHTML = `
    ${iconSrc ? `<img src="${iconSrc}" width="58" height="58" alt="Solas" style="width:58px;height:58px;border-radius:12px;image-rendering:pixelated;border:1px solid rgba(255,152,31,0.38);box-shadow:0 12px 32px rgba(255,152,31,0.16);">` : ""}
    <div style="font-size:18px;font-weight:700;letter-spacing:0.26em;text-transform:uppercase;color:#f5f5f7;">SOLAS CLIENT</div>
    <div id="solas-splash-stage" style="font-size:12px;color:#9a9aa6;font-family:'JetBrains Mono',Consolas,monospace;">Optimizing GPU, AdBlock & Launcher Engine...</div>
    <div style="width:min(280px,72vw);height:4px;border-radius:999px;background:rgba(255,255,255,0.08);overflow:hidden;">
      <div id="solas-splash-bar" style="width:32%;height:100%;background:linear-gradient(90deg,#f59e0b,#fbbf24);transition:width 0.35s ease;"></div>
    </div>
    <div style="position:fixed;bottom:20px;left:16px;right:16px;text-align:center;font-size:11.5px;color:#9a9aa6;letter-spacing:0.01em;">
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

  let nextId = 1;
  const pending = new Map();
  let mc = null;
  let mcScheduled = false;
  let rafScheduled = false;
  let lastFrameAt = 0;
  let nextCappedFrameAt = 0;

  const COMMON_HZ = [60, 75, 90, 100, 120, 144, 165, 180, 200, 240, 280, 300, 360, 480, 540];
  let lastVsyncTick = 0;
  const vsyncDts = [];
  let driverVsyncBypassed = false;

  function recordVSyncTick(ts) {
    if (document.hidden || typeof ts !== "number" || ts <= 0) {
      lastVsyncTick = 0;
      return;
    }
    if (lastVsyncTick > 0) {
      const dt = ts - lastVsyncTick;
      if (dt < 1.5) return; // same frame batch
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

  if (typeof MessageChannel === "function") {
    mc = new MessageChannel();
    mc.port1.onmessage = function () {
      mcScheduled = false;
      runDueFrames();
    };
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

  function effectiveCap() {
    const S = window.__shPerfState;
    if (!S.uncapFps) return -1; // Capped automatically to monitor Hz
    const inMatch = !!document.pointerLockElement;
    if (!inMatch && S.menuFps > 0) return S.menuFps;
    return S.targetFps > 0 ? S.targetFps : 0; // 0 = unlimited
  }

  function scheduleCappedNativePump() {
    if (rafScheduled || !pending.size) return;
    rafScheduled = true;
    nativeRAF((rafNow) => {
      rafScheduled = false;
      if (!pending.size) return;
      if (window.__shPerfState.uncapFps) {
        nextCappedFrameAt = 0;
        scheduleUncappedPump();
        return;
      }
      const now = typeof rafNow === "number" && rafNow > 0 ? rafNow : performance.now();
      recordVSyncTick(now);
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

  function scheduleUncappedPump() {
    if (mcScheduled || !pending.size) return;
    mcScheduled = true;
    if (mc) {
      mc.port2.postMessage(null);
    } else {
      setTimeout(() => {
        mcScheduled = false;
        runDueFrames();
      }, 0);
    }
  }

  function runDueFrames() {
    if (!pending.size) return;
    const cap = effectiveCap();
    if (cap < 0) {
      scheduleCappedNativePump();
      return;
    }

    const now = performance.now();
    if (cap > 0) {
      const interval = 1000 / cap;
      const delta = now - lastFrameAt;
      if (delta < interval - 0.35) {
        const wait = Math.max(0, interval - delta - 0.5);
        if (wait >= 1.2) {
          setTimeout(scheduleUncappedPump, Math.max(1, Math.floor(wait)));
        } else {
          scheduleUncappedPump();
        }
        return;
      }
    }
    lastFrameAt = now;
    flushPending(now);
  }

  window.requestAnimationFrame = function (cb) {
    if (document.hidden && window.__shPerfState.bgGpuSaver !== false) {
      return setTimeout(() => {
        if (typeof cb === "function") cb(performance.now());
      }, 500);
    }
    if (effectiveCap() < 0 && activeCappedLimit() === 0) {
      return nativeRAF((ts) => {
        recordVSyncTick(ts);
        if (typeof cb === "function") cb(ts);
      });
    }
    const id = nextId++;
    pending.set(id, cb);
    if (effectiveCap() < 0) {
      scheduleCappedNativePump();
    } else {
      scheduleUncappedPump();
    }
    return id;
  };

  window.cancelAnimationFrame = function (id) {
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
    const put = () => nativeAppend.call(parent, node);
    const fallback = () => {
      originals.delete(node);
      if (!node.hasAttribute("src")) {
        nodeText.set.call(node, "");
        node.setAttribute("src", url);
      }
      put();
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
    }
  };
})();

// Live state & event buses consumed by Lanrad Stats, Crosshair Pro, Combo Meter, and Comic Popups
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

  window.__shPatchRustWorker = function (code) {
    let out = String(code || "");
    if (out.includes("self.__shOnCfg")) return out;
    out = out.replace(
      'GL_OPTIONS={antialias:!1,alpha:!0,premultipliedAlpha:!0,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"}',
      'GL_OPTIONS={antialias:!1,alpha:!0,premultipliedAlpha:!0,stencil:!1,preserveDrawingBuffer:!1,powerPreference:(self.__shCfg&&self.__shCfg.gpuHighPerf?"high-performance":"default")}'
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
      'self.onmessage=t=>engine.receive(t.data);engine._shLastParticleKey=0;engine._shSaveParticles=function(R){try{this._shRawParticles&&this._shRawParticles!==R&&this._shRawParticles.close()}catch(_){}this._shRawParticles=R};engine._shApplyParticles=function(g){self.__shApplyParticlesToEngine&&self.__shApplyParticlesToEngine(this,g)};self.__shOnCfg=function(cfg){try{if(cfg.hidden!==undefined&&cfg.bgGpuSaver)engine.setVisible(!cfg.hidden);engine._shApplyParticles();if(engine.match&&engine.match.game&&engine.match._shMunitions&&!engine.match._shBulletsAdded&&!cfg.noBulletProjectiles){engine.match.game.add_props(engine.match._shMunitions,"bullet","glow",!1);engine.match._shBulletsAdded=!0}if(engine.match&&engine.match.running)engine.wake()}catch(_){}}'
    );
    return out;
  };

  function buildWorkerCfgSnapshot() {
    const S = window.__shPerfState;
    return {
      uncapFps: !!S.uncapFps,
      defaultFpsCap: Number(S.defaultFpsCap) || 0,
      monitorHz: Number(S.monitorHz) || 0,
      driverVsyncBypassed: !!S.driverVsyncBypassed,
      targetFps: Number(S.targetFps) || 0,
      menuFps: Number(S.menuFps) || 0,
      gpuHighPerf: S.gpuHighPerf !== false,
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
      hidden: typeof document !== "undefined" ? !!document.hidden : false,
      pointerLocked: typeof document !== "undefined" ? !!document.pointerLockElement : false
    };
  }

  function buildRustBootstrapSource(absWorkerUrl, initCfg) {
    return `(async function(){
self.__shCfg=${JSON.stringify(initCfg)};
const nRAF="function"==typeof requestAnimationFrame?requestAnimationFrame.bind(self):cb=>setTimeout(()=>cb(performance.now()),16);
let mc=null,lastAt=0,nextCapAt=0;
self.__shResScale=function(w,h){
  const c=self.__shCfg;
  if(!c.renderScaleEnabled)return 1;
  if(c.renderScalePct>0)return Math.max(0.5,Math.min(1,c.renderScalePct/100));
  return w*h>2600000?Math.max(0.65,Math.min(1,Math.sqrt(2073600/(w*h)))):1;
};
function scheduleFast(cb){
  if(typeof MessageChannel==="function"){
    if(!mc)mc=new MessageChannel();
    mc.port1.onmessage=()=>cb(performance.now());
    mc.port2.postMessage(null);
  }else setTimeout(()=>cb(performance.now()),0);
}
self.__shNextFrame=function(cb){
  const c=self.__shCfg;
  if(c.hidden&&c.bgGpuSaver)return setTimeout(()=>cb(performance.now()),500);
  if(!c.uncapFps){
    const cap=c.defaultFpsCap>=30?c.defaultFpsCap:(c.driverVsyncBypassed&&c.monitorHz>=30?c.monitorHz:0);
    if(cap<=0){nextCapAt=0;return nRAF(cb);}
    const interval=1000/cap,jitter=Math.min(1.6,interval*0.22);
    const tick=now=>{
      const t=now>0?now:performance.now();
      if(nextCapAt<=0||t-nextCapAt>interval*2)nextCapAt=t+interval;
      else if(t+jitter<nextCapAt)return nRAF(tick);
      else nextCapAt+=interval;
      cb(t);
    };
    return nRAF(tick);
  }
  nextCapAt=0;
  const cap=(!c.pointerLocked&&c.menuFps>0)?c.menuFps:(c.targetFps>0?c.targetFps:0);
  if(cap<=0)return scheduleFast(now=>{lastAt=now;cb(now);});
  const interval=1000/cap,rem=interval-(performance.now()-lastAt);
  if(rem>=1.2)return setTimeout(()=>scheduleFast(now=>{lastAt=now;cb(now);}),Math.max(1,Math.floor(rem-0.5)));
  return scheduleFast(now=>{lastAt=now;cb(now);});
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
  if(Array.isArray(d)&&d[0]==="__shCfg"){
    Object.assign(self.__shCfg,d[1]||{});
    self.__shOnCfg&&self.__shOnCfg(self.__shCfg);
    return;
  }
  return realOnMsg&&realOnMsg.call(self,ev);
};
self.__shOnCfg&&self.__shOnCfg(self.__shCfg);
while(q.length)self.onmessage(q.shift());
})();`;
  }

  let activeRust = null;
  window.__shSyncRustWorker = function () {
    if (!activeRust || !activeRust.post) return;
    try { activeRust.post(["__shCfg", buildWorkerCfgSnapshot()]); } catch (_) {}
  };
  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => window.__shSyncRustWorker());
    document.addEventListener("pointerlockchange", () => window.__shSyncRustWorker());
  }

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
          if (!c) clients.set(id, (c = { slow: { roster: [] }, hud: null }));
          return c;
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
          try {
            const c = getClient(msg[1]);
            if (typeof msg[4] === "string" && msg[4]) {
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
            if (typeof msg[5] === "string" && msg[5]) {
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

// ===== 02-userscript-runtime.js =====
// 02-userscript-runtime.js — Core Mod Built-In Tampermonkey-Compatible Userscript Engine

window.ShellHelperGM = (function () {
  const STORE_KEY = "sh-userscripts-v1";
  const GM_PREFIX = "sh-gm-store:";
  const liveStyles = new Map(); // scriptId -> Set<HTMLStyleElement>
  const menuCommands = new Map(); // scriptId -> Array<{ id, caption, fn }>
  const ranScripts = new Set();

  function parseMeta(code) {
    const meta = {
      name: "Untitled Userscript",
      namespace: "shell-helper",
      version: "1.2.0",
      description: "",
      author: "Custom",
      matches: [],
      excludes: [],
      runAt: "document-end",
      grants: []
    };
    const m = /\/\/\s*==UserScript==([\s\S]*?)\/\/\s*==\/UserScript==/.exec(String(code || ""));
    if (!m) return meta;
    const lines = m[1].split(/\r?\n/);
    for (const line of lines) {
      const kv = /^\s*\/\/\s*@(\S+)\s+(.+?)\s*$/.exec(line);
      if (!kv) continue;
      const k = kv[1].toLowerCase();
      const v = kv[2].trim();
      if (k === "name") meta.name = v;
      else if (k === "namespace") meta.namespace = v;
      else if (k === "version") meta.version = v;
      else if (k === "description") meta.description = v;
      else if (k === "author") meta.author = v;
      else if (k === "match" || k === "include") meta.matches.push(v);
      else if (k === "exclude") meta.excludes.push(v);
      else if (k === "run-at") meta.runAt = v;
      else if (k === "grant") meta.grants.push(v);
    }
    return meta;
  }

  function matchPatternToRegex(pat) {
    if (pat === "*" || pat === "<all_urls>") return /^https?:\/\/.*/i;
    if (pat.startsWith("/") && pat.endsWith("/") && pat.length > 2) {
      try { return new RegExp(pat.slice(1, -1), "i"); } catch (_) {}
    }
    const esc = pat
      .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
      .replace(/:\/\/\*\\\./g, "://(?:[^/]+\\.)?")
      .replace(/\*/g, ".*");
    return new RegExp("^" + esc + "$", "i");
  }

  function urlMatches(meta, href) {
    const url = String(href || (typeof location !== "undefined" ? location.href : ""));
    if (!url) return true;
    for (const ex of meta.excludes || []) {
      if (matchPatternToRegex(ex).test(url)) return false;
    }
    if (!meta.matches || !meta.matches.length) return true;
    return meta.matches.some((p) => matchPatternToRegex(p).test(url));
  }

  function loadStoredList() {
    const arr = window.__shLSJson(STORE_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveStoredList(list) {
    window.__shLSWrite(STORE_KEY, JSON.stringify(list), "gm.list");
    try {
      if (window.ipc && typeof window.ipc.postMessage === "function") {
        window.ipc.postMessage(JSON.stringify({ cmd: "sync_userscripts", count: list.length }));
      }
    } catch (_) {}
  }

  function mergeDiskScripts() {
    const nativeInfo = window.__SH_NATIVE_CLIENT__;
    if (!nativeInfo || !Array.isArray(nativeInfo.diskScripts) || !nativeInfo.diskScripts.length) {
      return loadStoredList();
    }
    const list = loadStoredList();
    const byId = new Map(list.map((s) => [s.id, s]));
    let changed = false;
    for (const d of nativeInfo.diskScripts) {
      if (!d || !d.filename || !d.code) continue;
      const id = "disk:" + d.filename;
      const meta = parseMeta(d.code);
      const prev = byId.get(id);
      if (!prev) {
        list.push({
          id,
          filename: d.filename,
          source: "disk",
          enabled: true,
          bind: "",
          code: d.code,
          meta
        });
        changed = true;
      } else if (prev.code !== d.code) {
        prev.code = d.code;
        prev.meta = meta;
        changed = true;
      }
    }
    if (changed) saveStoredList(list);
    return list;
  }

  function getScriptStore(scriptId) {
    const raw = window.__shLSJson(GM_PREFIX + scriptId, {});
    return raw && typeof raw === "object" ? raw : {};
  }

  function setScriptStore(scriptId, obj) {
    window.__shLSWrite(GM_PREFIX + scriptId, JSON.stringify(obj), "gm.store." + scriptId);
  }

  function removeScriptStyles(scriptId) {
    const set = liveStyles.get(scriptId);
    if (!set) return;
    set.forEach((el) => {
      try { el.disabled = true; el.remove(); } catch (_) {}
    });
    set.clear();
  }

  function buildGMContext(entry) {
    const scriptId = entry.id;
    const meta = entry.meta || parseMeta(entry.code);
    let cmdSeq = 1;
    if (!menuCommands.has(scriptId)) menuCommands.set(scriptId, []);

    const gmInfo = {
      scriptHandler: "Shell Helper Core (TM Runtime)",
      version: window.SH_VERSION || "1.2.0",
      script: {
        name: meta.name,
        namespace: meta.namespace,
        version: meta.version,
        description: meta.description,
        author: meta.author,
        matches: meta.matches,
        "run-at": meta.runAt
      }
    };

    function GM_getValue(key, def) {
      const store = getScriptStore(scriptId);
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : def;
    }
    function GM_setValue(key, val) {
      const store = getScriptStore(scriptId);
      store[key] = val;
      setScriptStore(scriptId, store);
    }
    function GM_deleteValue(key) {
      const store = getScriptStore(scriptId);
      delete store[key];
      setScriptStore(scriptId, store);
    }
    function GM_listValues() {
      return Object.keys(getScriptStore(scriptId));
    }
    function GM_addStyle(css) {
      const style = document.createElement("style");
      style.setAttribute("data-sh-userscript", scriptId);
      style.textContent = String(css || "");
      const parent = document.head || document.documentElement;
      if (parent) parent.appendChild(style);
      else document.addEventListener("DOMContentLoaded", () => {
        (document.head || document.documentElement).appendChild(style);
      }, { once: true });
      if (!liveStyles.has(scriptId)) liveStyles.set(scriptId, new Set());
      liveStyles.get(scriptId).add(style);
      return style;
    }
    function GM_setClipboard(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(String(text || "")).catch(() => {});
      }
    }
    function GM_notification(textOrOpts, title) {
      const msg = typeof textOrOpts === "string"
        ? (title ? `${title}: ${textOrOpts}` : textOrOpts)
        : [textOrOpts?.title, textOrOpts?.text].filter(Boolean).join(": ");
      if (msg && window.__shToast) window.__shToast(msg);
    }
    function GM_registerMenuCommand(caption, fn) {
      const id = "cmd_" + (cmdSeq++);
      const list = menuCommands.get(scriptId);
      list.push({ id, caption: String(caption), fn });
      document.dispatchEvent(new Event("sh:userscripts-updated"));
      return id;
    }
    function GM_unregisterMenuCommand(id) {
      const list = menuCommands.get(scriptId);
      if (!list) return;
      const idx = list.findIndex((c) => c.id === id);
      if (idx >= 0) list.splice(idx, 1);
      document.dispatchEvent(new Event("sh:userscripts-updated"));
    }
    function GM_xmlhttpRequest(details) {
      details = details || {};
      const method = (details.method || "GET").toUpperCase();
      const ctrl = typeof AbortController === "function" ? new AbortController() : null;
      const timer = ctrl && details.timeout ? setTimeout(() => ctrl.abort(), details.timeout) : null;
      const init = {
        method,
        headers: details.headers || {},
        body: method === "GET" || method === "HEAD" ? undefined : details.data,
        signal: ctrl ? ctrl.signal : undefined
      };
      fetch(details.url, init)
        .then(async (res) => {
          if (timer) clearTimeout(timer);
          const responseText = await res.text();
          let response = responseText;
          if (details.responseType === "json") {
            try { response = JSON.parse(responseText); } catch (_) {}
          }
          let headersStr = "";
          res.headers.forEach((v, k) => { headersStr += `${k}: ${v}\r\n`; });
          const payload = {
            status: res.status,
            statusText: res.statusText,
            responseHeaders: headersStr,
            responseText,
            response,
            finalUrl: res.url,
            readyState: 4
          };
          if (typeof details.onload === "function") details.onload(payload);
          return payload;
        })
        .catch((err) => {
          if (timer) clearTimeout(timer);
          if (err && err.name === "AbortError" && typeof details.ontimeout === "function") details.ontimeout(err);
          else if (typeof details.onerror === "function") details.onerror(err);
        });
      return { abort() { if (ctrl) ctrl.abort(); } };
    }
    function GM_log() {
      console.log(`[Userscript: ${meta.name}]`, ...arguments);
    }

    const GM = {
      info: gmInfo,
      getValue: (k, d) => Promise.resolve(GM_getValue(k, d)),
      setValue: (k, v) => Promise.resolve(GM_setValue(k, v)),
      deleteValue: (k) => Promise.resolve(GM_deleteValue(k)),
      listValues: () => Promise.resolve(GM_listValues()),
      addStyle: (css) => Promise.resolve(GM_addStyle(css)),
      setClipboard: (t) => Promise.resolve(GM_setClipboard(t)),
      notification: (o, t) => Promise.resolve(GM_notification(o, t)),
      registerMenuCommand: (c, f) => Promise.resolve(GM_registerMenuCommand(c, f)),
      unregisterMenuCommand: (i) => Promise.resolve(GM_unregisterMenuCommand(i)),
      xmlHttpRequest: (d) => new Promise((resolve, reject) => {
        GM_xmlhttpRequest(Object.assign({}, d, {
          onload: (r) => { if (d && d.onload) d.onload(r); resolve(r); },
          onerror: (e) => { if (d && d.onerror) d.onerror(e); reject(e); }
        }));
      })
    };

    return {
      unsafeWindow: window,
      GM,
      GM_info: gmInfo,
      GM_getValue,
      GM_setValue,
      GM_deleteValue,
      GM_listValues,
      GM_addStyle,
      GM_setClipboard,
      GM_notification,
      GM_registerMenuCommand,
      GM_unregisterMenuCommand,
      GM_xmlhttpRequest,
      GM_log
    };
  }

  function executeEntry(entry, force) {
    if (!entry || !entry.enabled) return false;
    if (!force && ranScripts.has(entry.id)) return false;
    const meta = entry.meta || parseMeta(entry.code);
    if (!urlMatches(meta)) return false;

    ranScripts.add(entry.id);
    removeScriptStyles(entry.id);
    menuCommands.set(entry.id, []);

    const ctx = buildGMContext(entry);
    const keys = Object.keys(ctx);
    const vals = keys.map((k) => ctx[k]);
    try {
      const fn = new Function(...keys, `"use strict";\n${entry.code}`);
      fn.apply(window, vals);
      entry.lastError = "";
      return true;
    } catch (e) {
      entry.lastError = String((e && e.message) || e);
      window.__shErr("gm.exec." + entry.id, e);
      if (window.__shToast) window.__shToast(`Userscript error (${meta.name}): ${entry.lastError}`, { type: "err" });
      return false;
    }
  }

  function scheduleAll() {
    const list = mergeDiskScripts();
    const ready = typeof document !== "undefined" ? document.readyState : "complete";
    for (const entry of list) {
      if (!entry.enabled || ranScripts.has(entry.id)) continue;
      const runAt = ((entry.meta && entry.meta.runAt) || "document-end").toLowerCase();
      if (runAt === "document-start" || ready === "complete" || (ready === "interactive" && runAt !== "document-idle")) {
        executeEntry(entry);
      } else if (typeof document !== "undefined") {
        const ev = runAt === "document-idle" ? "load" : "DOMContentLoaded";
        const target = ev === "load" ? window : document;
        target.addEventListener(ev, () => executeEntry(entry), { once: true });
      }
    }
  }

  function installScript(code, opts) {
    opts = opts || {};
    const meta = parseMeta(code);
    const list = loadStoredList();
    const id = opts.id || ("usr:" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
    const entry = {
      id,
      filename: opts.filename || (meta.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".user.js"),
      source: opts.source || "local",
      enabled: opts.enabled !== false,
      bind: opts.bind || "",
      code: String(code || ""),
      meta
    };
    const idx = list.findIndex((s) => s.id === id || (s.meta && s.meta.name === meta.name && s.source === "local"));
    if (idx >= 0) {
      entry.id = list[idx].id;
      entry.bind = list[idx].bind || entry.bind;
      list[idx] = entry;
    } else {
      list.push(entry);
    }
    saveStoredList(list);
    if (entry.enabled) executeEntry(entry, true);
    if (opts.saveToDisk && window.ipc) {
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "save_userscript_file", filename: entry.filename, code: entry.code }));
      } catch (_) {}
    }
    document.dispatchEvent(new Event("sh:userscripts-updated"));
    return entry;
  }

  function setEnabled(id, enabled) {
    const list = loadStoredList();
    const entry = list.find((s) => s.id === id);
    if (!entry) return false;
    entry.enabled = !!enabled;
    saveStoredList(list);
    if (!entry.enabled) {
      removeScriptStyles(id);
      menuCommands.set(id, []);
      ranScripts.delete(id);
    } else {
      executeEntry(entry, true);
    }
    document.dispatchEvent(new Event("sh:userscripts-updated"));
    return true;
  }

  function setBind(id, bindCode) {
    const list = loadStoredList();
    const entry = list.find((s) => s.id === id);
    if (!entry) return false;
    entry.bind = String(bindCode || "");
    saveStoredList(list);
    document.dispatchEvent(new Event("sh:userscripts-updated"));
    return true;
  }

  function removeScript(id) {
    removeScriptStyles(id);
    menuCommands.delete(id);
    ranScripts.delete(id);
    const list = loadStoredList();
    const target = list.find((s) => s.id === id);
    const next = list.filter((s) => s.id !== id);
    saveStoredList(next);
    if (target && target.source === "disk" && window.ipc) {
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "delete_userscript_file", filename: target.filename }));
      } catch (_) {}
    }
    document.dispatchEvent(new Event("sh:userscripts-updated"));
  }

  // Boot scripts immediately according to @run-at
  scheduleAll();

  return {
    parseMeta,
    list: () => loadStoredList(),
    install: installScript,
    setEnabled,
    setBind,
    remove: removeScript,
    runNow: (id) => {
      const entry = loadStoredList().find((s) => s.id === id);
      return entry ? executeEntry(entry, true) : false;
    },
    getMenuCommands: (id) => menuCommands.get(id) || [],
    isRunning: (id) => ranScripts.has(id)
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
    { id: "shell_helper", group: "STUDIO", label: "Shell Helper", desc: "Item Organizer, 3D Photobooth, Account Switcher & Info" },
    { id: "spotify", group: "STUDIO", label: "Spotify", desc: "Link Spotify playlists/tracks, in-game mini-player & media keys" },
    { id: "themes", group: "STUDIO", label: "Themes", desc: "Minimal presets, custom .css/.json themes & wallpapers" },
    { id: "userscripts", group: "STUDIO", label: "Userscripts", desc: "Built-in Tampermonkey core runtime & GM_* manager" },
    { id: "performance", group: "SYSTEM", label: "Performance", desc: "FPS uncap, GPU/WebGL, audio optimizer & Rust client" }
  ];

  const mods = [];
  const byId = new Map();
  let config = loadConfig();
  let recordingBindCallback = null;

  function loadConfig() {
    const raw = window.__shLSJson(CONFIG_KEY, null);
    if (raw && typeof raw === "object" && raw.mods) return raw;
    return { mods: {}, ui: { showHintPill: true, activeHud: true } };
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
    if (window.ShellHelperGM) {
      const scripts = window.ShellHelperGM.list();
      for (const s of scripts) {
        if (s.bind === code) {
          e.preventDefault();
          window.ShellHelperGM.setEnabled(s.id, !s.enabled);
          if (window.__shToast) window.__shToast(`${s.meta.name}: ${!s.enabled ? "ON" : "OFF"}`);
          return;
        }
      }
    }
  }, true);

  // Active Mods HUD ArrayList (top-left subtle live pill)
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
      hudEl.style.cssText = "position:fixed;top:10px;left:10px;z-index:2147483000;display:flex;flex-direction:column;gap:3px;pointer-events:none;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;";
      document.body.appendChild(hudEl);
    }
    const active = mods.filter((m) => m.enabled && m.kind !== "action" && m.showInArray !== false);
    hudEl.style.display = document.pointerLockElement && active.length ? "flex" : "none";
    if (hudEl.style.display === "none") return;
    hudEl.innerHTML = active.slice(0, 10).map((m) =>
      `<div style="background:var(--solas-bg,rgba(11,11,13,0.78));border-left:2px solid var(--solas-accent,#ededf0);color:var(--solas-text,#ededf0);padding:2px 8px;border-radius:0 4px 4px 0;font-size:11px;font-weight:600;letter-spacing:.2px;backdrop-filter:blur(8px);width:fit-content;">${m.name}</div>`
    ).join("");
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

  R.registerMod({
    id: "custom-crosshair",
    section: "combat",
    name: "Custom Crosshair Pro",
    description: "Dynamic arms, dot/plus/static overlays, presets & live preview.",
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
  function applyScopeLinesCss() {
    const mod = R.getMod("hide-scope-lines");
    if (!mod || !mod.enabled) {
      window.__shPerfState.hideScopeLines = false;
      setStyleTag("sh-scope-css", "");
      return;
    }
    window.__shPerfState.hideScopeLines = true;
    const v = mod.values || {};
    const rules = [];
    if (v.hideCrosshairLines !== false) {
      rules.push('html.solas-scoped #crosshairContainer, html.solas-scoped .crosshair, body:has(#scopeBorder[style*="flex"]) #crosshairContainer, body:has(#scopeBorder[style*="flex"]) .crosshair { display: none !important; visibility: hidden !important; opacity: 0 !important; }');
    }
    if (v.hideRedDot !== false) {
      rules.push("#redDotReticle { display: none !important; visibility: hidden !important; }");
    }
    if (v.hideCenterDot === true) {
      rules.push('html.solas-scoped #reticleDot, body:has(#scopeBorder[style*="flex"]) #reticleDot { display: none !important; visibility: hidden !important; }');
    }
    setStyleTag("sh-scope-css", rules.join("\n"));
  }

  R.registerMod({
    id: "hide-scope-lines",
    section: "combat",
    name: "Hide Sniper Scope Lines",
    description: "Hides scope crosshair lines (and optional AUG red-dot / center dot) while scoped without removing the black outer scope circle.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "hideCrosshairLines", label: "Hide Crosshair Lines While Scoped", type: "bool", def: true },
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
// 05-mods-world.js — World & Visuals (Atmosphere Shaders, Particles, Legacy SFX)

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
  // 1. World Shader & Atmosphere Themes (GPU CSS Canvas Filter + Optional CRT)
  // ---------------------------------------------------------------------------
  let streakLevel = 0;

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
    } else if (theme === "streak") {
      const boost = Math.min(1, streakLevel / 8);
      filter = `contrast(${(1.04 + boost * 0.22).toFixed(2)}) saturate(${(1.08 + boost * 0.55).toFixed(2)})`;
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

  window.__shOnKillEvent((killer, victim) => {
    const myName = window.__shState.myName || "";
    if (victim && (victim.isMe || (myName && victim.name === myName))) {
      streakLevel = 0;
      applyAtmosphere();
    } else if (killer && (killer.isMe || (myName && killer.name === myName))) {
      streakLevel++;
      applyAtmosphere();
    }
  });

  R.registerMod({
    id: "world-atmosphere",
    section: "world",
    name: "World Atmosphere & Shaders",
    description: "Real-time GPU color grading, Synthwave, Comic Pop, Retro CRT & Streak-Reactive.",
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
          { v: "cyberpunk", l: "Midnight Cyberpunk" },
          { v: "streak", l: "Streak-Reactive" }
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
  // 3. Particle & Visual Effect Toggles (from Better UI, non-overlapping)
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

// ===== 06-mods-hud-stats.js =====
// 06-mods-hud-stats.js — HUD & Stats (Lanrad's Stats Mod v3.0 Basis + Non-Overlapping Better UI HUD)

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
  // PART B: NON-OVERLAPPING BETTER UI HUD FEATURES
  // ===========================================================================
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

  // 8. HUD Element Hider & Scaler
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
    description: "Hide individual HUD widgets (Chat, Killfeed, Ammo, HP, Challenges) & scale GUI.",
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
      { key: "guiScale", label: "HUD Scale", type: "range", min: 0.5, max: 1.2, step: 0.05, def: 1.0 },
      { key: "coopIconSize", label: "Coop Ring Size", type: "range", min: 0.25, max: 1.0, step: 0.05, def: 1.0 }
    ],
    onEnable: syncHudCustomizer,
    onDisable: syncHudCustomizer,
    onSettingChange: syncHudCustomizer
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
  // 3. Chat ?STATS & ?SAVE Responder (from Lanrad Stats Mod)
  // ---------------------------------------------------------------------------
  let chatObserver = null;
  function sendChat(text) {
    const chatInput = document.querySelector("#chatInput");
    if (!chatInput) return;
    chatInput.focus();
    chatInput.value = text;
    chatInput.dispatchEvent(new Event("input", { bubbles: true }));
    chatInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true }));
  }

  function handleChatMutation() {
    const mod = R.getMod("chat-commands");
    if (!mod || !mod.enabled) return;
    const chatBox = document.querySelector("#chatList");
    const lastMsg = chatBox && chatBox.lastElementChild;
    const text = lastMsg && lastMsg.innerText ? lastMsg.innerText : "";
    if (!text) return;
    const ls = window.__shLanradStats;
    if (ls) ls.logFeed(`CHAT: ${text}`);
    const upper = text.trim().toUpperCase();
    if (upper.endsWith("?STATS") && ls) {
      const name = text.split(":")[0].trim();
      ls.ensurePlayer(name);
      const s = ls.getStats()[name];
      const kdr = s.deaths === 0 ? s.kills : (s.kills / s.deaths).toFixed(2);
      sendChat(`${name}: ${s.kills}K / ${s.deaths}D / KDR ${kdr}`);
    } else if (upper.endsWith("?SAVE") && ls) {
      ls.shareLogToDiscord();
    }
  }

  function attachChatObserver() {
    const mod = R.getMod("chat-commands");
    if (!mod || !mod.enabled || chatObserver) return;
    const chatBox = document.querySelector("#chatList");
    if (!chatBox) return;
    chatObserver = new MutationObserver(handleChatMutation);
    chatObserver.observe(chatBox, { childList: true });
  }
  window.__shPoll(attachChatObserver, 2500, { inMatch: true });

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
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Quick Private Map Creator (Lanrad Map Tool)
  // ---------------------------------------------------------------------------
  function createMapByName(name) {
    if (!name || !name.trim()) {
      if (window.__shToast) window.__shToast("Enter a map name first.", { type: "warn" });
      return;
    }
    const popup = document.getElementById("joinPrivateGamePopup");
    if (popup) popup.style.display = "";
    const mapBtn = document.querySelector("#mapRight");
    const mapNameEl = document.querySelector("#mapText");
    if (!mapBtn || !mapNameEl) {
      if (window.__shToast) window.__shToast("Open the Private Game menu on the home screen first.", { type: "warn" });
      return;
    }
    const target = name.trim().toLowerCase();
    let tries = 0;
    const loop = setInterval(() => {
      tries++;
      const cur = (mapNameEl.innerText || "").trim().toLowerCase();
      if (cur === target || tries > 200) {
        clearInterval(loop);
        setTimeout(() => document.querySelector("#createPrivateGame > div > div > div > button")?.click(), 250);
      } else {
        mapBtn.click();
      }
    }, 50);
  }

  R.registerMod({
    id: "quick-map-creator",
    section: "automation",
    name: "Quick Private Map Creator",
    description: "Cycles and creates a private match on your chosen map in 1 click.",
    kind: "action",
    defaultBind: "",
    settings: [{ key: "mapName", label: "Map Name", type: "text", def: "Castle" }],
    onEnable(vals) { createMapByName(vals.mapName || "Castle"); }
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
    onEnable() {
      const popup = document.getElementById("joinPrivateGamePopup");
      if (popup) popup.style.display = "";
      const mapBtn = document.querySelector("#mapRight");
      const mapName = document.querySelector("#mapText");
      if (!mapBtn || !mapName) {
        if (window.__shToast) window.__shToast("Open the Private Game menu on the home screen first.", { type: "warn" });
        return;
      }
      let tries = 0;
      const loop = setInterval(() => {
        tries++;
        if (mapName.innerText === "Castle" || tries > 200) {
          clearInterval(loop);
          setTimeout(() => {
            document.querySelector("#createPrivateGame > div > div > div > button")?.click();
            setTimeout(() => {
              [...document.querySelectorAll("#createPrivateGame ul li")].find((li) => li.innerText.includes("Teams"))?.click();
            }, 300);
          }, 300);
        } else mapBtn.click();
      }, 50);
    }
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

  function triggerPopupByIds(ids) {
    const cat = window.extern && window.extern.catalog;
    const vue = window.vueApp;
    if (!cat || typeof cat.findItemById !== "function" || !vue || typeof vue.showGiveStuffPopup !== "function") {
      if (window.__shToast) window.__shToast("Catalog not ready yet — wait for the Shell Shockers home menu to load.", { type: "warn" });
      return 0;
    }
    const items = [];
    for (const raw of ids) {
      const id = Number(raw);
      if (!Number.isFinite(id)) continue;
      const item = cat.findItemById(id);
      if (item) items.push(item);
    }
    if (!items.length) {
      if (window.__shToast) window.__shToast("No matching catalog items found for those IDs.", { type: "err" });
      return 0;
    }
    vue.showGiveStuffPopup("p_give_stuff_title", null, items);
    if (window.__shToast) window.__shToast(`Showing visual popup for ${items.length} item${items.length > 1 ? "s" : ""}!`, { type: "ok" });
    return items.length;
  }

  window.__shTriggerItemPopup = triggerPopupByIds;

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
  // 3. Valorant Kill Sounds & Banners (Virojet v1.2.9 engine — Fun Tab Option)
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
          <div style="font-size:11px;color:var(--solas-muted);margin-bottom:8px;">Plays a climbing sound and beat-synced banner on kills 1-5 (by Virojet). Resets on death or round switch.</div>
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
// 08b-mods-replay.js — ShellShockers Replay Mod (Author: Lanrad | Credits: DANDE's ShellClips & Virojet's userscript template)
/*
MIT License
Copyright (c) 2026 Lanrad (ShellShockers Replay Mod)
Original ShellClips engine Copyright (c) 2026 DANDE (adapted from Virojet's userscript template).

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
  const CREDITS = "Based on ShellClips by DANDE (adapted from Virojet's userscript template)";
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
    if (s.pump != null) cancelAnimationFrame(s.pump);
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
    function draw(t) {
      if (session !== s) return;
      s.pump = requestAnimationFrame(draw);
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
    s.pump = requestAnimationFrame(draw);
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

// ===== 09-mods-shell-helper.js =====
// 09-mods-shell-helper.js — Shell Helper Section (Item Organizer, 3D Photobooth Replacer, Account Switcher, Population & Mirrors)

(function () {
  const R = window.ShellHelperRegistry;
  const DEFAULT_CDN = "https://x.yolkbot.xyz";
  const DEFAULT_FIREBASE_KEY = "AIzaSyDP4SIjKaw6A4c-zvfYxICpbEjn1rRnN50";

  function getAssetCdn() {
    return (window.__shLSRead("sh-asset-cdn", DEFAULT_CDN) || DEFAULT_CDN).replace(/\/+$/, "");
  }

  // ---------------------------------------------------------------------------
  // 1. Shell Helper 3D Photobooth Replacer
  // ---------------------------------------------------------------------------
  let pbOverlay = null;
  let pbIframe = null;
  let pbBlobUrl = null;
  let cachedNativePhotoboothHtml = null;
  let pendingPbWaiters = [];
  let pbMsgListenerInstalled = false;
  let origVuePhotoBooth = null;
  let origExternPhotoBooth = null;
  let clickInterceptInstalled = false;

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

  window.__shReceivePhotoboothHtml = function (htmlStr) {
    if (typeof htmlStr === "string" && htmlStr.length > 100) {
      cachedNativePhotoboothHtml = htmlStr;
    }
    const list = pendingPbWaiters.splice(0, pendingPbWaiters.length);
    list.forEach((fn) => fn());
  };

  function getPhotoboothHtml() {
    if (cachedNativePhotoboothHtml) return cachedNativePhotoboothHtml;
    if (typeof __SH_PHOTOBOOTH_HTML__ === "string" && __SH_PHOTOBOOTH_HTML__.length > 100) {
      return __SH_PHOTOBOOTH_HTML__;
    }
    return "<!doctype html><html><body style='background:#0f172a;color:#fff;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;'><div>Shell Helper Photobooth bundle not embedded.</div></body></html>";
  }

  function closeShellHelperPhotobooth() {
    // Signal iframe to dispose WebGL + textures, then destroy iframe & Blob URL so VRAM drops to 0 immediately
    if (pbIframe) {
      try { pbIframe.contentWindow && pbIframe.contentWindow.postMessage({ type: "sh-photobooth:unload" }, "*"); } catch (_) {}
      try { pbIframe.src = "about:blank"; } catch (_) {}
      pbIframe.remove();
      pbIframe = null;
    }
    if (pbOverlay) {
      pbOverlay.remove();
      pbOverlay = null;
    }
    if (pbBlobUrl) {
      try { URL.revokeObjectURL(pbBlobUrl); } catch (_) {}
      pbBlobUrl = null;
    }
  }

  function mountPhotoboothOverlay(initialItem) {
    if (!document.body) return;
    if (!pbOverlay || !pbOverlay.isConnected) {
      pbOverlay = document.createElement("div");
      pbOverlay.id = "sh-photobooth-modal";
      pbOverlay.style.cssText = "position:fixed;inset:0;z-index:2147483645;background:rgba(6,10,18,0.88);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:clamp(6px,1.5vmin,18px);box-sizing:border-box;";

      const frameWrap = document.createElement("div");
      frameWrap.style.cssText = "position:relative;width:min(1520px,95vw);height:min(960px,92vh);border-radius:clamp(8px,1.2vmin,16px);overflow:hidden;border:2px solid rgba(255,179,26,0.55);box-shadow:0 24px 64px rgba(0,0,0,0.65);background:#0f172a;";

      pbBlobUrl = URL.createObjectURL(new Blob([getPhotoboothHtml()], { type: "text/html" }));
      pbIframe = document.createElement("iframe");
      pbIframe.src = pbBlobUrl;
      pbIframe.style.cssText = "width:100%;height:100%;border:0;display:block;";
      pbIframe.setAttribute("allow", "clipboard-write");

      frameWrap.appendChild(pbIframe);
      pbOverlay.appendChild(frameWrap);
      document.body.appendChild(pbOverlay);

      if (!pbMsgListenerInstalled) {
        pbMsgListenerInstalled = true;
        window.addEventListener("message", (ev) => {
          if (ev && ev.data && ev.data.type === "sh-photobooth:close") closeShellHelperPhotobooth();
        });
      }
    } else {
      pbOverlay.style.display = "flex";
    }

    if (initialItem && pbIframe && pbIframe.contentWindow) {
      const send = () => {
        try { pbIframe && pbIframe.contentWindow && pbIframe.contentWindow.postMessage({ type: "sh-photobooth:equip", item: initialItem }, "*"); } catch (_) {}
      };
      send();
      setTimeout(send, 400);
      setTimeout(send, 1200);
    }
  }

  function openShellHelperPhotobooth(initialItem) {
    if (!document.body) return;
    if (!cachedNativePhotoboothHtml && window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      let launched = false;
      const launch = () => {
        if (launched) return;
        launched = true;
        mountPhotoboothOverlay(initialItem);
      };
      pendingPbWaiters.push(launch);
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "request_photobooth" }));
      } catch (_) {}
      setTimeout(launch, 320);
      return;
    }
    mountPhotoboothOverlay(initialItem);
  }

  window.__shOpenPhotobooth = openShellHelperPhotobooth;
  window.__shClosePhotobooth = closeShellHelperPhotobooth;

  function hookGamePhotobooth() {
    const mod = R.getMod("sh-photobooth-replacer");
    const enabled = !!(mod && mod.enabled);

    if (window.vueApp && typeof window.vueApp.openPhotoBooth === "function") {
      if (enabled && !window.vueApp.openPhotoBooth.__shReplaced) {
        origVuePhotoBooth = window.vueApp.openPhotoBooth;
        const rep = function () {
          openShellHelperPhotobooth();
        };
        rep.__shReplaced = true;
        try { window.vueApp.openPhotoBooth = rep; } catch (_) {}
      } else if (!enabled && window.vueApp.openPhotoBooth.__shReplaced && origVuePhotoBooth) {
        try { window.vueApp.openPhotoBooth = origVuePhotoBooth; } catch (_) {}
      }
    }

    if (window.extern && typeof window.extern.openPhotoBooth === "function") {
      if (enabled && !window.extern.openPhotoBooth.__shReplaced) {
        origExternPhotoBooth = window.extern.openPhotoBooth;
        const rep2 = function () {
          openShellHelperPhotobooth();
        };
        rep2.__shReplaced = true;
        try { window.extern.openPhotoBooth = rep2; } catch (_) {}
      } else if (!enabled && window.extern.openPhotoBooth.__shReplaced && origExternPhotoBooth) {
        try { window.extern.openPhotoBooth = origExternPhotoBooth; } catch (_) {}
      }
    }

    if (!clickInterceptInstalled && typeof document !== "undefined") {
      clickInterceptInstalled = true;
      document.addEventListener("click", (e) => {
        const m = R.getMod("sh-photobooth-replacer");
        if (!m || !m.enabled) return;
        const target = e.target && e.target.closest ? e.target.closest("button, .btn, [onclick]") : null;
        if (!target || target.closest("#sh-client-root") || target.closest("#sh-photobooth-modal")) return;
        const onclickAttr = target.getAttribute("onclick") || "";
        const txt = (target.textContent || "").trim().toLowerCase();
        const inEquip = !!target.closest("#equip_screen, #equip-screen, .equip-screen, #home_screen");
        if (/openPhotoBooth|photobooth/i.test(onclickAttr) || (inEquip && txt.includes("photobooth"))) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          openShellHelperPhotobooth();
        }
      }, true);
    }
  }

  window.__shPoll(hookGamePhotobooth, 1200);

  R.registerMod({
    id: "sh-photobooth-replacer",
    section: "shell_helper",
    name: "Replace In-Game Photobooth",
    description: "Replaces Shell Shockers' Photobooth with the 3D Shell Helper Photobooth studio.",
    defaultEnabled: true,
    defaultBind: "KeyP",
    settings: [
      { key: "assetCdn", label: "Shell Helper Asset Server URL", type: "text", def: DEFAULT_CDN }
    ],
    onEnable: hookGamePhotobooth,
    onDisable() {
      hookGamePhotobooth();
      closeShellHelperPhotobooth();
    },
    onSettingChange(k, v) {
      if (k === "assetCdn") {
        window.__shLSWrite("sh-asset-cdn", String(v || DEFAULT_CDN).trim(), "sh.cdn");
      }
    },
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.innerHTML = `<button type="button" class="sh-btn sh-btn-gold" id="sh-pb-launch" style="width:100%;">Launch 3D Shell Helper Photobooth</button>`;
      container.appendChild(box);
      box.querySelector("#sh-pb-launch").onclick = () => openShellHelperPhotobooth();
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Shell Helper Item Organizer & Loadout Vault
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
    description: "Browse, search, favorite, and organize items into folders with 1-click 3D Booth & Popup preview.",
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
              <button type="button" class="sh-btn sh-btn-xs sh-org-booth" style="flex:1;">3D Booth</button>
              <button type="button" class="sh-btn sh-btn-xs sh-org-pop" style="flex:1;">Popup</button>
              <button type="button" class="sh-btn sh-btn-xs sh-org-add" title="Add/Remove from selected folder">+Folder</button>
            </div>
          `;
          compressOrganizerThumb(`${cdn}/items/${it.id}.png`, card.querySelector(".sh-org-thumb"));
          card.querySelector(".sh-org-fav").onclick = () => {
            const f = getFavorites();
            if (f.has(it.id)) f.delete(it.id); else f.add(it.id);
            saveFavorites(f);
            renderGrid();
          };
          card.querySelector(".sh-org-booth").onclick = () => openShellHelperPhotobooth(it);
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
  // 3. Shell Helper Account & Email Switcher (Non-Google + Google Linker + Safety Guard)
  // ---------------------------------------------------------------------------
  async function firebaseIdentityCall(endpoint, body) {
    const apiKey = (window.firebase && window.firebase.app && window.firebase.app().options && window.firebase.app().options.apiKey) || DEFAULT_FIREBASE_KEY;
    const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${endpoint}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error((data && data.error && data.error.message) || "AUTH_ERROR");
    return data;
  }

  R.registerMod({
    id: "sh-account-switcher",
    section: "shell_helper",
    name: "Account & Email Switcher",
    description: "Switch non-Google email accounts, rotate email/password, or link a Gmail account safely.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const curUser = window.firebase && window.firebase.auth && window.firebase.auth().currentUser;
      const curEmail = curUser && curUser.email ? curUser.email : "Not signed in / Guest";

      wrap.innerHTML = `
        <div style="background:rgba(220,38,38,0.16);border:1px solid rgba(248,113,113,0.65);border-radius:8px;padding:8px 10px;margin-bottom:10px;color:#fecaca;font-size:12px;line-height:1.4;">
          <b style="color:#fca5a5;">WARNING — DO NOT USE THE SAME EMAIL:</b> Never switch to, change to, or link an email address that is already used on another Shell Shockers account (or your current email). Using the same email across accounts may cause an auth conflict or delete your account!
        </div>
        <div style="font-size:12px;color:#b8cbe0;margin-bottom:8px;">Current Account: <b id="sh-acc-cur" style="color:#ffb31a;">${curEmail}</b></div>
        <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:#fde68a;margin-bottom:10px;cursor:pointer;">
          <input type="checkbox" id="sh-acc-confirm"> I understand: I am NOT reusing the same email across accounts.
        </label>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div style="background:rgba(12,18,30,0.65);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:8px;">
            <div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:6px;text-transform:uppercase;">Non-Google Email / Pass Switcher</div>
            <input id="sh-acc-email" class="sh-input" type="email" placeholder="Current / Target Email" style="width:100%;margin-bottom:5px;">
            <input id="sh-acc-pass" class="sh-input" type="password" placeholder="Password" style="width:100%;margin-bottom:5px;">
            <input id="sh-acc-new" class="sh-input" type="text" placeholder="New Email or New Password (for updates)" style="width:100%;margin-bottom:6px;">
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-acc-signin">Switch Account</button>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-acc-chg-email">Change Email</button>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-acc-chg-pass">Change Pass</button>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-acc-reset">Send Reset</button>
            </div>
          </div>
          <div style="background:rgba(12,18,30,0.65);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:8px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-size:11px;font-weight:800;color:#4ade80;margin-bottom:6px;text-transform:uppercase;">Link Gmail / Google Account</div>
              <div style="font-size:11px;color:#9eb5cd;line-height:1.4;margin-bottom:8px;">
                Sign in with your email & password first, then link a fresh Google account as a backup login so you can sign in either way.
              </div>
            </div>
            <button type="button" class="sh-btn" id="sh-acc-link-google" style="background:#166534;border-color:#22c55e;color:#fff;width:100%;">Link Google Account Popup</button>
          </div>
        </div>
        <div id="sh-acc-status" style="margin-top:8px;font-size:12px;font-weight:700;color:#93c5fd;"></div>
      `;
      container.appendChild(wrap);

      const confirmCb = wrap.querySelector("#sh-acc-confirm");
      const emailEl = wrap.querySelector("#sh-acc-email");
      const passEl = wrap.querySelector("#sh-acc-pass");
      const newEl = wrap.querySelector("#sh-acc-new");
      const statusEl = wrap.querySelector("#sh-acc-status");

      function setStatus(msg, color) {
        statusEl.textContent = msg;
        statusEl.style.color = color || "#93c5fd";
      }

      function guardWarning(targetEmail) {
        if (!confirmCb.checked) {
          setStatus("Check the safety warning confirmation box first.", "#f87171");
          return false;
        }
        const liveUser = window.firebase && window.firebase.auth && window.firebase.auth().currentUser;
        if (targetEmail && liveUser && liveUser.email && targetEmail.trim().toLowerCase() === liveUser.email.trim().toLowerCase()) {
          setStatus("Blocked: You entered the SAME email as your currently active account!", "#f87171");
          return false;
        }
        return true;
      }

      wrap.querySelector("#sh-acc-signin").onclick = async () => {
        const email = emailEl.value.trim(), pass = passEl.value;
        if (!email || !pass) return setStatus("Enter email and password.", "#f87171");
        if (!guardWarning(email)) return;
        const auth = window.firebase && window.firebase.auth && window.firebase.auth();
        if (!auth) return setStatus("Firebase auth not initialized on this page.", "#f87171");
        try {
          setStatus("Switching account...", "#fbbf24");
          if (auth.currentUser) await auth.signOut();
          const res = await auth.signInWithEmailAndPassword(email, pass);
          wrap.querySelector("#sh-acc-cur").textContent = (res.user && res.user.email) || email;
          setStatus("Signed in! Reload (F5) if the game lobby needs to refresh inventory.", "#4ade80");
        } catch (err) {
          setStatus("Switch failed: " + ((err && err.message) || err), "#f87171");
        }
      };

      wrap.querySelector("#sh-acc-chg-email").onclick = async () => {
        const email = emailEl.value.trim(), pass = passEl.value, next = newEl.value.trim();
        if (!email || !pass || !next) return setStatus("Fill Current Email, Password, and New Email.", "#f87171");
        if (email.toLowerCase() === next.toLowerCase()) return setStatus("Blocked: New email cannot match current email!", "#f87171");
        if (!guardWarning(next)) return;
        try {
          setStatus("Updating email via Firebase...", "#fbbf24");
          const s = await firebaseIdentityCall("signInWithPassword", { email, password: pass, returnSecureToken: true });
          await firebaseIdentityCall("update", { idToken: s.idToken, email: next, returnSecureToken: true });
          setStatus("Email updated successfully!", "#4ade80");
        } catch (err) {
          setStatus("Error: " + ((err && err.message) || err), "#f87171");
        }
      };

      wrap.querySelector("#sh-acc-chg-pass").onclick = async () => {
        const email = emailEl.value.trim(), pass = passEl.value, next = newEl.value;
        if (!email || !pass || !next) return setStatus("Fill Email, Current Password, and New Password.", "#f87171");
        if (!guardWarning()) return;
        try {
          setStatus("Updating password...", "#fbbf24");
          const s = await firebaseIdentityCall("signInWithPassword", { email, password: pass, returnSecureToken: true });
          await firebaseIdentityCall("update", { idToken: s.idToken, password: next, returnSecureToken: true });
          setStatus("Password updated successfully!", "#4ade80");
        } catch (err) {
          setStatus("Error: " + ((err && err.message) || err), "#f87171");
        }
      };

      wrap.querySelector("#sh-acc-reset").onclick = async () => {
        const email = emailEl.value.trim();
        if (!email) return setStatus("Enter the account email first.", "#f87171");
        try {
          setStatus("Sending password reset link...", "#fbbf24");
          await firebaseIdentityCall("sendOobCode", { requestType: "PASSWORD_RESET", email });
          setStatus("Reset email sent! Check your inbox.", "#4ade80");
        } catch (err) {
          setStatus("Error: " + ((err && err.message) || err), "#f87171");
        }
      };

      wrap.querySelector("#sh-acc-link-google").onclick = async () => {
        if (!guardWarning()) return;
        const fb = window.firebase;
        const user = fb && fb.auth && fb.auth().currentUser;
        if (!user) return setStatus("You must be signed in first with your email and password.", "#f87171");
        try {
          setStatus("Opening Google link popup...", "#38bdf8");
          const provider = new fb.auth.GoogleAuthProvider();
          await user.linkWithPopup(provider);
          setStatus("Google account linked! You can now sign in with Google OR email/password.", "#4ade80");
        } catch (err) {
          if (err && err.code === "auth/credential-already-in-use") {
            setStatus("Blocked: That Google account is ALREADY linked to another Shell Shockers account!", "#f87171");
          } else {
            setStatus("Failed to link Google: " + ((err && err.message) || err), "#f87171");
          }
        }
      };
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Shell Helper Population Stats & Mirror Switcher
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
          if (window.ipc && typeof window.ipc.postMessage === "function") {
            window.ipc.postMessage(JSON.stringify({ cmd: "navigate", url }));
          } else {
            location.href = url;
          }
        };
      });
    }
  });
})();

// ===== 09b-mods-themes.js =====
// 09b-mods-themes.js — Solas Theme Engine, Minimalist Presets & Multi-Format Theme Uploader

window.SolasThemes = (function () {
  const STATE_KEY = "solas-theme-state-v1";
  const CSS_KEY = "solas-uploaded-themes-v1";
  const WP_KEY = "solas-theme-wallpaper-v1";

  const PRESETS = {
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
    }
  };

  function defaultState() {
    return {
      preset: "obsidian",
      customVars: {},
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
    const base = (PRESETS[state.preset] || PRESETS.obsidian).vars;
    return Object.assign({}, base, state.customVars || {});
  }

  function applyThemeVars() {
    const root = document.documentElement;
    if (!root || !root.style) return;
    const v = effectiveVars();
    const map = {
      "--solas-bg": v.bg,
      "--solas-sidebar": v.sidebar,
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
      "--solas-blur": v.blur
    };
    Object.keys(map).forEach((prop) => {
      if (typeof root.style.setProperty === "function") root.style.setProperty(prop, map[prop]);
    });
    syncWallpaperDom();
    document.dispatchEvent(new Event("solas:theme-changed"));
  }

  function syncWallpaperDom() {
    const wpEl = document.getElementById("solas-shell-wallpaper");
    if (wpEl) {
      if (wallpaperDataUrl) {
        wpEl.style.backgroundImage = `url("${wallpaperDataUrl}")`;
        wpEl.style.opacity = String(Math.max(0, Math.min(1, Number(state.wallpaperOpacity) ?? 0.35)));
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
      homeStyle.textContent = `
        #home_screen, #equip_screen, .main-menu-bg {
          background-image: linear-gradient(rgba(8,10,16,0.48), rgba(8,10,16,0.58)), url("${wallpaperDataUrl}") !important;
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
    saveState();
    applyThemeVars();
    return true;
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
      wallpaperOpacity: state.wallpaperOpacity,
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
    if (opts && typeof opts.opacity === "number") state.wallpaperOpacity = opts.opacity;
    if (opts && typeof opts.homeWallpaper === "boolean") state.homeWallpaper = opts.homeWallpaper;
    saveState();
    syncWallpaperDom();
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

  return {
    PRESETS,
    applyPreset,
    setCustomVar,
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
      wallpaperOpacity: state.wallpaperOpacity,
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
    if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "open_spotify_window", url: safeUrl }));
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
    if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "spotify_media_key", action }));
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

// ===== 10-gui-right-shift.js =====
// 10-gui-right-shift.js — Performance Section, Solas Minimalist Right-Shift GUI & Theme Uploader Studio

(function () {
  const R = window.ShellHelperRegistry;
  const GM = window.ShellHelperGM;
  const T = window.SolasThemes;

  // ---------------------------------------------------------------------------
  // 1. Performance & Client Section Mods
  // ---------------------------------------------------------------------------
  function syncNativeUncap(on) {
    if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "set_uncap_fps", enabled: !!on }));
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
    description: "Off by default (FPS automatically caps to your monitor's refresh rate, e.g. 60Hz = 60 FPS, 144Hz = 144 FPS, 240Hz = 240 FPS). Turn on to uncap beyond monitor Hz.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "defaultFpsCap", label: "Capped Limit When Off (0 = Auto Monitor Hz)", type: "range", min: 0, max: 360, step: 15, def: 0 },
      { key: "targetFps", label: "Uncapped Target FPS (0 = Unlimited)", type: "range", min: 0, max: 500, step: 10, def: 0 },
      { key: "menuFps", label: "Menu FPS Cap (0 = Same)", type: "range", min: 0, max: 240, step: 15, def: 0 }
    ],
    onEnable(vals) {
      window.__shPerfState.uncapFps = true;
      window.__shPerfState.defaultFpsCap = Math.max(0, Math.min(360, Number(vals && vals.defaultFpsCap) || 0));
      window.__shPerfState.targetFps = Number(vals && vals.targetFps) || 0;
      window.__shPerfState.menuFps = Number(vals && vals.menuFps) || 0;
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
      window.__shPerfState[k] = Number(v) || 0;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    renderCustomPanel(container, mod) {
      const info = document.createElement("div");
      info.className = "sh-subpanel";
      const hz = window.__shEffectiveMonitorHz ? window.__shEffectiveMonitorHz() : 0;
      const man = Math.max(0, Math.min(360, Number(mod.values && mod.values.defaultFpsCap) || 0));
      const modeText = mod.enabled
        ? (window.__shPerfState.targetFps > 0 ? `Uncapped (Target ${window.__shPerfState.targetFps} FPS)` : "Uncapped (Unlimited)")
        : (man >= 30 ? `Capped (${man} FPS manual override)` : `Auto Monitor Refresh Rate (${hz >= 30 ? hz + " Hz / " + hz + " FPS" : "Hardware VSync"})`);
      info.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;color:var(--solas-muted);"><span>Detected Display Refresh</span><strong style="font-family:'JetBrains Mono',monospace;color:var(--solas-accent);">${hz >= 30 ? hz + " Hz" : "Measuring VSync..."}</strong></div><div style="margin-top:4px;font-size:11px;color:var(--solas-muted);">Active Cap: <span style="color:var(--solas-text);">${modeText}</span></div>`;
      container.appendChild(info);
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
    if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      try { window.ipc.postMessage(JSON.stringify({ cmd: "set_ram_limit", ram_limit_mb: clamped })); } catch (_) {}
    }
    const pm = typeof performance !== "undefined" && performance.memory;
    const heapOver = !!(pm && pm.usedJSHeapSize > clamped * 1024 * 1024 * 0.85);
    if (forceTrim || heapOver) {
      if (window.__shClearThumbCaches) window.__shClearThumbCaches();
      if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
        try { window.ipc.postMessage(JSON.stringify({ cmd: "trim_ram" })); } catch (_) {}
      }
    }
    const label = typeof document !== "undefined" ? document.getElementById("sh-ram-cap-lbl") : null;
    if (label) label.textContent = `${formatRamMb(clamped)} / ${formatRamMb(MAX_SYS_RAM_MB)} Max`;
    return clamped;
  }

  function startRamWatchdog() {
    if (ramWatchdogId) return;
    ramWatchdogId = setInterval(() => {
      const m = R.getMod("ram-optimizer");
      if (!m || !m.enabled) return;
      applyRamLimit(window.__shPerfState.maxRamMb || DEFAULT_RAM_MB, false);
    }, 10000);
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
        if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
          try { window.ipc.postMessage(JSON.stringify({ cmd: "trim_ram" })); } catch (_) {}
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
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(() => {});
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
          btn.onclick = () => {
            if (window.ipc && typeof window.ipc.postMessage === "function") {
              window.ipc.postMessage(JSON.stringify({ cmd: btn.dataset.cmd }));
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
      best = {
        version: ver,
        tag: rel.tag_name,
        htmlUrl: String(rel.html_url || "https://github.com/RibosOn/Solas-Shellshockers-Client/releases"),
        downloadUrl: match ? match.browser_download_url : "",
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

  function triggerNativeUpdate(url, version) {
    const cleanUrl = String(url || "").trim();
    if (!cleanUrl.startsWith(DOWNLOAD_PREFIX) || !cleanUrl.endsWith(".zip")) {
      updState.statusText = "Blocked invalid update URL.";
      updState.statusErr = true;
      syncUpdaterUi();
      return false;
    }
    if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      try {
        updState.statusText = `Downloading v${version || "latest"} and restarting...`;
        updState.statusErr = false;
        syncUpdaterUi();
        window.ipc.postMessage(JSON.stringify({ cmd: "install_update", url: cleanUrl, version: String(version || "") }));
        return true;
      } catch (_) {}
    }
    const fallbackUrl = (updState.latest && updState.latest.htmlUrl) || "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/latest";
    if (typeof window.open === "function") window.open(fallbackUrl, "_blank", "noopener");
    return false;
  }

  async function checkForUpdates(manual) {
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
  R.registerMod({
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
        if (latest && latest.downloadUrl) triggerNativeUpdate(latest.downloadUrl, latest.version);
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
          if (window.ipc && typeof window.ipc.postMessage === "function") {
            window.ipc.postMessage(JSON.stringify({ cmd: "fit_screen" }));
          }
        };
        row.appendChild(fitBtn);
      }
      box.appendChild(row);
      container.appendChild(box);
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Monochrome 1.5px Stroke SVG Icon Dictionary (Zero Emojis)
  // ---------------------------------------------------------------------------
  const svgIcon = (inner, size = 14) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

  const SOLAS_ICONS = {
    logo: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    combat: svgIcon('<circle cx="12" cy="12" r="7"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>'),
    world: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><ellipse cx="12" cy="12" rx="4" ry="9"/>'),
    hud_stats: svgIcon('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
    automation: svgIcon('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    fun: svgIcon('<path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z"/>'),
    shell_helper: svgIcon('<path d="M12 3c-4 0-7 5.5-7 10a7 7 0 0 0 14 0c0-4.5-3-10-7-10z"/>'),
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
    feedback: svgIcon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 12)
  };

  // ---------------------------------------------------------------------------
  // 3. Sleek Solas Client Right-Shift GUI Overlay
  // ---------------------------------------------------------------------------
  let guiOpen = false;
  let activeSection = "combat";
  let searchQuery = "";
  const expandedCards = new Set();
  const editingCssIds = new Set();
  let rootEl = null;
  let pillEl = null;
  let styleEl = null;

  const CSS = `
    #sh-client-root {
      position: fixed; inset: 0; z-index: 2147483640;
      display: none; align-items: center; justify-content: center;
      background: rgba(4, 4, 7, 0.56);
      backdrop-filter: blur(6px);
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      font-size: 13px !important; line-height: 1.35 !important; letter-spacing: normal !important;
      text-transform: none !important; text-align: left !important;
      color: var(--solas-text, #ededf0);
      -webkit-font-smoothing: antialiased;
    }
    #sh-client-root *, #sh-client-root :is(div, span, p, h1, h2, h3, button, input, select, textarea, label, aside, section, code) {
      box-sizing: border-box !important;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      letter-spacing: normal;
      text-shadow: none !important;
      text-transform: none;
    }
    #sh-client-root :is(.sh-badge, .sh-status-dot, .sh-group-lbl, .sh-tab-cnt, .sh-bind, code, #sh-res-readout, #sh-fps-diag-out) {
      font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace !important;
    }
    #sh-client-shell {
      position: relative;
      width: min(1060px, 94vw);
      height: min(700px, 90vh);
      max-width: 96vw;
      max-height: 94vh;
      border-radius: var(--solas-radius, 10px);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      background: var(--solas-bg, #0b0b0d);
      backdrop-filter: blur(var(--solas-blur, 18px));
      box-shadow: 0 32px 90px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.05);
      display: flex; flex-direction: column; overflow: hidden;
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
    .sh-topbar, .sh-main { position: relative; z-index: 1; }
    .sh-topbar {
      height: 48px; flex: none;
      display: flex; align-items: center; gap: 10px;
      padding: 0 14px;
      background: rgba(255, 255, 255, 0.015);
      border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-brand {
      display: flex; align-items: center; gap: 8px;
      color: var(--solas-text, #ededf0);
      font-size: 12.5px !important; font-weight: 600 !important; line-height: 1.2 !important;
      letter-spacing: 0.16em !important; text-transform: uppercase !important;
      white-space: nowrap !important;
    }
    .sh-brand svg { color: var(--solas-accent, #ededf0); }
    .sh-badge {
      font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace;
      font-size: 10px; font-weight: 500; letter-spacing: 0.02em;
      padding: 2px 6px; border-radius: 5px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      color: var(--solas-muted, #9a9aa6);
      text-transform: none;
    }
    .sh-status-dot {
      display: inline-flex; align-items: center; gap: 5px;
      font-family: "JetBrains Mono", Consolas, monospace;
      font-size: 10px; color: var(--solas-muted, #9a9aa6);
    }
    .sh-status-dot::before {
      content: ""; width: 6px; height: 6px; border-radius: 50%;
      background: var(--solas-accent, #ededf0);
    }
    .sh-search-wrap {
      position: relative; flex: 1; max-width: 260px; margin-left: auto;
      display: flex; align-items: center;
    }
    .sh-search-wrap svg {
      position: absolute; left: 9px; color: var(--solas-dim, #5e5e69); pointer-events: none;
    }
    .sh-search {
      width: 100%; height: 28px;
      background: rgba(0, 0, 0, 0.28);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      border-radius: 6px; padding: 0 10px 0 28px;
      color: var(--solas-text, #ededf0); font-size: 12px; outline: none;
      transition: border-color 0.14s ease;
    }
    .sh-search::placeholder { color: var(--solas-dim, #5e5e69); }
    .sh-search:focus { border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.2)); }
    .sh-main { flex: 1; display: flex; min-height: 0; }
    .sh-sidebar {
      width: 192px; flex: none; padding: 10px 8px;
      border-right: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      background: var(--solas-sidebar, #0e0e11);
      display: flex; flex-direction: column; gap: 2px; overflow-y: auto;
    }
    .sh-group-lbl {
      padding: 8px 10px 4px !important; margin: 0 !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 9.5px !important; font-weight: 600 !important; line-height: 1.2 !important;
      letter-spacing: 0.09em !important;
      color: var(--solas-dim, #5e5e69); text-transform: uppercase !important;
    }
    .sh-group-lbl:first-child { padding-top: 2px !important; }
    .sh-tab {
      position: relative; display: flex !important; align-items: center !important; gap: 9px !important;
      height: 32px !important; min-height: 32px !important; padding: 0 10px !important; margin: 0 !important;
      border-radius: 6px !important; border: 1px solid transparent !important;
      background: transparent; color: var(--solas-muted, #9a9aa6);
      font-size: 12.5px !important; font-weight: 500 !important; line-height: 1.2 !important;
      cursor: pointer; text-align: left !important; white-space: nowrap !important;
      width: 100% !important; min-width: 0 !important; box-shadow: none !important;
      transition: background 0.12s ease, color 0.12s ease;
    }
    .sh-tab > span {
      font-size: 12.5px !important; line-height: 1.2 !important;
      white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important;
    }
    .sh-tab:hover { background: rgba(255, 255, 255, 0.035); color: var(--solas-text, #ededf0); }
    .sh-tab.active {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.08));
      color: var(--solas-text, #ededf0); font-weight: 600 !important;
    }
    .sh-tab.active::before {
      content: ""; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2px;
      border-radius: 2px; background: var(--solas-accent, #ededf0);
    }
    .sh-tab.active svg { color: var(--solas-accent, #ededf0); }
    .sh-tab-cnt {
      margin-left: auto !important; flex: none !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10px !important; line-height: 1 !important; color: var(--solas-dim, #5e5e69);
    }
    .sh-tab.active .sh-tab-cnt { color: var(--solas-muted, #9a9aa6); }
    .sh-content {
      flex: 1; padding: 16px 18px; overflow-y: auto;
      display: flex; flex-direction: column; gap: 12px;
    }
    .sh-sec-head {
      display: flex; align-items: baseline; justify-content: space-between;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-sec-head h2 { margin: 0 !important; padding: 0 !important; font-size: 15px !important; font-weight: 600 !important; line-height: 1.25 !important; letter-spacing: -0.01em !important; color: var(--solas-text, #ededf0); text-transform: none !important; }
    .sh-sec-head span { font-size: 11.5px !important; line-height: 1.3 !important; color: var(--solas-muted, #9a9aa6); }
    .sh-grid {
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px; align-content: start;
    }
    .sh-card {
      border-radius: calc(var(--solas-radius, 10px) - 2px);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      background: var(--solas-surface, #141418);
      padding: 11px 12px;
      transition: border-color 0.14s ease, background 0.14s ease;
    }
    .sh-card:hover { background: var(--solas-surface-hover, #1a1a20); }
    .sh-card.on {
      background: var(--solas-surface-on, #18181d);
      border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.16));
    }
    .sh-card.span-2 { grid-column: 1 / -1; }
    .sh-card-row { display: flex; align-items: center; gap: 8px; }
    .sh-card-info { flex: 1; min-width: 0; }
    .sh-card-title { font-size: 13px !important; font-weight: 600 !important; line-height: 1.3 !important; color: var(--solas-text, #ededf0); letter-spacing: -0.01em !important; }
    .sh-card-desc { font-size: 11px !important; line-height: 1.38 !important; color: var(--solas-muted, #9a9aa6); margin-top: 2px !important; }
    .sh-bind {
      height: 22px; min-width: 34px; padding: 0 7px; border-radius: 5px;
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      background: rgba(255, 255, 255, 0.025);
      color: var(--solas-muted, #9a9aa6);
      font-family: "JetBrains Mono", Consolas, monospace;
      font-size: 10px; font-weight: 500; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
      transition: border-color 0.12s, color 0.12s;
    }
    .sh-bind:hover { border-color: var(--solas-border-hi); color: var(--solas-text); }
    .sh-bind.recording { border-color: var(--solas-accent); color: var(--solas-accent); }
    .sh-gear {
      width: 24px; height: 24px; border-radius: 5px;
      border: 1px solid transparent; background: transparent;
      color: var(--solas-muted, #9a9aa6); cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
    }
    .sh-gear:hover { background: rgba(255, 255, 255, 0.06); color: var(--solas-text, #ededf0); border-color: var(--solas-border); }
    .sh-switch { position: relative; width: 32px; height: 18px; flex: none; }
    .sh-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
    .sh-slider {
      position: absolute; inset: 0; border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      cursor: pointer; transition: background 0.16s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.16s;
    }
    .sh-slider::before {
      content: ""; position: absolute; width: 12px; height: 12px; left: 2px; top: 2px;
      border-radius: 50%; background: var(--solas-muted, #9a9aa6);
      transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), background 0.16s;
    }
    .sh-switch input:checked + .sh-slider {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
    }
    .sh-switch input:checked + .sh-slider::before {
      transform: translateX(14px);
      background: var(--solas-accent-ink, #09090b);
    }
    .sh-drawer {
      margin-top: 10px; padding-top: 10px;
      border-top: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      display: flex; flex-direction: column; gap: 8px;
    }
    .sh-setting-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 12px; color: var(--solas-muted, #9a9aa6); }
    .sh-input {
      background: rgba(0, 0, 0, 0.32);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      border-radius: 6px; padding: 5px 8px;
      color: var(--solas-text, #ededf0); font-size: 12px; outline: none;
    }
    .sh-input:focus { border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.25)); }
    .sh-btn {
      height: 28px; padding: 0 11px; border-radius: 6px;
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      background: rgba(255, 255, 255, 0.04);
      color: var(--solas-text, #ededf0);
      font-size: 11.5px; font-weight: 500; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      transition: background 0.12s, border-color 0.12s;
    }
    .sh-btn:hover { background: rgba(255, 255, 255, 0.09); border-color: var(--solas-border-hi); }
    .sh-btn-sm { height: 25px; padding: 0 9px; font-size: 11px; }
    .sh-btn-xs { height: 22px; padding: 0 7px; font-size: 10.5px; }
    .sh-btn-gold {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
      color: var(--solas-accent-ink, #09090b);
      font-weight: 600;
    }
    .sh-btn-gold:hover { filter: brightness(0.92); background: var(--solas-accent, #ededf0); }
    .sh-subpanel {
      background: rgba(0, 0, 0, 0.24);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      border-radius: 7px; padding: 10px;
    }
    .solas-preset-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .solas-preset-btn {
      display: flex; align-items: center; gap: 9px; padding: 9px 10px;
      border-radius: 7px; border: 1px solid var(--solas-border);
      background: var(--solas-surface); color: var(--solas-text);
      font-size: 12px; font-weight: 500; cursor: pointer; text-align: left;
    }
    .solas-preset-btn:hover { background: var(--solas-surface-hover); }
    .solas-preset-btn.active { border-color: var(--solas-accent); background: var(--solas-accent-soft); }
    .solas-swatch { width: 18px; height: 18px; border-radius: 5px; border: 1px solid rgba(255,255,255,0.2); flex: none; }
    .solas-dropzone {
      border: 1px dashed var(--solas-border-hi, rgba(255,255,255,0.2));
      border-radius: 8px; padding: 16px; text-align: center; cursor: pointer;
      background: rgba(255,255,255,0.015); color: var(--solas-muted);
      font-size: 12px; display: flex; flex-direction: column; align-items: center; gap: 6px;
      transition: border-color 0.14s, background 0.14s;
    }
    .solas-dropzone:hover, .solas-dropzone.drag {
      border-color: var(--solas-accent); background: var(--solas-accent-soft); color: var(--solas-text);
    }
    #sh-corner-dock {
      position: fixed; bottom: 12px; right: 12px; z-index: 2147483000;
      display: flex; align-items: center; gap: 6px;
    }
    #sh-feedback-btn, #sh-hint-pill {
      height: 26px !important; padding: 0 10px !important; border-radius: 999px !important;
      background: var(--solas-bg, rgba(11, 11, 13, 0.88)) !important;
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.14)) !important;
      color: var(--solas-muted, #9a9aa6) !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10.5px !important; font-weight: 500 !important; letter-spacing: 0.05em !important;
      line-height: 1 !important; text-transform: uppercase !important;
      display: inline-flex !important; align-items: center !important; gap: 6px !important;
      cursor: pointer; backdrop-filter: blur(10px);
      transition: color 0.12s, border-color 0.12s;
    }
    #sh-feedback-btn:hover, #sh-hint-pill:hover {
      color: var(--solas-text, #ededf0) !important;
      border-color: var(--solas-accent, #ededf0) !important;
    }
    #sh-hint-pill b { color: var(--solas-accent, #ededf0); font-weight: 600 !important; }
    #sh-feedback-modal {
      position: fixed; inset: 0; z-index: 2147483645;
      display: none; align-items: center; justify-content: center; padding: 16px;
      background: rgba(4, 4, 7, 0.62); backdrop-filter: blur(6px);
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
    }
    #sh-feedback-modal *, #sh-feedback-modal :is(div, span, h3, label, input, select, textarea, button) {
      box-sizing: border-box !important;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      letter-spacing: normal; text-shadow: none !important; text-transform: none;
    }
    .sh-fb-panel {
      width: min(440px, 94vw);
      background: var(--solas-bg, #0b0b0d);
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.16));
      border-radius: var(--solas-radius, 10px);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.72);
      color: var(--solas-text, #ededf0);
      padding: 16px; display: flex; flex-direction: column; gap: 10px;
    }
    .sh-fb-head {
      display: flex; align-items: center; justify-content: space-between;
      padding-bottom: 8px; border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-fb-head h3 { margin: 0 !important; font-size: 14px !important; font-weight: 600 !important; color: var(--solas-text, #ededf0); }
    .sh-fb-lbl { font-size: 11.5px !important; font-weight: 500 !important; color: var(--solas-muted, #9a9aa6); margin-bottom: 4px; display: block; }
    .sh-fb-status { font-size: 11.5px !important; min-height: 16px; color: var(--solas-muted, #9a9aa6); }
    .sh-fb-status.err { color: #f87171 !important; }
    .sh-fb-status.ok { color: #4ade80 !important; }
    .sh-content::-webkit-scrollbar, .sh-sidebar::-webkit-scrollbar { width: 5px; }
    .sh-content::-webkit-scrollbar-thumb, .sh-sidebar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 999px; }
    .solas-color-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-bottom: 10px; }
    .solas-slider-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }

    #sh-client-shell.sh-wide .sh-sidebar { width: 208px; }
    #sh-client-shell.sh-wide .sh-content { padding: 18px 22px; }
    #sh-client-shell.sh-ultrawide .sh-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }

    #sh-client-shell.sh-compact .sh-grid { grid-template-columns: 1fr; }
    #sh-client-shell.sh-compact .sh-sidebar { width: 152px; padding: 8px 6px; }
    #sh-client-shell.sh-compact .solas-preset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    #sh-client-shell.sh-compact .sh-search-wrap { max-width: 190px; }

    #sh-client-shell.sh-mini .sh-topbar { height: 42px; padding: 0 10px; gap: 6px; }
    #sh-client-shell.sh-mini .sh-status-dot,
    #sh-client-shell.sh-mini .sh-sec-head span { display: none; }
    #sh-client-shell.sh-mini .sh-sidebar { width: 122px; }
    #sh-client-shell.sh-mini .sh-tab { font-size: 11.5px; padding: 0 7px; gap: 6px; }
    #sh-client-shell.sh-mini .sh-tab-cnt { display: none; }
    #sh-client-shell.sh-mini .sh-content { padding: 10px 12px; }
    #sh-client-shell.sh-mini .solas-preset-grid { grid-template-columns: 1fr; }

    #sh-client-shell.sh-short .sh-topbar { height: 40px; }
    #sh-client-shell.sh-short .sh-tab { height: 27px; }
    #sh-client-shell.sh-short .sh-content { padding: 10px 14px; gap: 8px; }

    @media (max-width: 860px) {
      #sh-client-shell .sh-grid { grid-template-columns: 1fr; }
      #sh-client-shell .sh-sidebar { width: 152px; padding: 8px 6px; }
      #sh-client-shell .solas-preset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      #sh-client-shell .sh-search-wrap { max-width: 190px; }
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
      #sh-client-shell .sh-topbar { height: 40px; }
      #sh-client-shell .sh-tab { height: 27px; }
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

  function renderModCard(mod) {
    const card = document.createElement("div");
    const hasDrawer = (Array.isArray(mod.settings) && mod.settings.length > 0) || typeof mod.renderCustomPanel === "function";
    const autoExpand = (mod.section === "shell_helper" && !searchQuery) || (mod.section === "spotify" && !searchQuery && mod.id === "spotify-player") || (mod.section === "fun" && mod.id === "troll-redeemer");
    const isExpanded = expandedCards.has(mod.id) || autoExpand;
    const spanFull = isExpanded || mod.section === "shell_helper" || mod.section === "spotify" || mod.id === "troll-redeemer";

    card.className = "sh-card" + (mod.enabled ? " on" : "") + (spanFull ? " span-2" : "");
    card.setAttribute("data-mod-id", mod.id);

    const row = document.createElement("div");
    row.className = "sh-card-row";

    const info = document.createElement("div");
    info.className = "sh-card-info";
    info.innerHTML = `<div class="sh-card-title">${mod.name}</div><div class="sh-card-desc">${mod.description}</div>`;
    row.appendChild(info);

    const bindBtn = document.createElement("button");
    bindBtn.type = "button";
    bindBtn.className = "sh-bind";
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
    row.appendChild(bindBtn);

    if (hasDrawer) {
      const gear = document.createElement("button");
      gear.type = "button";
      gear.className = "sh-gear";
      gear.innerHTML = SOLAS_ICONS.sliders;
      gear.title = "Configure settings";
      gear.onclick = () => {
        if (expandedCards.has(mod.id)) expandedCards.delete(mod.id);
        else expandedCards.add(mod.id);
        renderContent();
      };
      row.appendChild(gear);
    }

    if (mod.kind === "action") {
      const actBtn = document.createElement("button");
      actBtn.type = "button";
      actBtn.className = "sh-btn sh-btn-xs sh-btn-gold";
      actBtn.textContent = "Run";
      actBtn.onclick = () => R.setEnabled(mod.id, true);
      row.appendChild(actBtn);
    } else {
      const sw = document.createElement("label");
      sw.className = "sh-switch";
      sw.innerHTML = `<input type="checkbox" ${mod.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
      sw.querySelector("input").onchange = (e) => R.setEnabled(mod.id, e.target.checked, true);
      row.appendChild(sw);
    }

    card.appendChild(row);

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
          rng.style.cssText = "cursor:pointer;touch-action:none;";
          rng.min = s.min; rng.max = s.max; rng.step = s.step; rng.value = val;
          const lbl = document.createElement("span");
          lbl.style.cssText = "min-width:38px;text-align:right;font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--solas-accent);";
          lbl.textContent = String(val);
          rng.oninput = () => { lbl.textContent = rng.value; R.setValue(mod.id, s.key, Number(rng.value)); };
          rng.onchange = rng.oninput;
          box.append(rng, lbl);
          sr.appendChild(box);
        } else if (s.type === "color") {
          const inp = document.createElement("input");
          inp.type = "color";
          inp.value = val;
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
        try { mod.renderCustomPanel(drawer, mod); } catch (e) { window.__shErr("gui.panel." + mod.id, e); }
      }
      card.appendChild(drawer);
    }

    return card;
  }

  function renderThemesSection(container) {
    if (!T) return;
    const st = T.getState();

    // 1. Minimalist Presets
    const presetCard = document.createElement("div");
    presetCard.className = "sh-card span-2";
    presetCard.innerHTML = `
      <div class="sh-card-title" style="margin-bottom:8px;">Client Presets</div>
      <div class="solas-preset-grid">
        ${Object.entries(T.PRESETS).map(([id, p]) => `
          <button type="button" class="solas-preset-btn ${st.preset === id ? "active" : ""}" data-preset="${id}">
            <span class="solas-swatch" style="background:linear-gradient(135deg, ${p.vars.bg} 50%, ${p.vars.accent} 50%);"></span>
            <span>${p.name}</span>
          </button>
        `).join("")}
      </div>
    `;
    presetCard.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.onclick = () => {
        T.applyPreset(btn.dataset.preset);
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
        <div style="display:flex;gap:6px;margin-bottom:6px;">
          <input id="solas-raw-name" class="sh-input" placeholder="Custom CSS Theme Name" style="width:200px;">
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
        if (window.__shToast) window.__shToast(`Loaded theme from URL`, { type: "ok" });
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
      renderContent();
    };

    // 3. Live Customizer, Wallpaper Controls & Export
    const customCard = document.createElement("div");
    customCard.className = "sh-card span-2";
    const blurNum = parseInt(st.vars.blur, 10) || 18;
    const radNum = parseInt(st.vars.radius, 10) || 10;
    const wpPct = Math.round((Number(st.wallpaperOpacity) ?? 0.35) * 100);
    customCard.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <div class="sh-card-title">Live Customizer & Wallpaper</div>
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="solas-export-theme">${SOLAS_ICONS.download} Export .solas.json</button>
      </div>
      <div class="solas-color-grid">
        <label class="sh-setting-row"><span>Accent</span><input type="color" data-cvar="accent" value="${/^#/.test(st.vars.accent) ? st.vars.accent : "#ededf0"}"></label>
        <label class="sh-setting-row"><span>Background</span><input type="color" data-cvar="bg" value="${/^#/.test(st.vars.bg) ? st.vars.bg : "#0b0b0d"}"></label>
        <label class="sh-setting-row"><span>Surface</span><input type="color" data-cvar="surface" value="${/^#/.test(st.vars.surface) ? st.vars.surface : "#141418"}"></label>
        <label class="sh-setting-row"><span>Text</span><input type="color" data-cvar="text" value="${/^#/.test(st.vars.text) ? st.vars.text : "#ededf0"}"></label>
      </div>
      <div class="solas-slider-grid">
        <div class="sh-setting-row"><span>Corner Radius (${radNum}px)</span><input id="solas-rad-rng" type="range" min="4" max="16" value="${radNum}"></div>
        <div class="sh-setting-row"><span>Glass Blur (${blurNum}px)</span><input id="solas-blur-rng" type="range" min="0" max="32" value="${blurNum}"></div>
        <div class="sh-setting-row"><span>Wallpaper Opacity (${wpPct}%)</span><input id="solas-wpop-rng" type="range" min="5" max="90" value="${wpPct}"></div>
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
    customCard.querySelector("#solas-rad-rng").oninput = function () { T.setCustomVar("radius", this.value + "px"); };
    customCard.querySelector("#solas-blur-rng").oninput = function () { T.setCustomVar("blur", this.value + "px"); };
    customCard.querySelector("#solas-wpop-rng").oninput = function () { T.setWallpaperOpts({ opacity: Number(this.value) / 100 }); };
    customCard.querySelector("#solas-wp-home").onchange = function () { T.setWallpaperOpts({ homeWallpaper: this.checked }); };
    const clrBtn = customCard.querySelector("#solas-wp-clear");
    if (clrBtn) clrBtn.onclick = () => { T.setWallpaper(""); renderContent(); };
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
            <div class="sh-card-title">${item.name} <span class="sh-badge" style="margin-left:4px;">CSS</span></div>
            <div class="sh-card-desc">${item.css.length} chars</div>
          </div>
        `;
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "sh-gear";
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
        delBtn.onclick = () => { T.removeCssTheme(item.id); renderContent(); };

        const sw = document.createElement("label");
        sw.className = "sh-switch";
        sw.innerHTML = `<input type="checkbox" ${item.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
        sw.querySelector("input").onchange = (e) => { T.toggleCssTheme(item.id, e.target.checked); renderContent(); };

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
    const installer = document.createElement("div");
    installer.className = "sh-card span-2 on";
    installer.innerHTML = `
      <div class="sh-card-title" style="margin-bottom:4px;">Tampermonkey Core Runtime (GM_* Engine)</div>
      <div class="sh-card-desc" style="margin-bottom:8px;">Paste any <code>==UserScript==</code> below or drop <code>.user.js</code> files in <code>userscripts/</code>. Supports <code>GM_getValue</code>, <code>GM_setValue</code>, <code>GM_addStyle</code>, <code>GM_xmlhttpRequest</code>, <code>GM_registerMenuCommand</code>, and keybinds.</div>
      <textarea id="sh-gm-code" class="sh-input" rows="5" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;margin-bottom:8px;" placeholder="// ==UserScript==&#10;// @name Custom Script&#10;// @match *://*.shellshock.io/*&#10;// ==/UserScript=="></textarea>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="sh-btn sh-btn-gold" id="sh-gm-install">Install & Run Script</button>
        <button type="button" class="sh-btn" id="sh-gm-sample">Load Sample Script</button>
      </div>
    `;
    container.appendChild(installer);

    installer.querySelector("#sh-gm-sample").onclick = () => {
      installer.querySelector("#sh-gm-code").value =
        `// ==UserScript==\n// @name         Solas Demo Script\n// @version      1.0\n// @description  Verifies GM_addStyle, GM_setValue, and GM_registerMenuCommand.\n// @match        *://*.shellshock.io/*\n// ==/UserScript==\nconst n = (GM_getValue("runs", 0) || 0) + 1;\nGM_setValue("runs", n);\nGM_addStyle("#sh-demo-badge{position:fixed;bottom:14px;left:14px;z-index:99999;background:#0b0b0d;color:#ededf0;padding:5px 10px;border-radius:6px;font:500 11px monospace;border:1px solid rgba(255,255,255,0.16);}");\nGM_registerMenuCommand("Ping Demo Script", () => GM_notification("Demo ran " + n + " time(s)"));`;
    };
    installer.querySelector("#sh-gm-install").onclick = () => {
      const code = installer.querySelector("#sh-gm-code").value;
      if (!code.trim()) return;
      const entry = GM.install(code, { saveToDisk: !!window.__SH_NATIVE_CLIENT__ });
      installer.querySelector("#sh-gm-code").value = "";
      if (window.__shToast) window.__shToast(`Installed userscript: ${entry.meta.name}`, { type: "ok" });
      renderContent();
    };

    const scripts = GM.list();
    if (!scripts.length) {
      const empty = document.createElement("div");
      empty.className = "sh-card span-2";
      empty.innerHTML = `<div class="sh-card-desc">No custom userscripts installed yet.</div>`;
      container.appendChild(empty);
      return;
    }

    scripts.forEach((s) => {
      const card = document.createElement("div");
      card.className = "sh-card span-2" + (s.enabled ? " on" : "");
      const row = document.createElement("div");
      row.className = "sh-card-row";
      row.innerHTML = `
        <div class="sh-card-info">
          <div class="sh-card-title">${s.meta.name} <span class="sh-badge" style="margin-left:4px;">v${s.meta.version}</span></div>
          <div class="sh-card-desc">${s.meta.description || s.filename}</div>
        </div>
      `;
      const bindBtn = document.createElement("button");
      bindBtn.type = "button";
      bindBtn.className = "sh-bind";
      bindBtn.textContent = s.bind ? R.formatKeyCode(s.bind) : "—";
      bindBtn.onclick = () => {
        bindBtn.textContent = "...";
        bindBtn.classList.add("recording");
        R.startBindCapture((code) => { GM.setBind(s.id, code); renderContent(); });
      };
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "sh-gear";
      delBtn.innerHTML = SOLAS_ICONS.trash;
      delBtn.title = "Uninstall userscript";
      delBtn.onclick = () => { GM.remove(s.id); renderContent(); };

      const sw = document.createElement("label");
      sw.className = "sh-switch";
      sw.innerHTML = `<input type="checkbox" ${s.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
      sw.querySelector("input").onchange = (e) => { GM.setEnabled(s.id, e.target.checked); renderContent(); };

      row.append(bindBtn, delBtn, sw);
      card.appendChild(row);

      const cmds = GM.getMenuCommands(s.id);
      if (cmds.length) {
        const bar = document.createElement("div");
        bar.className = "sh-drawer";
        bar.style.flexDirection = "row";
        bar.style.flexWrap = "wrap";
        cmds.forEach((c) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "sh-btn sh-btn-sm";
          b.textContent = c.caption;
          b.onclick = () => { try { c.fn(); } catch (err) { window.__shErr("gm.cmd", err); } };
          bar.appendChild(b);
        });
        card.appendChild(bar);
      }
      container.appendChild(card);
    });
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
  }

  function renderContent() {
    if (!rootEl) return;
    const ct = rootEl.querySelector(".sh-content");
    if (!ct) return;
    ct.innerHTML = "";

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const head = document.createElement("div");
      head.className = "sh-sec-head";
      head.innerHTML = `<h2>Search</h2><span>Matching "${searchQuery}"</span>`;
      ct.appendChild(head);
      const grid = document.createElement("div");
      grid.className = "sh-grid";
      R.getMods()
        .filter((m) => (`${m.name} ${m.description} ${m.section}`).toLowerCase().includes(q))
        .forEach((m) => grid.appendChild(renderModCard(m)));
      ct.appendChild(grid);
      return;
    }

    const sec = R.SECTIONS.find((s) => s.id === activeSection) || R.SECTIONS[0];
    const head = document.createElement("div");
    head.className = "sh-sec-head";
    head.innerHTML = `<h2>${sec.label}</h2><span>${sec.desc}</span>`;
    ct.appendChild(head);

    const grid = document.createElement("div");
    grid.className = "sh-grid";
    ct.appendChild(grid);

    if (sec.id === "themes") {
      renderThemesSection(grid);
      return;
    }
    if (sec.id === "userscripts") {
      renderUserscriptsSection(grid);
      return;
    }

    R.getBySection(sec.id).forEach((m) => grid.appendChild(renderModCard(m)));
  }

  function ensureGuiMounted() {
    if (!document.body) return;
    ensureGuiStyles();
    if (!rootEl || !rootEl.isConnected) {
      rootEl = document.createElement("div");
      rootEl.id = "sh-client-root";
      const nativeLabel = window.__SH_NATIVE_CLIENT__ ? "Native" : "Browser";
      rootEl.innerHTML = `
        <div id="sh-client-shell">
          <div id="solas-shell-wallpaper"></div>
          <div class="sh-topbar">
            <div class="sh-brand">${SOLAS_ICONS.logo} SOLAS <span class="sh-badge">v${window.SH_VERSION || "1.0"}</span></div>
            <span class="sh-status-dot">${nativeLabel}</span>
            <div class="sh-search-wrap">
              ${SOLAS_ICONS.search}
              <input class="sh-search" type="search" placeholder="Filter modules...">
            </div>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-top-update-btn" style="display:none;">Update</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-top-fb-btn">${SOLAS_ICONS.feedback} Feedback</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-export-btn">Export</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-import-btn">Import</button>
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
      rootEl.querySelector("#sh-close-btn").onclick = () => setGuiOpen(false);
      rootEl.querySelector("#sh-top-update-btn").onclick = () => {
        if (updState.latest && updState.latest.downloadUrl) {
          triggerNativeUpdate(updState.latest.downloadUrl, updState.latest.version);
        } else {
          activeSection = "performance";
          expandedCards.add("auto-updater");
          renderSidebar();
          renderContent();
        }
      };
      rootEl.querySelector("#sh-top-fb-btn").onclick = () => {
        setGuiOpen(false);
        openFeedbackModal();
      };
      rootEl.querySelector(".sh-search").addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderSidebar();
        renderContent();
      });
      rootEl.querySelector("#sh-export-btn").onclick = () => {
        const json = R.exportJson();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).catch(() => {});
        if (window.__shToast) window.__shToast("Solas profile copied to clipboard.", { type: "ok" });
      };
      rootEl.querySelector("#sh-import-btn").onclick = () => {
        const txt = prompt("Paste exported Solas JSON profile:");
        if (!txt) return;
        try {
          R.importJson(txt);
          renderSidebar();
          renderContent();
          if (window.__shToast) window.__shToast("Profile imported.", { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast("Invalid profile JSON: " + err.message, { type: "err" });
        }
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
      pillEl.innerHTML = `SOLAS <b>·</b> R-SHIFT`;
      pillEl.onclick = () => setGuiOpen(true);

      dockEl.append(fbBtnEl, pillEl);
      document.body.appendChild(dockEl);
    }
    applyGuiResolution();
  }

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
    // Collapse separated single-letter evasions like "n.i.g..." or "f a g"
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
    if (guiOpen) {
      applyGuiResolution();
      syncUpdaterUi();
      renderSidebar();
      renderContent();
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
  document.addEventListener("sh:mods-changed", () => { if (guiOpen) { applyGuiResolution(); renderSidebar(); renderContent(); } });
  document.addEventListener("sh:userscripts-updated", () => { if (guiOpen) { renderSidebar(); renderContent(); } });
  document.addEventListener("solas:theme-changed", () => { if (guiOpen) { renderSidebar(); } });
  document.addEventListener("pointerlockchange", syncDockVisibility);

  applyGuiResolution();
  if (document.body) ensureGuiMounted();
  else document.addEventListener("DOMContentLoaded", ensureGuiMounted, { once: true });
})();

})();