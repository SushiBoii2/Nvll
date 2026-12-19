# nvll OS 0.3.56 — Monochrome wallpaper maker

nvll OS 0.3.56 adds **nvll Wallpaper**, a single core window for choosing or making your own desktop wallpaper in the nvll grey palette. The choice stays after Restart.

* **Download:** [nvll-os-0.3.56.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.56.iso)
* **Size:** 9,707,520 bytes (9.3 MB)
* **SHA-256:** `682e4dfcde702f7a7e8ded1526ad7c115db61f1d0e95f25ee9267015b3de2ba3`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`wallpaper-maker`)

## What is new

* **nvll Wallpaper (window kind 19):** one window, like Settings. Open it from Settings, Display, Wallpaper; the Start menu Wallpaper row; the desktop right-click menu; or Win+K and the Wallpaper command. It has its own icon and a compact `Wp` task bar label.
* **Built-in wallpapers:** Default (the near-black dots), Solid near-black, fine Grid, Diagonals, soft Rings and sparse Stars. Each is drawn in code behind the icons and windows in greys only, with no colours or purple.
* **Maker:** a 320x240 canvas drawn with the mouse. Pen and eraser, three sizes (S, M, L), and six grey swatches from near-black to mid grey only. The Generate row fills the canvas with Dots, Grid, Stripes or Rings. Undo steps back up to 6 changes (the Undo button or Ctrl+Z). Clear asks first; Enter clears and Esc cancels. Apply previews the result on the desktop and saves it.
* **Saving:** Apply saves a standard 320x240 24-bit BMP to `/wallpaper/wallpaper.bmp` and writes `wallpaper=custom` in `/settings.txt`; built-ins save `wallpaper=default`, `solid`, `grid`, `diagonals`, `rings` or `stars` (Default is omitted so old files stay Default). Both survive Restart and a cold boot. A missing, empty, oversized or invalid wallpaper file falls back to Default with a plain line. Save errors are plain too: `disk write failed`, `file is too large` and `could not save settings: disk write failed`.
* **Scaling:** the desktop draws the wallpaper from a packed-pixel cache built once per change, so it redraws at 100%, 125% and 150% with no per-frame scaling, and window moves do not rebuild or flicker it. Icons, window borders, title bars and text stay readable on top.
* **One window and the lists:** the app exists once (opening it again focuses the existing window), and the Start menu, desktop menu, command palette, app icon set, Task Manager and session restore know kind 19.

## Tests and proof

* Host suite: 80 passed, 0 failed, including new `88_wallpaper` covering the wallpaper modes, grey-only pixels, drawing, generators, BMP save/load and errors, the `wallpaper=` settings round trip, invalid values falling back to Default and the palette entry.
* Build: `.nvl` code lines 43,840; kernel 4,392,448 bytes compressed 882,471 bytes; ISO 9,707,520 bytes with the SHA-256 above.
* QEMU fresh-disk proof: a fresh 64 MiB disk installed from the final ISO, then booted without the disc. Wallpaper opened from Settings, Display; Grid was picked and drawn on the desktop; a custom drawing with several greys was made, Undo and Clear confirm were checked, Apply saved `/wallpaper/wallpaper.bmp` (230,454 bytes) and `/settings.txt` (`wallpaper=custom`), and a file was saved on top in Editor. Start menu Restart rebooted and the same custom wallpaper came back. The desktop was checked with custom wallpaper at 100%, 125% and 150%, and a copy with the wallpaper file removed showed `wallpaper file missing: using Default` with the Default dots.
* Limits left: the canvas is a fixed 320x240 bitmap, so custom wallpaper is scaled as one image per logical pixel and not as vector art; undo keeps 6 steps in RAM; built-in patterns are not user-editable; the lock screen password logic and display scaling math were not changed; the update path is still proven on 0.3.43 and 0.3.50 at that release; no real-hardware test was run.
