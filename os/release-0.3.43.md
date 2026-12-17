# nvll OS 0.3.43 — Browser tabs

This release adds tabs to the nvll Browser. Each Browser window can keep
several pages open, and each tab keeps its own address, loaded page, scroll
position, back/forward history and link list.

## What changed

* **Tab bar**: a tab bar above the address bar shows open tabs with short
  titles. The active tab is marked. Click a tab to switch to it, and click its
  `x` to close it. Closing the last tab opens a fresh blank tab.
* **Tab keys**: `Ctrl+T` opens a new blank tab, `Ctrl+W` closes the active
  tab, `Ctrl+Tab` and `Ctrl+Shift+Tab` move between tabs, and `Ctrl+L`
  focuses the address bar. Typing an address or following a link still loads
  in the active tab.
* **Per-tab state**: each tab keeps its address, loaded page text, scroll
  position, back/forward history and links list. Switching tabs and coming
  back restores the page and its scroll. Back, forward, reload and link
  following act only on the active tab.
* **New tabs from links**: Ctrl+click a link in the links list opens it in a
  new tab. Middle-click on a Browser link also opens it in a new tab.
* **Memory limits**: a Browser window holds at most 8 tabs, and all Browser
  windows together hold at most 16 tabs within a 24 MiB cap. Each tab owns one
  heap block (metadata, 1 MiB fetch buffer and 256 KiB text buffer). Closed
  tabs return their block to a Browser free list, and new tabs reuse it. When
  full, the Browser shows the plain line `no room for another tab` and the
  system keeps running.
* **Existing Browser behaviour**: plain errors, plain text pages, links,
  redirects, HTTPS with the pinned roots, and two Browser windows at once
  still work. The tab bar stays readable at 150%.
* **Version**: strings updated to 0.3.43 in the kernel, desktop, browser
  user-agent and boot banners.

## Tests and build

The host test suite has 68 cases, all passing. New case `76_browsertabs`
checks tab limits (8 per window, 16 total, 24 MiB), cycling, close rules, tab
bar widths and hit tests at 100% and 150%, and short titles.

The build is `.nvl` code lines 36,800 (assembly 15, inner 49); the kernel is
3,924,480 bytes (7,682,560 bytes of zero-initialised data move to the PE
`.bss` section, so the file stays under the 8 MiB loader window), compressed
769,126 bytes; the ISO is 9,594,880 bytes with SHA-256
`4f22920edded7b2b40bba1662734ecba732ff7aeddcbade94f2ab7741f4335b0`.

## QEMU proof on a fresh disk

A blank 64 MiB disk was installed from the final ISO and booted without the
disc at 100% and 150%.

* **Tabs at 100%**: loaded `p1.html` in tab 1 and scrolled; `Ctrl+T` opened a
  blank tab and `p2.html` loaded in tab 2; `Ctrl+Shift+Tab` and a click on
  tab 1 both restored `p1.html` at its scroll position; `Ctrl+Tab` moved back
  to tab 2. Following a link in tab 1 loaded page two, Alt+Left went back,
  Alt+Right went forward, another Alt+Left went back, and F5 reloaded the
  active tab while tab 2 stayed on page two.
* **New tabs and closing**: Ctrl+click on the first link opened `p2.html` in
  a third tab; `Ctrl+W` closed it; clicking the `x` on tab 2 closed it; and
  `Ctrl+W` on the last tab opened a fresh blank tab. Typing
  `https://example.com/` loaded the real HTTPS site in that tab.
* **Existing behaviour and limits at 100%**: `/plain.txt` showed plain text,
  `/redir` followed a redirect to page two, and a closed port showed a plain
  error. Eight tabs showed in the bar; a ninth `Ctrl+T` showed
  `no room for another tab`; closing one tab and pressing `Ctrl+T` worked
  again. A second Browser window opened, loaded `p1.html`, and closing it
  left the first Browser's eight tabs intact. A third Browser window with two
  full windows (16 tabs total) showed `No tabs` and `no room for another tab`.
* **Tabs at 150%**: the same checks were run at 150%: two tabs with clear
  short titles and an active mark, scroll restore on return, link follow,
  back, forward, Ctrl+click, closing a tab with `x`, closing the last tab to
  a fresh blank tab, and `https://example.com/` in a tab. The bar stayed
  readable with two tabs and with eight tabs, and a ninth showed
  `no room for another tab`. The desktop switched back to 100% live.
* **Update path**: an installed 0.3.41 disk with a user file ran
  `update check`, `update download` and `update apply` to 0.3.43 with e1000,
  then cold booted 0.3.43 with the user file still present.

## Limits left

A Browser window holds 8 tabs and all Browser windows hold 16 tabs within the
24 MiB cap. Each tab still has 1 MiB of HTML, 256 KiB of rendered text and 64
links. Because the kernel heap is a bump allocator, closed tab blocks are
reused through a Browser free list rather than returned to the kernel heap
high-water mark. At 150% a window is wider than half the screen, so side-by-side
is limited to 100%. Files still lists up to 256 entries; Editor, Notes and
Read keep the 64 KiB cap and the shared clipboard is 4096 bytes. The update
path was proven from 0.3.41 to 0.3.43 only in this pass.
