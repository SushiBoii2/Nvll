# nvll OS 0.3.23 — nvll Compress and standard ZIP

This release adds nvll Compress, built on the shared UI toolkit, and a real
ZIP reader and writer in the kernel.

## nvll Compress

* A new Compress window has two modes: a file browser and an archive viewer.
  It has a desktop icon and a start menu entry next to Notes, Files, Editor,
  Terminal and Settings, with double-click, right-click Open and the start
  menu all opening it.
* The browser lists files and folders, opens folders with Enter or a
  double-click, goes up with Backspace or `..`, marks files with Space and a
  range with Shift+arrows, scrolls with the wheel and the scroll bar, and
  shows the marked count in the footer.
* `C` or F2 asks for an archive name with the toolkit input line. If the
  archive already exists, a confirm asks `Replace /out.zip?` (Enter = yes,
  Esc = no).
* Enter on a `.zip` file opens the archive viewer, which lists entry names and
  sizes. `E` extracts all entries and `X` extracts the selected entry under a
  chosen folder. A bad CRC stops that entry with
  `extract failed: bad CRC for a/b.txt`; an unsupported method says
  `extract failed: method 8 not supported` and leaves the entry untouched;
  unsafe names such as `../evil.txt` are refused with a plain message.

## Standard ZIP format

* `os/kernel/zip.nvl` writes stored (method 0) ZIP files with local headers,
  file data, central directory and end of central directory, correct CRC-32,
  sizes and DOS date/time, including nested folders such as
  `tree/sub/deep.txt`. Names stay relative to the selection folder.
* The reader parses the central directory, keeps only entry metadata in
  memory and streams file data in 512-byte chunks. Extract checks method,
  sizes, local header and CRC before writing; existing files are refused with
  a plain message.
* A PC-made ZIP from Python `zipfile` opens and extracts in the OS.

## Proof

A fresh 64 MiB disk was installed from the 0.3.23 ISO and booted with no disc.
In Compress, files and the nested `tree` folder were marked and `/out.zip`
was created; Python `zipfile` on a host copy reported `testzip: None` with
`tree/`, `tree/sub/`, `tree/sub/deep.txt`, `a.txt` and `b.txt`. Terminal
`ls /` showed `out.zip 528 bytes`. Compress opened `/out.zip`, showed all five
entries, extracted them to `/unz`, and Terminal `ls` and `cat` showed the tree
and `deep nested text`. Extracting again showed
`extract failed: /unz/tree/sub/deep.txt already exists`. Replacing `/out.zip`
asked `Replace /out.zip?`; Esc cancelled and Enter replaced it. A stored Python
`zipfile` archive opened and extracted to `/pcunz`, and Terminal printed
`hello from python zipfile` and `deep from pc`. Notes, Files, Editor, Terminal
and Settings each opened and did one action. The host suite has 47 cases, all
passing, including `55_zip` with CRC-32, write/read/extract, bad CRC, `..`
names, method 8 and Python zip fixtures.

## Image

* `nvll-os-0.3.23.iso`, 8,032,256 bytes
* sha256 `36406d4460b8f0b9f667e8a45c714bad7b8506115a0c6175193d6429bd0faf04`
* The previous image is `nvll-os-0.3.22.iso`.
