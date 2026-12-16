# nvll OS 0.3.21 — online update and atomic settings

This release makes the online update work from start to finish inside the OS
and makes `/settings.txt` safe against a power cut.

## Update download and apply

* `update download` fetches the newest ISO from the public site into a temp
  file on the disk, hashes what was written, and compares it with the SHA-256
  in `stable-os.json`. A mismatch prints `update failed: bad hash`, deletes the
  temp file and leaves the installed disk unchanged.
* `update apply` hashes the verified image again and copies its EFI boot image
  onto the installed disk's EFI system partition. The file system and its
  files are not touched. The next boot with no disc is the new version.
* A manifest with a missing or bad hash is reported plainly and does not fall
  back to the old API manifest when the site answered with a broken file.

## Atomic settings save

* `/settings.txt` is written to `/settings.tmp`, read back to confirm the
  bytes, then swapped in with `/settings.old` as the backup. A power cut
  leaves the old file or the new file, never a half-written file.
* On load, a stale temp file is removed, `/settings.old` is restored when
  `/settings.txt` is missing, and a leftover backup is removed when the main
  file is present.
* Bad or missing values still fall back to the defaults, and a broken file
  does not stop the boot.

## Proof

On a freshly installed 0.3.20 disk with an Intel e1000 card, `update check`
reported `latest is 0.3.21`; `update download` fetched the ISO, printed the
matching SHA-256 and saved `/nvll-0.3.21.iso`; `update apply` wrote the EFI
image; a reboot with no disc showed `nvll OS 0.3.21`, the loader banner, the
desktop and `about` with `17432 code lines`. A bad-hash manifest and a
missing-hash manifest both failed with plain text and the same disk still
booted 0.3.20 unchanged. The host test suite has 43 cases, all passing,
including `51_settings_atomic`.

## Image

* `nvll-os-0.3.21.iso`, 7,231,488 bytes
* sha256 `31bdb936257326b485b560cc2683d4c8a367a6f3ba3a1b7b8bcf081347b91491`
* The previous image is `nvll-os-0.3.20.iso`.
