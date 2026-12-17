# nvll OS 0.3.34 — one toolkit for the older four apps

This release moves Files, Editor, Terminal and Settings onto the shared
`uiw.nvl` interface toolkit, so the whole desktop has one look and one set of
behaviours. Every existing feature and key is kept.

## What changed

* Files, Editor, Terminal and Settings now use the shared `uiw.nvl` widgets
  for their chrome: list rows, the path bar, scroll bars, buttons, the input
  line with cursor, the Save As/Rename prompt, the delete confirm dialog and
  the footer text.
* New shared widgets in `uiw.nvl`: `uiw_bar` (path bar), `uiw_button_hover`
  and `uiw_button` (buttons), `uiw_footer` (plain footer text), and
  `uiw_input_draw_buf` and `uiw_prompt_draw` (one-line input with cursor and
  a prompt dialog). Other apps can use them later.
* The palette constants are unchanged: neutral greys, with purple only
  `#4A2B6B` for focus and selection fills and `#A585CB` for focus rings, text
  cursors and small active markers.
* Window frames stay shared in `ui.nvl`: the same 28 px title bar and the same
  close, minimise and maximise marks. The four footers now use plain
  `uiw_footer` text at the bottom, matching Notes and Compress.
* Dead home-made helpers were removed (`files_sb_*`, `draw_scrollbar`,
  `editor_sb_page`, `settings_button`, `dlg_input`, `dlg_len`).

## Features kept

* Files: multi-select, copy/cut/paste, rename, delete confirm, new folder,
  path bar, scroll, `V` opens Read, and Enter opens text, image, WAV and CSV
  files in the right app.
* Editor: edit, undo/redo, selection, clipboard, F2/F3/F4, Ctrl+S/N and
  scroll.
* Terminal: commands, scrollback and clipboard paste.
* Settings: Display, Time, Network with Run DHCP, Storage and About, saved to
  `/settings.txt`.

## Tests and proof

The host suite has 57 cases, all passing, including `52_uiw` and
`64_palette`.

A fresh 64 MiB disk was installed from the 0.3.34 ISO and booted with no disc.
At 100%: Files showed its list, multi-select marks, PageDown scroll, delete
confirm and rename prompt; Enter on `/demo.txt` opened Editor and `V` opened
Read on `/long.txt`; Editor typed text, showed the Save As prompt, saved
`/demo2.txt` and Ctrl+S saved again; Terminal ran `ls` and `about`; Settings
showed all five pages, changed the time zone to `UTC+1 Paris`, ran DHCP
(`dhcp ok: ip 10.0.2.15`) and kept `UTC+1 Paris` after reboot; Files and Notes
side by side showed the same title bar height, marks and plain footer style.
At 150%: Files, Editor, Terminal and all Settings pages fit the window with
the neutral palette and purple only on focus, selection and cursor; Display
150% was kept after reboot.

A 0.3.33 disk ran `update check` and reported `latest is 0.3.34, ISO 15577088
bytes` and `you have 0.3.33, latest is 0.3.34`.

## Image

* `nvll-os-0.3.34.iso`, 15,577,088 bytes
* sha256 `ce34a1065adfe0cb552488c56bdcb78b9536eeca22579e2f2ac37ad457f79d3f`
* The previous image is `nvll-os-0.3.33.iso`.
