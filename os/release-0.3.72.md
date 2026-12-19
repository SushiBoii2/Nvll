# nvll OS 0.3.72 — Compress makes real ZIPs

nvll OS 0.3.72 teaches Compress to shrink files. It writes DEFLATE method 8 entries when they are smaller than the original and stored method 0 entries otherwise, so text folders become much smaller while random and tiny files stay unchanged. It keeps the monochrome look with purple only for focus, selection and the cursor.

* **Download:** [nvll-os-0.3.72.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.72.iso)
* **Size:** 9,951,232 bytes (9.5 MB)
* **SHA-256:** `96a45985668cd35fea9acb661407973c32c6be673d426da56cdb9dc188563d6d`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`zip-compress`)

## What is new

* **DEFLATE compressor (`os/kernel/deflate.nvl`):** a pure raw DEFLATE (RFC 1951) module with LZ77, a 32 KiB window and hash chains (32,768 head entries and a 32,768 previous-position ring, max chain 32), then fixed Huffman codes for both literal/length and distance trees in one final block. Canonical codes go on the wire most-significant bit first into the low-bit-first stream. It is bounded by `def_max_in = 1,048,576` input bytes, `def_max_probes = 500,000` chain probes and a caller output cap; `def_status` reports ok, cap reached, input too large or probe budget reached. It has no file or screen calls.
* **ZIP writer (`os/kernel/zip.nvl`):** for files over 1 KiB and up to 1 MiB, Compress reads the file into the existing lazy work block while computing CRC-32, deflates into the second half with cap `size - 1`, and writes a method 8 entry only when the compressed size is strictly smaller than the original. Files at or below 1 KiB, files over 1 MiB, random/already-compressed data and attempts that hit the cap or probe budget stay stored with method 0, so a compressed entry never grows above the stored size. Local and central headers now carry the correct method, CRC-32, compressed size, uncompressed size and offsets, with separate `zr_csize`/`zr_usize` metadata.
* **Kept as it was:** the existing reader and extractor (`zipread.nvl` and `inflate.nvl`), the entry list, extraction into a folder named after the ZIP with ` (2)` clash names, the 8 MiB extraction cap, safe-name checks, disk-full handling and all Compress keyboard paths are unchanged. Existing method 0 and method 8 ZIPs still open and extract, and OS-made ZIPs are readable by standard tools.
* **Tests:** new `104_deflate` creates files at test time: 6,000-byte text compresses to 143 bytes (under one third) and extracts identically; a 4,096-byte random binary stays stored; a 1 KiB file stays stored; a 4,096-byte single-byte run compresses to 29 bytes; a 32,768-byte window-size file compresses to 336 bytes; a 65,536-byte two-half text file compresses to 31,362 bytes; a 1,048,577-byte over-limit file stays stored; a mixed folder round trips byte for byte with the expected methods. A host check rebuilds the OS-made mixed ZIP from its hex and runs system `unzip -t`, `unzip -q` and compares every extracted file byte for byte. Every older test still passes.

## Tests and proof

* Host suite: 96 passed, 0 failed (`docs/evidence/p61-0.3.72-tests.log`).
* Host `unzip` check: 0 failed (`docs/evidence/p61-0.3.72-host-unzip.log`) — `unzip -t` says `No errors detected` on the OS-made mixed ZIP and all 5 extracted files match byte for byte.
* Build: `.nvl` code lines 56,973; kernel 5,575,680 bytes compressed 1,125,763 bytes; ISO 9,951,232 bytes with the SHA-256 above (`docs/evidence/p61-0.3.72-build.log`).
* QEMU proof at 100% and 150% on fresh installed 64 MiB 0.3.72 disks (`docs/evidence/p61-0.3.72-100-*`, `-150-*`, `p61-0.3.72-100-verify.txt`, `-150-verify.txt`):
  * `/p61/text` held `hello.txt` 21 bytes, `note.txt` 6,000, `story.txt` 8,000 and `list.txt` 4,096 = 18,117 bytes.
  * Compress marked `text`, pressed C, typed `text`, and made `/p61/text.zip` of 958 bytes (5 entries, 17,159 bytes saved) (`-5-created.png`).
  * Archive view listed `text/hello.txt` 21 bytes (stored method 0), `text/note.txt` 143 -> 6,000, `text/story.txt` 169 -> 8,000 and `text/list.txt` 105 -> 4,096 (method 8) (`-6-extracted.png`, `-7-extracted.png`).
  * Enter extracted 4 entries to `/p61/text (2)`; Terminal `ls /p61` showed `text.zip 958 bytes`, `ls /p61/text` showed the file sizes, and two `cat` calls showed `hello deflate folder` from both the original and the extracted copy (`-8-terminal-compare.png`, `-9-terminal-compare.png`).
  * Host checks pulled each disk's ZIP and ran system `unzip -t` (no errors) and byte-for-byte compares of both host-unzipped and disk-extracted files.

## Limits

* Only fixed Huffman blocks are written; dynamic Huffman is not used by the compressor.
* LZ77 is greedy without lazy matching.
* Files at or below 1 KiB and files over 1 MiB are stored without trying deflate; probe-budget or output-cap exhaustion also falls back to stored.
* 125% was not re-proven for this piece, and the update path was not re-run for 0.3.72. VirtualBox and real hardware were not tested for this release.

The previous image is [nvll-os-0.3.71.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.71.iso).
