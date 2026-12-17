# nvll OS 0.3.30 — nvll Search

This release adds nvll Search, the fourth real extension. It is a read-only
text search built on the same UI toolkit and extension mechanism as nvll
Tasks, nvll Journal and nvll Today. The existing apps and the update code keep
their old behaviour.

## nvll Search

* nvll Search is a new window (kind 15). It is not installed by default and
  appears after nvll Today on the Launcher Extensions page.
* Install and remove work like the other extensions: the name is saved in
  `/extensions.txt`, and the desktop icon, start menu row and Launcher grid
  cell appear only when Search is installed. Removing it closes its window
  and removes those three. Search reads only and writes nothing.
* Search has a text box at the top. Type words and press Enter to search. F5
  or a change of the text does a new search from the top.
* It walks `/`, `/notes`, `/journal` and their subfolders, reads files that
  end in `.txt`, and skips non-user folders such as `/system`.
* Matching is case-insensitive plain text. Results are sorted by path, then
  line number. Each result shows the file path, the line number and the
  matching line trimmed to fit the window; a long line is cut and gets `...`.
* Up and Down move the selection. Wheel, PgUp/PgDn, Home/End and the scroll
  bar work when there are more results than fit. The footer shows the number
  of matches and the number of files searched.
* An empty box shows `type a word and press Enter`. No match shows `no
  results`. The cap is 200 results and the footer says `stopped at 200
  results` when it is reached.
* Enter on a result opens that file in nvll Read. If Read cannot open it, the
  footer says `Read could not open <path>` in plain text. Disk read problems
  show plain lines.

## Proof

A fresh 64 MiB disk was installed from the 0.3.30 ISO and booted with no disc
and an e1000 card. Launcher Extensions showed nvll Tasks, nvll Journal, nvll
Today and nvll Search. Search installed and the Launcher showed 10 apps. The
empty box showed `type a word and press Enter`.

A note `/notes/lantern.txt` (`The lantern glows by the river.`) and a journal
entry `/journal/2026-12-17.txt` (`I saw a lantern on the bridge.`) were
created. Searching `lantern` showed `/journal/2026-12-17.txt:2` then
`/notes/lantern.txt:1` with `2 matches in 3 files`. Searching `LANTERN`
showed the same two matches, and `zebra` showed `no results`. Up then Enter
opened the journal entry in Read; Down then Enter opened the note in Read;
F5 searched again from the top. A 250-line `/notes/many.txt` fixture with
`scrollword` showed `200 matches in 3 files` and `stopped at 200 results`;
wheel and a scroll bar track click moved the list. After reboot Search was
still installed and `lantern` found the same two matches. Removing Search
asked first, closed its open window, removed its desktop icon, start menu row
and Launcher cell (10 apps installed), and kept the notes and journal files.
Tasks, Journal, Today, Notes, Editor and Terminal still opened and worked.
The host suite has 54 cases, all passing, including `62_search` for match and
snippet logic.

## Image

* `nvll-os-0.3.30.iso`, 15,144,960 bytes
* sha256 `a70cede22576b5edf1cb42041cf08a23abcf59268733c3e6d23a510d084659ec`
* The previous image is `nvll-os-0.3.29.iso`.
