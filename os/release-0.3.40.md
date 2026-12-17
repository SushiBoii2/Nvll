# nvll OS 0.3.40 — Public HTTPS fixes for Browser and TLS

This release fixes the nvll TLS client and the Browser page limit so ordinary
public HTTPS sites load from the OS Browser. example.com, wikipedia.org,
github.com and bing.com now load, while a bad certificate is still refused
with a plain error line.

## What changed

* **Exact causes found**: example.com's chain ended at SSL.com TLS ECC Root
  CA 2022, which was not pinned. bing.com refused the old ChaCha-only,
  X25519-only hello, and its redirect to www.bing.com chained to DigiCert
  Global Root G3 through Microsoft TLS ECC Root G2. wikipedia.org and
  github.com already verified, but github.com's 538 KiB home page exceeded
  the Browser's 256 KiB page cap after the TLS handshake finished.
* **AES-128-GCM and TLS 1.3 suites**: new `os/kernel/aes.nvl` implements
  AES-128/256-GCM (GHASH, seal/open). TLS 1.3 offers
  `TLS_CHACHA20_POLY1305_SHA256` (0x1303) and `TLS_AES_128_GCM_SHA256`
  (0x1301), with both x25519 and P-256 key shares. The HKDF-Expand-Label key
  request for AES-128-GCM now asks for 16 bytes instead of expanding 32 and
  slicing.
* **TLS 1.2 gaps closed**: `tls_prf.nvl` adds SHA-384 HMAC/PRF; ECDHE
  AES-128/256-GCM with SHA-256/SHA-384 suites add the RFC 5288 explicit nonce
  record format; RSA-PSS ServerKeyExchange signatures are checked; and a
  plaintext NewSessionTicket before ChangeCipherSpec is skipped but included
  in the transcript for the server Finished (RFC 5077).
* **Long chains and large messages**: certificate chains are accepted up to
  16 certificates and 48 KiB, handshake messages up to 49,152 bytes and the
  transcript up to 81,920 bytes. A local 16-certificate, 30,658-byte chain
  parsed and refused only at the untrusted root.
* **Pinned roots**: the built-in list has nine anchors. New: SSL.com TLS ECC
  Root CA 2022, DigiCert Global Root G2 and DigiCert Global Root G3, pinned by
  SHA-256 in `tools/roots.py` and generated into `roots.nvl`.
* **Browser page buffer**: `br_page_buf` is now a lazy 1 MiB heap allocation
  via `kmalloc`, with a plain `page failed: out of memory` line if it fails.
  github.com's page loads; rendered text stays 256 KiB and 64 links are kept.
* **Checks kept in full**: host name via SAN, validity dates against the
  clock, every chain link and its signature, anchor signature, CertificateVerify
  and the server Finished over TLS 1.2 and TLS 1.3. A bad certificate still
  gives the plain Browser line `page failed: TLS failed` and shell code 42.
  Plain HTTP and `.nvl` code stay as before.
* **Version**: strings updated to 0.3.40 in the kernel, desktop, browser
  user-agent and boot banners.

## Tests and build

The host test suite has 64 cases, all passing. New cases `71_aes_gcm` (AES-128
and AES-256 GCM vectors, AAD and tamper refusals) and `72_tls_suites` (SHA-384
PRF and P-256 ECDH vectors) were added; `26_x509` expects 9 roots, and `39` /
`41` include `sha384.nvl`.

The build is `.nvl` code lines 34,477 (assembly 15, inner 49); `NVLL.EFI` is
7,398,400 bytes, below the 8 MiB loader inflate cap; the ISO is 9,568,256
bytes with SHA-256 `901afaaa2e2f35988607be8bd5d244eeeb4d07dda4bcb6c6d978a000de3a2555`.

## QEMU proof on a fresh disk

A blank 64 MiB disk was installed from the final ISO and booted without the
disc with QEMU e1000 networking. The Browser asks example.com for a plain HTTP
`Date:` header before the first HTTPS fetch because the clock is not yet known.

* **Browser public sites**: `https://example.com/` rendered "Example Domain";
  `https://wikipedia.org/` redirected and rendered the Wikipedia text with 64
  links, and following link 1 opened
  `https://en.wikipedia.org/wiki/Main_Page` ("Wikipedia, the free
  encyclopedia", 802 lines); `https://github.com/` rendered the GitHub home
  page (453 lines, 64 links); `https://bing.com/` redirected to `www.bing.com`
  and rendered "Search - Microsoft Bing" with 23 links.
* **HTTP and plain refusal**: `http://example.com/` still loaded. A local
  OpenSSL server with a self-signed leaf at `https://10.0.2.2:8443/` showed the
  plain line `page failed: TLS failed` in the Browser; shell `https` refused
  it with code 42 "the chain does not end at a trusted root in the built-in
  list".
* **Shell and long chain**: `https https://www.bing.com/` showed HTTP 200,
  chunked 5,055 bytes, anchor DigiCert Global Root G3, 3 certificates;
  github.com showed HTTP 200, anchor USERTrust ECC. A local 16-certificate,
  30,658-byte chain parsed all certificates and refused only at the untrusted
  root (code 42, last message type 11 of 30658 bytes). Forced TLS 1.2 `https12`
  loaded wikipedia.org (301) and www.bing.com (200).

## Limits left

TLS 1.3 AES-256-GCM-SHA384 and HelloRetryRequest are not implemented. TLS 1.2
ECDHE is secp256r1 only, with no CBC or RSA key exchange. Chains stop at 16
certificates / 48 KiB. The CRL fetcher still buffers 16 KiB and 64 serials, so
a 1.2 MB DigiCert CRL is not decoded; the Browser does not fetch CRLs. Browser
HTML is capped at 1 MiB, rendered text at 256 KiB and 64 links. The clock sync
still trusts a plain HTTP `Date:` header. There is no OCSP or Certificate
Transparency checking. There is no constant-time guarantee and no fuzzing.
