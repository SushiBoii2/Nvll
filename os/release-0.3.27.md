# nvll OS 0.3.27 — nvll Launcher

This release adds nvll Launcher, an extension mechanism and the first real
extension, nvll Tasks. The existing apps and the update code keep their old
behaviour.

## nvll Launcher

* A new Launcher window (kind 11) opens from its desktop icon, the task bar
  button and the start menu row.
* The Apps page shows a 3-column grid of the installed apps: Browser, Notes,
  Files, Terminal, Compress, Editor, Player, Read and the core Settings. Click
  or Enter opens the chosen app; the arrow keys move the selection.
* A search box filters the grid as you type. F5 or Esc clears it. The footer
  shows how many apps are installed, for example `9 apps installed`.
* F2 or the Extensions tab opens the Extensions page. It lists optional apps;
  mark an item, then Install or Remove it. Removing always asks first.
* Installed extensions are saved in `/extensions.txt`, one name per line, and
  survive a reboot. The desktop icons, the start menu and the Launcher grid
  show only the 8 defaults, the core apps and the installed extensions.

## nvll Tasks

* nvll Tasks is a simple to-do list window (kind 12). It is not installed by
  default.
* It lists items from `/tasks.txt` and saves changes there, so items survive a
  reboot. A/N adds an item with the toolkit input, Space or Enter marks it
  done, Delete asks before removing it, and F5 reloads.
* When installed, Tasks appears on the desktop, in the start menu and in the
  Launcher, and opens and works. When removed, it disappears from all three and
  its window closes if it is open. `/tasks.txt` stays on disk.

## Proof

A fresh 64 MiB disk was installed from the 0.3.27 ISO and booted with no disc
and an e1000 card. Launcher opened from the task bar, the start menu and its
desktop icon; the grid showed 9 apps; `no` filtered to Notes, `zz` showed no
matches, F5 and Esc cleared, the arrow keys moved the selection, and Enter and
click opened Terminal and Files. Extensions installed nvll Tasks:
`/extensions.txt` showed `tasks`, and the desktop, start menu and Launcher
showed 10 apps. Tasks added `Buy milk`, `Finish report` and `Call Alex`, marked
`Buy milk` done, cancelled and then confirmed deleting `Finish report`, and
`/tasks.txt` showed `[x] Buy milk` and `[ ] Call Alex`. After a reboot Tasks
was still installed and its items were still there. Removing Tasks asked
first, closed the open Tasks window and removed it from the desktop, start
menu and Launcher, while `/tasks.txt` stayed on disk. The host suite has 51
cases, all passing, including `59_extensions` for the extension list and task
list files.

## Image

* `nvll-os-0.3.27.iso`, 14,094,336 bytes
* sha256 `1e6ca848e84477be71f31c03d3b95083065eb3f0c3e0c02596b4e3e021c776ef`
* The previous image is `nvll-os-0.3.26.iso`.
