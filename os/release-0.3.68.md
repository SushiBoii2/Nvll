# nvll OS 0.3.68 — Sites app

nvll OS 0.3.68 adds Sites, a small built-in app that makes simple local websites inside the OS in nvll style. It keeps the monochrome look with purple only for focus, selection and the cursor.

* **Download:** [nvll-os-0.3.68.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.68.iso)
* **Size:** 9,889,792 bytes (9.4 MB)
* **SHA-256:** `9dc8d9ec2ec43a3b4d3f9446376ef5c0da430c1023877cf9c6b2c9343b79d461`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`sites-app`)

## What is new

* **Sites window:** a new built-in app, window kind 20 (`os/kernel/sites.nvl`), with the task bar label `Sites`, palette command 31 `Sites`, a Launcher Apps entry and a Start menu entry. Launcher now lists 19 entries (13 built-in apps) and the About text says 13 built-in apps. The app is built in, not an extension.
* **Storage:** each site lives in `/sites/<slug>/index.html` with `/sites/<slug>/meta.txt` holding `title=`, `created=` and `updated=`. Slugs use lower case letters, digits and dashes from the title and are made unique with `-2`, `-3` and so on. Sites keeps at most 16 sites and shows `site limit reached: max 16 sites` at the cap; a bad name, a full disk or a file over 64 KiB gets a plain refusal message.
* **Two panes:** the left list shows each site with its title, updated date, `index.html` and folder slug. The right pane has the title field, a wrapped plain text HTML editor with typing, backspace, arrows, Home/End, Enter and scrolling, plus Save (F6) and Preview (F5). Preview opens the saved page in a Browser window (kind 10), which draws it as a local file.
* **Starter template and actions:** New uses one plain starter page with the title as H1 and the paragraph `Start writing here.` in nvll colours, with no purple. Rename changes the title in `meta.txt` only and keeps the folder. Delete asks `Delete site <title>? Enter to delete, Esc to cancel` before it removes the folder and its file. Save shows a notice; a dirty editor shows `*` in the title, and closing the window, Restart or Shut down while dirty ask Save, Discard or Cancel like Editor.
* **Keyboard and focus:** Tab moves between the list, title field, text and buttons; Enter picks a site; F5 previews; F6 saves; Esc backs out of a confirm. Every control has a visible purple focus ring at 100% and 150%. One keyboard fix came from QEMU: the New site prompt has its own input buffer so a Browser path cannot leak into it after Preview.
* **Clean rules and tests:** new pure rules and storage module `os/kernel/sitesrules.nvl` and UI `os/kernel/sites.nvl`; `browserui.nvl` adds `browser_open_file`; Launcher, palette, session, speed, Task Manager, UI and app icon tables are updated for kind 20 and 21 icons. New test `100_sites` covers slug making and uniqueness, the cap, `meta.txt` save and load, rename keeping the folder, delete removing the folder and its file, the 64 KiB limit and the refusal cases. All older tests pass.

## Tests and proof

* Host suite: 92 passed, 0 failed (`docs/evidence/p57-0.3.68-tests.log`).
* Build: `.nvl` code lines 53,205; ISO 9,889,792 bytes with the SHA-256 above (`docs/evidence/p57-0.3.68-build.log`).
* QEMU proof at 100% and 150% on fresh installed 64 MiB 0.3.68 disks (`docs/evidence/p57-0.3.68-*`):
  * At 100%: opened Sites, made `My Site`, typed `Hello from Sites.`, saw the dirty `*` and the Save/Discard/Cancel prompt, cancelled with Esc showing `close cancelled`, saved with F6 showing `saved my-site/index.html`, previewed with F5 in Browser showing `/sites/my-site/index.html` and the rendered page, returned to Sites, renamed to `Renamed Site` keeping `/sites/my-site`, made same-title sites to see `/sites/renamed-site` and `/sites/renamed-site-2`, confirmed Delete with the exact prompt and saw `deleted site: Renamed Site` and the folder gone from the list.
  * Rebooted the installed disk with no disc: the remaining sites were still listed, and a new `Renamed Site` got `/sites/renamed-site-2`.
  * At 150%: repeated the site, type, save, preview in Browser, rename, same-title `-2`, delete confirm and delete flow with visible focus rings. The 150% disk was installed with `install yes` and set with `scale 150` (`p57-0.3.68-150-setup.png`).
  * Small cap: a temporary build with `sr_max_sites = 2` showed `Sites 2/2` and `site limit reached: max 2 sites` (`p57-0.3.68-cap2-limit.png`); the final image was rebuilt with the cap restored to 16.
* Limits left: the 64 KiB editor limit, bad name, disk full and the 16-site cap UI messages are covered by `100_sites` on the host; QEMU showed the cap message only with the temporary cap of 2, and did not fill the disk or type a 64 KiB file. The small-cap ISO is not published. VirtualBox is still untested on A6 for the current builds; QEMU with OVMF is the tested path, and real-hardware boot was not tested. The update download/apply path was not re-run for 0.3.68. Headless QEMU pointer moves did not move the pointer here, so mouse clicks on Sites controls were host-tested only; the keyboard paths were shown in QEMU.
