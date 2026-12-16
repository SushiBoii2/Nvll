# nvll OS 0.3.18 — Settings and desktop polish

This release adds a Settings window, saves the display scale and time zone on
the disk, shows local time and the network in the task bar, and puts desktop
icons on the desktop layer.

## Settings

Open Settings from the start menu, the desktop right-click menu, the task bar
Settings button, or by clicking the task bar clock (which opens Time).

* **Display**: 100% and 150%. Going back to 100% restores each window to its
  saved rectangle.
* **Time**: time zone presets shown as `UTC+11 Sydney`; the task bar clock and
  the Settings local time use the saved zone.
* **Network**: link up/down, IP, gateway, DNS and a `Run DHCP` button. With no
  card it says `dhcp: no network card` in plain text.
* **Storage**: disk size, used, free and file count.
* **About**: OS version, memory and the `.nvl` line share.

Display scale and the time zone offset are written to `/settings.txt` on
nvlfs (`scale=150`, `tz=11`) and loaded at boot. A failed save shows a plain
message.

## Task bar and desktop

* The tray shows the local time and date from the saved time zone, a network
  dot (green for link up, grey for no link), the Settings button and the clock.
* Desktop icons for Files, Editor, Terminal and Settings are drawn in the nvll
  style. Double-click opens, single click selects, and right-click shows
  `Open`. The icons sit on the desktop layer under windows.
* The desktop right-click menu has New folder, Settings, Display 150%/100% and
  About. The start menu has Files, Editor, About, Terminal, Settings and the
  display switch.

## Files

* Lists up to 144 entries (directories can use more than one sector) with
  vertical scroll by arrows, Page Up/Down, Home and End.
* The status line shows the position as `12 / 41`.
* A 42-file folder was scrolled from `1 / 43` to `43 / 43` on an installed
  disk.

## Proof

On an installed 64 MiB disk in QEMU with an Intel e1000 card: installed
0.3.18, opened Settings from the start menu, set Time to UTC+11 Sydney and saw
the task bar clock move, set 150% and back to 100%, ran DHCP from Network, and
rebooted at 150% with UTC+11 still in force and `cat /settings.txt` printing
`scale=150` and `tz=11`. Desktop icons were double-clicked open and a 42-file
folder was scrolled in Files. Screenshots are in `docs/evidence/`:
`settings-0.3.18-*`, `files-0.3.18-*`, `desktop-icons-0.3.18-*` and
`desktop-menu-0.3.18-*`.

## Image

* `nvll-os-0.3.18.iso`, 6,576,128 bytes
* sha256 `fd22c3a068539158ab47e829f769a8b40c7767fb23360b94447b9ee853bef74e`
* The previous image is `nvll-os-0.3.17.iso`.
