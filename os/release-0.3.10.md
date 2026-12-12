# nvll OS 0.3.10

The update target for 0.3.9. It adds the retransmission timer and makes
`update apply` work on an installed disk.

## The image

- `os/nvll-os-0.3.10.iso`, 5998592 bytes
- sha256 `eeec6e7cc224912068ed61e18b4a075d90bb37f879ec53c230ef9481d2a890e3`

The image before it, `os/nvll-os-0.3.9.iso`, is kept for one version back:
sha256 `6336e2ea2e587e111f00041e4894a12b32511f4d6eaeb95928dbc0f8b776ee05`.

Download either one and write it to a USB stick or open it as a CD.

## What 0.3.10 does

- **A retransmission timer.** A segment that is not acknowledged is sent again
  after 1000 ms, doubling to 8000 ms, five tries.
- **Window probe acks** once a second while a receive waits, and every wait
  also stops after a fixed number of polls, so a frozen clock cannot hang.
- **A stall watchdog.** Six seconds of silence ends the attempt, and
  `update download` resumes at the last byte written with a `Range` request.
  A finished download prints the segments resent, the RTO, the probes, the
  stalls and the resumes.
- **`update apply` works.** It hashes the file again and writes only the EFI
  system partition, so files in nvlfs stay. Shown on a disk installed with
  0.3.9: check, download, apply, reboot with no disc, `about` said 0.3.10 and
  `/keep.txt` was still there.

## About the manifest on this page

`os/stable-os.json` is the update manifest for the site. The running OS still
reads its manifest from the GitHub API: this client has no RSA, and GitHub
Pages answers with an RSA certificate (`CN=*.github.io`, Let's Encrypt YR2,
RSA-PSS), so the handshake never completes. Until the client can check an RSA
signature, `update check` keeps using the API, and an update is limited to 60
requests an hour per address.

## A record longer than the caller asks for

`tls_read` copied at most `cap` bytes of a record and threw the rest away. A
16 KiB record with a 16000-byte buffer lost 384 bytes every time, silently: the
6 MiB image came down about 140 KiB short, and every byte after the first lost
run was at the wrong offset, so the hash never matched. The plaintext left over
now waits in `tls_app` for the next read. The download then runs from the site
in one request: 6,105,088 bytes, 0 resumes, 0 stalls, hash match.
