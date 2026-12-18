# nvll OS 0.3.46 — Shared app icons

nvll OS 0.3.46 adopts the shared nvll Launcher app icons everywhere the OS
shows an app. It is an icon refresh: every app function, layout and 0.3.45
fix is kept.

## What changed

* **Shared icon set**: the live `apps/nvll-app-icons.json` (schema 1, grid 16,
  18 icons of 16 rows of 16 `#`/`.` characters) is copied into the OS at
  `os/kernel/nvll-app-icons.json`, so icons work offline. `tools/genappicons.py`
  turns it into `os/kernel/appicons.nvl` and `--check` verifies the table is
  current. One small routine `app_icon_draw(kind, x, y, rgb, scale)` draws the
  16x16 bitmaps as ink (`#EDEDEF`) or muted (`#9A9C9F`) glyphs, crisp at 100%
  and 150%.
* **Every app surface**: the shared icons appear on desktop icons, Start menu
  rows, task bar Launcher/window/tray buttons, window title bars, the Launcher
  app grid and extension list, the Alt+Tab task switcher overlay, and Task
  Manager process rows and details. The old hand-drawn 28x28 glyph is removed.
* **Task Manager glyph**: the shared file has no Task Manager entry, so the OS
  draws its own 16x16 monochrome bar graph glyph for Task Manager only: four
  bars at columns 3, 7, 11 and 14, rows 4 to 13 (generator label `Bar graph`).
  About has no shared entry either and uses the shared `nvll-launcher` App grid
  icon.
* **No new purple**: icons use ink and muted text colours only; purple stays
  limited to focus, selection, cursor and existing active markers.
* **Layout kept**: the Launcher task bar button is 92 px, tray Settings is
  92 px, window buttons start at 188 px and the Start menu fits at 150%.
  Task Manager's compact 150% columns are retuned to 124/54/42/34/50/50/50/50
  px so the icon and the full `Task Manager` name fit. A small Alt+Tab overlay
  (1.5 s) shows icons and labels for the task switcher; window cycling is
  unchanged.

## Tests and proof

* Host suite: 70 passed, 0 failed, including new `78_appicons` checking the
  18 shared icon names and labels, all 304 bitmap rows, the kind mapping and
  bounds against the shared JSON.
* Build: `.nvl` code lines 38,892; kernel 4,025,856 bytes compressed 796,894
  bytes; ISO 9,623,552 bytes with SHA-256
  `f20c8c4d13bada8381fd59c818753eaf493d9976323929309a6b55dcca9c4167`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, all six
  extensions installed through the Launcher Extensions UI, then booted with no
  disc in QEMU at 100% and 150%.
* 100% and 150% screenshots cover desktop, Start menu, Launcher apps and
  extensions, Files, Notes, Tasks, Board, Task Manager Processes, Performance
  and About, and the Alt+Tab switcher.

## Limits left

* Icons only; nvll Launcher is not inside the OS yet.
* About uses the shared `nvll-launcher` App grid icon because the shared file
  has no About entry.
* Loaded-state proof used small injected fixtures; extension setup ran through
  the Launcher UI.
* The update path was not re-run on 0.3.46; the latest proven path is 0.3.41
  to 0.3.43.
