# nvll OS 0.3.16 — keyboard and desktop

This release makes the desktop usable with the keyboard and with several
windows at once.

## Keyboard

* Keyboard input goes to the focused window only. Files, Editor and Terminal
  take typing when they have focus.
* **Alt+Tab** cycles the open windows. **Alt+F4** closes the focused window.
* **F6** moves focus to the task bar. Left and Right move between the nvll
  button and the window buttons. **Enter** or **Space** acts on the focused
  button. **Esc** leaves the task bar.
* **F10** opens the start menu from the keyboard. Up and Down move, Enter or
  Space opens the selected item, Esc closes the menu.
* The focused window has a purple title bar, a bright border and a filled
  square before its title. The focused task bar button has a bright frame and
  a line under it.

## Desktop

* Files, Editor, About and Terminal can all be open at once in the six slots.
  Each has a task bar button, focus, minimise and restore.
* Files type-ahead: type the start of a name to select it. Backspace edits the
  typed name, or goes to the parent folder when nothing is typed. Enter opens
  the selected item.
* Right-click on empty desktop opens a small menu: **New folder**,
  **Display 150% / 100%** and **About**. New folder creates `/New folder`,
  `/New folder 2` and so on in the folder Files shows.
* The task bar shows the clock from the CMOS real-time clock as `HH:MM:SS`.
* The start menu works with the mouse and with the keyboard.

## Scale

* Going from 150% back to 100% puts every window back to its pre-150%
  rectangle, clamped to the screen. The desktop is fully usable at both
  scales.

## Display mode

* The loader still selects 1024x768 when the firmware lists it. When the
  firmware does not list 1024x768, the firmware mode stays. The 1280x800
  fallback path was tested with a test build that skipped 1024x768, because
  QEMU OVMF always lists 1024x768.

## Image

* `nvll-os-0.3.16.iso`, 6,477,824 bytes
* sha256 `b7da4e615299843a73a9405d0438dc615f97928d3719170a0ace9b6cdb899cda`
* The previous image is `nvll-os-0.3.15.iso`.
