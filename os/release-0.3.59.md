# nvll OS 0.3.59 — Sound blips

nvll OS 0.3.59 adds **sound blips**: short, quiet PC speaker tones for a few real desktop events, plus a Sound section in Settings with a Sound blips toggle.

* **Download:** [nvll-os-0.3.59.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.59.iso)
* **Size:** 9,754,624 bytes (9.3 MB)
* **SHA-256:** `378b03661d22fce3a1025513f22e8267806f08698a914ef56379189644a840f6`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`sound-blips`)

## What is new

* **Small sound module:** `os/kernel/soundrules.nvl` holds the pure tone rules, sequence length math and sound state, and `os/kernel/sound.nvl` drives the PC speaker through the PIT ports `0x43`, `0x42` and `0x61` with `@asm` direct port reads and writes. Tones are short square waves with a given frequency and length in milliseconds, then silence; short sequences of up to 4 notes (up to 400 ms total) are supported. Each tone ends by itself from the desktop loop tick, so there is no blocking wait and no interrupt handler change. The speaker is always turned off after a sequence or error.
* **Events:** one 523 Hz, 70 ms boot tone plays when the desktop is ready, not before. A soft 880 Hz, 40 ms click plays on real buttons and menu items (start menu, right-click menus, task bar buttons, window buttons, Files and Settings controls, Editor and Notes tab close boxes). A notice toast plays a two-note alert (659 Hz 55 ms, then 880 Hz 70 ms, 125 ms total). Errors such as a wrong lock screen password, error messages and refused or no-room actions play a lower 196 Hz, 110 ms tone.
* **Kept sparing:** there are no tones on mouse move, window drag, scrolling, typing keys or the task bar clock.
* **Settings, Sound:** a new Sound section has a Sound blips toggle, On by default. The choice is saved in `/settings.txt` as `sound=1` or `sound=0`; old settings without the key load as On, and invalid values are ignored. When Off, no tones play at all and any tone already playing stops; choosing Off itself makes no click.
* **Safe when silent:** if the PC speaker is not available (`0x61` reads `0xFF`) or sound is off, the OS carries on with no error to the user. COM1 debug lines record `spk ready`, `spk on <freq>`, `spk off`, `spk skip <kind>` and `spk unavailable`.
* **Unchanged:** Browser tabs, Trash, Wallpaper, Lock screen behaviour, Editor and Notes tabs and the update path were not changed. Lock screen only gained the error tone on a wrong password, and toasts only gained an alert or error tone choice.

## Tests and proof

* Host suite: 83 passed, 0 failed, including new `91_sound` covering the sequence length math, note limits, on/off saved and loaded, no sound when off, skip counters and speaker-port programming rules. All 82 existing tests still pass.
* Build: `.nvl` code lines 46,311; kernel 4,619,776 bytes compressed 929,417 bytes; ISO 9,754,624 bytes with the SHA-256 above.
* QEMU fresh-disk proof at 100% and 150% with real PC speaker audio capture (`--audio pcspk`: `-machine pc,pcspk-audiodev=aud0` and `-audiodev wav`): the boot tone, a Settings button click and the two-note alert were captured as non-silent WAV tones (peak 24831, boot about 521 Hz in the WAV against the 523 Hz target), while the COM1 log lists `spk on 523`, `spk off`, `spk on 880`, `spk off`, `spk on 659`, `spk on 880`, `spk off`. After Sound blips was toggled Off in Settings, the footer read `sound blips saved: off`, the log showed `spk skip 2` for the toast and `spk skip 1` for clicks, and no `spk on` appeared after it. After a Restart the desktop started at the saved scale, the log showed `spk skip 0` for the boot tone and `spk skip 1` for a click, and the exchanged `/settings.txt` on both disks read `sound=0` (`scale=100` at 100%, `scale=150` at 150%). Screenshots, WAVs, logs and the extract are in `docs/evidence/p47-0.3.59-*` in the OS repository.
* Limits left: PC speaker only, monophonic (one tone at a time) and fixed speaker level with no separate volume control; the PIT channel 2 is programmed directly and the PIT timer interrupts are unchanged; the QEMU WAV backend joins active tones into one file; sound capture depends on QEMU's `pcspk-audiodev` support; no real-hardware audio test was run; the update path is still proven on 0.3.43 and 0.3.50 at that release and `update apply` had to run in the same session as `update download` in older builds.
