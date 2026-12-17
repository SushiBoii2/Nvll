# nvll OS 0.3.36 — verified apps, terminal scrollback and word select

This release re-checks the paths that changed in the 0.3.34 shared-widget
migration, fixes the bugs found, and adds Terminal scrollback and Editor
double-click word select. The neutral palette and the safe update path stay as
they were.

## What changed

* **Terminal scrollback**: the Terminal keeps 256 lines of history. Shift+PageUp
  and Shift+PageDown scroll by a page, the mouse wheel scrolls three lines per
  step, and a small plain footer hint (`scroll N lines up`) shows the position
  while scrolled. Typing, pasting or pressing Enter returns to the bottom.
* **Editor double-click word select**: double-click selects the word under the
  cursor, typing replaces it, and a normal click or cursor movement clears the
  selection. Single-click cursor placement and mouse drag selection still work.
* **Files New folder key**: plain `N` now makes a new folder, as the footer and
  the docs say. Before this, only Shift+N worked and plain `n` went to
  type-ahead.
* **Terminal paste**: Ctrl+V skips CR/LF from the shared clipboard, and Enter
  trims trailing spaces. A command copied from the Editor with a trailing
  newline now runs in the Terminal.
* **Verified paths**: Files New folder (N), copy (Ctrl+C), cut (Ctrl+X), paste
  (Ctrl+V) into another folder, multi-select, delete with confirm, and pasted
  files across a reboot; Editor Shift+arrow and mouse-drag selection, undo
  (Ctrl+Z), redo (Ctrl+Y), Ctrl+A, Ctrl+C/X/V, Ctrl+S, and saved text across a
  reboot; Terminal typing, commands, and Editor-to-Terminal paste running the
  command.

## Palette and updates

The palette is unchanged: background `0F0F10`, panel `191A1B`, raised `222325`,
border `2E2F32`, text `EDEDEF`, muted `9A9C9F`; purple stays on focus, selection
and cursor. The safe update code is unchanged: backups, disk check before swap
and the plain rollback lines still work.

## Tests and proof

The host suite has 59 cases, all passing. The new `67_p22` case covers the
Terminal scrollback view math and Editor word selection and replacement.

A fresh 0.3.36 disk was installed from the ISO and booted with no disc in QEMU
at 100% scale. The Files, Editor and Terminal paths above were driven with the
real keyboard and mouse; screenshots are in `docs/evidence/p22-0.3.36-*`. The
guest `update check` reports 0.3.36 against the live manifest.

## Image

* `nvll-os-0.3.36.iso`, 9,537,536 bytes
* sha256 `b1300f460925360ab1cff14e0a755e06d75a9dfcc7dab28594ff8e01148599ce`
* The previous image is `nvll-os-0.3.35.iso`.
