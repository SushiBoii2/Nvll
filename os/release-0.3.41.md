# nvll OS 0.3.41 — Tables cell view, Notes drag select and Journal 64 KiB

This polish release fixes three small limits left behind in 0.3.40 and proves
the OS update path from 0.3.39 to 0.3.41 on an installed disk.

## What changed

* **Tables long cells**: the focused cell now has a view line in the footer
  that shows its full value, with a position counter such as `cell 65/118`.
  Shift+Left and Shift+Right scroll the focused cell in 8-character steps, and
  the grid draws the selected cell at that offset. Enter or F2 opens a wide
  edit input that spans the window, so the full cell can be read and edited.
  Arrows, Enter/F2 edit, A add row, D delete row, S sort and Ctrl+S save keep
  working. The cell view line and horizontal table scroll work at 100% and
  150% scale.
* **Notes mouse-drag selection**: click and drag in a note selects text like
  Editor does. Ctrl+C, Ctrl+X and Ctrl+V work on that drag selection, and the
  selection is cleared on a new click or note load. Checked at 100% and 150%.
* **Journal 64 KiB buffer**: the Journal entry buffer is now a 64 KiB heap
  buffer with a 640 KiB undo pool, matching Editor and Notes. Entries up to
  65536 bytes open, edit, undo and save. A larger entry shows the plain line
  `entry too large (max 65536 bytes)`, and a full entry or a paste past the cap
  shows plain limit lines. Checked at 100% and 150%.
* **Version**: strings updated to 0.3.41 in the kernel, desktop, browser
  user-agent and boot banners.

## Tests and build

The host test suite has 66 cases, all passing. New cases `73_journal64k`
(Journal 64 KiB open/edit/save and over-limit refusal) and `74_p28` (Tables
cell scroll/view helpers and Notes drag selection) were added.

The build is `.nvl` code lines 34,680 (assembly 15, inner 49); `NVLL.EFI` is
7,661,056 bytes, below the 8 MiB loader inflate cap; the ISO is 9,574,400
bytes with SHA-256 `e15b1aaccdff74c34d0173567754e9e6eb88c796e57f7e0a29518ebfa618a1c0`.

## QEMU proof on a fresh disk

A blank 64 MiB disk was installed from the final ISO and booted without the
disc. Tables, Notes and Journal were checked at 100% and 150% scale.

* **Tables**: a 112-byte cell in a 3-column CSV was clipped in the grid. The
  footer view line showed the full value and `cell 1/118`; Shift+Right scrolled
  to the tail (`cell 65/118`); Enter opened the wide edit input and appended
  text; Ctrl+S saved the full cell. Sort, add row and delete row were checked
  and saved.
* **Notes**: a mouse drag selected `beta gamma`; Ctrl+C and Ctrl+V appended the
  selection to the note and saved it. A second drag selection was cut with
  Ctrl+X and pasted at the end, then saved. Both were repeated at 150%.
* **Journal**: a 65,493-byte entry opened, accepted typed text, saved as
  65,502 bytes and reopened. A 65,537-byte entry showed
  `entry too large (max 65536 bytes)`. The same checks passed at 150%.
* **Update path**: a 0.3.39 installed disk with a user file was updated to
  0.3.41 with `update check`, `update download`, hash match, `update apply`,
  reboot and the user file kept.

## Limits left

Tables still has equal-width columns, 128 rows including header, 8 columns and
120 bytes per cell; the grid itself does not scroll sideways, only the focused
cell view and edit input do. Notes and Journal keep the 4096-byte shared
clipboard and 64 KiB file cap. Journal undo uses a 640 KiB pool, so a nearly
full entry keeps about 9 undo steps. The update path was proven from 0.3.39 to
0.3.41; older releases were not re-run in this pass.
