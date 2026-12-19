# nvll OS 0.3.54 — Lock screen

nvll OS 0.3.54 adds a full-screen lock screen with a masked password box, a
Settings Lock screen page, Win+L and Start menu / command palette Lock.

## What changed

* **Lock screen**: a full-screen near-black background with a subtle dot
  pattern, a large local clock (same time zone and daylight saving source as
  the task bar), the date and current UTC offset, the user name `nvll`, and a
  password box with `Press Enter to unlock`. Purple is used only for the focus
  bar and cursor.
* **Password box**: typed characters show only as asterisks. A wrong password
  shows `Wrong password` and clears the box. With no password set, the screen
  shows `No password set` and Enter alone unlocks. Unlocking returns the same
  windows and desktops as before.
* **Lock**: press Win+L, or choose Lock in the Start menu (F10 then the Lock
  row) or the command palette (Win+K, type `lock`, Enter). While locked, all
  windows, the task bar, start menu, command palette, desktop clicks and
  notices are hidden and inactive. Only the lock screen takes input, so shut
  down is reachable only from the unlocked desktop.
* **Password settings**: Settings, Lock screen sets a password (typed twice,
  4 to 31 characters), changes it (needs the current password) or removes it
  (needs the current password). Only a random salt and a salted SHA-256 hash
  are stored in `/lock.txt`; the plain password is never stored or drawn.
* **Boot and session restore**: a reboot with a password set starts on the
  lock screen. After unlock, session restore reopens the saved windows.
* **Idle lock**: Settings, Lock screen adds `Lock after 5 minutes idle`,
  default off, saved as `lock_idle=1` in `/settings.txt` only when on.
* **Rules and UI**: `os/kernel/lockrules.nvl` holds the pure salted hash,
  `/lock.txt` text, lock state and key handling; `lockio.nvl` owns the disk
  file; `desktop.nvl` and `ui.nvl` draw the lock screen and route all input;
  `kbd.nvl` maps Win+L; `paletterules.nvl` adds Lock; `toastrules.nvl` blocks
  notices while locked; `settings.nvl` stores `lock_idle=1`.

## Tests and proof

* Host suite: 78 passed, 0 failed, including new `86_lock` covering hash
  verify, wrong password, set/change/remove, no-password unlock, lock state
  blocking input and settings persistence.
* Build: `.nvl` code lines 42,875; kernel 4,336,640 bytes compressed 866,550
  bytes; ISO 9,693,184 bytes with SHA-256
  `832a7d67d49e84599121011cca63307fa7ce329127736e692edf56a52388b248`.
* Fresh 64 MiB disk installed from the final ISO with `install yes`, then
  booted with no disc in QEMU at 100% and 150%.
* 100% evidence: set password with masked typing, Win+L lock, wrong password
  refused, right password unlocks to the same windows, Start menu Lock,
  command palette Lock, Restart lands on the lock screen, unlock restores
  windows, remove password and Win+L unlocks with Enter alone.
* 150% evidence: the same checks at 150%, with the lock screen, password box
  and Settings page inside the screen; `/lock.txt` contains only salt and hash.
* Idle lock is implemented and saved, but the 5-minute timeout was not waited
  out in QEMU.
* Update path: still proven on 0.3.43 and 0.3.50 at that release on an installed disk.
  `update apply` had to run in the same session as `update download` in older builds.

## Limits left

* Lock waits for the password (or Enter with no password); there is no PIN,
  fingerprint, user list or sign-in for multiple accounts, and the only user
  name shown is `nvll`.
* Clicking the lock screen does nothing; only the keyboard unlocks it.
* Shut down and Restart are available only from the unlocked desktop.
* The idle lock timeout was not waited out in QEMU.
* The update path is proven on 0.3.43 and 0.3.50 at that release; `update apply` had to run in the same session as `update download` in older builds.
