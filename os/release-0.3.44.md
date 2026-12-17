# nvll OS 0.3.44 — Task Manager

This release adds nvll Task Manager, a built-in app in the style of the rest
of the desktop. It has a Processes page, a Performance page and an About page,
an overview strip with four small monochrome live curves, and a status bar.
It opens from a desktop icon, the Start menu, nvll Launcher and its task bar
button, and Ctrl+Shift+Esc opens or focuses it. The window is kind 18.

## Real readings only

Task Manager reads counters the kernel actually keeps:

* **CPU**: raw 8254 PIT ticks measured around each app's top-level draw, click,
  key, wheel and open calls, shown as a percent over the last 1 s sample and
  as accumulated ticks and milliseconds.
* **Memory**: heap bytes requested by each app through `kmalloc`.
* **Disk**: successful 512-byte block reads and writes charged to the app
  whose call made them, plus the global sector totals.
* **Network**: Ethernet frame bytes sent and received charged to the app whose
  call made them, plus the global totals.
* **Windows**: open window count from the desktop window list.

There are no estimated or made-up numbers. Task Manager does not show true
idle CPU split, per-core counts, frequency, temperature, GPU, priorities,
threads, ports, locked files or history across reboots because the OS does
not measure them. The About page says this plainly.

## Processes page

The table lists each running app with at least one open window: Process, CPU
(*recent percent*), Mem, Disk R, Disk W, Net TX, Net RX and Win. The column
headers sort (Process alphabetically, numeric columns descending), the search
box filters by name (click it, press `/` or Ctrl+F; Esc clears), and a selected
row opens a details panel with CPU ticks, CPU ms, heap bytes, disk sectors,
network bytes and window count. End task asks for confirmation with End task
and Cancel buttons (Enter yes, Esc no) and closes every window of that app.
A status bar at the bottom shows app/window counts, current app CPU, uptime
and the latest end-task message.

At 150% the 760-pixel window clamps to 670 logical pixels, so the table uses
compact columns and headers (Process, CPU, Mem, DiskR, DiskW, NetTX, NetRX,
Win) and the details panel still fits beside it.

## Performance and About

Performance shows the CPU curve over time, a heap memory bar with usable RAM,
and monochrome disk and network curves with sector and byte counters and the
real peak in the 60-sample history. The overview strip shows CPU, Memory,
Disk and Network tiles with small curves and current figures; clicking a tile
opens its Performance page in focus. Purple is kept for focus, selection and
the cursor.

About shows the OS version, one processor timed by the 8254 PIT at 1193182
ticks/s, usable RAM, heap used and total, uptime, a short list of what Task
Manager reads and a list of values it leaves out.

## Tests and proof

* Host suite: 69 passed, 0 failed, including new `tests/cases/77_taskmgr`
  for app names, kind checks, real counter charges, rows, sorting, search,
  formatting, column widths/hit tests, history ring/curve positions and reset.
* Build: `.nvl` code lines 38,447; kernel 4,020,224 bytes, compressed 793,336
  bytes; ISO 9,619,456 bytes with SHA-256
  `9bf2e3853f7adfa7325913c03ea83bfe1ba32308ccff5eb61b70ff189b3a52b8`.
* Fresh 64 MiB disk installed from the final ISO and booted with no disc at
  100% and 150%.
* 100%: Task Manager desktop icon double-click opened it; Ctrl+Shift+Esc
  focused it over Files without opening a second window; two Files windows
  showed Win 2; search `fi` filtered to Files; Process and CPU headers sorted
  with indicators; details showed Files numbers; End task showed
  `End Files? This closes 2 windows.`, Cancel kept both windows, and confirm
  ended both with `Ended Files (2 windows)`; Performance CPU and disk curves
  moved while Network stayed honestly at 0 B/s; About showed version, CPU,
  memory, uptime and the read list.
* 150%: Start menu highlighted and opened Task Manager with compact headers
  and the full details panel; search, CPU/name sorting, details, cancel and
  confirm End task (`Ended Files (2 windows)`) worked; Performance curves
  moved; About fit; task bar buttons focused About and Task Manager.

## Limits left

* Sampling runs once per second while a Task Manager window is visible.
* CPU covers time spent in app calls, not kernel/desktop/idle time; nested
  app calls are charged once to the outer app.
* Memory is heap bytes requested through `kmalloc`, not physical or working
  set memory; apps using only static buffers show 0 B.
* Disk and network charges are per app only while synchronous app calls run;
  background driver work is counted in the global totals, not per app.
* Per-app counters reset only on reboot; closed apps disappear from the list
  and keep their accumulated counters if reopened.
* Task Manager uses fixed static arrays and no heap allocation; it has no
  history persistence across reboots, no priority/thread controls and no
  kill signal model (End task closes that app's desktop windows).
* The update path was not re-run on 0.3.44; the latest proven path is 0.3.41
  to 0.3.43.
