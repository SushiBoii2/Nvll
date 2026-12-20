# nvll OS 0.3.77 — Lock and power at 125%/150%, real idle lock, retry wait and recovery code

nvll OS 0.3.77 closes the lock screen and Power menu gaps at 125% and 150%, waits out the real 5-minute idle lock in QEMU, and adds password safety. The lock screen now adapts to the scale: the clock, password box, error line, Forgot password button, countdown and footer fit fully inside 1024x768 at 125% and 150%. Win+L locks, a wrong password is refused, and the right password unlocks at both scales. Restart from the Start menu restores the session and Shut down exits cleanly at both scales. The real 5-minute idle lock was waited out with no input; the serial log printed `lock idle 306488 ms waited 300000 ms`, and screenshots showed the desktop unlocked at 19:30:37 and the lock screen at 19:30:39. After 3 wrong passwords the lock screen waits 30 seconds and shows the remaining seconds. A one-time 12-hex recovery code is shown once when a password is set, stored only as a salted SHA-256 hash in `/lock.txt`, and the lock screen Forgot password button takes that code to set a new password.

* **Download:** [nvll-os-0.3.77.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.77.iso)
* **Size:** 10,063,872 bytes (9.6 MB)
* **SHA-256:** `ac7217c1f0464e8829a6a585406bd5251238d6c29f93752df3a2069f3c48d59b`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`lock-scale-idle-recovery`)

## What is new

* **Lock and power at 125% and 150%:** on fresh installed 0.3.77 disks with `scale=125` or `scale=150` and a password, boot started on the lock screen with no cut text or buttons; the title, clock, date, password box, error line, Forgot password button and footer all fit. A wrong password was refused plainly, the right password unlocked, and Win+L relocked. Tab moved focus to Forgot password at both scales. Start menu Restart rebooted to 0.3.77 (two boot banners) and session restore brought back desktop 2 (Terminal) and desktop 1 (Files and Terminal). Start menu Shut down exited QEMU rc 0, cleared `/session.txt`, and kept `/keep125.txt`, `/desk2.txt` and `/shut125.txt` at 125% and `/keep150.txt`, `/desk2.txt` and `/shut150.txt` at 150%.
* **Real 5-minute idle lock:** on a fresh installed 100% disk with `/settings.txt` `lock_idle=1` and a password, the screen was unlocked once and then left with no input. The serial log printed `lock idle 306488 ms waited 300000 ms`: the lock fired at exactly 300,000 ms since the last input. Screenshots at 19:30:28, 19:30:34 and 19:30:37 showed the desktop still unlocked; 19:30:39 and 19:30:42 showed the lock screen. It did not lock early.
* **Retry wait after wrong passwords:** after 3 wrong passwords the lock screen enters a plain 30-second wait and shows the remaining seconds (`Too many wrong tries. Wait N seconds...`). Screenshots captured 29 and 27 seconds; during the wait the right password was refused with the countdown (`Wait 21`), and after the wait ended the right password unlocked. Input is blocked during the wait. The wait is kept in RAM only and resets when the lock screen starts, the password unlocks or the wait expires.
* **One-time recovery code:** setting or changing the password shows a one-time code of 12 lowercase hex characters in 4-4-4 groups (`1cd3 55b8 39c0` in the proof). Only a random 16-byte salt (`rsalt=`) and `SHA-256(rsalt bytes + code bytes)` (`rhash=`) are stored in `/lock.txt`, never the plain code; the file is 230 bytes with `nvll-lock 1`, `salt=`, `hash=`, `rsalt=` and `rhash=`. Settings shows whether a recovery code exists and offers New recovery code after the current password for an older 0.3.76 `/lock.txt` that has no recovery hash.
* **Forgot password flow:** the lock screen has a Forgot password button (mouse click or Tab then Enter). A wrong code `deadbeefdead` was refused plainly with `Wrong recovery code`; the right code was accepted, asked for the new password twice, showed the new one-time code `1930 9e8e df84` once, and Enter unlocked to the desktop. The old password was then refused and the new password unlocked. Host checks confirmed `/lock.txt` after recovery verifies `newpass1` and `19309e8edf84` only, with no plain password or code stored. Recovery and countdown screen layout was also checked at 150%.
* **Host tests:** **103 passed, 0 failed**, including updated `86_lock` and new `110_lock_retry` and `111_lock_recovery`.
* **Version:** 0.3.77 in `os/kernel/ver.nvl`, `os/boot/kernelboot.nvl`, `os/kernel/desktop.nvl` and `os/kernel/browserfetch.nvl`; the lock screen footer shows 0.3.77.

