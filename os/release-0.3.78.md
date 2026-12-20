# nvll OS 0.3.78 — Update recovery at boot, growing password wait, and lock gaps at 125%/150%

nvll OS 0.3.78 finishes an interrupted update by itself at boot, makes the wrong-password wait grow, and closes the last lock gaps at scale. If a power cut leaves the pending new kernel and its stored hash on disk and they match, the boot loader swaps them in on that boot, starts the new version and says the update finished. If the new kernel is missing or fails its hash, it drops the temp files, clears the flag, boots the old version and says plainly that the update failed. The first three wrong passwords have no wait; then the wait grows to 30, 60 and 120 seconds and stays at 120 seconds, with the countdown on screen. The real 5-minute idle lock was waited out in QEMU at 125% and 150%, and the recovery-code screen with countdown was shown at 125%.

* **Download:** [nvll-os-0.3.78.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.78.iso)
* **Size:** 10,067,968 bytes (9.6 MB)
* **SHA-256:** `6da0f60b27c9b95a2fbe3e65a0834c0876961954553a9265846eabe95d77cb2e`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`boot-update-recovery-growing-wait`)

## What is new

* **Finish an interrupted update at boot:** the 0.3.78 loader sees a pending `NVLL.FLG`, `NVLL.NEW` and `NVLLN.SHA`. When `NVLL.NEW` matches the stored hash, it finishes the swap on that boot (`NVLL.NEW` to `NVLL.KER`, `NVLLN.SHA` to `NVLL.SHA`, re-check), removes the temp files, starts the new kernel and prints `last update finished: new version is running` on the firmware console, COM1 and the desktop. When the new kernel is missing or fails its hash, it drops `NVLL.NEW`, `NVLLN.SHA` and `BOOTX64.NEW`, clears `NVLL.FLG`, boots the old version and prints `last update failed: old version is running`. Host tests `112_update_boot` cover both decisions. QEMU killed the guest at the swap point of an update from 0.3.77 to 0.3.78; the next boot landed on 0.3.78 with files kept. Both failure paths (missing new kernel and bad hash) booted old 0.3.77 with the failed line.
* **Growing wrong-password wait:** the first three wrong passwords (or recovery codes) have no wait. The fourth waits 30 seconds, the fifth 60 seconds, the sixth and later 120 seconds, until a right password, a recovery-code reset or a reboot. The countdown stays on screen and input stays blocked during the wait. Waiting out a wait keeps the count. The wait and wrong count live in RAM only, so a reboot clears them. Host test `113_lock_wait_grow` covers 1-3 no wait, then 30, 60, 120, 120, recovery reset and right-password reset. QEMU showed the wait at 100%, 125% and 150% (`Wait 29`, `Wait 30`), and at 125% showed the growth `Wait 60`, `Wait 120` and `Wait 120` again.
* **Lock gaps at scale:** the real 5-minute idle lock was waited out in QEMU with no input at 125% (serial `lock idle 306177 ms waited 300,000 ms`; still unlocked at 20:35:08, lock screen at 20:35:33) and at 150% (`lock idle 306577 ms waited 300,000 ms`; still unlocked at 20:35:10, lock screen at 20:35:35). The recovery-code prompt and countdown were shown at 125% (`Wait 29` then `Wait 27`) after four wrong codes.
* **Checksum of the new boot loader:** 0.3.78 `update apply` also stages the ISO's `BOOTX64.EFI` as `BOOTX64.NEW` and swaps it in after the kernel and hash, so later updates bring the new loader. A disk updated from 0.3.77 uses 0.3.77's updater for that step and keeps the old loader for that update.
* **Host tests:** **105 passed, 0 failed**, including updated `110_lock_retry` and `111_lock_recovery` and new `112_update_boot` and `113_lock_wait_grow`.
* **Build:** `.nvl` code lines 64,455; 3,553 functions; kernel 6,004,224 bytes compressed 1,237,385 bytes; ISO 10,067,968 bytes SHA-256 `6da0f60b27c9b95a2fbe3e65a0834c0876961954553a9265846eabe95d77cb2e`. Version 0.3.78 in `os/kernel/ver.nvl`, `os/boot/kernelboot.nvl`, `os/kernel/desktop.nvl` and `os/kernel/browserfetch.nvl`.

