# nvll OS 0.3.55 — 125% display scaling

nvll OS 0.3.55 adds 125% as a third display scale beside 100% and 150%.
Settings, Display offers 100%, 125% and 150%, and 125% is saved as
`scale=125` in `/settings.txt`.

## What changed

* **Scaling engine**: `os/kernel/scalemath.nvl` holds the pure integer and
  fixed-point rules. `sc_valid` accepts 100, 125 and 150; `sc_map(v,pct)` is
  `floor(v*pct/100)`; `sc_unmap(p,125)` is `(p*4+3)/5`, the logical pixel whose
  cell holds a physical pixel; and `sc_logical(1024,125)` rounds up to an
  **820x615** logical screen (820x579 above the 36 px task bar). 100% and 150%
  keep their exact old formulas.
* **Sharp text and borders**: the existing 8x16 bitmap font is drawn with
  whole-pixel nearest-neighbour cells mapped through `sc_map`. At 125% one cell
  is 10x20 physical pixels with 1 or 2 px cell columns (at 150% it is 12x24), so
  text, 1 px borders and 16 px icons stay sharp with no fractional fonts or
  blur.
* **Hit testing**: the pointer (`ui_mx`/`ui_my`) and blitting (`fb_blit_rgb`)
  use the same inverse mapping, so clicks, drag, wheel, hit boxes, resize
  handles, scroll bar tracks, task bar, start menu, palette, notices, lock
  screen, context menus and snap edge bands all use the same scaled
  coordinates. There are no dead zones or offset clicks.
* **Settings**: Display shows 100%, 125% and 150% buttons; 125% is selectable
  by mouse or Left/Right and Enter and saved as `scale=125`. Old disks with
  `scale=100` or `scale=150` load, old files without a scale default to 100,
  and invalid values fall back to 100. Switching 125% <-> 150% keeps the saved
  100% window rectangles. The shell `scale` command accepts 100, 125 or 150.
* **Layout**: the desktop, icons, task bar, start menu with all extensions,
  windows, Files, Editor, Terminal, Settings, Notes, Compress, Read, Player,
  Browser tabs, Launcher Home and Apps, Task Manager, Tasks, Journal, Today,
  Search, Board and Tables were checked at 125%; 100% and 150% were re-checked.
  Tables long cells remain readable in the footer cell view with
  Shift+Left/Right horizontal scroll.

## Tests and proof

* Host suite: 79 passed, 0 failed, including new `87_scale` covering the 125%
  mapping, inverse and logical size, invalid scale fallback and the `scale=125`
  settings round trip.
* Build: `.nvl` code lines 42,902; kernel 4,338,176 bytes compressed 867,125
  bytes; ISO 9,693,184 bytes with SHA-256
  `75a19338f670d338810248a71033aa31b0a09e44c75f34086457990e47594fa4`.
* QEMU from a fresh 64 MiB disk installed from the final ISO: the 125% button
  was clicked in Settings and the desktop redrew; Files, Editor, Browser,
  Launcher and Task Manager opened; the Task Manager Performance tab was
  clicked; About was dragged with the mouse; Editor typed and saved
  `/scale125.txt` through F2 Save As; and a Restart rebooted with Settings
  still on 125%. Extracting `/settings.txt` from the disk read `scale=125` and
  `/scale125.txt` read `scale 125 saved ok`.
* Update path: still proven on 0.3.43 and 0.3.50 at that release on an installed disk.
  `update apply` had to run in the same session as `update download` in older builds.

## Limits left

* 125% uses whole-pixel cells, so glyph pixel widths alternate between 1 and
  2 px; there are no fractional font sizes.
* At 125% and 150% the Launcher button is icon-only and narrow task bar window
  buttons use the existing compact two-letter labels.
* The update path is proven on 0.3.43 and 0.3.50 at that release; `update apply` had to run in the same session as `update download` in older builds.
