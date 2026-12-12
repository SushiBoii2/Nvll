# nvll OS 0.3.10

The download and the update no longer go through the GitHub API.

## What changed

- **The manifest and the image live on this site.** `update check` reads
  `https://sushiboii2.github.io/Nvll/os/stable-os.json`, and `update download`
  fetches the `url` in that file. Nothing in the OS calls `api.github.com` any
  more, so the 60-request-an-hour limit per address no longer applies to an
  update, and the host that refused this client's TLS hello is gone.
- **The manifest is JSON**: `version`, `size`, `sha256`, `url`, `notes`. The
  OS reads those fields and checks the SHA-256 of the file it wrote.
- The rest is 0.3.9: the retransmission timer (1000 ms, doubling to 8000 ms,
  five tries), the window probe ACK once a second, the six-second stall
  watchdog with a `Range` resume, and `update apply` writing only the EFI
  partition so files stay.

## The image

- `os/nvll-os-0.3.10.iso`, 6000640 bytes
- sha256 `c9682e47fcf0b35a08235e31eb74b2fe8928fc0bd731f3376408085f00fb344f`

The previous image, `os/nvll-os-0.3.9.iso`, is kept for one version back:
sha256 `059514bc73950d69568c5550da6fa8f0afa13eef6f844b585522ec9049975696`.

## Still weak

- one request for the whole image, resumed with `Range` after a stall; the
  link still loses about one segment in seven, so a download usually takes
  one or two resumes
- the retransmission timer has not been seen firing; the recovery comes from
  the stall watchdog
- an image is 6 MB, so the site keeps two versions and no more
