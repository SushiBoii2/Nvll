# nvll OS 0.3.76 — Video snap layout, power proof and lock screen password

nvll OS 0.3.76 closes the remaining layout and proof gaps from pieces 71 and 72. Video uses a responsive layout module so a half-width snapped window at 100%, 125% and 150% keeps its time/duration/fps overlay and bottom status bar fully inside, frames keep advancing on left and right halves, and a single full-width Video window at 150% now fits with a one-line overlay. Restart and Shut down were proved from the Start menu and from the Win+K command palette in QEMU, with session restore and clean power-off. The lock screen has a plain password field in Settings stored only as a salted SHA-256 hash in `/lock.txt`. Files routing was proved at 125% and 150% for `.png`, `.wav`, `.txt`, `.csv`, `.zip` and `.avi`.

The look stays monochrome with purple only for focus, selection and cursor. Video limits stay: **uncompressed 24-bit RGB AVI only**, **no audio**, **no compressed codecs**, **no other containers**, and **no playlist or volume**.

* **Download:** [nvll-os-0.3.76.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.76.iso)
* **Size:** 10,053,632 bytes (9.6 MB)
* **SHA-256:** `441880c3581af0d05254473462f1e8f659ee6ca1247f8a27f9a2dae4f96c9c8a`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`video-snap-lock-power`)

## What is new

* **Video snap layout:** new pure module `os/kernel/videolayout.nvl`. The library is 190 logical pixels wide when the app area is at least 560 wide, 140 wide from 440 to 559, and hidden under 440; the stage takes the full width when the library is hidden. The overlay is one line when the stage is at least 424 wide, two lines from 240, else four lines. The footer switches to a short hint and places the right label only when it fits. Host test `108_video_snap_layout` checks the real snap rectangles at 100%, 125% and 150% and the pure layout rules.
* **Video QEMU proof:** snapped left and right halves at 100%, 125% and 150% keep the overlay (time, duration, fps) and bottom status bar fully inside the window. Frame pixel diffs prove advancing frames on both halves at every scale (75,071/75,061 changed pixels at 100%; 145,512/145,465 at 125%; 138,626/140,164 at 150%). A single full-width Video window at 150% shows a one-line overlay and full footer inside (304,398 changed pixels between frames). Snapped half-width windows hide the library at 125% and 150% and use a compact two-line overlay, not stacked full width.
* **Power menu proof:** in QEMU at 100%, Start menu Restart rebooted the machine; session restore brought back two desktops (Files, Terminal and a `Notes` window with `/notes/power76.txt` open on desktop 2), the second boot printed `nvll OS 0.3.76`, and Settings About showed 0.3.76. Start menu Shut down powered the machine off cleanly (QEMU exited with code 0); host checks confirmed `/keep76.txt`, `/notes/power76.txt` and `/shut76.txt` were intact and `/session.txt` was cleared. The Win+K palette Restart and Shut down commands repeated the same path with its own session restore and clean power-off.
* **Lock screen password:** Settings section 5 Lock screen has a plain password field shown as asterisks. The password is 4 to 31 characters, typed twice to set, and can be changed or removed with the current password. Only `/lock.txt` is written: 120 bytes with header `nvll-lock 1`, a 16-byte random salt as 32 hex characters, and `SHA-256(salt bytes + password bytes)` as 64 hex characters. No plain password is stored, shown or logged. Win+L locks; a wrong password shows `Wrong password`; the right one unlocks; with no password set the screen says `No password set: Win+L only hides the screen` and Enter unlocks. After Restart the desktop started on the lock screen and the same password unlocked; `/lock.txt` stayed byte-identical. Host test `109_lock_code` checks the rules, hash, round trip, wrong/right password, no password, change, remove and length limits.
* **Files routing at 125% and 150%:** from Files, Enter opened `.avi` in Video, `.png` in Player, `.wav` in Player, `.csv` in Tables and `.zip` in Compress. `V` opened `.txt` in Read; Files Enter on `.txt` still opens Editor by design. Serial logs recorded `speed open Video`, `Player`, `Player`, `Read`, `Tables` and `Compress` at both scales.
* **Version:** 0.3.76 in `os/kernel/ver.nvl`, `os/boot/kernelboot.nvl`, `os/kernel/desktop.nvl` and `os/kernel/browserfetch.nvl`; the lock screen footer on disk now reads 0.3.76.

