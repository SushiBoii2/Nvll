# nvll OS 0.3.45 — UI refresh

nvll OS 0.3.45 refreshes the whole interface to match the refreshed nvll
Launcher 0.7.0 and site. It changes style and layout, not features.

## What changed

* **Shared palette and flat style**: background `#0F0F10`, panels `#191A1B`,
  raised controls `#222325`, 1 px borders `#2E2F32`, text `#EDEDEF` and muted
  text `#9A9C9F`. Purple (`#4A2B6B`/`#A585CB`) is limited to focus, selection,
  the cursor and small active markers. Panels are flat, title bars clean and
  padding consistent, with a clear type hierarchy and no emoji or gloss.
* **Every surface restyled**: desktop, task bar, Start menu, context menus,
  window chrome, `uiw.nvl` widgets, all built-in apps, all six extensions and
  Task Manager's Processes, Performance and About pages, including loaded
  states.
* **Layout fixes**: Task Manager's compact table at 150% fits beside its
  details panel; clipped About and footer text is fixed (About widens to 420
  logical pixels); the Start menu fits at 150%; the wallpaper watermark shifts
  right at 150% when the icon grid needs three columns; Read and Player library
  selection syncs to the opened path.
* **Board palette**: drawing swatches are neutral greys (`0x6B6D70` dark and
  `0xC9CACC` light) instead of purple, so purple stays limited to active UI.

## Tests and proof

* Host suite: 69 passed, 0 failed, including `64_palette` and the updated
  `63_board` expectations for the neutral swatches.
* Build: `.nvl` code lines 38,796; kernel 4,030,464 bytes compressed 797,549
  bytes; ISO 9,623,552 bytes with SHA-256
  `112c78ede01433772566783d52f7ceb11369b90d40a61f85ec08b4838000fef1`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, all six
  extensions installed through the Launcher Extensions UI, then booted with no
  disc in QEMU at 100% and 150%.
* 100% and 150% screenshots cover desktop, Start menu, Launcher apps and
  extensions, Files, Editor, Read, Player, Compress zip, Terminal, Notes,
  Settings, Task Manager Processes/Performance/About, Tasks, About, Journal,
  Today, Search, Board, Tables and Browser (100% home and loaded page).

## Limits left

* No new features; this is a UI and layout refresh.
* Board's drawing palette is neutral grey rather than purple.
* At 150% Task Manager still uses the compact table layout.
* Loaded-state proof used small injected fixtures; extension setup ran through
  the Launcher UI.
* The update path was not re-run on 0.3.45; the latest proven path is 0.3.41
  to 0.3.43.
* App icons were not changed to the shared launcher icon set in this release.
