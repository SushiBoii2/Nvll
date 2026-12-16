# nvll OS 0.3.22 — shared UI toolkit and nvll Notes

This release starts the shared app toolkit and adds nvll Notes as the first
new app built on it.

## Shared UI toolkit

* `os/kernel/uiw.nvl` gives apps the palette, a text helper, a list row with a
  marker and an accent selection, a scroll bar with an accent-text thumb and
  3-line wheel scrolling, a modal confirm dialog (Enter = yes, Esc = no) and a
  one-line text input with cursor, Backspace, Delete, Enter and Left/Right.
* The window frame, title, focus border, close button, move, resize, minimise,
  maximise and focus stay in `ui.nvl`, where every window already uses them.
  Existing apps keep their own drawing; Notes is the first app that uses the
  new toolkit.

## nvll Notes

* A new desktop icon and start menu entry open a Notes window. The left side
  lists the notes in `/notes/` and the right side edits the selected note.
* Notes are plain files `/notes/<name>.txt`. F2 or Ctrl+S saves, Ctrl+N or N in
  the note list creates a new note with a name prompt, F5 refreshes the list,
  and Delete on a note asks a confirm before removing its file.
* The editor uses its own 6144-byte buffer with cursor, arrows, Home/End,
  Backspace, Delete, Enter, Tab, selection, undo/redo and wheel scroll with a
  scroll bar. Ctrl+A/C/X/V/Z share the kernel clipboard with Editor and
  Terminal. Typing or pasting past 6144 bytes shows a plain-text error.

## Proof

A fresh 64 MiB disk was installed from the 0.3.22 ISO and booted with no disc.
Notes was opened from the desktop icon and from the start menu; a note was
created with Ctrl+N, typed, saved and checked with `cat /notes/shopping.txt`
after a reboot. It was edited and saved with Ctrl+S. Text selected in Notes
was copied and pasted into Terminal with Ctrl+V, written to `/clip.txt` and
read back. Delete asked `Delete note shopping?  Enter = yes, Esc = no`, Esc
cancelled and Enter removed the note. F5 refreshed the list, N in the list
created a new note, and wheel scrolling moved the long note with the scroll
bar. Files, Editor, Terminal and Settings each opened and did one action.
The host test suite has 46 cases, all passing, including `52_uiw`,
`53_notesrules` and `54_notesbuf`.

## Image

* `nvll-os-0.3.22.iso`, 7,751,680 bytes
* sha256 `df43400a727adbeb9eae78691024ef5cbc5d0de37b2ca8fc12392e122fda90af`
* The previous image is `nvll-os-0.3.21.iso`.
