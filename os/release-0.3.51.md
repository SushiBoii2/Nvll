# nvll OS 0.3.51 — Command palette

nvll OS 0.3.51 adds a keyboard-opened command palette that runs apps,
extensions, window actions and system actions from one text field.

## What changed

* **Open and close**: Win+K opens or closes a centered monochrome command
  palette over the desktop. It has one text field and a list under it. Purple
  marks only the focus border, cursor, selected row and a small active marker.
  Esc closes the palette with nothing done.
* **Filter and rank**: typing filters case-insensitively by substring on the
  command name. Exact matches come first, then names that start with the query,
  then word starts, then other substring positions; equal scores keep table
  order. Up and Down move the selection and the list scrolls to keep it in
  view. Enter runs the selected command and closes the palette. Clicking a row
  also runs it.
* **Empty text**: the default list shows up to five apps, recent apps first
  and then the first few apps.
* **Commands**: every OS app (Files, Editor, Terminal, Notes, Compress, Read,
  Player, Browser, About) and every installed extension (Tasks, Journal,
  Today, Search, Board, Tables) opens like the Apps tab. Window actions act on
  the focused window: Maximize, Snap left, Snap right, Minimize and Close,
  using the existing snap rules. System actions are Settings, Task Manager,
  Restart and Shut down.
* **Missing things**: uninstalled extensions do not appear. Window actions
  stay visible but disabled with the note `No focused window` when no window
  has focus.
* **Rules and UI**: `os/kernel/paletterules.nvl` holds the pure command table,
  visibility, enabled state, scoring, default list, cyclic selection and
  scroll rules. `kbd.nvl` maps Win+K to `0x306`. `desktop.nvl` owns the overlay,
  text field, clicks and actions; `ui.nvl` draws it last.
* **Kept from 0.3.50**: snapping, shared clipboard and history, session
  restore, Alt+Tab, 12 window slots, task bar layout, 100% and 150% scaling
  and launcher tabs. Version 0.3.51 everywhere.

## Tests and proof

* Host suite: 75 passed, 0 failed, including new `83_palette` covering
  filtering, ranking, empty state, hidden commands from missing extensions,
  disabled window commands with no focus, navigation and scroll.
* Build: `.nvl` code lines 41,469; kernel 4,235,776 bytes compressed 843,174
  bytes; ISO 9,668,608 bytes with SHA-256
  `6db76f2ecd9a63ceb1aeb52fa1efb44407d37aedd853db3b4bcf712e89929d34`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, then
  booted with no disc in QEMU at 100% and 150%.
* 100% evidence: palette open with the default app list, filtered list for
  `edit`, Editor opened with Enter, Editor snapped left with `Snap window
  left`, Esc closed the palette with nothing done, clicking the Editor row
  opened Editor, and with all windows closed the `window` list showed all five
  window actions disabled with `No focused window`.
* 150% evidence: palette open fits at 150%, filtered list for `notes`, Notes
  opened with Enter, and Esc closed the palette with nothing done.
* Update path: proven on 0.3.43 and 0.3.50 at that release on an installed disk, keeping user
  files. `update apply` had to run in the same session as `update download` in older builds
  because the verified-image marker is in RAM only.

## Limits left

* The palette filters command names only, not descriptions.
* Window actions need a focused window; with no focused window they are shown
  disabled with `No focused window`.
* The update path is proven on 0.3.43 and 0.3.50 at that release; `update apply` had to run in the same session as `update download` in older builds.