## Limits

* QEMU with OVMF at 1024x768 is the proof target; VirtualBox and real hardware were not tested.
* Boot update recovery is in the 0.3.78 loader. Fresh 0.3.78 installs have it. A 0.3.77 disk updated to 0.3.78 keeps the 0.3.77 loader for that update because the 0.3.77 updater only swaps the kernel and hash; 0.3.78's updater stages the new loader for later updates. The interrupted-update proof used a 0.3.77 disk with the 0.3.78 loader in place.
* The growing wait and wrong count are held in RAM only: a reboot clears them. A right password, a recovery-code reset or waiting out a wait keeps the schedule; lock start resets it.
* The recovery code is shown once; old 0.3.76 `/lock.txt` files have no recovery until the password is changed or New recovery code is used.
* Older releases were not re-run separately. The latest proven update path is 0.3.77 to 0.3.78 at 125%.

## Tests and proof

* Host suite: **105 passed, 0 failed**, including `112_update_boot` and `113_lock_wait_grow`.
* QEMU smoke at 100%, 125% and 150% is recorded in `docs/evidence/p76-0.3.78-*`.
* Evidence: `docs/evidence/p76-0.3.78-*`.

## Update and recovery proof details

* **Update path 0.3.77 to 0.3.78 at 125%**: a fresh installed 0.3.77 disk with `/keep78.txt` and note `/notes/update78.txt` ran `update check` (`you have 0.3.77, latest is 0.3.78`), `update download` (10,067,968 bytes, SHA-256 `6da0f60b27c9b95a2fbe3e65a0834c0876961954553a9265846eabe95d77cb2e`, `hash matches the release manifest`) and `update apply` (re-hashed the ISO, wrote/verified `NVLL.NEW` 1,237,385 bytes, swapped kernel and hash). Restart booted 0.3.78. A follow-up 0.3.78 boot at 125% saved desktop 2 with Notes `update78` open and Restart restored it; Terminal `about` printed `nvll OS 0.3.78` and `cat /notes/update78.txt` printed `0.3.78 note survives at 125`. Host checks confirmed `/keep78.txt`, `/notes/update78.txt`, `/settings.txt` and `/lock.txt` byte-identical.
* **Interrupted at the swap point**: QEMU was killed at `swap     NVLL.NEW -> NVLL.KER` on a 0.3.77 disk with the 0.3.78 loader in place. The ESP still held `NVLL.FLG`, `NVLL.NEW` (1,237,385 bytes), `NVLLN.SHA` (64 bytes) and the old kernel. A cold boot with no ISO or network printed `last update finished: new version is running` on the firmware console, COM1 and the desktop, finished the swap, removed the temp files and flag, booted 0.3.78, and kept `/keep78.txt` and `/notes/update78.txt` byte-identical.
* **Failure paths**: with `NVLL.FLG` pending and `NVLL.NEW` missing, and again with a bad-hash `NVLL.NEW`, the cold boot printed `last update failed: old version is running`, removed `NVLL.NEW`/`NVLLN.SHA`/`NVLL.FLG`, and booted old 0.3.77 from `NVLL.OLD`.
* **Smoke**: fresh 0.3.78 disks at 100%, 125% and 150% unlocked and opened Files, Editor, About, Terminal, Settings, Notes, Compress, Read, Player/Video and Browser from the Start menu (11 windows, then the 12-window cap stopped the remaining rows); the boot banner was 0.3.78 at all three scales.
* **Evidence**: 91 files under `docs/evidence/p76-0.3.78-*` in the OS repository (`tests.log`, `build.log`, `iso-sha256.txt`, lock/wait/recovery/idle/update/cut/failure/smoke screenshots, serial logs and verify summaries).
