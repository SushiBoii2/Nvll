# nvll OS 0.3.52 — Multiple desktops

nvll OS 0.3.52 adds up to 4 virtual desktops, each with its own windows, a task
bar pager and Win+Shift shortcuts.

## What changed

* **Desktops**: up to 4 virtual desktops at a time. Each desktop holds its own
  windows with their own position, size, snapped or maximised state. The
  Launcher, Start menu and command palette appear on every desktop and open on
  the desktop you are on.
* **Pager**: the task bar has a compact pager after Launcher with numbered
  buttons and a `+` button while there is room for another desktop. The current
  desktop uses the purple selection fill and bar. Click a number to switch,
  click `+` to add a desktop. At 150% the Launcher button is icon-only to make
  room for the pager.
* **Keyboard**: **Win+Shift+Left** previous desktop, **Win+Shift+Right** next
  desktop, **Win+Shift+Up** new desktop. Existing Win+Left/Right/Up/Down
  snapping, Win+V clipboard history and Win+K command palette are unchanged.
* **Command palette**: adds **New desktop** and **Next desktop**. New desktop
  is disabled with `4 desktops open` at the cap; Next desktop is disabled with
  `Only one desktop` when there is one desktop.
* **Empty desktops**: new desktops start empty. Switching away from an empty
  extra desktop removes it, and adding a desktop while on an empty extra
  desktop removes that empty desktop first. Desktop 1 is never removed.
* **Per-desktop windows**: Alt+Tab, the task switcher overlay and task bar
  window buttons show only windows on the current desktop. Snapping, clipboard,
  12 window slots in total across all desktops, and 100%/150% scaling keep
  working. Opening a singleton app again moves its window to the current
  desktop.
* **Session restore**: session format version 2 (`nvll-session 2`) adds
  `desktop <index> <current>` lines and a desktop index on each window line.
  Restart saves and restores desktops with their windows; Shut down stays
  clean. Older `nvll-session 1` files load as a single desktop, and corrupt
  files give a clean boot.
* **Rules and UI**: `os/kernel/desktoprules.nvl` holds the pure desktop state
  and rules (`dr_count`, `dr_cur`, `dr_win_desk[12]`, add, switch, next/prev,
  empty-desktop removal, 4-desktop cap, 12-slot cap, per-desktop lists).
  `sessionrules.nvl` holds version 2 with version 1 compatibility. `ui.nvl`
  filters draw, hit tests, focus, Alt+Tab and task bar buttons by current
  desktop and draws the pager. `desktop.nvl` handles pager clicks, shortcuts,
  palette actions and session save/load. `kbd.nvl` maps Win+Shift+Left/Right/Up
  to `0x307`/`0x308`/`0x309`.

## Tests and proof

* Host suite: 76 passed, 0 failed, including new `84_desktops` covering add,
  switch, empty-desktop removal, per-desktop window lists, 4-desktop cap,
  12-slot cap across desktops, close compaction, session round trip per
  desktop, version 1 compatibility and corrupt version 2 files; `82_session`
  and `83_palette` updated for version 2 and the two new commands.
* Build: `.nvl` code lines 41,840; kernel 4,253,696 bytes compressed 847,926
  bytes; ISO 9,674,752 bytes with SHA-256
  `fe192c2fef8e071d580e750b48150c1c07a855056a5df87a6f05cf1c9b0b1dbc`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, then
  booted with no disc in QEMU at 100% and 150%.
* 100% evidence: pager with `1 +`, Editor on desktop 1, new empty desktop 2,
  Notes on desktop 2, switch back to desktop 1 and back to desktop 2, empty
  desktop 3 added and removed by switching away, Alt+Tab showing only the
  current desktop's windows, command palette showing New desktop and Next
  desktop with `Only one desktop`, pager `+` and number clicks, and Restart
  restoring desktop 2 with Notes and desktop 1 with Files, About and Editor.
* 150% evidence: pager and icon-only Launcher fit, Editor on desktop 1, empty
  desktop 2, Notes on desktop 2, switch back and forth, empty desktop 3
  removed, and Restart restoring both desktops with their windows.
* Update path: proven on 0.3.43 and 0.3.50 at that release on an installed disk, keeping user
  files. `update apply` had to run in the same session as `update download` in older builds
  because the verified-image marker is in RAM only.

## Limits left

* At most 4 desktops can be open at a time.
* Session restore keeps at most 8 windows even though 12 window slots exist
  live across all desktops.
* An empty extra desktop is removed when you switch away from it, so it is not
  kept as a dead desktop.
* The update path is proven on 0.3.43 and 0.3.50 at that release; `update apply` had to run in the same session as `update download` in older builds.
