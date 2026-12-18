# nvll OS 0.3.49 — Shared clipboard history

nvll OS 0.3.49 adds one shared text clipboard for the whole OS and a small
RAM-only history panel. Copy in one app and paste in another, then press Win+V
or click the clipboard button in the task bar to pick an earlier entry.

## What changed

* **One shared clipboard**: Ctrl+C, Ctrl+X and Ctrl+V work the same in Editor,
  Notes, Journal, Terminal input line, Read (copy; cut and paste show plain
  read only messages), Search query, Browser address bar, Settings fields and
  Task Manager search. Copy in one app and paste in another works. Paste into
  a non-text window or the Launcher does nothing.
* **History**: the 8 most recent entries are kept newest first. Copying an
  entry that is already in the history moves it to the top. Each entry is cut
  to the existing 4096-byte cap. History lives in RAM only: reboot clears it
  and it is never written to disk.
* **History panel**: Win+V or the clipboard button in the task bar opens a
  monochrome panel. Up and Down move, Home and End jump, Enter picks an entry
  and pastes it into the focused text field, Delete removes an entry and Esc
  closes the panel. An empty history shows "Clipboard is empty"; a window with
  no text focus shows "No text field focused". Purple is used only for
  selection, focus and cursor.
* **Kept from 0.3.48**: window snapping, 12 window slots, Alt+Tab, task bar
  layout, 100% and 150% scaling and launcher tabs. App contents are unchanged
  apart from wiring the clipboard keys.
* **Rules module**: `os/kernel/editbuf.nvl` holds the shared buffer, history
  and pure panel navigation rules. Win+V is key code `0x305` in `kbd.nvl`.
  Version 0.3.49 everywhere.

## Tests and proof

* Host suite: 73 passed, 0 failed, including new `81_clipboard` covering
  cross-app copy and paste, cut clearing the source, history order, dedupe,
  the 8-entry and 4096-byte caps, reset on reboot, panel navigation, pick and
  remove, and Win+V decode.
* Build: `.nvl` code lines 40,315; kernel 4,111,360 bytes compressed 817,595
  bytes; ISO 9,644,032 bytes with SHA-256
  `3774911ce7d6c9f7a0776ba6dc3548d74692e0f771db6a81447d922489914d87`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, then
  booted with no disc in QEMU at 100% and 150%.
* 100% evidence covers copy in Editor, paste in Notes, history panel with two
  entries, Down selecting the older entry, Enter pasting it, Delete removing
  the top entry, Esc closing the panel, and the task bar clipboard button.
  Extra checks cover Terminal to Browser address bar paste and cut, Task
  Manager search paste, Search extension paste and cut, Launcher and empty
  panel messages, and Read read-only messages.
* 150% evidence covers copy in Editor, paste in Notes, history panel, Down
  selection, Enter paste, task bar button and Esc close.

## Limits left

* The update path was not re-run on 0.3.49; the latest proven path is 0.3.41
  to 0.3.43.
* History keeps 8 entries of up to 4096 bytes each and is cleared on reboot.
* Settings fields use the same single-line input handler as the Browser
  address bar, which was verified in QEMU; the Settings prompt itself was not
  captured in QEMU.
* There is no clipboard image or rich text support; the clipboard is plain
  text only.
