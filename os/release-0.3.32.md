# nvll OS 0.3.32 — neutral restyle

This release restyles the whole desktop to match the nvll Launcher. The OS is
now black, white and grey, with purple only as a small accent for focus,
selection and the text cursor. Every app keeps its old behaviour.

## Palette and chrome

* The shared palette is neutral: background `#0F0F10`, panel `#191A1B`, raised
  surface `#222325`, border `#2E2F32`, text `#EDEDEF`, muted text `#9A9C9F`.
* The only purple values are `#4A2B6B` for focus and selection fills and
  `#A585CB` for focus rings, cursors and small active markers.
* Title bars are raised grey when active and panel grey when inactive. The
  active task bar button uses raised grey and a thin purple underline.
* Buttons, tabs, menus, dialogs, inputs, scroll bars and footers use neutral
  greys. Scroll bar thumbs are grey.
* Desktop icons and labels are neutral, with the purple fill only on the
  selected tile.
* Files, Editor, Terminal, Settings, Notes, Compress, Read, Player, Browser,
  Launcher, Tasks, Journal, Today, Search and Board have no purple chrome.
* Board keeps its canvas colours. The pen palette is the neutral background,
  white, grey, panel grey and the two purple accents, and its toolbar and
  footer use the neutral style.

## Tests and proof

The host suite has 56 cases, all passing. The new `64_palette` case checks that
the shared palettes are neutral and that the only purple values are `0x4A2B6B`
and `0xA585CB`; `52_uiw` and `63_board` check the updated colour values.

A fresh 64 MiB disk was installed from the 0.3.32 ISO and booted with no disc.
Fresh screenshots at 100% and 150% cover the desktop, start menu, Launcher,
Files, Editor, Settings, Notes, Compress, Read, Player, Browser and Board.
Purple appears only on focus, selection and the text cursor. Board was
installed from Launcher Extensions and opened at both scales.

## Image

* `nvll-os-0.3.32.iso`, 15,185,920 bytes
* sha256 `7d660aae2a31573a1b7085a63b12bd5c59d7d1c4787fab845327de1a0b69e59a`
* The previous image is `nvll-os-0.3.31.iso`.