## Limits

* QEMU with OVMF at 1024x768 is the proof target; other resolutions were not tested.
* Lock and power were proved at 125% and 150%; the idle lock, retry wait and recovery flow were proved at 100%, with recovery/countdown screens also checked at 150%. A lock screen error or recovery flow at 125% and the idle lock at 125%/150% were not waited out.
* The retry wait is RAM-only: it resets when the lock screen starts, unlocks, or the wait ends. There is no permanent lockout, no delay increase after further wrong tries and no recovery code for an old 0.3.76 `/lock.txt` until the password is changed or New recovery code is used.
* The recovery code is shown once in RAM; if it is lost and the password is forgotten, there is no other recovery path.
* VirtualBox and real hardware were not tested for this release.

## Tests and proof

* Host suite: **103 passed, 0 failed** (`docs/evidence/p75-0.3.77-tests.log`), including `86_lock`, `110_lock_retry` and `111_lock_recovery`.
* Build: `.nvl` code lines 64,377; 3,551 functions; kernel 6,002,688 bytes compressed 1,237,076 bytes; ISO 10,063,872 bytes with the SHA-256 above (`docs/evidence/p75-0.3.77-build.log`).
* QEMU smoke at 100%, 125% and 150%: Files, Editor, About, Terminal, Settings, Notes, Compress, Read, Player, Video, Browser, Task Manager, Wallpaper, Sites, Home and Tables opened from the Start menu at all three scales; Launcher was already open at boot.
* Evidence: `docs/evidence/p75-0.3.77-*`.

## Update path from 0.3.76

The update path from the published 0.3.76 ISO to 0.3.77 is proved in QEMU with OVMF and an e1000 card at **150%**.

1. Installed the published 0.3.76 ISO (SHA-256 `441880c3581af0d05254473462f1e8f659ee6ca1247f8a27f9a2dae4f96c9c8a`) onto a fresh 64 MiB disk. Kept `/keep77.txt` (23 bytes) and `/settings.txt` 15 bytes with `scale=150` and `tz=0`, and in 0.3.76 Terminal made `/notes` and wrote `/notes/update77.txt` (28 bytes, `0.3.77 note survives at 150`).
2. With e1000 at 150%, `update check` printed `latest is 0.3.77, ISO 10063872 bytes` and `you have 0.3.76, latest is 0.3.77`.
3. `update download` read the live manifest, fetched the ISO, checked the hash against the manifest and saved `/nvll-0.3.77.iso` (10,063,872 bytes) with SHA-256 `ac7217c1f0464e8829a6a585406bd5251238d6c29f93752df3a2069f3c48d59b`.
4. After a separate boot at 150% with e1000, `update apply` read the manifest again, re-hashed `/nvll-0.3.77.iso`, wrote `NVLL.NEW` (1,237,076 bytes), verified it, swapped `NVLL.KER` and `NVLL.SHA`, and printed `the new system is on the disk; the files are untouched`.
5. A cold boot with no ISO and no network card started **nvll OS 0.3.77** at **150%**. Terminal `about` showed 64,377 `.nvl` code lines; `ls` showed `settings.txt`, `keep77.txt`, `notes/` and `nvll-0.3.77.iso`; `cat /notes/update77.txt` printed `0.3.77 note survives at 150`; Settings Display showed Scale 150%.
6. Host checks confirmed `/settings.txt` (sha256 `c85dbd12...`), `/keep77.txt` (`5d3886b1...`) and `/notes/update77.txt` (`0308fbfb...`) were byte-identical before and after the update, the downloaded ISO matched the final and live ISO, and QEMU exited rc 0 for each run.

Evidence: `docs/evidence/p75-0.3.77-upd150-*.png`, `p75-0.3.77-upd150*.serial.log`, `p75-0.3.77-update-verify.txt`.
