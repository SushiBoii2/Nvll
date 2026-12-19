# nvll OS 0.3.70 — Read ZIP files and extract in Compress

nvll OS 0.3.70 makes Compress able to open and unpack ZIP files. The ZIP reader and raw DEFLATE decompressor live in the kernel so Read can use them later for EPUB. It keeps the monochrome look with purple only for focus and the cursor.

* **Download:** [nvll-os-0.3.70.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.70.iso)
* **Size:** 9,922,560 bytes (9.5 MB)
* **SHA-256:** `93f86453680ab274a01da9b022fc47ad3bd0bf8a599c9db45f6c531df969dc0c`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`zip-extract`)

## What is new

* **Raw DEFLATE (`os/kernel/inflate.nvl`):** a pure module with no file system or screen calls. It handles stored blocks, fixed Huffman blocks, dynamic Huffman blocks and back references. Bad or truncated data is refused with a plain error, never loops forever and never reads past the input buffer. Output is capped at 8 MiB per entry; larger entries are refused plainly.
* **ZIP reader (`os/kernel/zipread.nvl`):** finds the end of central directory record, walks the central directory and reports name, size, compressed size, method, local-header offset and CRC-32 for each entry. Supports method 0 (stored) and method 8 (deflate), skips directory entries, and refuses password-protected ZIPs, methods 9 and above, multi-disk archives and ZIP64 with plain messages.
* **CRC-32 and safe extraction (`os/kernel/zip.nvl`):** checks CRC-32 and size on every extracted entry and refuses the entry plainly when either fails. Stored entries stream to disk; deflate entries are inflated and checked before writing. Entry names with `..`, a leading slash or a drive letter are refused, so nothing is written outside the target folder. Entries over 8 MiB are refused, and skipped entries are listed. A full disk reports a plain message. The 64 KiB text limit and the 24 MiB shared text-tab memory cap stay unchanged.
* **Compress:** open a ZIP from Files or the Compress browser and see its scrollable entry list (name and size, up to 256 entries). Enter extracts all entries into a folder named after the ZIP in the same folder, adding ` (2)`, ` (3)` and so on on a clash. Existing create/compress (`C`/F2), extract-all (`E`) and extract-one (`X`) keys still work. Arrows, Page Up/Down move in the entry list, Esc backs out or cancels, and the entry list has a visible purple 2 px focus ring at 100% and 150%.
* **Tests:** new `102_zip` builds real fixtures at test time: a stored ZIP, a system `zip` deflate ZIP, a ZIP with a folder inside, a ZIP with a bad CRC, a truncated ZIP, a ZIP with `..` and `/` names, and a 2 MiB file, plus over-cap, encrypted, method-9 and ZIP64 cases. It checks entries, sizes, extracted bytes, refusals, the 8 MiB cap, disk full, and an OS compress-then-extract round trip byte for byte. `55_zip` was updated for skipped directories and method 8; every other test still passes.

## Tests and proof

* Host suite: 94 passed, 0 failed (`docs/evidence/p59-0.3.70-tests.log`).
* Build: `.nvl` code lines 55,062; kernel 5,473,792 bytes compressed 1,097,263 bytes; ISO 9,922,560 bytes with the SHA-256 above (`docs/evidence/p59-0.3.70-build.log`).
* QEMU proof at 100% and 150% on fresh installed 64 MiB 0.3.70 disks (`docs/evidence/p59-0.3.70-100-*`, `-150-*`):
  * Terminal made `/demo/proof/note.txt` and `/demo/proof/sub/inner.txt`; Compress marked the folder, created `/demo/proof.zip` (2 entries, 436 bytes), opened it, moved the selection with the arrows under the purple ring, and Enter extracted it to `/demo/proof (2)` (`-3-viewer.png`, `-4-viewer-down.png`, `-5-extracted.png`).
  * A ZIP with a folder inside (`/demo/folder.zip`) opened and extracted to `/demo/folder`, giving `box/inner.txt` and `box/sub/deep.txt` (`-8-folder-viewer.png`, `-9-folder-extracted.png`).
  * Two refused cases: `/demo/bigover.zip` refused with `extract failed: entry larger than 8 MiB: bigover.bin` (`-11-bigover-refused.png`), and `/demo/unsafe.zip` refused with `extract failed: unsafe name ../escape.txt` (`-13-unsafe-refused.png`).
  * Terminal `cat` compared both original and extracted files and showed identical `hello` and `world`; it also showed the folder-inside files (`-14-terminal-compare.png`, `-15-folder-compare.png`). Host checks of the disks confirmed byte-for-byte matches, `box` files matching the ZIP, and no `/escape.txt` outside the target (`-verify.txt`).
* Limits left: deflate is read-only; Compress still writes stored-method ZIPs. ZIP encryption is refused, not supported, and ZIP64 is refused. Directory entries are skipped, so empty folders inside a ZIP are not recreated. 125% was not re-proven in QEMU for this piece (100% and 150% were). VirtualBox is still untested on A6; QEMU with OVMF is the tested path, and real-hardware boot was not tested. The update download/apply path was not re-run for 0.3.70.
