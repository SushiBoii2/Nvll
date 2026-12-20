# nvll OS 0.3.75 — Shortcut sheet and two Video windows

nvll OS 0.3.75 ships the polish from pieces 71 and 72. Settings section 7 Shortcuts is a scrollable reference sheet of 138 shortcuts in 9 groups (147 display rows). Video can keep up to two windows open at once, and a third open shows `two Video windows at most`. Files now routes `.webm` to Video, and `.webm` and `.mkv` show the plain refusal `open failed: not an AVI video file`.

The look stays monochrome with purple only for focus, selection and cursor. Video limits stay: **uncompressed 24-bit RGB AVI only**, **no audio**, **no compressed codecs**, **no other containers**, and **no playlist or volume**.

* **Download:** [nvll-os-0.3.75.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.75.iso)
* **Size:** 10,051,584 bytes (9.6 MB)
* **SHA-256:** `53ea35bc7efb825e971f3d176880412a4005b88c5364cb4c1a3e8d4a6c00f9cc`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`shortcuts-video-windows`)

## What is new

* **Shortcuts sheet:** Settings section 7 Shortcuts draws a monochrome list from `os/kernel/shortcutrules.nvl` with 138 shortcuts in 9 groups: Windows, Desktops, Text boxes, Files, Read and EPUB, Video, Palette, Clipboard and Power (147 display rows). Purple is used only for focus, selection and cursor. Up/Down moves one row, PgUp/PgDn moves a page, Home/End goes to the first or last row, and Esc closes Settings. Host test `107_shortcuts` parses every row and checks each listed key code against the real handler region for its scope: 138 shortcuts, 9 groups, all key codes handled.
* **Video windows:** up to two Video windows stay open at once, each with its own context and frame buffer. A third open shows `two Video windows at most` and the first two keep working.
* **Files routing:** Files sends `.webm` to Video instead of another app. `.webm`, `.mkv`, `.mov` and `.m4v` show the plain refusal `open failed: not an AVI video file` in Video.

## What works and what does not

Works: open Settings page 7 Shortcuts and scroll it; play a supported uncompressed RGB AVI in Video; open a second Video window; send one `.webm` and one `.mkv` from Files to Video and see the plain refusal.

Does not work or is limited, stated plainly:

* **Video format:** uncompressed 24-bit RGB AVI only, with a 320x240, 8 MiB, 1200 frame and 1..15 fps limit. No compressed codecs (MJPEG, H.264 and others are refused), no audio, and no other containers (`.mp4`, `.mkv`, `.mov`, `.webm` and `.m4v` are refused).
* **Video controls:** no playlist, volume control or resume position. At most two Video windows can be open at once; a third shows `two Video windows at most`.
* **Shortcuts sheet:** it is a reference list, not a new key binding. Not every one of the 138 rows was pressed in QEMU; the host test checks each listed key code against its handler region.
* **150% single Video window:** a single full-width Video window at 150% is taller than the desktop, so its playback overlay and bottom status bar are clipped; the frames still advance. Snap or stack the window to see the overlay.
* **VirtualBox and real hardware:** proven in QEMU with OVMF at 1024x768 only. VirtualBox steps are written down but not tested for this release.

## Tests and proof

* Host suite: **99 passed, 0 failed** (`docs/evidence/p73-0.3.75-tests.log`), including `107_shortcuts`.
* Build: `.nvl` code lines 63,583; 3,496 functions; kernel 5,935,104 bytes compressed 1,225,082 bytes; ISO 10,051,584 bytes with the SHA-256 above (`docs/evidence/p73-0.3.75-build.log`).
* QEMU fresh-disk smoke at 100%, 125% and 150%: Settings page 7 Shortcuts opened and scrolled (top, down, PgDn, End and Home); Video played `/vid.avi` and opened a second Video window; Files selected and sent `cw.webm` and `ak.mkv` to Video and each showed `open failed: not an AVI video file`. At 150% the single full-width Video overlay is clipped, so playback was proved by frame differences across three captures.
* Evidence: `docs/evidence/p73-0.3.75-*`.

## Update path from 0.3.74

This section is filled in after the live update proof against the published 0.3.75 manifest completes.
