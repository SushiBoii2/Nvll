# nvll OS 0.3.42 — Several windows of the same app

This release lets Files, Editor, Notes, Terminal, Browser and all six
extensions open several windows at once, each with its own state, and adds
clear ways to open a second window.

## What changed

* **Several windows of one app**: the desktop keeps 12 window slots with a
  stable window uid 0..11. Files, Editor, Notes, Terminal, Browser, Tasks,
  Journal, Today, Search, Board and Tables always make a new window when
  opened again; About, Settings, Compress, Read, Player and Launcher stay
  single-window. Each window keeps its own state: current folder and marks in
  Files, text, cursor, unsaved mark and undo in Editor, open note in Notes,
  cwd, history and scrollback in Terminal, page, scroll and history in
  Browser, and its own view in each extension. Closing one window does not
  disturb the others, and saving one Editor never overwrites another Editor's
  unsaved text.
* **Ways to open a second window**: `New window` in the start menu and the
  desktop right-click menu; `New window` in an icon right-click menu;
  Shift+click or double-click on a desktop icon; and opening an app again
  from Launcher when it is already open.
* **Task bar and window controls**: task bar entries tell same-app windows
  apart (`Files 1`, `Files 2`; `Editor 1: ...`), and use compact two-letter
  labels with the number (`Fi2`, `Te1`) when the button is narrow. Alt+Tab,
  focus, move, resize, minimise, maximise, restore and close work per window.
* **When slots run out**: with all 12 slots full, a new window shows the plain
  line `no room for another window` and the system keeps running.
* **Fixes found on the way**: Browser and Board per-window preparation now
  builds into local pointers, so opening a second window cannot overwrite the
  first window's page. Editor, Notes and Journal snapshot their input box so
  dialogs cannot clobber an open edit. Save As relative names resolve from the
  open file's folder (`/` when untitled). The kernel loader buffer rose from
  8 MiB to 16 MiB for the larger kernel.
* **Version**: strings updated to 0.3.42 in the kernel, desktop, browser
  user-agent and boot banners.

## Tests and build

The host test suite has 67 cases, all passing. New case `75_winctx` checks
EditBuf, NotesBuf and JournalBuf per-uid text, cursor and undo isolation.

The build is `.nvl` code lines 36,396 (assembly 15, inner 49); the kernel is
11,934,208 bytes, compressed 769,518 bytes; the ISO is 9,598,976 bytes with
SHA-256 `6489db5387d228a3d72ad9980da7e3b10a6d5f400554847999a555d20bf128cb`.

## QEMU proof on a fresh disk

A blank 64 MiB disk was installed from the final ISO, all six extensions were
installed, and it was booted without the disc at 100% and 150% scale.

* **Files**: two windows kept `/alpha` with `one.txt` marked and `/beta` with
  `two.txt` marked; task bar clicks focused each; closing Files 2 left `/beta`
  intact. Repeated at 150%.
* **Editor**: two windows held `Alpha unsaved text` and `Beta unsaved text`;
  Editor 2 saved as `/editortwo.txt` while Editor 1 stayed unsaved, and closing
  Editor 2 kept Editor 1's text. At 150% Editor 2 saved `/editor150.txt` while
  Editor 1 stayed unsaved.
* **Terminal**: two windows kept `/alpha` and `/beta` with separate cwd and
  scrollback; closing Terminal 2 left Terminal 1 at `/alpha`. Repeated at 150%.
* **Notes**: two windows kept `edited_one` and `edited_two` on `n1.txt` and
  `n2.txt`; closing Notes 2 kept Notes 1. Repeated at 150%.
* **Browser**: two windows loaded `p1.html` and `p2.html`; Browser 1 scrolled,
  followed its link, went back and scrolled again; Browser 2 kept `p2.html`
  content intact and closing it left Browser 1 scrolled. Repeated at 150%.
* **Gestures, controls and limits**: double-click, Shift+click, desktop
  right-click New window, start menu New window and Launcher new window were
  checked at 100%; start menu New window and live switching between 150% and
  100% were checked at 150%. Resize, maximise/restore, minimise, task bar
  restore and close worked on two Files windows. 12 Terminals filled all slots
  and a 13th showed `no room for another window`; two each of Tasks, Journal,
  Today, Search, Board and Tables opened in one session.
* **Reboot**: cold boot at 100% showed `/editortwo.txt` reading
  `Beta unsaved text` and `/termtwo.txt` reading `term two`; cold boot at 150%
  showed `/editor150.txt` reading `Beta one five zero`.

## Limits left

There are 12 window slots; About, Settings, Compress, Read, Player and Launcher
stay single-window. The heap-allocation failure path for a new window was not
forced in QEMU; only the slot-full notice was proven. At 150% a window is wider
than half the screen, so side-by-side is limited to 100%. Files still lists up
to 256 entries; Editor, Notes and Read keep the 64 KiB cap and the shared
clipboard is 4096 bytes. The update path was not re-run in this pass.