## Limits

* QEMU with OVMF at 1024x768 is the proof target for this release; other resolutions were not tested.
* Power menu and palette Restart/Shut down, and the lock screen password flow, were proved in QEMU at 100% only. The 5-minute idle lock timeout was not waited out. The lock password has no recovery and no retry delay.
* Video still has no audio, and the QEMU test had no AC97 card, so `.wav` opened in Player but showed `audio device not found`.
* Files Enter on `.txt` still opens Editor; `V` opens the selected text file in Read.
* VirtualBox and real hardware were not tested for this release.

## Tests and proof

* Host suite: **101 passed, 0 failed** (`docs/evidence/p74-0.3.76-tests.log`), including `108_video_snap_layout` and `109_lock_code`.
* Build: `.nvl` code lines 63,747; 3,513 functions; kernel 5,950,464 bytes compressed 1,227,888 bytes; ISO 10,053,632 bytes with the SHA-256 above (`docs/evidence/p74-0.3.76-build.log`).
* QEMU smoke at 100%, 125% and 150%: Files, Editor, About, Terminal, Settings, Notes, Compress, Read, Player, Video, Browser, Task Manager, Wallpaper, Sites, Home and Tables opened from the Start menu at all three scales; Launcher was already open at boot and focused.
* Evidence: `docs/evidence/p74-0.3.76-*`.

## Update path from 0.3.75

The update path from the published 0.3.75 ISO to 0.3.76 is proved in QEMU with OVMF and an e1000 card at **125%** and at **100%**.

1. Installed 0.3.75 from the published ISO (SHA-256 `53ea35bc7efb825e971f3d176880412a4005b88c5364cb4c1a3e8d4a6c00f9cc`) onto fresh 64 MiB disks. Kept `/keep76.txt` (24 bytes) and `/keep2.txt` (23 bytes), and `/settings.txt` (15 bytes) with `scale=125`/`tz=0` on the 125% disk and `scale=100`/`tz=0` on the 100% disk.
2. Booted the installed 0.3.75 disk with e1000. `update check` reported `you have 0.3.75, latest is 0.3.76` (ISO 10,053,632 bytes).
3. `update download` fetched `nvll-os-0.3.76.iso`, matched the manifest SHA-256 `441880c3581af0d05254473462f1e8f659ee6ca1247f8a27f9a2dae4f96c9c8a`, saved `/nvll-0.3.76.iso` (10,053,632 bytes) and printed `verified /nvll-0.3.76.iso for 0.3.76`.
4. `update apply` read the manifest again, re-hashed the download (`sha256 ... ok`), backed up the old kernel to `NVLL.OLD` (1,225,082 bytes) and old loader to `BOOTX64.OLD` (56,320 bytes), wrote and verified `NVLL.NEW` (1,227,888 bytes), and swapped it in.
5. Cold booted the disk with no ISO and no network card. The boot banner and About showed `nvll OS 0.3.76` with 63,747 `.nvl` lines; `ls` showed `/keep76.txt`, `/keep2.txt`, `/settings.txt` and `/nvll-0.3.76.iso`; Settings Display showed 125% on the 125% disk and 100% on the 100% disk. Host checks confirmed the files were byte-identical before and after (125%: `keep76` SHA-256 `4a01e113...`, `keep2` `b321e80d...`, `settings` `8d15b897...`; 100%: `keep76` `3081beb9...`, `keep2` `7bc38d03...`, `settings` `663760b7...`), and the downloaded ISO matched the manifest and the live site ISO.

Evidence: `docs/evidence/p74-0.3.76-update-*`, `p74-0.3.76-update-verify.txt`.
