# nvll OS 0.3.65 — Launcher on first boot

nvll OS 0.3.65 opens nvll Launcher as the only window on a fresh boot and makes the Launcher Apps list complete.

* **Download:** [nvll-os-0.3.65.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.65.iso)
* **Size:** 9,787,392 bytes (9.3 MB)
* **SHA-256:** `8549358f41a1c3d90ea66a939972566419e34085302e94190ec16ead611efd7b`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`firstboot-launcher`)

## What is new

* **Launcher only on first boot:** a fresh boot now opens nvll Launcher as the only window. No Files window and no About window open by themselves. The fresh-boot plan is in pure `os/kernel/launcherrules.nvl` rules (`lr_boot_count`, `lr_boot_kind`), and `desktop_init` in `os/kernel/desktop.nvl` opens the planned window. The boot tone, the lock screen when a password is set, and the saved wallpapers and virtual desktops stay as they are.
* **Wallpaper in Launcher Apps:** the Apps tab now lists every built-in app except Launcher itself, including nvll Wallpaper, plus all six extensions. That is 18 entries: 12 built-in apps (window kinds 1-10, 18 and 19) and six extensions. Wallpaper is at index 16, About at 17, `lr_kind_name` covers Launcher (11) and Wallpaper (19), and the footer counts 12 built-in apps plus installed extensions.
* **Default apps and extensions checked:** Browser, Notes, Files, Terminal, Compress, Editor, Player and Read are built in and open from the Apps tab. Tasks, Journal, Today, Search, Board and Tables install from Apps, appear after install, and remove cleanly with their files left on disk.
* **One new test:** `96_firstboot` proves a fresh boot plans one Launcher window, the Apps list matches the built-in apps plus the installed extensions from `/extensions.txt`, and Wallpaper is in it. `79_launcher` was updated for the 18-entry list. All older tests still pass.

## Tests and proof

* Host suite: 88 passed, 0 failed (`docs/evidence/p54-0.3.65-tests.log`).
* Build: `.nvl` code lines 48,797; kernel 4,753,920 bytes compressed 961,039 bytes; ISO 9,787,392 bytes with the SHA-256 above (`docs/evidence/p54-0.3.65-build.log`).
* QEMU proof at 100% and 150% on fresh installed 0.3.65 disks (`docs/evidence/p54-*`):
  * 100%: boot showed only the Launcher; Apps opened Files; Tasks installed from Apps, showed `installed`, `13 apps installed`, the Extension installed notice and `tasks` in `/extensions.txt`; Delete + Enter removed it with the Extension removed notice, `12 apps installed`, `not installed` and an empty `/extensions.txt`.
  * 150%: display scale was set once on the installed disk and checked as `scale=150`; a cold boot showed only the Launcher; Apps opened Files; Tasks installed and showed `installed` and `13 apps installed` with `tasks` in `/extensions.txt`.
* Limits left: VirtualBox is still untested on A6 for the current builds; QEMU with OVMF is the tested path. The update download/apply path was not re-run for this release; the latest proven update paths end at 0.3.64. Real-hardware boot was not tested.
