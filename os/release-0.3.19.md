# nvll OS 0.3.19 — Editor and Files basics

This release makes the Editor and Files work more like a desktop: undo and
redo, selection, a shared clipboard, Ctrl shortcuts, mouse cursor placement and
drag selection, nested folder navigation, and folders with more than 144
entries. It also fixes the middle-click bug that opened context menus.

## Editor

* **Undo and redo**: Ctrl+Z undoes, Ctrl+Y and Ctrl+Shift+Z redo. The history
  holds 64 undo steps plus the current state. A run of typed characters is one
  step. Saving and opening a new buffer clear the history.
* **Selection**: Shift+arrows, Shift+Home/End and Shift+PgUp/PgDn extend the
  selection; Ctrl+A selects all. The selection is drawn with a `#4A2B6B` fill
  and a `#A585CB` underline. Typing, Backspace, Delete, Enter and Tab replace
  the selection; unshifted movement drops it.
* **Clipboard**: Ctrl+C copies, Ctrl+X cuts and Ctrl+V pastes. One clipboard
  buffer in the kernel holds up to 4096 bytes and is shared with Terminal,
  where Ctrl+V pastes into the input line. A paste that would pass the
  6144-byte file cap is blocked with the plain message
  `paste blocked: file would pass 6144 bytes`.
* **Ctrl shortcuts**: Ctrl+S saves (same as F2), Ctrl+N opens a new empty
  buffer (same as F4), and Ctrl+A/C/X/V/Z/Y work as above. F2, F3 and F4 keep
  working. The footer shows `^S save  ^N new  ^Z/Y undo  ^C/X/V`.
* **Mouse**: left click places the cursor at the character under the pointer
  at 100% and 150% scaling; click-drag selects. The footer shows
  `Ln X, Col Y` and `sel N` when there is a selection.

## Files

* Enter or double-click on a `dir` row opens the folder. `..` at the top (or
  Backspace) goes to the parent. The path bar shows `Path: /many`.
* New folder, rename, delete and opening a file in Editor work inside nested
  folders.
* New disks format with 256 inodes and Files lists up to 256 entries per
  folder, with the existing scroll keys and position footer. Older 128-inode
  disks still mount.

## Mouse buttons

* Only the right button opens context menus. A middle click does nothing on
  the desktop, Files, the tray or title bars. Right-click on the desktop and
  on desktop icons still opens the menu.

## Proof

On a freshly installed 64 MiB disk from the 0.3.19 ISO, booted with no disc in
QEMU: typed text, selected with Shift, replaced the selection, undid to the
original, redid, copied, pasted and cut; Ctrl+S saved `/notes.txt` and
`cat /notes.txt` after reboot printed `hello nvll`; Ctrl+N gave an empty
buffer; clicks placed the cursor at Col 4 and Col 7 at 100% and 150% and drag
selected 4 characters; a copy in Editor pasted whole into Terminal and ran
`cat /notes.txt`. Files created `/sub`, entered it, showed only its contents,
made a new folder, renamed and deleted a file inside it, opened a file in
Editor, and went back up with `..`; `/many` with 150 files showed `1 / 151`,
`151 / 151` at End and `140 / 151` after Page Up. Middle click did nothing on
the desktop, Files icon and Files window; right click opened the desktop and
icon menus. The full host test suite has 40 cases, all passing.

## Image

* `nvll-os-0.3.19.iso`, 7,010,304 bytes
* sha256 `17096fa4b330863ae89671e4c382d4404b6c9e7fcbb5e29ce5f8711d76470103`
* The previous image is `nvll-os-0.3.18.iso`.
