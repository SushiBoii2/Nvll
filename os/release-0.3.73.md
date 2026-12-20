# nvll OS 0.3.73 — Read PDF files in place

nvll OS 0.3.73 adds PDF reading to Read. Read opens `.pdf` files in place from Files or its own library, shows a page list and wrapped page text, steps pages with `[` and `]`, keeps the current page per path for the session, and copies the current page with Ctrl+A and Ctrl+C. It keeps the monochrome look with purple only for focus, selection and cursor, and shows double purple focus rings at 100%, 125% and 150%. Plain text and EPUB reading still work.

* **Download:** [nvll-os-0.3.73.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.73.iso)
* **Size:** 10,014,720 bytes (9.6 MB)
* **SHA-256:** `1d2844b6652fe0040dc0ae2b2bb89b45dbb68424d5c39ab08d63ae30416cfbea`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`pdf-reader`)

## What is new

* **PDF syntax, filters and text extraction:** `os/kernel/pdfread.nvl`, `os/kernel/pdftext.nvl` and the raw DEFLATE inflater read classic xref tables and xref streams, object streams (ObjStm), `/Prev` updates, indirect `/Length`, inherited `/Resources`, page trees up to 512 pages, single and array `/Contents`, FlateDecode, ASCIIHex, ASCII85, RunLength, LZW and chained filters. Text extraction handles BT/ET, Tf, Td/TD/Tm/T*, TL, Tj/TJ, `'` and `"`, WinAnsi, Standard, MacRoman, `/Differences`, simple and CID `/ToUnicode`, Type0 Identity-H with `/DW` and `/W` widths, and common Adobe glyph names. Files over 8 MiB, decoded streams over 8 MiB and page text over 256 KiB are refused with plain messages.
* **PDF Read state (`os/kernel/pdfbook.nvl`):** a pure state machine with open, close, load, step, page count and current page, `/Info /Title` and `/Info /Author` decoding (including UTF-16BE) with file-name fallback, an 8-book RAM-only session table, plain refusal messages and image-only page text errors.
* **Read UI:** the header shows the document title from `/Info /Title` or the file name. The left pane is a page list (`Pages`, `Page N` rows, purple selection, `*` mark on the current page, scrollbar and double purple focus ring). The right pane shows `Page N of M`, optional author from `/Info`, wrapped page text with a selection accent bar and scrollbar, and double purple focus rings when focused. The footer shows `Page N of M` and the text scale. Keys: `[` and `]` previous/next page, Tab switches list and text, Enter opens the selected page, arrows and Page Up/Down scroll, Home/End go to top and bottom, and Esc hides the list then closes the PDF. Ctrl+A selects the current page and Ctrl+C copies it through the shared clipboard. The current page is remembered per path for the session.
* **Plain text and EPUB:** Read still opens plain text files up to 64 KiB and EPUB books in place with their chapter list, text focus rings, session chapter memory and refusals. Plain text and EPUB were re-run in QEMU at 100%, 125% and 150% for this release.

## What works and what does not

Works: open a PDF from Files or Read, list pages, show `Page N of M`, title and optional author, step pages, scroll page text, hide the list, close and reopen at the saved page, copy the current page text, and refuse bad PDFs plainly.

Does not work, stated plainly:

* **No images:** PDF images are not drawn. A page with both text and an image adds a plain `[images not shown]` note; an image-only or scanned page is refused with `no extractable text (image-only or scanned page)`.
* **No merged export:** pages stay separate. There is no document-wide text save or merged copy; copy works one page at a time.
* **Refused files:** encrypted PDFs (`encrypted PDF not supported`), interactive form fields (`interactive form fields not supported`) and bad files (`not a PDF file`) open a plain `Could not open PDF` message. Vertical fonts (`unsupported PDF vertical font encoding`) and unsupported CJK CMaps (`unsupported PDF font encoding`) are refused.
* **Approximate widths:** base-14 font widths without `/Widths` are approximate, so spacing on those PDFs can differ from a PDF renderer.
* **No page zoom or layout fidelity:** there is no page zoom, column reflow, link following or bookmark/highlight feature. Content-stream order is used as plain text, not visual page layout.
* **Limits:** file 8 MiB, decoded stream 8 MiB, page text 256 KiB, 512 pages, 8 PDFs/books in the session table; session memory is cleared on reboot and returns to the top of the saved page.

