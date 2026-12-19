# nvll OS 0.3.57 — On-disk Trash for deleted files

nvll OS 0.3.57 gives Files an on-disk **Trash**. Deleting a file or folder no longer erases it at once: it moves to `/trash` with its original full path and size, survives Restart, and can be restored. The Trash view is opened from a Trash button in Files.

* **Download:** [nvll-os-0.3.57.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.57.iso)
* **Size:** 9,734,144 bytes (9.3 MB)
* **SHA-256:** `2cd764d62092f6dc7968bd9e5f5df11dcf2057ecc548169493e60f35a804e246`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`files-trash`)

## What is new

* **Delete moves to Trash:** In Files, Del or the Delete button opens the confirm `Move N item(s) to Trash?`. Files and folders move with their contents; a marked set moves together as one action. The original is removed only after the Trash copy is complete.
* **On-disk layout:** each item lives under `/trash/t<N>/` with the file or folder tree in `data` and `meta.txt` recording `nvll-trash 1`, `path=`, `name=`, `kind=` and `size=`. The Trash stays on the disk across Restart and cold boot.
* **Trash view:** Files adds a Trash button beside Delete. The root listing hides `/trash` in normal browsing, so Trash items are not opened into apps by accident. The Trash view lists each item with its name, size and original path (`from /...`), scrolls, and shows `Trash is empty` when empty.
* **Restore:** Enter, R or the Restore button puts the selected item back at its original full path, including nested folders and folder contents. If a file or folder with that name exists now, a plain error `restore failed: already exists: <path>` shows and the item stays in Trash. Rename, copy, cut, paste and open in Editor are not offered from Trash.
* **Permanent delete:** Del or Delete inside Trash asks `Delete permanently? <name>` with a confirm. Empty Trash asks once for all items and clears the Trash.
* **Disk safety:** if a move fails (disk full, too many entries at the 256 inode limit, file too large or disk write failed), the partial wrapper is removed, the original stays, and a plain error shows. Compress, Read, Editor and Notes continue to work; `/trash` entries do not break their listings.

## Tests and proof

* Host suite: 81 passed, 0 failed, including new `89_trash` covering move to Trash for a file and a folder, original path kept across nested folders, restore with content, clash refusal leaving the item in Trash, permanent delete, empty Trash, and disk-full and inode-limit failures keeping the original. All 80 existing tests still pass.
* Build: `.nvl` code lines 44,695; kernel 4,542,464 bytes compressed 908,735 bytes; ISO 9,734,144 bytes with the SHA-256 above.
* QEMU fresh-disk proof at 100% and 150%: fresh 64 MiB disk installed from the final ISO and booted with no disc. `/project/info.txt` and `/notes.txt` were created in Terminal; both were marked and deleted to Trash in Files; the Files root showed them gone and hid `/trash`; the Trash view showed both with size and original path. Start menu Restart rebooted and both items were still in Trash. `/project` was restored to `/project` and Read showed `project data` from `/project/info.txt`; it was deleted again, `Delete permanently? notes.txt` removed the file, and Empty Trash cleared the rest to `Trash is empty`. At 150% the same lifecycle was shown: mark two items, move both, Trash view, restore `/project`, delete again and Empty Trash.
* Limits left: Trash items use disk space until emptied; there is no automatic cleanup or Trash size limit beyond the disk; restore never overwrites an existing name; Trash is not encrypted or hidden from Terminal commands; the QEMU proof forced the restart path, while disk-full and inode-limit failures are host-tested (not forced in QEMU); the lock screen password logic, display scaling math and wallpaper maker were not changed; the update path is still proven on 0.3.43 and 0.3.50 at that release and `update apply` had to run in the same session as `update download` in older builds; the real-hardware test was not run.
