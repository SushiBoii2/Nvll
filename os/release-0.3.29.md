# nvll OS 0.3.29 — nvll Today

This release adds nvll Today, the third real extension. It is a read-only
home dashboard built on the same UI toolkit and extension mechanism as nvll
Tasks and nvll Journal. The existing apps and the update code keep their old
behaviour.

## nvll Today

* nvll Today is a new window (kind 14). It is not installed by default and
  appears next to nvll Tasks and nvll Journal on the Launcher Extensions page.
* Install and remove work like Tasks and Journal: the name is saved in
  `/extensions.txt`, and the desktop icon, start menu row and Launcher grid
  cell appear only when Today is installed. Removing it closes its window and
  removes those three. Today writes nothing and keeps no files of its own.
* Today reads the same files Tasks and Journal use and shows:
  * the local date and `HH:MM` time from the same source as the task bar
    clock; the shown minute updates while the window is open;
  * a greeting from the local hour: `Good morning` (5..11), `Good afternoon`
    (12..17), `Good evening` (18..23 and 0..4);
  * `Open tasks: N` with the count of open items from `/tasks.txt` and the
    first five open items under it;
  * `Latest journal entry: YYYY-MM-DD` with the newest `/journal` entry and a
    wrapped preview of its first four lines.
* If Tasks or Journal is not installed, its section says `tasks not
  installed` or `journal not installed`. If the file or folder is missing it
  says `no tasks yet` or `no journal entries yet`. Disk problems show plain
  lines, with no crash.
* F5 refreshes the whole view. Up/Down or a click selects the Tasks or
  Journal section; Enter opens that app if it is installed, else does nothing
  and says so in the footer. Wheel, PgUp/PgDn, Home/End and the scroll bar
  work when the content is taller than the window. The footer shows
  `F5 refresh  Enter open` and `N apps installed`.
* Base desktop icons stay in the first column. Installed extension icons sit
  in a second column from y=340 so Tasks, Journal and Today all stay above
  the task bar.

## Proof

A fresh 64 MiB disk was installed from the 0.3.29 ISO and booted with no disc
and an e1000 card. Launcher Extensions showed nvll Tasks, nvll Journal and
nvll Today. Today installed and the Launcher showed 10 apps. Today opened
showing `2026-12-17  01:33`, `Good evening`, `tasks not installed` and
`journal not installed`. Enter on the missing Tasks section showed `tasks not
installed` in the footer; Down then Enter on Journal showed `journal not
installed`.

Tasks and Journal were installed from Extensions (12 apps in the Launcher).
Six open tasks were added in Tasks and a four-line entry was saved in Journal.
F5 in Today showed `Open tasks: 6`, the first five items, `... and 1 more`,
`Latest journal entry: 2026-12-17` and the wrapped preview. Wheel and a
scroll bar track click moved the view. Enter opened Tasks, and after closing
Tasks, Down and Enter opened Journal. After reboot Today still showed the
same counts and preview. With all three installed, the desktop showed Tasks,
Journal and Today icons together, the start menu showed all three rows and
the Launcher showed 12 apps. Removing Today asked first, closed its open
window, removed its icon, start menu row and Launcher cell (11 apps
installed), and left `/tasks.txt` and `/journal/2026-12-17.txt` intact. Notes,
Editor and Terminal still opened and worked. The host suite has 53 cases,
all passing, including `61_today` for the greeting by hour and open-task
counting.

## Image

* `nvll-os-0.3.29.iso`, 14,968,832 bytes
* sha256 `0d0a6eb6aefa26474ab17d8dca76ba35ae831b83ae15e7fee63430d7f2986002`
* The previous image is `nvll-os-0.3.28.iso`.
