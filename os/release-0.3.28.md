# nvll OS 0.3.28 — nvll Journal

This release adds nvll Journal, the second real extension. It is built on the
same shared UI toolkit and extension mechanism as nvll Tasks. The existing
apps and the update code keep their old behaviour.

## nvll Journal

* nvll Journal is a new window (kind 13). It is not installed by default and
  appears next to nvll Tasks on the Launcher Extensions page.
* Install and remove work like Tasks: the name is saved in `/extensions.txt`,
  and the desktop icon, start menu row and Launcher grid cell appear only when
  Journal is installed. Removing it closes its window but keeps the entries on
  disk.
* Journal keeps one plain-text entry per day in `/journal/YYYY-MM-DD.txt`. It
  creates `/journal` if it does not exist and uses the same local date source
  as the task bar clock.
* The left pane lists the entry files newest first with the date. Up and Down
  move the selection. The wheel and the scroll bar work when there are more
  entries than fit.
* The right pane shows the selected entry and lets you edit it with the same
  keys as nvll Notes: arrows, Home/End, Backspace/Delete, Enter, Tab, block
  cursor, `*` for unsaved, F2 or Ctrl+S saves, Ctrl+A/C/X/V share the
  clipboard, and Ctrl+Z undoes. The limit is 6144 bytes with a plain message
  when it is full.
* Ctrl+N or N in the list makes a new entry for today. If today's file already
  exists it opens it; otherwise it creates it with the header
  `Journal YYYY-MM-DD`. F5 refreshes the list.
* Delete removes the selected entry after a confirm; Esc cancels. Disk
  problems show plain-text errors.

## Proof

A fresh 64 MiB disk was installed from the 0.3.28 ISO and booted with no disc
and an e1000 card. Launcher Extensions showed nvll Tasks and nvll Journal.
Journal installed: `/extensions.txt` showed `journal`, and the desktop, start
menu and Launcher showed 10 apps. The list was empty at first. Ctrl+N created
`/journal/2026-12-17.txt` with `Journal 2026-12-17`; typing `Today was good.`
showed `*`; F2 saved; Terminal `ls /journal` and `cat` showed the file. After a
reboot the entry was still there. 24 older entry files were added with
`tools/nvlfs_put.py`; the list showed them newest first, and the wheel and
scroll bar moved the list. Delete asked first and removed `2026-11-21`.
Removing Journal asked first, closed its window and removed it from the
desktop, start menu and Launcher, while the `/journal` files stayed on disk.
Undo and clipboard copy/paste were shown in QEMU, and Tasks, Notes, Editor and
Terminal still opened and worked. The host suite has 52 cases, all passing,
including `60_journal` for journal file naming and list order.

## Image

* `nvll-os-0.3.28.iso`, 14,616,576 bytes
* sha256 `138b61840b29b6ca06b21ee141e4a489f4d41fbc00d982a0ef80ce46ef3cc585`
* The previous image is `nvll-os-0.3.27.iso`.
