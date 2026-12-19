# nvll OS 0.3.58 — Tabs in Editor and Notes

nvll OS 0.3.58 gives **nvll Editor** and **nvll Notes** tab bars. One Editor window or one Notes window can hold several open files at once, and every tab keeps its own state.

* **Download:** [nvll-os-0.3.58.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.58.iso)
* **Size:** 9,750,528 bytes (9.3 MB)
* **SHA-256:** `8d013fee5f1fd5e70dff36ab2561a1e0736a8694e29ef0d72f492e2b1aec4db9`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`editor-notes-tabs`)

## What is new

* **Tab bar in every Editor and Notes window:** each tab shows the file name, a `*` when that tab has unsaved changes, and a small `x` close box. The active tab is highlighted with a thin purple mark only, in the same focus and selection style as the rest of nvll OS.
* **Each tab keeps its own state:** file path or note name, text buffer, cursor position, selection, scroll, undo/redo history and unsaved `*` flag. Switching tabs and back keeps all of it.
* **Mouse and keys:** click a tab to switch, click its `x` to close. In Editor and Notes, `Ctrl+T` opens a new empty tab (untitled Editor buffer, or new note like `Ctrl+N` today), `Ctrl+W` closes the current tab, `Ctrl+Tab` and `Shift+Ctrl+Tab` move to the next or previous tab, and `Ctrl+S` saves the current tab. `Ctrl+N` keeps its current meaning.
* **Unsaved confirm:** closing a tab with unsaved changes shows a plain confirm in the window. Enter or S saves then closes, D discards and closes, Esc cancels and keeps the tab. Closing the last tab closes the window and still asks when unsaved.
* **Opening files and notes:** in Files, Enter on a file opens it in a new tab of the existing Editor window when there is room and shows a plain notice at the tab limit. Opening a file that is already open in a tab switches to that tab instead of opening a duplicate. In Notes, the note list opens notes in tabs and arrows select only.
* **Limits:** at most 8 tabs per window, all Editor and Notes tabs share a 24 MiB text memory cap, and each tab keeps the 64 KiB per-file text cap. A new tab that would pass either limit shows a plain notice. Each tab owns one 720,896-byte heap block (64 KiB text plus 640 KiB undo pool).
* **Window and task bar title:** the window title and task bar label show the active tab name and `*` while unsaved. Save notices and toasts still fire.
* **Unchanged:** Browser tabs, Trash, Wallpaper, Lock screen and the update path were not changed.

## Tests and proof

* Host suite: 82 passed, 0 failed, including new `90_texttabs` covering Editor and Notes add/switch/close, unsaved confirm paths, per-tab undo and cursor/selection, same-file switch, tab and memory limits, tab labels and last-tab close. All 81 existing tests still pass.
* Build: `.nvl` code lines 45,894; kernel 4,606,464 bytes compressed 924,942 bytes; ISO 9,750,528 bytes with the SHA-256 above.
* QEMU fresh-disk proof at 100% and 150%: fresh 64 MiB disks installed from the final ISO. In Files, Enter opened `/a.txt` and `/b.txt` as two tabs in one Editor window; the active tab was switched by clicking tabs, one file was edited so its tab and title showed `*`, switching away kept the `*` and text, closing it with `Ctrl+W` showed the Save / Discard / Cancel confirm, Esc cancelled, and Enter saved then closed the tab. After a Restart the saved file and both tabs reopened with the edited text. Notes was proved the same way with `/notes/one.txt` and `/notes/two.txt`: opened two note tabs, edited one, switched and checked the text and `*` stayed, closed with the confirm, and reopened the saved note after Restart.
* Limits left: 8 tabs per window and a 24 MiB shared text memory cap (34 live tab blocks); each tab still has the 64 KiB per-file text cap; closing a window with the title bar X or Alt+F4 still closes the whole window directly as before; the update path is still proven on 0.3.43 and 0.3.50 at that release and `update apply` had to run in the same session as `update download` in older builds; the real-hardware test was not run.
