# nvll OS 0.3.20 — Files copy, move, multi-select and mouse wheel

This release makes Files a file manager: mark several items, copy, cut and
paste files and whole folders, delete a marked set with one confirm, and
scroll Files and Editor with the mouse wheel and a visible scroll bar.

## Files multi-select

* Up/Down moves the cursor. Space toggles the cursor row in the marked set.
  Shift+Up/Down extends a contiguous range from the anchor. Ctrl+click toggles
  one row; Shift+click selects a range from the anchor. `..` can never be
  marked, copied or deleted.
* Marked rows are drawn with the `#4A2B6B` fill and `#A585CB` accent. The
  footer shows the count beside the position, for example `3 marked 4 / 4`.
* Delete applies to the whole marked set when anything is marked (otherwise
  the cursor row), with one confirm line naming the count, for example
  `Delete 3 items?  Enter = yes, Esc = no`. Deleting a non-empty folder
  removes its files recursively after the same confirm. Marks clear after the
  operation; Esc clears them.

## Copy, cut and paste

* Ctrl+C copies the marked items (or the cursor item), Ctrl+X cuts them and
  Ctrl+V pastes into the current folder.
* A copied file keeps its bytes and name. A copied folder copies everything
  inside it, including nested folders, recursively. A cut item is copied to
  the new place and then removed from the old place; a cut can be pasted once.
* A name clash is refused with plain text, for example
  `copy failed: /dst/a.txt already exists`, and nothing is overwritten.
* Pasting a folder into itself or its own subfolder is refused with
  `paste failed: folder into itself`.
* A copy that would pass the free space or the 256-inode limit fails with a
  plain-text error and removes every partial destination it made.
* The file clipboard is separate from the 4096-byte text clipboard shared by
  Editor and Terminal; Terminal Ctrl+V still works.

## Mouse wheel and scroll bars

* With the pointer over the focused window, the mouse wheel scrolls Files and
  Editor by 3 lines per step. Files keeps the selected row inside the window.
* Files and Editor draw a vertical scroll bar on the right edge when the
  content is taller than the window: a thin track and a `#A585CB` thumb sized
  to the visible share. The thumb moves with keys and the wheel, and clicking
  the track pages up or down.

## Proof

On a freshly installed 64 MiB disk from the 0.3.20 ISO, booted with no disc in
QEMU: marked 3 files with Space (`3 marked 4 / 4`), deleted them with one
confirm (`Delete 3 items?  Enter = yes, Esc = no`); Shift+Down selected 3 files
and copied them into `/dst` (`pasted 3 items`, `ls /dst` showed `a.txt`,
`b.txt`, `c.txt` and `cat /dst/a.txt` printed `alpha`); copied `/tree` with
`/tree/sub/deep.txt` into `/dest` and opened `/dest/tree/sub/deep.txt`; cut
`/cut/move.txt` into `/moved` and confirmed `/cut` was empty; a clashing copy
showed `copy failed: /dst/a.txt already exists`; pasting `/tree` into
`/tree/sub` showed `paste failed: folder into itself`; Ctrl+click and
Shift+click marked the expected rows; wheel-scrolled `/many` with 150 files
(`10 / 151`, selection and thumb moved); wheel-scrolled Editor on `/long.txt`
with the scroll bar moving; Editor copy pasted into Terminal and ran
`echo alpha`. The full host test suite has 42 cases, all passing. The
disk-full and 256-inode rollback paths are proven by the host test
`50_fileops`, not triggered in QEMU.

## Image

* `nvll-os-0.3.20.iso`, 7,225,344 bytes
* sha256 `184745b9de6f2b39a5f3058f4cc7d7809c859d52256961f03ec06da95d64a6d5`
* The previous image is `nvll-os-0.3.19.iso`.
