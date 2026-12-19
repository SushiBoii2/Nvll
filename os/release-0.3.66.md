# nvll OS 0.3.66 — Files tabs, search and preview

nvll OS 0.3.66 gives Files a tab bar, a search box and a preview pane, while keeping the monochrome look with purple only for focus, selection and the cursor.

* **Download:** [nvll-os-0.3.66.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.66.iso)
* **Size:** 9,805,824 bytes (9.4 MB)
* **SHA-256:** `6519b595d0a8a6b5cf7e66f07d1581edfe7fd2088e17bea5891f0d630a6d79d8`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`files-tabs-preview`)

## What is new

* **Tabs in Files:** each Files window holds up to 8 tabs. The tab bar shows the folder name on each tab and a purple underline on the active tab. Ctrl+T opens a new tab at the current folder; Ctrl+W closes the active tab (the last tab stays open and resets to `/`); Ctrl+Tab and Ctrl+Shift+Tab switch tabs; clicking a tab also switches to it. Each tab keeps its own folder, selection, scroll position and search query, and the window title shows the active tab's folder.
* **Search box:** under the tab bar, the search box filters the active tab's folder by name with a case-insensitive substring match and shows a match count. Esc or Clear empties it and shows all entries. Typing in the search box does not trigger the old type-ahead jump, and the parent `..` row is hidden while a search is active.
* **Preview pane:** F8, the small Preview header button or palette command 29 `Files preview` toggles a pane on the right of Files. It is about a third of the window wide and full height, and takes the full window width below 480 px. A selected text file shows its name, size and full path, then the first 4 KiB (4096 bytes) of wrapped text; other files show the exact words `not text`. A selected folder shows its name, path and entry count. With nothing selected the pane says `select a file`.
* **Kept working together:** Trash, rename, delete, new folder, multi-select, copy/cut/paste and error messages work with tabs, search and preview. Deleting or renaming in one tab does not confuse the others; a tab pointing at a renamed or deleted folder falls back to `/` with the plain notice `folder no longer exists - back at /`.
* **Clean rules:** new pure module `os/kernel/filetabs.nvl` holds per-window tab state (paths, selection, scroll, query), search filter and count helpers, folder labels, tab geometry and preview width, mode and limit rules. `os/kernel/nvlfs.nvl` adds `fs_dir_count(path)` without changing `fs_list_*`; `os/kernel/kbd.nvl` adds F8 (`0x113`); `os/kernel/paletterules.nvl` adds command 29 `Files preview` (`pr_act_preview_files = 12`, `pr_cmd_max = 30`); `os/kernel/desktop.nvl` and `os/kernel/ui.nvl` wire the tab bar, search, pane, title and fallback.
* **One new test:** `97_files_tabs` proves tab create/close/switch state, per-tab folder memory, search filter and count, preview data for text, folder and binary files (and nothing selected), tab hit geometry and preview width/limit rules. The palette expected counts in `83_palette`, `88_wallpaper` and `95_markdown` were updated. All 88 older tests still pass.

## Tests and proof

* Host suite: 89 passed, 0 failed (`docs/evidence/p55-0.3.66-tests.log`).
* Build: `.nvl` code lines 49,810; kernel 4,819,968 bytes compressed 979,527 bytes; ISO 9,805,824 bytes with the SHA-256 above (`docs/evidence/p55-0.3.66-build.log`).
* QEMU proof at 100% and 150% on fresh installed 64 MiB 0.3.66 disks (`docs/evidence/p55-*`):
  * Both scales, with fixtures under `/docs` and `/notes`: opened Files, made two tabs at `/docs` and `/notes`, switched back with Ctrl+Tab, searched `rep` (1 match), previewed `report.txt` (61 B, two lines of wrapped text) with F8, previewed folder `sub` (`/docs/sub`, 1 entry), maximized the window for the wide right-hand pane, closed the docs tab with Ctrl+W leaving the notes tab, and closed the last tab so it reset to `/` with `last tab reset to /`. The 150% disk held `scale=150 tz=0` (`p55-0.3.66-150-settings.txt`).
  * Rename/deleted-folder fallback: a third fresh disk opened a tab at `/notes`, renamed `/notes` to `/plans` from the other tab (notice `renamed to plans`), then switched to the tab pointing at `/notes`; it fell back to `/` with `folder no longer exists - back at /`, and preview still showed the selected root file (`p55-0.3.66-fallback-*`).
* Limits left: VirtualBox is still untested on A6 for the current builds; QEMU with OVMF is the tested path, and real-hardware boot was not tested. The update download/apply path was not re-run for 0.3.66; the latest proven update paths end at 0.3.64. Headless QEMU pointer moves did not move the pointer here, so clicking tabs and the Preview button and the palette command were host-tested only, while F8 and the keyboard tab, search and preview paths were shown in QEMU. Binary `not text` preview, narrow windows below 480 px and the 4 KiB truncation were host-tested only.
