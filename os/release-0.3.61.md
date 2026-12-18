# nvll OS 0.3.61 — Ask about every unsaved tab when closing a window

nvll OS 0.3.61 makes closing a whole Editor or Notes window ask **Save / Discard / Cancel for every dirty tab** before the window closes.

* **Download:** [nvll-os-0.3.61.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.61.iso)
* **Size:** 9,764,864 bytes (9.3 MB)
* **SHA-256:** `18620abaff5d82c5e1cf7d5ea1f2dc22ea69a3e4f02f33681758f4549d85bfab`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`window-close-tabs`)

## What is new

* **Whole-window close stops for dirty tabs:** closing an Editor or Notes window with its X button, Alt+F4, the command palette close, End task, or Restart or Shut down no longer closes the window while any tab has unsaved changes. The close stops and handles the dirty tabs first.
* **One plain prompt per dirty tab, in a fixed order:** the active dirty tab is asked first, then the rest in tab order. Each prompt says `Save changes to <name> before closing?` with `Enter/S = Save   D = Discard   Esc = Cancel`.
* **Save, Discard and Cancel:** Save writes that tab and moves to the next dirty tab; Discard leaves the tab and moves on; Cancel stops the whole close and leaves the window open with all remaining tabs unchanged. When no dirty tabs remain, the window closes normally; after the last Save or Discard the window closes right away. A clean window closes with no prompt.
* **One prompt at a time:** while a whole-window close prompt is open, another window-close request is ignored.
* **Pure rules and tests:** `os/kernel/texttabs.nvl` adds the pure helpers `tt_wclose_next` and `tt_wclose_done` for the active-first fixed order and answered-tab mask. New host test `93_closetabs` checks one dirty tab with Cancel, Discard and Save; three dirty tabs with mixed Discard/Save/Discard answers, fixed question order and only the saved file changed on disk; Cancel in the middle leaving the window and remaining tabs as they were; a clean window closing with no prompt; and Notes cases.
* **Unchanged:** the existing single-tab close behaviour (tab close button and Ctrl+W), sounds, notices, and all other features were not changed.

## Tests and proof

* Host suite: 85 passed, 0 failed, including new `93_closetabs`; all 84 existing tests still pass.
* Build: `.nvl` code lines 47,106; kernel 4,667,904 bytes compressed 939,401 bytes; ISO 9,764,864 bytes with the SHA-256 above.
* QEMU fresh-disk proof at 100% and 150%: two Editor tabs `a.txt` and `b.txt` were dirtied, the window X showed `Save changes to b.txt before closing?`, another window close was ignored, Esc cancelled and kept both tabs, then closing again with S saved `b.txt` and D discarded `a.txt`; after the window closed, disk extracts showed `b.txt` = `betaY` and `a.txt` = `alpha`. Also one Alt+F4 path on Notes at 100%: two dirty notes `one` and `two`, Alt+F4 prompted for `two`, a second Alt+F4 was ignored, Esc cancelled, then S saved `two.txt` and D discarded `one.txt`; disk showed `two.txt` = `world` and `one.txt` empty. The 100% Restart path was also checked: Start > Restart showed the dirty prompt, Esc cancelled Restart, and after Save/Discard the window closed and the machine restarted to the desktop. Screenshots, logs and extracted files are in `docs/evidence/p49-0.3.61-*` in the OS repository.
* Limits left: no real-hardware test was run; the Notes prompt shows the note name as shown in its tab (for example `two`, whose file is `/notes/two.txt`); the QEMU proof of the Shut down path was not run separately from Restart.
