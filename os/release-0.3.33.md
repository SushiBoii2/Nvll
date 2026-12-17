# nvll OS 0.3.33 — nvll Tables

This release adds the sixth extension, nvll Tables, a small CSV spreadsheet
editor built on the neutral `uiw.nvl` interface. Install it from the Launcher
Extensions page, open a `.csv` file from its file list and edit it in a grid.

## What it does

* Window kind 17, listed after nvll Board on the Launcher Extensions page. It
  is not installed by default. Installing saves `tables` in `/extensions.txt`
  and adds its desktop icon, start menu row and Launcher cell. Removing it
  asks first, closes its window and keeps the files on disk.
* Starts with a file list: folders first, then `.csv` files, then other files
  marked `not csv`. Enter opens a `.csv`, folders navigate, Backspace goes to
  the parent, R or F5 refreshes, and the wheel, PageUp/PageDown and scroll bar
  move the list. Files Enter on a `.csv` opens Tables when installed, and
  Editor otherwise.
* The grid uses the 0.3.32 neutral palette: raised grey header row, neutral
  body and borders, and purple only on the selected cell, focus and text
  cursor. Arrow keys move the selected cell; PageUp/PageDown, the wheel and a
  scroll bar appear when rows overflow the window.
* Enter or F2 edits the selected cell in place; Enter confirms and Esc
  cancels. A printable character also starts an edit. A adds a row at the end,
  D deletes the selected row after a confirm dialog (the header row is
  protected), and S sorts the whole table by the selected column, A to Z and
  again for Z to A. The footer shows `sort: <header> A-Z`, `sort: <header>
  Z-A` or `sort: none`.
* Ctrl+S saves back to the same `.csv`; F2 saves when there are unsaved
  changes and edits the selected cell when the table is clean. Fields with
  commas or quotes are written quoted, with `""` for an embedded quote. A `*`
  marks unsaved changes.
* Plain error lines: `open failed: not a CSV file`, `open failed: file is too
  large`, `open failed: file is empty`, `open failed: too many rows`,
  `open failed: too many columns`, `open failed: cell is too long`,
  `could not save: disk write failed` and `could not save: table is too
  large`.

## CSV rules and limits

* Comma-separated, first line is the header row.
* Quoted fields may contain commas and escaped quotes (`""`); LF and CRLF line
  endings are both accepted.
* Ragged rows are padded to the widest row; a trailing newline does not add a
  row.
* Limits: 64 KiB file, 128 rows including the header, 8 columns, 120 bytes per
  cell. Quoted fields may not contain line breaks.

## Tests and proof

The host suite has 57 cases, all passing. The new `65_tables` case covers CSV
parse and write round trips, quoting, sorting, row add and delete, header
protection and the error codes; `59_extensions` covers the six-extension list
and Tables install/remove.

A fresh 64 MiB disk was installed from the 0.3.33 ISO and booted with no disc.
Tables was installed from Launcher Extensions (10 apps installed) and opened
from the desktop and start menu. `/data.csv` was opened in the grid; Bob's
score was edited from 3 to 4, a row `Zoe,Oslo,6` was added, the table was
sorted by name A-Z and Z-A, Eve's row was deleted after the confirm dialog,
and Ctrl+S saved (`saved /data.csv`, no `*`). After reboot the grid showed the
saved changes: Bob 4, Zoe added, Eve gone, sorted A-Z. `/quoted.csv` showed
quoted commas and `""` escapes, and a saved row with `X,Y` and `Z"Q` reopened
correctly. `/many.csv` showed the scroll bar and PageDown. `/empty.csv` and
`/note.txt` showed `open failed: file is empty` and `open failed: not a CSV
file`. Removing Tables asked first, closed its open window, removed its icon
and kept the files. Screenshots at 100% and 150% showed the neutral grid with
purple only on selection, focus and the cursor.

## Image

* `nvll-os-0.3.33.iso`, 15,581,184 bytes
* sha256 `34a32c6daf5412ddb559bbc495c740e4211c12cdc1d9a1bd7b71227b0a50d388`
* The previous image is `nvll-os-0.3.32.iso`.
