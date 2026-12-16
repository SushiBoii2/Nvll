# nvll OS 0.3.17 — files and editor

This release makes Files and Editor do real work with files on the disk.

## Files

* Enter on a file opens it in the Editor window. Enter on a folder still opens
  the folder.
* Each list entry shows its name and size (folders show `dir` and a trailing
  `/`), and the path bar shows the current folder.
* **F2** renames the selected entry with a small dialog. **Delete** removes it
  after a confirm dialog: Enter deletes, Esc cancels.
* **N** makes a new folder in the current folder. **F5** or **R** refreshes the
  list.

## Editor

* Arrow keys, **Home**, **End**, **Page Up** and **Page Down** move the cursor.
* Typing, **Backspace**, **Delete**, **Enter** and **Tab** edit the buffer.
* The cursor is a visible block; long lines scroll horizontally to keep the
  cursor in view; long files scroll vertically.
* The title shows the open file name, with `*` when there are unsaved changes.
* **F2** saves the open file. **F3** opens Save As: type a name or a path, Enter
  saves, Esc cancels. **F4** opens an empty buffer and Save As names it.

## Plain-text errors

* `file not found: <path>`
* `name too long (max 31 characters)`
* `name already exists: <name>`
* `disk full` and `file is too large for the disk` from a failed write
* `that is a folder: <path>`, `folder not found: <path>`,
  `folder is not empty: <name>`

## Proof

A typed file was saved to an installed 64 MiB disk, the machine was rebooted,
and `cat /notes.txt` printed the text from the shell. Rename, delete, new
folder, refresh, open and the error dialogs were shown from the Files window
on the same installed disk; the screenshots are in `docs/evidence/` with the
`files-editor-0.3.17-` prefix.

## Image

* `nvll-os-0.3.17.iso`, 6,506,496 bytes
* sha256 `f58bbcffda5dcdf66cfe9650b73eade01c0c5e9c0a68f06c4b221b43fbc6b827`
* The previous image is `nvll-os-0.3.16.iso`.
