# nvll OS 0.3.63 — Markdown preview in Editor and Notes

nvll OS 0.3.63 adds a read-only **Markdown preview** to Editor and Notes, so you can write or read a Markdown file in the same window.

* **Download:** [nvll-os-0.3.63.iso](https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.63.iso)
* **Size:** 9,785,344 bytes (9.3 MB)
* **SHA-256:** `645a3726123c03d0473cd5e3230d062a82ee23f66114a7cb53fca528263a81de`
* **Update manifest:** [stable-os.json](https://sushiboii2.github.io/Nvll/os/stable-os.json) (`markdown-preview`)

## What is new

* **Preview toggle for Markdown files:** when the active Editor tab or Notes note has a name ending in `.md` or `.markdown`, press `Ctrl+Shift+P` or pick **Preview Markdown** in the command palette to switch between editing and preview. A plain **Preview** / **Edit** button sits in the Editor tab bar and in the Notes header. F4 stays New file in Editor.
* **Read-only preview of the current text:** the preview shows what is in the buffer, including unsaved edits, and is marked with `*` like the editor. Toggling back returns to editing with the cursor and selection unchanged. The dirty flag, undo history, tabs and the Find bar keep working.
* **Drawn with the existing widgets and monochrome palette:** H1 and H2 headings use the larger double text size, H3 to H6 stay normal size. Bullets, numbered lists and task boxes show plain text markers, code blocks and blockquotes are muted with a left bar, horizontal rules draw a thin line, links show their label plus URL, and images show alt text plus path.
* **Inline styles and plain text limits:** inline bold, italic and code markers are dropped because the text layer has no per-word styles, and H3 to H6 cannot grow beyond the normal size. There is no HTML rendering and no image drawing.
* **Scrolling and per-tab memory:** the preview scrolls with the wheel, Page Up, Page Down, Home and End. Each tab remembers its own preview on or off; new tabs start in edit mode. Saving to a non-Markdown name clears preview.
* **Shared rules and tests:** `os/kernel/markdown.nvl` holds the pure line, inline, wrap and file-name rules. New host test `95_markdown` checks headings, lists, code fences, quotes, links, escapes, empty text and long line wrap. The palette tests now expect 29 commands.

## Tests and proof

* Host suite: 87 passed, 0 failed, including new `95_markdown`; all existing tests still pass.
* Build: `.nvl` code lines 48,721; kernel 4,750,848 bytes compressed 960,220 bytes; ISO 9,785,344 bytes with the SHA-256 above.
* QEMU at 100% and 150%: in Editor, `/doc.md` was created with a heading, bullets, task boxes, numbered items, a link, an image, a rule, a code block and a second heading; `Ctrl+Shift+P` drew the preview, Page Down and Home/End scrolled it, `Ctrl+Shift+P` returned to editing with cursor and selection unchanged, and F2 saved it. In Notes, a `doc.md` note was created with the same kind of content, an unsaved edit was added and shown in the preview with `Preview *`, and F2 saved it. The Preview/Edit button, the command palette `Preview Markdown` command, the Find bar in preview, wheel scrolling and per-tab preview state were checked as well. Disk extracts after the runs matched `/doc.md` and `/notes/doc.md.txt`. Screenshots, QEMU logs and extracted files are in `docs/evidence/p51-0.3.63-*` in the OS repository.
* Limits left: no real-hardware test was run; inline emphasis and inline code markers are dropped rather than styled; H3 to H6 use the normal text size; no HTML is rendered and images are not drawn. Other apps and the update path were not changed.
