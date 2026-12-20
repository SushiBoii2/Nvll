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

The update path from the published 0.3.74 ISO to 0.3.75 is proved in QEMU with OVMF and an e1000 card.

1. Installed 0.3.74 from the published ISO onto a fresh 64 MiB disk. Kept `/keep75.txt` (66 bytes, SHA-256 `bf909734eb0886f693250da3458772ede50a3c28687441121bee228e0e9479da`), created `/notes/keep75.txt` (32 bytes, SHA-256 `eef07e416aa1e7188e959907747e107263d8798995079f6abec3f54ac08a6433`) and saved it in Notes, set `/settings.txt` to `scale=125`, moved `/trashme.txt` (25 bytes, SHA-256 `e4f06c0e85817c2d1d057f166ad7f122e3bcf838d8092ba8f2284ce614f990cd`) to Trash from Files, and saved two desktops in `/session.txt` (desktop 1: Files and Notes; desktop 2: Terminal).
2. Booted the installed 0.3.74 disk with e1000. `about` showed `nvll OS 0.3.74` with 62,952 `.nvl` lines and `ls` showed `/keep75.txt`. `update check` read `os/stable-os.json` and reported `you have 0.3.74, latest is 0.3.75` (ISO 10,051,584 bytes).
3. `update download` fetched `nvll-os-0.3.75.iso`, checked its SHA-256 `53ea35bc7efb825e971f3d176880412a4005b88c5364cb4c1a3e8d4a6c00f9cc` against the manifest, printed `update hash matches the release manifest`, saved `/nvll-0.3.75.iso` (10,051,584 bytes) and printed `verified /nvll-0.3.75.iso for 0.3.75`.
4. `update apply` read the manifest again, hashed `/nvll-0.3.75.iso` again (`sha256 ... ok`), backed up the old kernel to `NVLL.OLD` (1,209,500 bytes) and the old loader to `BOOTX64.OLD` (56,320 bytes), wrote `NVLL.NEW` (1,225,082 bytes), verified it on disk, and swapped it in (`apply the new system is on the disk; the files are untouched; reboot to finish`). Restart saved `/session.txt` with the two desktops and three windows.
5. Cold booted the disk with no ISO and no network card. `about` showed `nvll OS 0.3.75` with 63,583 `.nvl` lines; `ls` showed `/keep75.txt`, `/notes/`, `/trash/`, `/settings.txt` and `/nvll-0.3.75.iso`. On the host, `/keep75.txt`, `/notes/keep75.txt`, `/settings.txt` (`scale=125`/`tz=0`), `/trash/t1/data` and its meta, and the saved two-desktop session were identical to the pre-update state; the cold boot restored desktop 2 with Terminal and desktop 1 with Files and Notes (`keep75` open). The downloaded ISO matched the manifest and the live site ISO SHA-256 `53ea35bc7efb825e971f3d176880412a4005b88c5364cb4c1a3e8d4a6c00f9cc`.

Evidence: `docs/evidence/p73-0.3.75-update-*`.
