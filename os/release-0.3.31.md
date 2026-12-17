# nvll OS 0.3.31 — nvll Board

This release adds nvll Board, the fifth real extension. It is a whiteboard you
draw on with the mouse, built on the same UI toolkit and extension mechanism as
nvll Tasks, nvll Journal, nvll Today and nvll Search. The existing apps and the
update code keep their old behaviour.

## nvll Board

* nvll Board is a new window (kind 16). It is not installed by default and
  appears after nvll Search on the Launcher Extensions page.
* Install and remove work like the other extensions: the name is saved in
  `/extensions.txt`, and the desktop icon, start menu row and Launcher grid
  cell appear only when Board is installed. Removing it closes its window and
  removes those three while `/board.bmp` stays on disk.
* Board has a small toolbar above a full-width 640x360 canvas. The canvas is
  drawn with the existing framebuffer blit and fits both 100% and 150% display
  scaling. The toolbar has pen, eraser, clear, save, open, six palette colours
  and thin/thick pen sizes.
* The colours are the nvll background, white, muted grey, dark purple
  `#4A2B6B`, its text tone `#A585CB` and the panel tone. Keys 1..6 pick a
  colour, B pen, E eraser, T size, C clears after a confirm, F2 or S saves,
  F3 or O opens, and F1 shows help in the footer.
* Mouse press, drag and release draw plain straight segments between points.
* Save writes `/board.bmp` as a real 24-bit BMP. Load decodes it and draws it on
  the canvas. A missing file shows `could not open /board.bmp: no such file`;
  a bad file shows `not a valid image: /board.bmp`; other disk problems show
  plain text. The footer shows the current tool, colour and size, and
  `mouse draw, F2 save`.
* The Launcher Apps grid now pages when there are more apps than fit above the
  message line: three columns per row, PgUp/PgDn, wheel and a `page N/M` footer
  indicator, so it never overlaps the footer.

## Proof

A fresh 64 MiB disk was installed from the 0.3.31 ISO and booted with no disc.
Launcher Extensions showed nvll Tasks, nvll Journal, nvll Today, nvll Search
and nvll Board. Board installed (10 apps) and opened with an empty canvas.
Mouse drags drew a white thin line, a dark purple thick line and a light
purple thick line; F1 showed the help line in the footer; C asked to confirm
and Enter cleared the canvas. After saving, the footer said `saved /board.bmp`.
Removing `/board.bmp` and pressing F3 showed `could not open /board.bmp: no
such file`; writing a text file to `/board.bmp` and pressing F3 showed `not a
valid image: /board.bmp`; F2 restored the good file. After reboot Board opened
blank and F3 loaded `/board.bmp` with the drawing back. Files showed
`board.bmp 691254 B` and Enter opened it in nvll Player with the drawing
visible. With all five extensions installed the Launcher showed `14 apps
installed  page 1/2`, PgDn showed `page 2/2` with Search and Board, and the grid
never reached the footer. Removing Board asked `Remove nvll Board?`, closed its
open window, removed its icon, start menu row and Launcher cell (13 apps
installed) and kept `/board.bmp`. Board at 150% scale filled the window width
with toolbar and footer visible, and the eraser cut a gap in a white line.
Tasks, Journal, Today, Search, Notes, Editor, Terminal, Files and Player still
worked. The host suite has 55 cases, all passing, including `63_board` for the
BMP round trip, bad-file errors, line drawing and toolbar key mapping.

## Image

* `nvll-os-0.3.31.iso`, 15,185,920 bytes
* sha256 `78c06bdb21e9a455189563c3716ab1c43c4fd37b13993f4400cb0e918eb7daee`
* The previous image is `nvll-os-0.3.30.iso`.
