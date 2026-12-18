# nvll OS 0.3.62 — Find words in Editor and Notes

nvll OS 0.3.62 adds a plain **Find bar** to Editor and Notes, so you can search inside the open text file or note.

* **Download:** [nvll-os-0.3.62.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.62.iso)
* **Size:** 9,773,056 bytes (9.3 MB)
* **SHA-256:** `aa568f3e45aaf43794642f3aad270b699159ac7c71ba4401097c9fc88bbdfb85`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`find-bar`)

## What is new

* **One Find bar in Editor and Notes:** press Ctrl+F to open a plain bar at the bottom of the active window. It has one text box for the search words, a result line such as `1 of 4` or `No matches`, and Next and Close buttons.
* **Search as you type:** the active tab is searched as you type, case-insensitive for plain letters. The current match is selected with the existing purple selection and scrolled into view; other matches have no extra highlight. Empty search words show `Type to find` and change no selection.
* **Next and previous with wrap:** Enter, F3 or the Next button moves to the next match and wraps from the last match to the first. Shift+Enter or Shift+F3 moves to the previous match and wraps from the first to the last. A search that finds nothing changes no selection.
* **Close and return to the text:** Esc or the Close button closes the bar and returns focus to the text at the current match with the selection kept. Ctrl+F while the bar is open focuses the text box again with the last words kept and never opens a second bar.
* **Per-tab memory:** each Editor and Notes tab remembers its own search words and current match, and the bar only acts on the active tab. Find works with unsaved edits, multiple tabs and files or notes at the 64 KiB limit.
* **Read-only:** Find does not mark the file dirty, change undo history or change saved bytes. Every other shortcut keeps working: Ctrl+T/W/Tab, Ctrl+S, Ctrl+Z/Y, Ctrl+C/V/X, clipboard, sounds and notices. F3 now means Find Next in Editor and Notes, so Editor Save As moved to Ctrl+Shift+S; F2 and Ctrl+S still save.
* **Shared rules and tests:** `os/kernel/textfind.nvl` holds the pure matching, wrap, result text, bar geometry and per-tab storage rules. New host test `94_find` checks case-insensitive positions including byte 0 and the last byte, overlapping matches not counted, wrap with one, many and no matches, no-match selection unchanged, edit dirty/undo/bytes unchanged, a last-byte match in a full 64 KiB buffer, and per-tab words and match index.

## Tests and proof

* Host suite: 86 passed, 0 failed, including new `94_find`; all 85 existing tests still pass.
* Build: `.nvl` code lines 47,876; kernel 4,704,256 bytes compressed 947,982 bytes; ISO 9,773,056 bytes with the SHA-256 above.
* QEMU at 100% and 150%: in Editor, `/find.txt` was opened from Files, Ctrl+F typed `green`, the bar showed `1 of 4`, Shift+Enter wrapped to `4 of 4` on the last line, Enter wrapped back to `1 of 4`, Esc closed the bar and kept the purple selection, Ctrl+F again kept the words as `4 of 4` without adding a second bar, Next and Close clicks worked, F2 showed `Saved: /find.txt`, and Ctrl+Shift+S opened the Save As dialog. In Notes, a `findnote` note was created, Ctrl+F typed `green`, the bar showed `1 of 3`, Shift+Enter wrapped to `3 of 3`, Enter wrapped to `1 of 3`, Esc closed the bar and kept the selection, Ctrl+F again kept the words, and F2 saved the note. Disk extracts after the runs matched `/find.txt` (707 bytes) and `/notes/findnote.txt` (30 bytes) exactly. Screenshots, QEMU logs and extracted files are in `docs/evidence/p50-0.3.62-*` in the OS repository.
* Limits left: no real-hardware test was run; the Find bar searches the active tab only (no search across tabs or files), matches plain text case-insensitively for ASCII letters only, and highlights only the current match. Other apps and the update path were not changed.
