# nvll OS 0.3.48 — Window snapping

nvll OS 0.3.48 adds window snapping. Drag a window to an edge or corner to
snap it, or use the Win arrow shortcuts. A simple outline previews the target
before release, and dragging a snapped window away restores its previous size.

## What changed

* **Drag snapping**: drag a title bar to the left or right edge for a half,
  to a corner for a quarter, or to the top edge to maximise. Dragging a snapped
  or maximised window away restores its previous rectangle proportionally
  under the pointer after 4 px. The bottom edge centre does not snap.
* **Preview outline**: while the pointer is in a 24 logical pixel edge band, a
  2 px purple outline with an inner grey frame shows where the window will go.
  Purple stays limited to focus, selection and cursor.
* **Keyboard shortcuts**: Win+Left and Win+Right snap the focused window to the
  left or right half. Win+Up maximises a normal, top-quarter or maximised
  window, moves a half to the top quarter on that side, and moves a bottom
  quarter to the top quarter. Win+Down restores a maximised or snapped window,
  and otherwise minimises it. Corners use Win+Left/Right then Win+Up/Down.
* **All window kinds**: snapping works for single-window and multi-window apps
  and keeps the 12 window slots, Alt+Tab overlay, task bar layout, 100% and
  150% scaling and all 0.3.47 layouts. Launcher and app contents are unchanged.
* **Bounds**: snapped rectangles partition the desktop above the task bar, so
  sizes never go negative or overlap the task bar on small screens or at 150%.
  A scale change recomputes snapped rectangles and restored windows are clamped
  inside the desktop.
* **Rules module**: `os/kernel/snaprules.nvl` holds the pure geometry, edge
  zone, keyboard transition and restore-fit rules. Version 0.3.48 everywhere.

## Tests and proof

* Host suite: 72 passed, 0 failed, including new `80_snap` covering halves,
  quarters, maximise, restore, task bar bounds, both scales, small and odd
  screens, edge zones, keyboard transitions and restore fit.
* Build: `.nvl` code lines 39,808; kernel 4,088,832 bytes compressed 813,671
  bytes; ISO 9,639,936 bytes with SHA-256
  `4ede77eda7c7a770febac4dbea91f8b9543897e10aefd76145407b0a6fb027ba`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, then
  booted with no disc in QEMU at 100% and 150%.
* 100% evidence covers before, left preview and snap, drag restore, top-right
  preview and quarter snap, Win+Left/Right halves, Win+Up top quarter, Win+Down
  restore, Win+Up maximise, Win+Down restore and Win+Down minimise.
* 150% evidence covers before, left preview and snap, drag restore, bottom-right
  preview and quarter snap, Win+Left half, Win+Down restore, Win+Up maximise and
  Win+Down restore. Snapped windows stop above the task bar.

## Limits left

* The update path was not re-run on 0.3.48; the latest proven path is 0.3.41
  to 0.3.43.
* The edge band is 24 logical pixels and the bottom edge centre does not snap.
* At 150% a half is 341x476 logical pixels and a quarter is 341x238.
* There is no snap animation; the preview is a static outline.
