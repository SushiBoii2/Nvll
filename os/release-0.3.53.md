# nvll OS 0.3.53 — Notices (toasts)

nvll OS 0.3.53 adds notices: small bottom-right toasts for real events, with a
Show notices toggle in Settings.

## What changed

* **Notices**: a small monochrome toast panel in the bottom-right corner above
  the task bar, using `#0F0F10`, `#191A1B`, `#222325`, `#2E2F32`, `#EDEDEF`
  and `#9A9C9F` with purple only as a thin 3 px accent bar. Each toast has an
  app icon, a short title and one plain line of text.
* **Stack and timing**: up to 3 toasts stack, newest at the bottom. Each hides
  after about 4 seconds. A click on a toast dismisses it at once. Toasts draw
  on the current desktop and do not move focus away from the window you are
  typing in. They stay inside the screen at 100% and 150%.
* **Real events**: update check finds a newer version (`Update found: 0.3.xx`);
  update download finishes or fails with a plain error line; update apply
  succeeds (`Update installed` / `Restart to use it`) or fails; Editor, Notes
  and Journal save succeeds (`Saved: <name>`); Settings saved; a Launcher
  extension is installed or removed; Task Manager ends a task (`Closed <app>`).
  Saving only toasts on a real save, not on keystrokes.
* **Show notices**: a Settings toggle in Display, default on, saved in
  `/settings.txt` as `notices=0` when off. When off, new toasts do not appear
  and existing ones are cleared.
* **Rules and UI**: `os/kernel/toastrules.nvl` holds the pure queue, 3-toast
  cap, 4-second expiry, click hit test, layout for 100%/150%, Show notices
  state and event helpers. `ui.nvl` draws the stack last; `desktop.nvl` checks
  toast clicks before windows, repaints on expiry and owns the Settings toggle.
  `update.nvl`, `desktop.nvl`, `journalui.nvl`, `launcherui.nvl` and
  `taskmgrui.nvl` fire the events from the existing work code.

## Tests and proof

* Host suite: 77 passed, 0 failed, including new `85_toasts` covering add,
  cap at 3, timeout expiry, click dismiss, toggle off, layout at 100%/150%,
  each event helper and the `notices=0` key in `/settings.txt`.
* Build: `.nvl` code lines 42,110; kernel 4,272,128 bytes compressed 852,778
  bytes; ISO 9,678,848 bytes with SHA-256
  `a64c9af3b56cc9b4c11c3fff68b534bafbe28c758a160bafdc80ddf6fba78bb2`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, then
  booted with no disc in QEMU at 100% and 150%.
* 100% evidence: save toast, update check found (`0.3.54` from a test
  manifest), 3 stacked toasts, auto-hide after 4 seconds, click dismiss on the
  toast without losing focus, and Show notices Off with a save making no
  toast; `/settings.txt` reads `notices=0`.
* 150% evidence: the same save, update found, 3-stack, auto-hide, click
  dismiss and toggle off checks, with every toast inside the screen.
* Update path: still proven on 0.3.43 and 0.3.50 at that release on an installed disk.
  `update apply` had to run in the same session as `update download` in older builds because
  the verified-image marker is in RAM only.

## Limits left

* Up to 3 toasts show at once; a fourth drops the oldest.
* Toasts are informational; clicking only dismisses, it does not open the app.
* The update path is proven on 0.3.43 and 0.3.50 at that release; `update apply` had to run in the same session as `update download` in older builds.
