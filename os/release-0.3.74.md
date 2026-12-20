# nvll OS 0.3.74 — Video app

nvll OS 0.3.74 adds the Video app. Video opens uncompressed 24-bit RGB AVI files from Files or its own library, draws frames with the OS's own drawing, plays at a steady rate, and shows a small overlay with the time and the measured frame rate. It keeps the monochrome nvll look with purple only for focus, selection and cursor, and shows double purple focus rings at 100%, 125% and 150%. Player is unchanged and still opens PNG/BMP images and plays PCM WAV sound.

The 15 fps (66 ms per frame) frame budget is confirmed. Video plays **uncompressed 24-bit RGB AVI only**, with **no audio**, **no compressed codecs** and **no other containers**.

* **Download:** [nvll-os-0.3.74.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.74.iso)
* **Size:** 10,035,200 bytes (9.6 MB)
* **SHA-256:** `2caafb5001a9bd4d679bd135774ffa20c80bd06e8289c5d30bdc19c12dc6c203`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`video-app`)

## What is new

* **Video state and parser (`os/kernel/videoplay.nvl`):** a pure module with an AVI RIFF parser for uncompressed 24-bit BI_RGB video (`avih`, `strh` vids/DIB, `strf` BITMAPINFOHEADER, flat `movi` frames and `LIST rec` frames), a frame offset table, BGR to 0xRRGGBB conversion, fit percent up to 400%, plain refusal text and the play/pause/stop/seek/step state machine. The confirmed frame budget is 15 fps (66 ms per frame). Limits: 320x240, 8 MiB, 1200 frames and 1..15 fps.
* **Video UI:** window kind 22 (720x450) with the library on the left and the stage on the right. Frames are drawn with `fb_blit_rgb`; fit up to 400% is drawn by the OS. The overlay shows `time / duration`, file fps, `measured N.N fps` and state. Keys: Space play/pause, S or Esc stop, Left/Right seek 1 second, comma and dot step one frame back or forward, Home/End first or last frame, Tab switches library and stage, and Enter/Backspace/F5/R work in the library. Double purple focus rings show on the focused library or stage at 100%, 125% and 150%. The palette is monochrome with purple only for focus, selection and cursor.
* **Opening files:** Files Enter opens `.avi`, `.mp4`, `.mkv`, `.mov`, `.webm` and `.m4v` in Video, and Video's own library opens any selected file. Video has a desktop icon (second column at 100%), a start menu row, a Launcher entry after Player, Task Manager and speed names, session name `video` and the `nvll-video` icon.
* **Plain limits and refusals:** Video plays uncompressed 24-bit RGB AVI only, with no audio, no compressed codecs and no other containers. It has no playlist, volume control or resume position. Bad files show the reason in plain words: `not an AVI video file`, `unsupported video codec (only uncompressed RGB AVI plays)`, `unsupported colour depth (only 24-bit RGB AVI plays)`, `video is too large (max 320 x 240)`, `no video stream in AVI file`, `unsupported frame rate (must be 1 to 15 fps)`, `video has too many frames (max 1200)`, `video frame is cut short`, `AVI file is damaged or has no video frames`, and `video file is too large (max 8 MiB)`.

## What works and what does not

Works: open a supported AVI from Files or the Video library, play at the confirmed 15 fps budget with a steady measured 15.0 fps, pause, stop, seek one second by key, step one frame forward and back, switch library and stage focus, and show a plain reason for files it cannot play. Player still opens images and plays WAV sound.

Does not work, stated plainly:

* **Uncompressed RGB AVI only:** no compressed codecs (MJPEG, H.264 and others are refused), no other containers (MP4, MKV, MOV, WebM and M4V are refused as not AVI or by the codec gate), and only 24-bit RGB is supported.
* **No audio:** Video plays picture only. It does not decode, sync or play a sound track.
* **No playlist, volume or resume position:** one file plays at a time and each open starts at the first frame.
* **Limits:** 320x240, 8 MiB, 1200 frames, 1..15 fps. Larger files are refused with a plain message.
* **VirtualBox and real hardware:** proven in QEMU with OVMF only. VirtualBox steps are written down but not tested for this release.

