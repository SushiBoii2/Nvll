# nvll OS 0.3.60 — Speed numbers

nvll OS 0.3.60 adds **self-measured speed numbers**: boot time, window open time and memory use, read from the real PIT clock and heap allocator.

* **Download:** [nvll-os-0.3.60.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.60.iso)
* **Size:** 9,760,768 bytes (9.3 MB)
* **SHA-256:** `2c32dd03a41bc4737bcd42797a2443680dcb86b0c508c126bdd73e7f3eeee3c7`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`speed-numbers`)

## What is new

* **Small timing helper:** `os/kernel/speedrules.nvl` holds pure millisecond rules over the existing 8254 PIT clock (1193182 ticks per second), rounded to the nearest millisecond. `os/kernel/speed.nvl` uses `timer_ticks()` with no new timer interrupt and no per-frame work; `speed_poll()` keeps PIT wraps counted through kernel start phases.
* **Boot time:** counted from right after `timer_init()` early in `kernel_main()` to the first full desktop frame with the task bar drawn, then stored as the last boot value in milliseconds and logged to COM1 as `speed boot <ms> ms`.
* **Window open time:** each new normal app window (Files, Editor, About, Terminal, Settings, Notes, Compress, Read, Player, Browser, Launcher, Tasks, Journal, Today, Search, Board, Tables, Task Manager, Wallpaper) is timed from the open call in `ui_open` to the first frame drawn after `app_draw` in `draw_window`. The last value per app is kept, plus the slowest of the last 8 opens with its app name. Boot welcome and session-restored windows are not counted.
* **Memory use:** real allocator numbers in KiB from `heap_size` and `heap_used`: total heap, used heap rounded up and free heap rounded down, with used + free equal to total. Kernel loaded size was left out.
* **Settings About:** plain lines `Last boot: N ms`, `Used memory: N KiB of N KiB` and `Free memory: N KiB`; any unmeasured value says `not available`. The version line now reads 0.3.60.
* **Task Manager Performance:** a small `Speed` block above the existing four curves shows last boot ms, slowest recent window open ms with the app name, and used/free/total memory in KiB. F5 Refresh also rewrites `/speed.txt` and shows `refreshed`.
* **`/speed.txt`:** plain root file with `boot_ms=`, `mem_total_kib=`, `mem_used_kib=`, `mem_free_kib=`, `slowest_open_ms=` and `slowest_app=`, or `not available` before a value is measured. Files can open it.
* **Unchanged:** sound, Browser tabs, Trash, Wallpaper, Lock screen, Editor/Notes text tabs and the update path were not changed.

## Tests and proof

* Host suite: 84 passed, 0 failed, including new `92_speed` covering millisecond conversion, app names, per-app last open and slowest tracking, the 8-open recent ring, `/speed.txt` build and parse round trip, unmeasured values and bad text. All 83 existing tests still pass.
* Build: `.nvl` code lines 46,731; kernel 4,643,328 bytes compressed 934,896 bytes; ISO 9,760,768 bytes with the SHA-256 above.
* QEMU fresh-disk proof at 100% and 150% (`--reboot`): boot time, Settings About lines, Task Manager Performance Speed block, opening apps with the slowest value updating, and after Restart opening `/speed.txt` from Files in Read with the new boot time. Measured at 100%: first boot 155 ms, Browser 54, Task Manager 51, Settings 63, Launcher 99 ms; second boot 187 ms, Terminal 54, Files 63, Read 78 ms. At 150%: first boot 161 ms, Browser 51, Task Manager 55, Settings 58, Launcher 71, Editor 72 ms; second boot 229 ms, Terminal 96, Files 67, Read 72 ms. Heap used 7049 KiB of 65536 KiB, free 58487 KiB. Screenshots, logs and extracted `/speed.txt` are in `docs/evidence/p48-0.3.60-*` in the OS repository.
* Limits left: boot time is kernel time after `timer_init`, not UEFI firmware time; window open time is the first frame after the open call and not later interaction; slowest is the max of the last 8 opens per boot; memory is the kernel heap (not physical RAM working set); kernel loaded size is not reported; no real-hardware timing test was run.
