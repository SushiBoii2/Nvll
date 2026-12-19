# nvll OS 0.3.50 — Power menu and session restore

nvll OS 0.3.50 adds Restart and Shut down to the Start menu and saves the open
window layout across a restart.

## What changed

* **Power menu**: the Start menu ends with Restart and Shut down after New
  window and Display. F10 opens the menu, Up and Down move, Enter or Space runs
  the row and Esc closes it. Rows are monochrome with purple only for selection.
* **Session save on Restart**: pending Editor, Notes and Journal saves are
  flushed first. `/session.tmp` is written, read back and swapped to
  `/session.txt`. The file starts with `nvll-session 1` and has one
  `window <kind> <app> <x> <y> <w> <h> <state> <snap> <focus>` line per window.
  `state` is 0 normal or 2 maximised; `snap` is 0 none or 1..6; `focus` is 1 for
  the focused window. At most 8 windows are saved. Launcher (kind 11), unknown
  kinds and apps whose extension is not installed are skipped.
* **Restore on boot**: `/session.txt` is read once. Each app opens and is placed
  with `ui_restore_geometry`, clamped to the current screen above the task bar,
  with snapped or maximised state for the current scale. The saved window gets
  focus and the file is removed. A missing, empty or corrupt file gives the
  normal clean boot (Files and About). The Launcher is never restored.
* **Shut down**: flushes pending text saves, removes `/session.txt` and powers
  off through ACPI. The next boot is clean.
* **Saving state**: both actions show a short `Saving...` notice only when the
  flush and save finish quickly.
* **Rules and hardware**: `os/kernel/sessionrules.nvl` holds the pure format,
  validation, 8-window cap and clamping rules; `os/kernel/power.nvl` holds
  reboot, ACPI power-off and halt. `ui.nvl` adds `ui_saved_state`,
  `ui_saved_snap` and `ui_restore_geometry`.
* **Kept from 0.3.49**: snapping, shared clipboard and history, 12 slots,
  Alt+Tab, task bar layout, 100% and 150% scaling and launcher tabs. Version
  0.3.50 everywhere.

## Tests and proof

* Host suite: 74 passed, 0 failed, including new `82_session` covering round
  trip, snapped and maximised state, focus, 8-window cap, unknown app skipped,
  clamping and corrupt file clean boot.
* Build: `.nvl` code lines 40,894; kernel 4,210,688 bytes compressed 835,628
  bytes; ISO 9,662,464 bytes with SHA-256
  `5bab559c6b1a22dbb0401119f90b43aa67c5bf628510cedf9aa3d6db2a69a739`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, then
  booted with no disc in QEMU at 100% and 150%.
* 100% evidence: Files and About open, Editor snapped left with Win+Left, Notes
  maximised with Win+Up, focus returned to Editor with Alt+Tab, Restart from the
  Start menu, and after the reboot Editor is snapped left, Notes is maximised
  behind it, Files and About are in the task bar and Editor has focus. Shut
  down from the Start menu powered the machine off; the next boot shows only
  Files and About.
* Flush evidence: Editor text saved as `/p37.txt` and changed again was flushed
  by Restart and read back with `cat /p37.txt` as `alpha beta`; `/p37s.txt` was
  flushed by Shut down and read back as `gamma delta`.
* 150% evidence: the Start menu with Restart and Shut down fits at 150%, Down
  selects Restart and Esc closes the menu.

## Limits left

* The update path is proven on 0.3.43 and 0.3.50 at that release. `update apply` had to run in the same session as `update download` in older builds because the verified-image marker is
  in RAM only.
* Restored Editor, Notes and Journal windows open empty: window layout and
  state are restored, not file contents.
* At most 8 windows are saved; the Launcher is never restored.
* A corrupt or missing `/session.txt` gives a clean boot.
