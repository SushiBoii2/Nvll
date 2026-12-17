# nvll OS 0.3.26 — nvll Browser

This release adds nvll Browser, a small, fast text web browser built on the
shared UI toolkit. The update code and the other apps keep their old behaviour.

## nvll Browser

* A new Browser window (kind 10) has a desktop icon and a start menu entry next
  to the other apps. Double-click, right-click Open and the start menu open it.
* The address bar is the toolkit one-line input with cursor, Backspace, Delete,
  Left/Right and Home/End. Enter loads the address. A short home page shows
  hints such as `http://10.0.2.2/` and F1 help.
* Fetching uses the existing e1000 network stack and HTTP client. Plain
  `http://` GET works with a host name or IP, optional port and path; a typed
  address with no scheme tries `http://` first. The footer shows
  `loading 10.0.2.2 ...` while fetching.
* Redirects (301/302, a few hops), 404 and 500 show plain messages such as
  `page failed: 404 not found`; a timeout or refused connection shows
  `page failed: could not connect`; a page over 256 KiB shows
  `page failed: page is too large`.
* HTTPS uses the existing TLS, x509 and root code. `https://api.github.com/`
  fetches and shows the JSON text; a site whose TLS handshake fails shows
  `page failed: TLS failed`.
* Chunked transfer encoding, Content-Length and close-delimited bodies work.
* HTML becomes readable text: tags are stripped, common entities decoded,
  whitespace collapsed, paragraphs and blank lines kept, headings marked with
  `#`, list items with `- `, and simple tables as text rows. Script, style and
  head content are ignored. Plain text and non-HTML are shown as they are.
* Links are listed under the page, numbered like
  `[1] http://10.0.2.2:8080/page2.html  link to page two`. A number then Enter,
  or the links list and Enter, follows the link. Only `http` and `https` links
  are followed; `javascript:` and `mailto:` are skipped.
* Text wraps to the window width. The wheel scrolls three lines, the `#A585CB`
  scroll-bar thumb and track click page, and Page Up/Down, Home/End and Up/Down
  move the view. The footer shows the page title or host, line position and
  status, for example `Example page  1 / 13  ready  Tab focus  F1 help`.
* Keys: Enter in the address bar loads; Alt+Left or Backspace on the page goes
  back; Alt+Right goes forward; F5 or R reloads; Tab moves focus between the
  address bar, page and links; F1 shows help. The window keeps its page when
  it loses focus or is covered.

## Proof

A fresh 64 MiB disk was installed from the 0.3.26 ISO and booted with no disc
and an e1000 card. Browser opened from the desktop icon, the start menu and
right-click Open. A local host HTTP server on 127.0.0.1:8080 served a page with
a heading, paragraphs, entities, a list, a table and links; the page showed
`# Example page`, decoded `& < > " '` and space, `- First item`, table rows and
numbered links. Following link 1, Back, Forward, Backspace, reload, F1 help,
404, redirect, too-large, plain text, chunked, close-delimited and 500 all
worked. A refused port and a bad host showed `page failed: could not connect`.
`http://example.com/` showed `Example Domain`; `https://api.github.com/`
fetched over TLS and showed the JSON text; `https://example.com/` showed
`page failed: TLS failed`. Scrolling by wheel, scroll bar, Page Up/Down,
Home/End and Up/Down, address-bar editing, links-list Enter and keeping the
page while covered were shown. Notes, Read, Compress, Player, Files, Editor,
Terminal and Settings each opened and did one action. The host suite has 50
cases, all passing, including `58_browser` for URL parsing, relative link
resolution, HTML to text and link extraction.

## Image

* `nvll-os-0.3.26.iso`, 13,613,056 bytes
* sha256 `0606b6b3267dbf7762eeb462a5ff7b39ab9cc99360174324683cfdb6a27a2567`
* The previous image is `nvll-os-0.3.25.iso`.
