# nvll OS 0.3.64 — Reboot-safe update apply

nvll OS 0.3.64 makes `update apply` safe after a restart between `update download` and `update apply`.

* **Download:** [nvll-os-0.3.64.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.64.iso)
* **Size:** 9,787,392 bytes (9.3 MB)
* **SHA-256:** `569c91b3881222e29fe061903e083eef9f2270076a26aec5a82ae1273225afa1`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`reboot-safe-apply`)

## What is new

* **Apply after a restart:** the verified-image marker lives in RAM, so a reboot used to clear it and `update apply` refused. Now, when the marker is gone, `update apply` reads the release manifest again over HTTPS, finds `/nvll-<version>.iso`, and rechecks the file size and SHA-256 before anything is written.
* **Same checks before writing:** `update apply` refuses a missing file, a size that differs from the manifest, a SHA-256 that differs from the manifest, or an image that is not newer than the running system. Each refusal prints a plain line and leaves the disk unchanged. With no network or no trusted clock after a restart, it refuses plainly instead of writing.
* **Clearer apply text:** `update download` now says `update apply` works now or after a restart, and that apply reads the manifest again and rechecks size and SHA-256.
* **Pure rules and a test:** `os/kernel/updsafe.nvl` adds `ups_apply_needs_manifest`, `ups_apply_verified` and `ups_iso_name`. The existing host test `66_updsafe` now checks those decisions, including the post-reboot manifest read, bad size, bad hash, an older image and `/nvll-0.3.64.iso`.

## Tests and proof

* Host suite: 87 passed, 0 failed, including the updated `66_updsafe`.
* Build: `.nvl` code lines 48,776; kernel 4,753,408 bytes compressed 960,925 bytes; ISO 9,787,392 bytes with the SHA-256 above.
* Update proof on installed disks: 0.3.43 to 0.3.64 and 0.3.62 to 0.3.64 were run with e1000 networking: check, download, hash match, apply, restart. User notes, Editor files, 125% scale, lock password, grid wallpaper, a Trash item, settings, text tabs and 3 desktops with restored windows were checked, along with Find, Markdown preview and sound. A separate 0.3.64 run checks `update apply` after a restart between download and apply.
* Limits left: no real-hardware test was run; Windows versions older than 0.3.64 do not have the post-restart manifest recheck, so on an older installed system `update apply` must still run in the same session as `update download`, or the system can update to 0.3.64 first. Screenshots, logs and extracted files are in `docs/evidence/p52-*` in the OS repository.
