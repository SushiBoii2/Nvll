# nvll OS 0.3.47 — nvll Launcher Home and Apps

nvll OS 0.3.47 puts the full nvll Launcher into the OS, matching nvll Launcher
0.8.0 on the computer. The Launcher window is still a single window, opened
from the desktop icon, task bar and Start menu, and now has two tabs: Home and
Apps.

## What changed

* **Two tabs**: Home opens first. F2 or a click switches between Home and Apps;
  the active tab is filled purple and the focus ring stays visible on every
  selectable item. Arrow keys and Enter work in both tabs.
* **Home**: a big clock and full date from the OS clock (CMOS RTC with the
  local time zone and DST setting), a greeting that changes with the local hour
  (morning 5-11, afternoon 12-17, evening 18-21, night otherwise), and a
  "Continue where you left off" row of the last four apps opened, newest first
  and deduplicated; one click opens one. Recent apps are recorded whenever an
  app opens, from the desktop, Start menu, task bar or Launcher; the Launcher
  itself is not listed.
* **Real widgets**: four cards refresh on open, tab switch, F5 and once a
  second. Tasks shows the open count and first open items from `/tasks.txt`
  when Tasks is installed. Journal shows the latest `/journal` entry date and
  first line when Journal is installed. System shows the nvll OS version and
  the latest release (`not checked` until `update check` runs). Storage shows
  free disk space, memory in use and RAM. Missing extensions and an unchecked
  release show plain `not installed` / `not checked` lines, never made-up
  numbers. The first click on a widget selects it; a second click or Enter
  opens Tasks, Journal, About or Settings Storage.
* **Apps**: one list of all 17 apps with the shared 0.3.46 icons: 11 built-ins
  (Files, Editor, Terminal, Settings, Notes, Compress, Read, Player, Browser,
  Task Manager, About) and the six extensions (Tasks, Journal, Today, Search,
  Board, Tables) in the same tab, with no Windows-only split. The list is a
  3-column paged grid with a name search box. Enter or click opens an installed
  app. Extension rows show `installed` or `not installed`; Enter or click on a
  missing extension installs it, and the Install/Remove button or Delete
  removes it after confirmation. The footer shows the installed count (11 plus
  installed extensions) and page N/2.
* **Kept**: all 0.3.46 shared icons and layouts at 100% and 150%, purple only
  for focus, selection and cursor, single-window Launcher that opens from the
  task bar and Start menu. Version 0.3.47 everywhere.

## Tests and proof

* Host suite: 71 passed, 0 failed, including new `79_launcher` covering tabs,
  all 24 greeting hours, recent push/dedupe/cap/ignore, stepping, the 17
  entries, names, extension flags and slots, icon mapping against
  `appicons.nvl`, widget text states and `lr_newer`.
* Build: `.nvl` code lines 39,493; kernel 4,072,448 bytes compressed 809,595
  bytes; ISO 9,635,840 bytes with SHA-256
  `e282417d47a9d4ff62d8622a880ab4e780a2acbf0b6d2eaf7157ccb346464a89`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, all six
  extensions installed through the Launcher Apps tab, small `/tasks.txt`,
  `/notes/welcome.txt` and `/journal/2026-12-18.txt` fixtures injected, then
  booted with no disc in QEMU at 100% and 150%.
* 100% evidence covers Home and Apps, the F2 switch, arrow keys and Enter
  opening Notes, the Home recent row updating to Notes, About and Files, and
  one click on the recent tile opening Notes. 150% evidence covers Home and
  Apps.

## Limits left

* The latest release widget shows `not checked` until `update check` runs in
  that session.
* Clicking a recent multi-window app opens a new window of that app (existing
  multi-window behavior).
* Uninstalled extensions stay visible in the Apps list with a plain
  `not installed` label so they can be installed there.
* Loaded-state proof used small injected fixtures; extension setup ran through
  the Apps tab. The update path was not re-run on 0.3.47; the latest proven
  path is 0.3.41 to 0.3.43.
