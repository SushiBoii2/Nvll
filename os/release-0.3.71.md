# nvll OS 0.3.71 — Read EPUB books in place

nvll OS 0.3.71 lets Read open `.epub` books from Files or Read's own library and read them where they sit. The book is never extracted to disk and the book file is never written. It keeps the monochrome look with purple only for focus, selection and the cursor.

* **Download:** [nvll-os-0.3.71.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.71.iso)
* **Size:** 9,949,184 bytes (9.5 MB)
* **SHA-256:** `746c5589eda8636e1bdcd987322b48164f61afb1ce3b5cc4cef6f7c84d10c149`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`epub-reader`)

## What is new

* **EPUB reader (`os/kernel/epub.nvl`):** reads `META-INF/container.xml` to find the OPF, parses the first `<dc:title>` and `<dc:creator>` (falling back to `Untitled` and no author line), the manifest and the spine order, resolves each spine href against the OPF folder and loads chapter XHTML in place through the existing ZIP reader and raw DEFLATE modules. Manifest nav or NCX items supply chapter titles; without one, titles are `Chapter N`. The open chapter is remembered per book path for the session only (up to 8 books, cleared on reboot).
* **In-memory ZIP entry reader (`os/kernel/zip.nvl`):** `zip_read_entry_mem` reuses the existing lazy 16.8 MB work block to copy stored entries or inflate deflate entries into memory with size, CRC-32 and safe-name checks. Nothing is extracted or written to disk.
* **XHTML to plain text:** `<p>`, `<div>`, `<br>` and headings become line breaks, `<h1>` and `<h2>` keep the existing markdown double-size rules, `<li>` gets a `- ` prefix, `<blockquote>` gets a `> ` prefix, tags are stripped, common and numeric HTML entities are decoded, and a mostly-image chapter says `[This chapter is mostly images.]` plainly. Images are not drawn.
* **Read UI:** left chapter list (up to 128 items), right chapter text with arrows and Page Up/Down scrolling, `[`/`]` previous and next chapter, Tab switches list and text, Enter opens the chosen chapter, Esc hides the list and then closes the book. The header shows the book title, the page shows `Chapter N of M` and an author line only when a creator exists, and double purple focus rings frame the focused list and text at 100% and 150%. Plain text-file reading in Read is unchanged.
* **Files and plain refusals:** Enter on a `.epub` in Files and Enter in Read's own library both open the book in Read. Plain messages refuse a file over 8 MiB, DRM (`META-INF/encryption.xml` present), a missing `META-INF/container.xml` or OPF, more than 128 spine items, an unreadable spine item and chapter text over 256 KiB.
* **Tests:** new `103_epub` builds real fixtures at test time: a small valid EPUB (mimetype, container, OPF, nav, two XHTML chapters), a no-nav EPUB, a DRM book, a missing-OPF book, a 300 KiB chapter, entities/list/blockquote/headings/image-only content, a missing-container book, 129 spine items, an unreadable spine item, a no-title/no-author book and a plain text file; an over-8-MiB EPUB is created at run time. It checks title, author, spine order, chapter text, entity decoding, refusals, session memory and the plain text path. Every older test still passes.

## Tests and proof

* Host suite: 95 passed, 0 failed (`docs/evidence/p60-0.3.71-tests.log`).
* Build: `.nvl` code lines 56,702; kernel 5,567,488 bytes compressed 1,123,073 bytes; ISO 9,949,184 bytes with the SHA-256 above (`docs/evidence/p60-0.3.71-build.log`).
* QEMU proof at 100% and 150% on fresh installed 64 MiB 0.3.71 disks (`docs/evidence/p60-0.3.71-100-*`, `-150-*`, `p60-0.3.71-verify.txt`):
  * Opened `/books/valid.epub` from Files; Read showed the chapter list with its double purple focus ring, book title `The Quiet Orbit & Other Stories`, author `Ada Lovelace`, and `Chapter 1 of 2` with a double-size heading (`-1-open-ch1-list.png`).
  * Pressed `]` to reach `Chapter 2 of 2` with the focus ring on the text (`-2-next-ch2.png`) and `[` to return to `Chapter 1 of 2` (`-3-prev-ch1.png`).
  * Pressed Tab, Down to pick `Second Step` in the list (`-4-list-select.png`), then Enter to open it (`-5-enter-ch2.png`).
  * Pressed Esc twice to close the book back to the library (`-6-closed-library.png`), then Enter to reopen; Read returned to `Chapter 2 of 2` (`-7-reopened-ch2.png`).
  * Opened `/books/drm.epub` from Files; Read showed `Could not open EPUB` and `DRM-protected EPUB not supported` (`-9-drm-refused.png`).
  * Host checks read all three books back from both installed disks and matched their SHA-256 to the originals.

## Limits

* Images are not drawn; a mostly-image chapter only shows the plain note.
* DRM is detected by `META-INF/encryption.xml` only.
* Nav and NCX title parsing covers plain anchor and navPoint structures.
* The session chapter table holds 8 books and clears on reboot.
* 125% was not re-proven for this piece; the update path was not re-run for 0.3.71. VirtualBox, real hardware and the update path are not claimed as tested for this release.

The previous image is [nvll-os-0.3.70.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.70.iso).
