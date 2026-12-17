# nvll OS 0.3.38 — 150% scale layout pass and Files checks

This release fixes the layout problems found at 150% scale and re-checks
the Files and Editor input paths at 100% scale. There is no palette or
100% layout change.

## Layout bugs fixed

* **Desktop icons under the task bar at 150%**: the desktop used a fixed
  single column of 16 icons at 32 logical rows each. At 150% the logical
  desktop is only 480 pixels high, so the lower icons (Read, Tasks, Journal,
  Today, Search, Board, Tables) were hidden behind the task bar. The icon
  grid now uses `(desktop height - 12) / 64` rows and wraps into columns at
  150% (12 + 88 * column, 12 + 64 * row), so all 16 icons stay above the task
  bar. The 100% layout is unchanged.
* **Start menu clipped above the screen at 150%**: with all six extensions
  enabled the menu had 17 app rows plus the Display row. A fixed 28-pixel row
  made the menu 548 logical pixels high; at 150% the menu top was -76, so
  `nvll OS`, the top rows and the Display row were cut off. The row height is
  now adaptive: 28 when it fits, otherwise `(desktop height - 16 - 44) / rows`
  (23 pixels with 17 apps at 150%). The menu height, hit boxes, drawing and
  centring all use that row height. The full menu now fits from y=14 to the
  task bar at 150%, and it is identical at 100%.
* **Task bar window buttons overlapping the tray at 150%**: window buttons
  kept a fixed 44-pixel width and pushed into the network dot, Settings and
  the clock once five or more windows were open. The button width is now
  limited to the space before the tray (minus a 4-pixel gap), with a 14-pixel
  minimum. Window button text is only drawn when the button is at least
  24 pixels wide, and it is clipped inside the button instead of underflowing
  the clip rectangle. Five open windows now show shortened titles and stop
  before the tray; the tray no longer overlaps.

## Checks at 100%

* **Files Shift+Up/Down range select**: from `article.txt`, two Shift+Down
  presses marked `article.txt`, `data.csv` and `tasks.txt` (`3 marked 5 / 28`),
  and Shift+Up narrowed the range to two files (`2 marked 4 / 28`).
* **Files Ctrl+click toggling**: Ctrl+click on `article.txt` marked one file
  (`1 marked 3 / 28`), a second Ctrl+click on `data.csv` marked two
  (`2 marked 4 / 28`), and a third Ctrl+click on `article.txt` cleared that
  mark again (`1 marked 3 / 28`).
* **Mouse wheel in Files**: a 28-file folder scrolled from `alpha.txt`
  (`1 / 28`) to `data.csv` (`4 / 28`) with the wheel and returned to the top
  on the opposite wheel direction; the scroll bar thumb moved with it.
* **Mouse wheel in Editor**: a 101-line file opened at the end (`Line 088` to
  `Line 100`), scrolled up three lines at a time to `Line 082` to `Line 095`
  with the wheel, and back down to `Line 088` to `Line 098`; the thumb moved.

## Tests and proof

The host suite has 61 cases, all passing (`p24-0.3.38-tests.log`). The build
log is `p24-0.3.38-build.log` (`.nvl` code lines 33,729; ISO 9,553,920 bytes).
A fresh 0.3.38 disk was installed from the final ISO
(`p24-0.3.38-install.log`, `-install.png`) and booted without the disc at
100% and 150% (`p24-0.3.38-boot100.log`, `-boot150.log`,
`p24-0.3.38-100-desktop.png`, `-150-desktop.png`).

At 150% with all six extensions enabled, every surface was captured in
`p24-0.3.38-150-*`: desktop, task bar with five windows, start menu,
Launcher grid and search, Files, Editor, Terminal, Settings (Display, Time,
Network, Storage, About), Notes, Compress, Read, Player, Browser, Tasks,
Journal, Today, Search, Board and Tables. No clipped rows, overlapping title
bars or misplaced footers remain at 150%.

The in-OS update path from a 0.3.36 disk to this live 0.3.38 release was also
re-run. `update check` saw 0.3.38 (9,553,920 bytes), `update download` fetched
the whole image and its SHA-256 matched the manifest, and `update apply`
backed up the old kernel as `NVLL.OLD`, the old hash as `NVLLO.SHA` and the
old loader as `BOOTX64.OLD`, wrote and verified `NVLL.NEW`, then swapped it
in. After a cold boot About showed 0.3.38 and Files still listed the user
files; `/keep.txt` still read `kept across 0.3.36 to 0.3.38 update`. Evidence:
`p24-0.3.38-update-apply.log`, `-update-download.png`, `-update-applied.png`,
`-update-backups.log`, `-update-reboot.log`, `-update-reboot.png`,
`-update-reboot-files.png`. A fresh 0.3.38 guest `update check` against the
live site says `up to date: you have 0.3.38, latest is 0.3.38`
(`p24-0.3.38-update-check.log`, `-update-check.png`). The live site checks
(manifest, ISO SHA-256 and size, kept 0.3.37 / 0.3.36 images and release
notes) are in `p24-0.3.38-site.log`.

## Image

* `nvll-os-0.3.38.iso`, 9,553,920 bytes
* sha256 `52f6f7133da9267188997dddf5f846da6a6e94267e1f94102ac6f1bc01316384`
* The previous image is `nvll-os-0.3.37.iso` (kept), and 0.3.36 / 0.3.35 / 0.3.34 stay online too.

The source repository is updated with this release.
