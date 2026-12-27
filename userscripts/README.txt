Solas Client | Userscript imports

Put trusted UTF-8 .user.js files here and restart the native client.
Open Right Shift → Userscripts → Review file. Read the source, sites,
grants and external assets, then choose Install disabled or Install & enable.
Solas imports a copy. Changing or deleting the copy leaves this file alone.

You can also paste code, drop or choose a .js file in Userscripts, or try
Load example. Each file needs a complete // ==UserScript== header with
@name and a // ==/UserScript== line, followed by the script body.

Scripts run in a separate, click-through overlay. They cannot inspect the
game document or call native tools. Scripts that depend on page variables,
unsafeWindow, downloads or unrestricted network access are incompatible.

The folder scan accepts up to 64 regular .user.js files, 512 KiB each
and 4 MiB combined. The profile folder wins duplicate filenames.
See USERSCRIPTS.md in the source repository for details.
