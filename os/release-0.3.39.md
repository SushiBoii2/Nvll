# nvll OS 0.3.39 — Editor and Notes 64 KiB text limit

This release raises the nvll Editor and nvll Notes text limit from 6144 bytes
to 65536 bytes (64 KiB), matching Read. There is no palette or layout change
at 100% or 150%.

## What changed

* **64 KiB text buffers**: Editor and Notes now allocate their text buffer
  lazily on the heap (`kmalloc(65536, 16)`) instead of keeping a fixed 6144-byte
  array. Opening, editing, saving and Save As work on text files up to 65536
  bytes. A larger file shows a plain error line, for example
  `file too large (max 65536 bytes): /toobig.txt` in Editor or
  `note too large (max 65536 bytes)` in Notes. A failed allocation shows
  `open failed: out of memory` with the path in Editor.
* **Bounded undo history**: the fixed 65 × 6144-byte undo ring is replaced by a
  variable snapshot stack in a 640 KiB pool. Small files keep up to 65
  snapshots; a nearly full 64 KiB file keeps about 9 undo steps and drops the
  oldest snapshot when the pool is full.
* **Large-file drawing**: Editor and Notes draw each visible row in one walk
  from the first visible line instead of scanning from byte 0 for every row.
  This keeps a 64 KiB file responsive in QEMU while scrolling and editing.
* **Clipboard and paste limits**: the shared clipboard remains 4096 bytes.
  Paste still works; a paste that would pass 65536 bytes is blocked with a
  plain line: `paste blocked: file would pass 65536 bytes` in Editor or
  `paste blocked: note would pass 65536 bytes` in Notes. A full buffer shows
  `file is full: max 65536 bytes` or `note is full: max 65536 bytes`.
* **Notes save path**: Notes keeps the same limits and saves notes under
  `/notes`; Ctrl+S and F2, the `*` unsaved mark, selection, cut/copy/paste,
  undo/redo, wheel and scroll bar work on a large note.
* **Version**: strings updated to 0.3.39 in the kernel, desktop, browser
  user-agent and boot banners.

## Tests and build

The host test suite has 62 cases, all passing. New case `70_text64k` checks
the 65536-byte limits in Editor and Notes, a 920-line 65,320-byte file,
Home/End/PgUp/PgDn/arrows, edits near top and bottom, undo/redo, selection,
copy/cut/paste, exact 65536 boundaries, blocked paste and the 9-step undo pool
on a large file. Existing cases 43, 46, 54 and 67 were updated for pointer
buffers and the new cap.

The build is `.nvl` code lines 33,846 (assembly 15, inner 49); `NVLL.EFI` is
7,458,304 bytes, below the 8 MiB loader inflate cap; the ISO is 9,555,968
bytes.

## QEMU proof on a fresh disk

A fresh 0.3.39 disk was installed from the final ISO and booted without the
disc. Test files: `/big.txt` and `/notes/bignote.txt` are 920 lines and 65,320
bytes; `/toobig.txt` and `/notes/huge.txt` are 65,537 bytes.

* **100% Editor**: opened and maximized `big.txt` at the bottom (lines 885 to
  920, `Ln 921, Col 0`), scrolled up 18 lines with the wheel, paged up with
  the scroll bar, dragged a mouse selection (`sel 25`), cut and pasted it
  back, copied and pasted it into another line, undid the paste, then proved
  Ctrl+A copy followed by paste is blocked with the plain 65536-byte message.
  Edited line 1 near the top (`TOPEDIT `), saw the `*` mark, undid and redid
  the edit, saved with Ctrl+S, edited at the end of line 920 (` BOTEDIT`),
  saved with F2, used F3 Save As to write `/copybig.txt`, and opened
  `/toobig.txt` to show `file too large (max 65536 bytes): /toobig.txt`.
* **100% Notes**: opened `bignote` under `/notes` and maximized it, scrolled
  with the wheel and scroll bar, selected a line with Shift+Home, cut and
  pasted it back, undid the paste, showed the blocked paste line
  `paste blocked: note would pass 65536 bytes`, edited near the top
  (`TOPNOTE ` on line 21) and at the end (` BOTNOTE`), undid and redid the top
  edit, saved with Ctrl+S and F2, then opened `huge` to show
  `note too large (max 65536 bytes)`.
* **Cold reboot**: the disk was booted again without the disc. Editor showed
  `BOTEDIT` at the bottom and `TOPEDIT` at line 1; Notes showed `BOTNOTE` at
  the bottom and `TOPNOTE` near the top. Extracting `/big.txt`,
  `/copybig.txt` and `/notes/bignote.txt` from the disk image matched the
  exact expected bytes (65,336 bytes each).
* **150%**: booted the 150% disk, opened and maximized `big.txt`, scrolled
  with the wheel and scroll bar, appended `SCALE150` at the end, saw the `*`
  mark, saved with Ctrl+S and extracted the exact 65,328-byte file; Notes
  opened `bignote` with a readable layout and no clipping.

Evidence screenshots are in the source repository under
`docs/evidence/p26-0.3.39-*`. The memory-short error path is in the code and
was not triggered in QEMU because the heap was not exhausted.

## Image

* `nvll-os-0.3.39.iso`, 9,555,968 bytes
* sha256 `5fa3e16832821d1270cdb6323f03a54d79bad82abd5ae45383ef560b09b83709`
* The previous image is `nvll-os-0.3.38.iso` (kept).

## Limits left

* Editor, Notes and Read still stop at 64 KiB (65536 bytes) per file.
* The shared clipboard is 4096 bytes.
* Editor and Notes undo history keeps about 9 undo steps on a nearly full
  64 KiB file.
* Journal keeps its own 6144-byte buffer.
* The 0.3.38 to 0.3.39 update download/apply path was not run separately.
