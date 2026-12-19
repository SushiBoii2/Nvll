# nvll OS 0.3.67 — Files split panes and disk map

nvll OS 0.3.67 adds split panes and a disk map to Files, while keeping the monochrome look with purple only for focus, selection and the cursor.

* **Download:** [nvll-os-0.3.67.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.67.iso)
* **Size:** 9,832,448 bytes (9.4 MB)
* **SHA-256:** `db9b285a579a7521e285e65a6c9edc90f452fcf881a3bdde40150e41cd4914c7`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`files-split-map`)

## What is new

* **Split panes in Files:** F9 opens a second pane beside the first. Each pane has its own folder, its own tabs, selection, scroll position and a small header with its path. The active pane has the purple underline and gets the keyboard. Tab and Shift+Tab switch between the panes while split is on, and F9 off returns to one pane and keeps the first pane's folder and tabs.
* **Copy and move across panes:** F6 copies the selected files, folders or multi-selection into the other pane's folder; Shift+F6 moves them. A name that already exists in the target gets ` (2)` before the extension, for example `report (2).txt`. Moving a folder into itself or into its own child is refused with the plain notice `move failed: folder into itself`.
* **Both panes keep every Files feature:** tabs, search, preview of the active pane's selection, Trash, rename, delete, new folder and the missing-folder fallback notice work in both panes. Each pane keeps up to 8 tabs and its own folder, selection, scroll and search query.
* **Disk map:** the Map button in the Files header and palette command 30 `Files map` open a two-level treemap of the whole filesystem. Each rectangle is sized by the bytes of the files under it, folders are drawn as parents with their children inside, labels show only when a rectangle is wide enough, empty folders show as small plain boxes, and the footer shows used and free space. Arrow keys move the selection over siblings, the selected rectangle gets a purple 2 px outline, Enter opens that folder or file in Files, and Escape closes the map. If the window is too small for the map, Files shows a plain list of the top 12 folders by size instead.
* **Clean rules:** new pure modules `os/kernel/filepanes.nvl`, `os/kernel/filemap.nvl`, `os/kernel/diskmap.nvl` and `os/kernel/filetransfer.nvl` hold split state, numbered copy names, folder containment checks, treemap layout/list rules and transfer logic. `os/kernel/filetabs.nvl` now has 24 keys so pane 1 keeps its own tabs under uid + 12; `os/kernel/nvlfs.nvl` adds `fs_tree_bytes`; `os/kernel/kbd.nvl` maps F9 (`0x114`), Shift+F6 (`0x118`) and Shift+Tab (`0x126`); `os/kernel/paletterules.nvl` adds command 30 `Files map`.
* **Two new tests:** `98_files_split` checks split toggle state, per-pane folder and tab memory, ` (2)` naming and refusal of a folder move into itself or its own child. `99_disk_map` checks that treemap rectangle totals equal the used bytes and checks the top-12 list fallback shape. All 89 older tests still pass.

## Tests and proof

* Host suite: 91 passed, 0 failed (`docs/evidence/p56-0.3.67-tests.log`).
* Build: `.nvl` code lines 51,149; kernel 4,954,624 bytes compressed 1,006,130 bytes; ISO 9,832,448 bytes with the SHA-256 above (`docs/evidence/p56-0.3.67-build.log`).
* QEMU proof at 100% and 150% on fresh installed 64 MiB 0.3.67 disks with fixtures under `/docs`, `/docs/sub`, `/docs/empty` and `/notes` (`docs/evidence/p56-0.3.67-*`):
  * Split on with pane 0 tabs `/docs` and `/notes` and pane 1 tabs `/docs/sub` and `/notes`; copied `/docs/report.txt` into `/notes` showing `copied report (2).txt` and the new `report (2).txt` in the target; moved `/docs/alpha.txt` into `/notes` showing `moved alpha.txt`; tried to move `sub/` into `/docs/sub` and saw `move failed: folder into itself`.
  * Opened the disk map from palette command 30, moved the selection with Left from `speed.txt` to the `notes` folder, pressed Enter to open `/notes` in Files, opened the map again, closed it with Escape, and pressed F9 off to return to one pane keeping `/docs` and its tabs. The 150% disk held `scale=150 tz=0` (`p56-0.3.67-150-settings.txt`).
  * Extra 100% check (`p56-0.3.67-extra-*`): marked two files with Space and F6 copied both with `copied 2 items` producing `report (2).txt` and `alpha.txt`; in pane 1 toggled F8 preview showing `report.txt`, `17 B`, `/notes/report.txt` and searched `plan` showing `1 match` with `plan.txt` preview.
* Limits left: VirtualBox is still untested on A6 for the current builds; QEMU with OVMF is the tested path, and real-hardware boot was not tested. The update download/apply path was not re-run for 0.3.67; the latest proven update paths end at 0.3.64. Headless QEMU pointer moves did not move the pointer here, so clicking the Map button and tab panes with the mouse were host-tested only; the keyboard split, transfer and map paths were shown in QEMU. The small-window top-12 list fallback, the disk-map labels on small rectangles, and rename/delete/Trash/new-folder/fallback notices in the second pane were host-tested only.
