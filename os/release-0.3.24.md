# nvll OS 0.3.24 — nvll Read

This release adds nvll Read, a simple, fast, read-only text viewer built on the
shared UI toolkit. The update code, Compress, Notes and the other old apps are
unchanged.

## nvll Read

* A new Read window (kind 8) has a desktop icon and a start menu entry next to
  Compress, Notes, Files, Editor, Terminal and Settings. Double-click,
  right-click Open and the start menu all open it.
* The left library pane browses disk folders. Enter or a double-click opens a
  folder, Backspace or `..` goes up, the wheel scrolls three rows at a time and
  the scroll bar pages. Folders show a `/` marker and `dir`; regular files show
  their byte size.
* The right pane shows a regular text file read-only, wrapped to the window
  width with word wrap at spaces. Text cannot be typed into or deleted. Ctrl+A
  selects all and Ctrl+C copies up to 4,096 bytes to the shared clipboard; there
  are no save keys.
* Wheel scrolls three lines, the scroll bar thumb is `#A585CB` and clicking
  the track pages, Page Up/Down page, Home/End go to the top/bottom and
  Up/Down move one line.
* `+` and `-` change text size between 1x, 1.5x and 2x, keeping the top line
  near the same place. The chosen size is saved in `/settings.txt` as
  `read_scale=100|150|200` and restored on the next boot; a bad value is
  ignored.
* The footer shows the file name, current line and total wrapped lines, and
  the text size, for example `long.txt  45 / 186  1.5x`.
* Plain errors: a file over the 64 KiB cap shows
  `open failed: file is too large`; a file with NUL or control bytes shows
  `open failed: not a text file` and is not opened. Empty files open as an
  empty page with `0 / 0`.
* In Files, Enter still opens a file in Editor as before. `V` opens the
  selected regular file in Read (the Files footer now says `V read`). Read
  saves and restores the shared directory list so Files stays correct.

## Proof

A fresh 64 MiB disk was installed from the 0.3.24 ISO and booted with no disc.
Read opened from the desktop icon (double-click and right-click Open) and from
the start menu. A 93-line file `/docs/long.txt` was created in Terminal with
`write` lines. In Read the library scrolled with the wheel and track click,
`/docs` opened with Enter, Backspace returned to `/`, and `long.txt` showed
wrapped text at 1x. Wheel moved three lines, the scroll bar track paged,
Page Down, Home and End changed the footer line count, and `+`/`-` moved
1x -> 1.5x -> 2x -> 1.5x while keeping the top line near Line 023. After a
reboot Read still opened with 1.5x, and `/settings.txt` held
`read_scale=150`. `/big.txt` (66,024 bytes) showed
`open failed: file is too large`; `/out.zip` (528 bytes) showed
`open failed: not a text file`; `/empty.txt` opened as an empty page. Files
`V` opened `/docs/long.txt` in Read. Notes, Compress, Files, Editor, Terminal
and Settings each opened and did one action. The host suite has 48 cases, all
passing, including `56_read`.

## Image

* `nvll-os-0.3.24.iso`, 8,263,680 bytes
* sha256 `ac9bca26d74e0fc48e5f6bc7376358c8b340e15f5bbcf90b81c2c0828365a280`
* The previous image is `nvll-os-0.3.23.iso`.
