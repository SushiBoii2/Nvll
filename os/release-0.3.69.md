# nvll OS 0.3.69 — Home window

nvll OS 0.3.69 adds Home, a built-in window that shows the clock, the date and useful cards fed by real OS data, used with the keyboard. It keeps the monochrome look with purple only for focus and the cursor.

* **Download:** [nvll-os-0.3.69.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.69.iso)
* **Size:** 9,910,272 bytes (9.5 MB)
* **SHA-256:** `83638621da7661b6ebfde5ca4f4e3c4c55159f0b7b61eb20ae94b3624432d64d`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`home-window`)

## What is new

* **Home window:** new built-in app, window kind 21 (`os/kernel/home.nvl` with pure rules in `os/kernel/homerules.nvl`), task bar label `Home`, palette command 32 `Home`, Launcher Apps entry and Start menu entry. Open it from the Start menu, Launcher Apps, the command palette or with Win+H. Launcher now lists 20 entries (14 built-in apps) and About shows 14 built-in apps.
* **Header:** a big 24-hour `HH:MM` clock and the date `Sat 19 Dec 2026` from the system clock, plus `nvll 0.3.69` and `up since HH:MM` from the boot time. The clock updates on the minute while the window is open.
* **Quick apps:** one row for Files, Editor, Terminal, Notes, Sites and Browser. Left and Right move between them and Enter opens the selected app.
* **Recent files:** the last five files touched by Editor, Notes or Files, newest first, with name and folder. Folders and Trash entries are skipped; Enter opens the file in Editor; the card hides when there is nothing to show.
* **Today:** how many tasks are open and how many are done, and the newest journal line with its date. Each line hides when there is nothing to show.
* **Disk and Speed:** Disk shows used and free KiB plus `Sites N/16` when Sites has sites. Speed shows boot ms and the number of open windows.
* **Keyboard and focus:** Tab and Shift+Tab move between cards, Left and Right move inside a card, Enter acts and F5 reloads the numbers. Every card has a visible purple focus ring at 100%, 125% and 150%. Empty cards collapse cleanly with no gap, and the window keeps the existing max size, 12 window slots, snapping, session restore and dirty-close rules.
* **Open Home at boot:** Settings, Display has an **Open Home at boot** toggle (On/Off, or H on the keyboard), saved in `/settings.txt` as `homeboot=1` or `0`, default off. When on, a fresh boot opens Home instead of the Launcher; when off, the Launcher stays the default.
* **Rules and tests:** new pure rules `os/kernel/homerules.nvl` hold recent files, quick-app mapping, task and journal parsing, disk/site and speed text, clock/date/boot formatting and the boot choice. New test `101_home` covers recent order and filtering, task counts, the newest journal line, hidden empty disk/site lines, the boot setting load and save, and the quick-app mapping. Launcher, About, palette, icon, Task Manager, speed and first-boot tests are updated for kind 21 and command 32. All older tests pass.

## Tests and proof

* Host suite: 93 passed, 0 failed (`docs/evidence/p58-0.3.69-tests.log`).
* Build: `.nvl` code lines 54,256; kernel 5,395,456 bytes compressed 1,084,157 bytes; ISO 9,910,272 bytes with the SHA-256 above (`docs/evidence/p58-0.3.69-build.log`).
* QEMU proof at 100%, 125% and 150% on fresh installed 64 MiB 0.3.69 disks (`docs/evidence/p58-0.3.69-100-*`, `-125-*`, `-150-*`):
  * Default boot opened the Launcher (`-0-boot-launcher.png`). Win+H opened Home showing the clock, date, `nvll 0.3.69` and `up since` (`-1-home.png`).
  * Right then Enter in Quick apps opened Editor; Ctrl+T, typing, Save As `/home-proof.txt`, a second line and Ctrl+S saved the file (`-2-saveas.png` to `-4-editor-edited.png`). Win+H showed `home-proof.txt` in Recent files with folder `/` (`-5-home-recent.png`), Tab focused the card with its purple ring and Enter reopened the file with both lines (`-6-home-recent-focus.png`, `-7-editor-reopened.png`).
  * The command palette opened Tasks; two tasks were added and one marked done (`-8-tasks.png`). Home showed Open tasks 1, Done today 1 and the journal line `2026-12-19: Today I built Home` (`-9-home-counts.png`).
  * The command palette opened Settings, Display; Open Home at boot started Off and H turned it On with `Home at boot saved: on` (`-10-settings-display.png`, `-11-settings-homeboot-on.png`). The disk extracted `homeboot=1` (`-settings-on.txt`).
  * A fresh boot with no disc opened Home showing real boot ms and the open window count (`-12-reboot-home.png`). H then turned Open Home at boot Off (`-13-settings-homeboot-off.png`) and the next boot opened the Launcher (`-14-reboot-launcher.png`); the disk extracted `homeboot=0` (`-settings-off.txt`).
  * Focus tour shots show the purple ring on every card at 125% and 150% (`-12a..12c`, `-9a..9d`). Extracted `/home-proof.txt` and `/tasks.txt` match the edits.
* Limits left: recent files are kept in memory for the session only, like Launcher recent apps, and are cleared on reboot. Headless QEMU pointer movement did not move the pointer here, so the On/Off buttons and card clicks were host-checked while QEMU used the H key and keyboard paths. The 12-slot, snap and dirty-close rules were kept unchanged and covered by the existing host tests, not re-proven in QEMU for Home. VirtualBox is still untested on A6 for the current builds; QEMU with OVMF is the tested path, and real-hardware boot was not tested. The update download/apply path was not re-run for 0.3.69.
