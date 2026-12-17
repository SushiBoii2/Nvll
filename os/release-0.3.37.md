# nvll OS 0.3.37 — time zones, daylight saving, NTP sync and static IP

This release makes time and network settings work like a normal desktop:
half and quarter-hour time zones, named daylight saving rules, NTP time sync
that saves UTC to the CMOS clock, and static IPv4 settings.

## What changed

* **Half and quarter-hour time zones**: the Time zone list keeps all existing
  whole-hour choices and adds India (+5:30), Nepal (+5:45), Adelaide (+9:30)
  and Chatham (+12:45). `settings.nvl` stores the whole hours in `tz=` and the
  extra minutes in `tz_min=` in `/settings.txt`.
* **Daylight saving**: a new Daylight saving setting has the named rules `off`,
  `Australia (Sydney)`, `Europe (London)` and `US (New York)`. Each rule adds
  one hour inside the summer dates for the current year (date rules in
  `timecalc.nvl`). Sydney is on DST now, so `UTC+10 Sydney` with the Sydney
  rule shows UTC+11 and the right local time for today's date. The task bar
  clock and the Settings Time page use the rule.
* **NTP time sync**: Settings → Time has a `Sync time now` button, and the
  system also syncs once at start after the network is up. The small SNTP
  client uses `pool.ntp.org` over UDP port 123 with a 5-second timeout and
  checks the 48-byte server reply in `ntpcalc.nvl`. On success it sets the
  clock and saves UTC to the CMOS real-time clock. On failure it shows the
  plain line `time sync failed` and keeps the current time.
* **Static IP**: Settings → Network has DHCP and Static modes. Static mode
  edits Address, Mask, Gateway and DNS with plain error messages for bad
  values (`invalid IP address`, `invalid subnet mask`, `invalid gateway`,
  `invalid DNS server`, `gateway is not in the subnet`). The values are saved
  atomically in `/settings.txt` next to `net=static` / `net=dhcp`; a fresh boot
  applies the saved static values and shows them on the Network page, and
  DHCP mode runs DHCP as before.
* **Palette and safe updates**: the neutral palette and the safe update
  backups/rollback path are unchanged. All settings still save atomically
  through `settingsio.nvl` (its temp buffers now hold the longer file).

## Tests and proof

The host suite has 61 cases, all passing. New `68_p23` covers half/quarter-hour
offsets, DST date rules, NTP reply parsing and static IP validation; `69_p23save`
saves and reloads the longer settings atomically.

A fresh 0.3.37 disk was installed from the ISO and booted with no disc in QEMU
at 100% scale. Settings showed India UTC+5:30, Nepal UTC+5:45, and Sydney with
Australia (Sydney) DST active (UTC+11) with the right local time for today.
`Sync time now` set the clock from the NTP reply and saved it to CMOS; a run
without a reply showed `time sync failed` and kept the clock running. Static
values were edited, bad input was rejected, the values were saved and applied,
a fresh boot started on the saved static address, and switching back to DHCP
worked. Screenshots and logs are in `docs/evidence/p23-0.3.37-*`. The build
sandbox blocks outbound UDP 123, so the QEMU NTP success proof used a local
NTP responder on the host as the UDP 123 endpoint; the guest still sent the
NTP request to `pool.ntp.org` UDP 123 (see `p23-0.3.37-ntp-proof.txt`).

## Image

* `nvll-os-0.3.37.iso`, 9,553,920 bytes
* sha256 `911af76a0b2f70d36e4060abf33ca6e231a540bf0ffd29ba31ab68f22c551053`
* The previous image is `nvll-os-0.3.36.iso` (kept), and 0.3.35 / 0.3.34 stay online too.

The source repository is updated with this release.