## Tests and proof

* Host suite: **97 passed, 0 failed** (`docs/evidence/p68-0.3.73-tests.log`).
* PDF test case `105_pdf` covers 31 fixtures and the `pdfbook` state machine: names, open/step/load/close, session restore, title/author metadata including UTF-16, refusal messages, scanned image-only text errors and unchanged base14 bytes (`docs/evidence/p68-0.3.73-fixtures.log`).
* Build: `.nvl` code lines 61,796; kernel 5,804,032 bytes compressed 1,187,842 bytes; ISO 10,014,720 bytes with the SHA-256 above (`docs/evidence/p68-0.3.73-build.log`).
* QEMU proof at 100%, 125% and 150% on fresh installed 64 MiB disks with `/pdfs/base14.pdf` (4 pages), `long.pdf`, `scanned.pdf`, `encrypted.pdf`, `form.pdf`, `bad.pdf`, `/books/valid.epub` and `/notes/read.txt`:
  * Opened `/pdfs/base14.pdf` from Files at all three scales: page list double purple focus ring, header title `Base 14 classic xref sample`, `Page 1 of 4`.
  * `]` gave `Page 2 of 4` with the text focus ring; `[` returned to `Page 1 of 4`; `]` again, Esc hid the list and gave the full-width text pane its double ring; Esc closed to the library; Enter reopened base14 at `Page 2 of 4`, proving session restore.
  * Ctrl+A then Ctrl+C copied the page and the footer showed `copied 104 bytes`; Win+V opened the Clipboard panel showing the copied page text (`Times body text with Td, TD, T* and Tm...`).
  * Plain text `/notes/read.txt` opened in Read at all three scales with `read.txt  1 / 4  1x`. EPUB `/books/valid.epub` opened at all three scales with the chapter list, `Chapter 1 of 2`, title and author; `]` showed `Chapter 2 of 2` with `Second Step`.
  * Refusals at 100%, 125% and 150%: encrypted (`Could not open PDF` / `encrypted PDF not supported`) and scanned (`no extractable text (image-only or scanned page)`). At 150%: form (`interactive form fields not supported`) and bad file (`not a PDF file`).
  * Screenshots and run logs are in `docs/evidence/p68-0.3.73-*`; SHA-256 checks of the injected files on all three disks matched the originals (`docs/evidence/p68-0.3.73-verify.txt`).

## Previous image and update path

The previous image is [nvll-os-0.3.72.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.72.iso).

The update path from 0.3.72 to 0.3.73 was proved after publication on a fresh 64 MiB disk installed from the published 0.3.72 ISO, with `/keep73.txt` (59 bytes) added to its file system and network enabled:

* Before the update, Terminal `about` showed `nvll OS 0.3.72` and `ls` showed `keep73.txt 59 bytes`.
* `update check` printed `latest is 0.3.73, ISO 10014720 bytes` and `you have 0.3.72, latest is 0.3.73`.
* `update download` fetched `https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.73.iso`, printed `hash matches the release manifest`, and saved `/nvll-0.3.73.iso, 10014720 bytes` with no stalls or resumes.
* `update apply` read the manifest, printed `manifest says latest is 0.3.73, ISO 10014720 bytes`, hashed `/nvll-0.3.73.iso` again and printed `apply the new system is on the disk; the files are untouched. reboot to finish`.
* A cold boot with no disc and no network showed `nvll OS 0.3.73` in the loader banner and `nvll OS 0.3.73` from Terminal `about`; `ls` still showed `keep73.txt 59 bytes` and `nvll-0.3.73.iso 10014720 bytes`. Host extraction confirmed `/keep73.txt` matched the original 59 bytes and the saved ISO SHA-256 matched the release manifest.

Evidence: `docs/evidence/p68-0.3.73-update-*` (logs, screenshots and verify file). See M79 of `docs/progress.md`.
