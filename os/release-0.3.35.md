# nvll OS 0.3.35 — safe updates with rollback

This release makes the update path safe when power is cut in the middle of an
apply, and proves two updates in a row on one disk. The EFI system partition
now carries a small stable loader stub and a compressed kernel file, so the
old kernel can be kept as a backup and restored if the new one does not check
out.

## What changed

* **Stable loader stub**: `\EFI\BOOT\BOOTX64.EFI` is now a small loader. It
  reads `NVLL.KER` and `NVLL.SHA`, checks the SHA-256, inflates the kernel and
  starts it with UEFI `LoadImage`/`StartImage`. The kernel itself is
  `\EFI\BOOT\NVLL.EFI` in the ISO, stored compressed as `NVLL.KER` on the EFI
  partition.
* **Backup before apply**: `update apply` copies the old kernel, hash and
  loader to `NVLL.OLD`, `NVLLO.SHA` and `BOOTX64.OLD` before it changes
  anything.
* **Temp write, verify, swap**: the new kernel is written as `NVLL.NEW`, its
  SHA-256 is computed again from the file on disk and compared with
  `NVLL.SHA`, and only then is it swapped into `NVLL.KER`. The hash file is
  swapped the same way. `NVLL.FLG` marks an update in progress.
* **Rollback on boot**: if `NVLL.KER` is missing or does not match
  `NVLL.SHA`, the loader starts `NVLL.OLD` and shows the plain line
  `last update failed: old version is running`. If an update was cut short
  (`NVLL.FLG` or a temporary file is present), it starts the old kernel and
  shows `last update incomplete: old version is running`. The same line is
  printed on the firmware console, on COM1 and at the top of the desktop.
* **EFI partition**: new installs use a FAT16 EFI partition with 1 KiB
  clusters. The updater reads and writes it with a small FAT16 layer in
  `os/kernel/fat16.nvl`. The nvlfs file system and every user file are not
  touched.
* **Bad hash and missing hash**: `update download` still refuses a bad hash
  and deletes the download; `update apply` still hashes the ISO again and
  refuses a bad file. A manifest with no usable 64-hex `sha256` is still
  refused. `update check` works as before.

## Tests and proof

The host suite has 58 cases, all passing. The new `66_updsafe` case covers
hash checks, backup/restore choice, the boot notice and every power-cut point
of the temp-write-and-swap sequence.

A fresh 0.3.35 disk was installed from the ISO and booted with no disc. The
update flow was run in QEMU from an installed 0.3.33 disk to a 0.3.34 test
build with the safe update code, then from that 0.3.34 disk to 0.3.35 on the
same disk. `update check`, `update download`, SHA-256 verification, `update
apply` and reboot into the new version all worked, and `/keep.txt` stayed on
the disk. The interruption case was proved by killing QEMU during `update
apply`: the disk booted the old kernel with the plain line `last update
incomplete: old version is running`, and running the update again finished.
A bad-hash manifest and a missing-hash manifest were refused.

## Image

* `nvll-os-0.3.35.iso`, 9,535,488 bytes
* sha256 `74a6a16d533f80f7906e5c26f27849ccfce67e444b915cb4d9bf536b40a8a946`
* The previous image is `nvll-os-0.3.34.iso`.