## Tests and proof

* Host suite: **98 passed, 0 failed** (`docs/evidence/p70-0.3.74-tests.log`), including new `tests/cases/106_video` for AVI parsing, pixels, fit, refusals and the play state machine.
* Build: `.nvl` code lines 62,952; 3,468 functions; kernel 5,882,880 bytes compressed 1,209,500 bytes; ISO 10,035,200 bytes with the SHA-256 above (`docs/evidence/p70-0.3.74-build.log`).
* QEMU proof at 100%, 125% and 150% on fresh installed 64 MiB disks: opened `/vid.avi` (160x120, 15 fps, 4 seconds, 60 frames) from Files at all three scales and from the Video library at all three scales. The overlay showed **measured 15.0 fps** at all three scales. Play, pause, stop, Left/Right seek and comma/dot one-frame step were proved; double purple focus rings showed on both library and stage at each scale.
* Refusals proved in QEMU: codec refusal at 100%, 125% and 150%; not AVI (`not an AVI video file`), damaged AVI (`AVI file is damaged or has no video frames`) and cut-short frame (`video frame is cut short`) at 100%; and the oversized 8,388,609-byte `/big.avi` refused with `video file is too large (max 8 MiB)`.
* Player regression in QEMU at 100%: `/p.png` still opened in Player, and `/t.wav` (22050 Hz, 16-bit mono, 2 seconds) played through AC97. QEMU captured 86,095 stereo 16-bit frames at 44100 Hz with peak 11999 and RMS 8476; the Player showed WAV format, length and moving position, and pause/stop worked.
* Evidence: `docs/evidence/p70-0.3.74-*`.

## Update path from 0.3.73

The update path from the published 0.3.73 ISO to 0.3.74 is proved in QEMU with OVMF and an e1000 card.

1. Installed 0.3.73 from the published ISO (10,014,720 bytes, SHA-256 `1d2844b6652fe0040dc0ae2b2bb89b45dbb68424d5c39ab08d63ae30416cfbea`) onto a fresh 64 MiB disk, then wrote `/keep74.txt` (66 bytes, SHA-256 `b484899839c7815c551a67e733ec4d52c06ff27bc4f6c36f34f9334d73dbd84a`).
2. Booted the installed 0.3.73 disk with no ISO. `about` showed `nvll OS 0.3.73` with 61,796 `.nvl` code lines and `ls` showed `/keep74.txt`. `update check` read `os/stable-os.json` and reported `you have 0.3.73, latest is 0.3.74` (ISO 10,035,200 bytes).
3. `update download` fetched `nvll-os-0.3.74.iso`, checked its SHA-256 `2caafb5001a9bd4d679bd135774ffa20c80bd06e8289c5d30bdc19c12dc6c203` against the manifest, printed `update hash matches the release manifest`, saved `/nvll-0.3.74.iso` (10,035,200 bytes) and printed `verified /nvll-0.3.74.iso for 0.3.74`.
4. Booted the same disk and ran `update apply`. It read the manifest again, hashed `/nvll-0.3.74.iso` again (`sha256 ... ok`), backed up the old kernel to `NVLL.OLD` (1,187,842 bytes) and the old loader to `BOOTX64.OLD` (56,320 bytes), wrote `NVLL.NEW` (1,209,500 bytes), verified it on disk, and swapped it in (`apply the new system is on the disk; the files are untouched; reboot to finish`).
5. Booted the disk with no ISO and no network card. `about` showed `nvll OS 0.3.74` with 62,952 `.nvl` code lines, and `ls` still showed `/keep74.txt` and `/nvll-0.3.74.iso`. On the host, `/keep74.txt` matched the original bytes and SHA-256, and `/nvll-0.3.74.iso` matched the manifest and the live site ISO SHA-256 `2caafb5001a9bd4d679bd135774ffa20c80bd06e8289c5d30bdc19c12dc6c203`.

Evidence: `docs/evidence/p70-0.3.74-update-*`.
