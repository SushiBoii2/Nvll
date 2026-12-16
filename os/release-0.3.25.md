# nvll OS 0.3.25 — nvll Player

This release adds nvll Player, a small image viewer and WAV player built on the
shared UI toolkit. The update code and the other apps keep their old behaviour.

## nvll Player

* A new Player window (kind 9) has a desktop icon and a start menu entry next
  to Read, Compress, Notes, Files, Editor, Terminal and Settings. Double-click,
  right-click Open and the start menu all open it.
* The left library pane browses disk folders like Read: Enter or a double-click
  opens a folder, Backspace or `..` goes up, the wheel scrolls three rows and
  the scroll bar pages. Folders show `/` and `dir`; regular files show their
  byte size.
* Images: PNG (8-bit gray, RGB, palette, gray+alpha, RGBA; non-interlaced;
  filters 0-4; stored, fixed and dynamic Huffman inflate) and BMP (8-bit
  palette, 24-bit and 32-bit, bottom-up and top-down, 4-byte row padding) are
  recognised by their header bytes, not the file name. Caps are 1 MiB per
  image, 1024 pixels per side and 1,048,576 pixels. A bad image shows
  `open failed: not an image`; an image over a cap shows
  `open failed: image too large`.
* The image is fitted inside the right pane on the dark `0x121016` background,
  keeping its aspect ratio. The footer shows the file name, pixel size and zoom,
  for example `blocks.png  320 x 200  100%`. `+` and `-` step between fit, 100%
  and 200%; arrow keys, Page Up/Down, Home/End, the wheel and the scroll bar pan
  a zoomed image.
* Sound: WAV PCM 8-bit or 16-bit, mono or stereo, at common rates such as 8000,
  11025, 22050 and 44100 Hz. The footer shows the file name, format, length and
  position, for example `tone.wav  22050 Hz 16-bit mono  0:01 / 0:05`. Space
  plays or pauses, `S` or Esc stops, and the progress bar and position move
  while it plays.
* Sound output uses a small AC97 driver (`os/kernel/ac97.nvl`) that finds the
  QEMU AC97 card, sets the mixer and sample rate, builds a buffer descriptor
  list and plays stereo 16-bit PCM converted from the WAV. If no card is found
  the Player says `audio device not found` and the progress bar still runs.
* Any other file shows `open failed: not supported`.
* In Files, Enter on a `.png`, `.bmp` or `.wav` file opens it in Player; Enter
  on other files still opens Editor.

## Proof

A fresh 64 MiB disk was installed from the 0.3.25 ISO and booted with no disc.
Player opened from the desktop icon and from the start menu. A host-made
320x200 PNG with coloured blocks and a 320x200 24-bit BMP were shown fitted
with the right footer; `+` gave 200%, arrow keys panned, and `-` returned to
100%. Moving, resizing, covering with About, raising again and closing left the
other windows clean. A 5-second 22050 Hz 16-bit mono 440 Hz WAV played through
QEMU's AC97 with `-audiodev wav`: the captured wave file has 220,523 stereo
16-bit frames at 44100 Hz, peak 11999, RMS 8476 and about 440 Hz. Pause, resume
and stop moved the progress bar and the captured pause/resume/stop file is
3.08 seconds instead of the full 5 seconds. `/notes.txt` and `/archive.zip`
showed `open failed: not supported`; `/big.png` (2000x2000 header) and
`/huge.png` (1,049,576 bytes) showed `open failed: image too large`. Files
Enter opened `blocks.png` and `tone.wav` in Player. Notes, Read, Compress,
Files, Editor, Terminal and Settings each opened and did one action. The host
suite has 49 cases, all passing, including `57_player` with real PNG fixtures
made by Python `zlib`/`struct`.

## Image

* `nvll-os-0.3.25.iso`, 8,439,808 bytes
* sha256 `667e74b5ea1686a0b92acc7a43ab972d9f5ac3d591b04831a025fde272d5defa`
* The previous image is `nvll-os-0.3.24.iso`.
