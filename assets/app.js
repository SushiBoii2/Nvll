/*
 * nvll Browser — official site behaviour.
 * No frameworks, no analytics, no third-party requests.
 */
(function () {
  "use strict";

  var MANIFEST_URL = "releases/stable.json";
  var LAUNCHER_MANIFEST_URL = "apps/launcher.json";
  var HEX64 = /^[a-f0-9]{64}$/;
  var VERSION = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;
  var FALLBACK_FILE = "nvll-launcher-0.8.0-x64-setup.exe";
  var ARM_MANIFEST_URL = "releases/stable-arm64.json";
  var ARM_FALLBACK_FILE = "nvll-browser-1.3.0-arm64-setup.exe";
  var TYPE_LABELS = {
    new: "New",
    improved: "Improved",
    fixed: "Fixed",
    security: "Security",
    changed: "Changed",
    removed: "Removed"
  };

  var state = {
    manifest: null,
    checksum: null,
    fileName: FALLBACK_FILE,
    downloadUrl: null,
    isArm64: false,
    loading: false,
    verifying: false,
    abort: null,
    run: 0
  };

  var launcherState = {
    checksum: ""
  };

  var longDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
  var shortDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  });

  function all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return null;
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    if (bytes >= 1024) return Math.round(bytes / 1024) + " KB";
    return bytes + " B";
  }

  function parseDate(value) {
    if (typeof value !== "string" || !value) return null;
    var date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function announce(message) {
    var live = document.querySelector("[data-live]");
    if (!live) return;
    live.textContent = "";
    window.setTimeout(function () {
      live.textContent = message;
    }, 30);
  }

  /* ------------------------------------------------------------------------
     Theme
     ---------------------------------------------------------------------- */

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme, persist) {
    var next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (persist) {
      try {
        localStorage.setItem("nvll-theme", next);
      } catch (error) {
        /* Storage can be blocked. The theme still changes for this page. */
      }
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "light" ? "#f6f6f7" : "#0f0f10");
    var button = document.querySelector("[data-theme-toggle]");
    if (button) {
      button.setAttribute(
        "aria-label",
        next === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  function initTheme() {
    applyTheme(currentTheme(), false);
    var button = document.querySelector("[data-theme-toggle]");
    if (button) {
      button.addEventListener("click", function () {
        applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Manifest
     ---------------------------------------------------------------------- */

  function validateManifest(raw) {
    if (!raw || typeof raw !== "object") throw new Error("the manifest is empty");
    var version = typeof raw.version === "string" ? raw.version.trim() : "";
    if (!VERSION.test(version)) throw new Error("the manifest version is not valid");

    var installer = raw.installer;
    if (!installer || typeof installer !== "object") throw new Error("the manifest has no installer");

    var sha256 =
      typeof installer.sha256 === "string" ? installer.sha256.trim().toLowerCase() : "";
    if (!HEX64.test(sha256)) throw new Error("the manifest checksum is not valid");

    var url;
    try {
      url = new URL(String(installer.url || ""), document.baseURI);
    } catch (error) {
      throw new Error("the installer URL is not valid");
    }
    var loopback = url.hostname === "127.0.0.1" || url.hostname === "localhost" || url.hostname === "[::1]";
    if (url.protocol !== "https:" && !(url.protocol === "http:" && loopback)) {
      throw new Error("the installer URL must use HTTPS");
    }

    var size = Number(installer.size);
    if (!Number.isFinite(size) || size <= 0) size = null;

    var fileName = typeof installer.fileName === "string" ? installer.fileName.trim() : "";
    if (!fileName) {
      fileName = decodeURIComponent(url.pathname.split("/").pop() || "");
    }
    if (!fileName) fileName = FALLBACK_FILE;

    var notes = Array.isArray(raw.releaseNotes)
      ? raw.releaseNotes.filter(function (note) {
          return note && typeof note.text === "string" && note.text.trim();
        })
      : [];

    return {
      version: version,
      date: parseDate(raw.releaseDate),
      size: size,
      sha256: sha256,
      fileName: fileName,
      url: url.href,
      architecture: raw.architecture === "arm64" ? "arm64" : "x64",
      notes: notes
    };
  }

  function noteItem(label, text, strong) {
    var item = document.createElement("li");
    item.className = "note";
    var chip = document.createElement("span");
    chip.className = "chip" + (strong ? " chip--strong" : "");
    chip.textContent = label;
    var paragraph = document.createElement("p");
    paragraph.textContent = text;
    item.appendChild(chip);
    item.appendChild(paragraph);
    return item;
  }

  function renderNotes(notes) {
    var list = document.querySelector("[data-release-notes]");
    if (!list) return;

    if (!notes.length) {
      list.replaceChildren(
        noteItem("Note", "No release notes were published for this version.", false)
      );
      return;
    }

    var fragment = document.createDocumentFragment();
    notes.slice(0, 30).forEach(function (note) {
      var type = typeof note.type === "string" ? note.type.toLowerCase() : "note";
      fragment.appendChild(
        noteItem(TYPE_LABELS[type] || "Note", note.text.trim(), type === "security")
      );
    });

    list.replaceChildren(fragment);
  }

  function applyManifest(manifest) {
    all("[data-download]").forEach(function (link) {
      link.removeAttribute("aria-disabled");
      link.removeAttribute("tabindex");
      link.style.pointerEvents = "";
      link.style.opacity = "";
    });

    all("[data-version]").forEach(function (element) {
      element.textContent = manifest.version;
    });

    var sizeLabel = formatBytes(manifest.size);
    if (sizeLabel) {
      all("[data-size]").forEach(function (element) {
        element.textContent = sizeLabel;
      });
    }

    all("[data-filename]").forEach(function (element) {
      element.textContent = manifest.fileName;
    });

    all("[data-arch]").forEach(function (element) {
      element.textContent = manifest.architecture === "arm64" ? "Windows ARM64" : "Windows x64";
    });

    all("[data-download]").forEach(function (link) {
      link.setAttribute("href", manifest.url);
      link.setAttribute("download", manifest.fileName);
    });

    if (manifest.date) {
      var iso = manifest.date.toISOString();
      all("[data-date]").forEach(function (element) {
        var style = element.getAttribute("data-date-style");
        element.setAttribute("datetime", iso);
        element.textContent =
          style === "short" ? shortDate.format(manifest.date) : longDate.format(manifest.date);
      });
    }

    all("[data-sha256]").forEach(function (element) {
      element.textContent = manifest.sha256;
      element.title = "SHA-256 of " + manifest.fileName;
      element.classList.remove("is-muted");
    });

    all("[data-copy-hash]").forEach(function (button) {
      button.disabled = false;
    });

    var verifyFile = document.querySelector("[data-verify-file]");
    if (verifyFile) verifyFile.textContent = manifest.fileName;

    var expected = document.querySelector("[data-verify-expected]");
    if (expected) expected.textContent = manifest.sha256;

    renderNotes(manifest.notes);
  }

  /* ------------------------------------------------------------------------
     Launcher manifest
     ---------------------------------------------------------------------- */

  function applyLauncherManifest(manifest) {
    all("[data-launcher-version]").forEach(function (element) {
      element.textContent = manifest.version;
    });

    var sizeLabel = formatBytes(manifest.size);
    if (sizeLabel) {
      all("[data-launcher-size]").forEach(function (element) {
        element.textContent = sizeLabel;
      });
    }

    all("[data-launcher-filename]").forEach(function (element) {
      element.textContent = manifest.fileName;
    });

    all("[data-launcher-download]").forEach(function (link) {
      link.setAttribute("href", manifest.url);
      link.setAttribute("download", manifest.fileName);
    });

    if (manifest.date) {
      var iso = manifest.date.toISOString();
      all("[data-launcher-date]").forEach(function (element) {
        var style = element.getAttribute("data-date-style");
        element.setAttribute("datetime", iso);
        element.textContent =
          style === "short" ? shortDate.format(manifest.date) : longDate.format(manifest.date);
      });
    }

    launcherState.checksum = manifest.sha256;
    all("[data-launcher-sha256]").forEach(function (element) {
      element.textContent = manifest.sha256;
      element.title = "SHA-256 of " + manifest.fileName;
      element.classList.remove("is-muted");
    });
    all("[data-launcher-copy]").forEach(function (button) {
      button.disabled = false;
    });
  }

  async function loadLauncherManifest() {
    var status = document.querySelector("[data-launcher-status]");
    try {
      var response = await fetch(LAUNCHER_MANIFEST_URL, {
        cache: "no-store",
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      var manifest = validateManifest(await response.json());
      applyLauncherManifest(manifest);
      if (status) {
        status.textContent = "Direct download from nvll. The SHA-256 of this file is published below.";
      }
    } catch (error) {
      if (window.console && console.warn) {
        console.warn("nvll launcher manifest:", error.message);
      }
      if (status) {
        status.textContent =
          "Launcher release data could not be loaded. The direct download link still works.";
      }
    }
  }

  async function copyLauncherChecksum(button) {
    if (!launcherState.checksum) return;
    try {
      await copyText(launcherState.checksum);
      button.classList.add("is-copied");
      announce("Launcher SHA-256 checksum copied.");
      window.setTimeout(function () {
        button.classList.remove("is-copied");
      }, 1600);
    } catch (error) {
      announce("Copy failed. Select the checksum and copy it manually.");
    }
  }

  function setReleaseStatus(message) {
    var status = document.querySelector("[data-release-status]");
    if (status) status.textContent = message;
  }

  function markArm64Unavailable() {
    all("[data-arch]").forEach(function (element) {
      element.textContent = "Windows ARM64 unavailable";
    });
    all("[data-download]").forEach(function (link) {
      link.removeAttribute("href");
      link.removeAttribute("download");
      link.setAttribute("aria-disabled", "true");
      link.setAttribute("tabindex", "-1");
      link.style.pointerEvents = "none";
      link.style.opacity = "0.55";
    });
  }

  async function loadManifest() {
    if (state.loading) return;
    state.loading = true;
    var retry = document.querySelector("[data-manifest-retry]");
    if (retry) retry.hidden = true;

    try {
      var response = await fetch(MANIFEST_URL, {
        cache: "no-store",
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      var manifest = validateManifest(await response.json());
      if (state.isArm64 && manifest.architecture !== "arm64")
        throw new Error("the ARM64 manifest points to a non-ARM64 build");
      if (!state.isArm64 && manifest.architecture !== "x64")
        throw new Error("the x64 manifest points to a non-x64 build");
      state.manifest = manifest;
      state.checksum = manifest.sha256;
      state.fileName = manifest.fileName;
      state.downloadUrl = manifest.url;
      applyManifest(manifest);
      setReleaseStatus("Release data loaded from the update manifest.");
    } catch (error) {
      if (window.console && console.warn) {
        console.warn("nvll: release manifest unavailable —", error.message);
      }
      if (state.isArm64) {
        markArm64Unavailable();
        setReleaseStatus(
          "The ARM64 update manifest could not be loaded. Check that this PC is online, then retry."
        );
      } else {
        setReleaseStatus(
          "Release data could not be loaded. The direct download link still works. Reload the page to try again."
        );
      }
      if (retry) retry.hidden = false;
    } finally {
      state.loading = false;
    }
  }

  /* ------------------------------------------------------------------------
     Clipboard
     ---------------------------------------------------------------------- */

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var copied = false;
    try {
      copied = document.execCommand("copy");
    } finally {
      area.remove();
    }
    if (!copied) throw new Error("copy was blocked");
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    fallbackCopy(text);
  }

  async function copyChecksum(button) {
    if (!state.checksum) return;
    try {
      await copyText(state.checksum);
      button.classList.add("is-copied");
      announce("SHA-256 checksum copied.");
      window.setTimeout(function () {
        button.classList.remove("is-copied");
      }, 1600);
    } catch (error) {
      announce("Copy failed. Select the checksum and copy it manually.");
    }
  }

  /* ------------------------------------------------------------------------
     Streaming download + SHA-256
     ---------------------------------------------------------------------- */

  async function hashDownload(url, signal, onProgress) {
    if (typeof window.NvllSha256 !== "function") {
      throw new Error("The checksum component did not load.");
    }

    var response = await fetch(url, {
      cache: "no-store",
      credentials: "omit",
      redirect: "follow",
      signal: signal
    });
    if (!response.ok) {
      throw new Error("The server returned HTTP " + response.status + ".");
    }

    var totalHeader = Number(response.headers.get("content-length"));
    var total = Number.isFinite(totalHeader) && totalHeader > 0 ? totalHeader : 0;
    var hasher = new window.NvllSha256();
    var received = 0;

    if (response.body && typeof response.body.getReader === "function") {
      var reader = response.body.getReader();
      for (;;) {
        var chunk = await reader.read();
        if (chunk.done) break;
        if (chunk.value && chunk.value.byteLength) {
          hasher.update(chunk.value);
          received += chunk.value.byteLength;
          onProgress(received, total);
        }
      }
    } else {
      var buffer = new Uint8Array(await response.arrayBuffer());
      hasher.update(buffer);
      received = buffer.byteLength;
      onProgress(received, total || received);
    }

    return { hex: hasher.hex(), bytes: received };
  }

  /* ------------------------------------------------------------------------
     Verify dialog
     ---------------------------------------------------------------------- */

  function initVerify() {
    var dialog = document.getElementById("verify-dialog");
    if (!dialog) return;

    var bar = dialog.querySelector("[data-verify-bar]");
    var track = dialog.querySelector("[data-verify-track]");
    var status = dialog.querySelector("[data-verify-status]");
    var stateLabel = dialog.querySelector("[data-verify-state]");
    var bytesLabel = dialog.querySelector("[data-verify-bytes]");
    var computed = dialog.querySelector("[data-verify-computed]");
    var fileLabel = dialog.querySelector("[data-verify-file]");
    var expectedLabel = dialog.querySelector("[data-verify-expected]");
    var cancelButton = dialog.querySelector("[data-verify-cancel]");
    var closeButtons = all("[data-verify-close]", dialog);
    var openButtons = all("[data-verify-open]");

    function setStatus(message, tone) {
      status.textContent = message;
      if (tone) status.setAttribute("data-state", tone);
      else status.removeAttribute("data-state");
    }

    function setRunState(label) {
      if (stateLabel) stateLabel.textContent = label;
    }

    function showProgress(received, total) {
      var percent = total > 0 ? Math.min(100, (received / total) * 100) : 0;
      if (bar) bar.style.width = percent.toFixed(2) + "%";
      if (track) {
        if (total > 0) {
          track.setAttribute("aria-valuenow", String(Math.round(percent)));
          track.removeAttribute("aria-valuetext");
        } else {
          track.setAttribute("aria-valuetext", formatBytes(received) + " read");
        }
      }
      if (bytesLabel) {
        bytesLabel.textContent =
          total > 0
            ? formatBytes(received) + " of " + formatBytes(total)
            : formatBytes(received) + " read";
      }
    }

    function reset() {
      state.run += 1;
      if (state.abort) {
        var previous = state.abort;
        state.abort = null;
        previous.abort();
      }
      state.verifying = false;
      if (bar) bar.style.width = "0%";
      if (track) {
        track.setAttribute("aria-valuenow", "0");
        track.removeAttribute("aria-valuetext");
      }
      if (status) {
        status.textContent = "Preparing the check…";
        status.removeAttribute("data-state");
      }
      setRunState("Waiting");
      if (bytesLabel) bytesLabel.textContent = "0 B";
      if (computed) computed.textContent = "—";
      if (cancelButton) cancelButton.hidden = true;
      if (fileLabel) fileLabel.textContent = state.fileName || FALLBACK_FILE;
      if (expectedLabel) expectedLabel.textContent = state.checksum || "Unavailable";
    }

    function closeDialog() {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
        reset();
      }
    }

    async function verify() {
      if (state.verifying) return;
      reset();
      var run = state.run;

      if (!state.checksum && state.loading) {
        setRunState("Waiting");
        setStatus("Waiting for the release data to load…", "");
        var waited = 0;
        while (!state.checksum && state.loading && waited < 8000) {
          await new Promise(function (resolve) { window.setTimeout(resolve, 150); });
          waited += 150;
          if (run !== state.run) return;
        }
      }

      if (!state.checksum || !state.downloadUrl) {
        setRunState("Unavailable");
        setStatus(
          "No published checksum is available. Reload the page to load the release manifest, then try again.",
          "bad"
        );
        return;
      }

      var controller = new AbortController();
      state.abort = controller;
      state.verifying = true;
      if (cancelButton) {
        cancelButton.hidden = false;
        cancelButton.disabled = false;
      }
      setRunState("Reading");
      setStatus("Reading the installer…", "");

      try {
        var result = await hashDownload(
          state.downloadUrl,
          controller.signal,
          function (received, total) {
            if (run === state.run) showProgress(received, total);
          }
        );
        if (run !== state.run) return;

        if (computed) computed.textContent = result.hex;
        if (bar) bar.style.width = "100%";
        if (track) track.setAttribute("aria-valuenow", "100");

        if (result.hex === state.checksum) {
          setRunState("Verified");
          setStatus(
            "Verified. The SHA-256 matches the published checksum. This is the installer published for this release.",
            "ok"
          );
          announce("Download verified. The checksum matches.");
        } else {
          setRunState("Mismatch");
          setStatus(
            "Not verified. The computed SHA-256 does not match the published checksum. Do not run this file. Download it again from this page and repeat the check.",
            "bad"
          );
          announce("Download not verified. The checksum does not match.");
        }
      } catch (error) {
        if (run !== state.run) return;
        if (error && error.name === "AbortError") {
          setRunState("Cancelled");
          setStatus("Verification cancelled. Nothing was saved.", "");
        } else {
          setRunState("Failed");
          var reason =
            error && error.message ? error.message : "The installer could not be read.";
          reason = reason.charAt(0).toUpperCase() + reason.slice(1);
          if (!/[.!?]$/.test(reason)) reason += ".";
          setStatus("Verification failed. " + reason + " Nothing was saved.", "bad");
          announce("Verification failed.");
        }
      } finally {
        if (run === state.run) {
          state.verifying = false;
          state.abort = null;
          if (cancelButton) cancelButton.hidden = true;
        }
      }
    }

    function open() {
      if (dialog.open) return;
      reset();
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      verify();
    }

    openButtons.forEach(function (button) {
      button.addEventListener("click", open);
    });
    closeButtons.forEach(function (button) {
      button.addEventListener("click", closeDialog);
    });
    if (cancelButton) {
      cancelButton.addEventListener("click", function () {
        cancelButton.disabled = true;
        if (state.abort) state.abort.abort();
      });
    }
    dialog.addEventListener("close", reset);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeDialog();
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ---------------------------------------------------------------------- */

  async function detectArm64() {
    try {
      if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
        var values = await navigator.userAgentData.getHighEntropyValues(["architecture"]);
        if (values && values.architecture === "arm") return true;
      }
    } catch (error) {
      /* Fall back to the user agent. */
    }
    return /ARM64|aarch64/i.test(navigator.userAgent || "");
  }

  async function init() {
    initTheme();

    all("[data-copy-hash]").forEach(function (button) {
      button.addEventListener("click", function () {
        copyChecksum(button);
      });
    });

    all("[data-launcher-copy]").forEach(function (button) {
      button.addEventListener("click", function () {
        copyLauncherChecksum(button);
      });
    });

    var retry = document.querySelector("[data-manifest-retry]");
    if (retry) {
      retry.addEventListener("click", function () {
        loadManifest();
      });
    }

    initVerify();

    if (await detectArm64()) {
      MANIFEST_URL = ARM_MANIFEST_URL;
      FALLBACK_FILE = ARM_FALLBACK_FILE;
      state.isArm64 = true;
      state.fileName = FALLBACK_FILE;
      all("[data-arch]").forEach(function (element) {
        element.textContent = "Windows ARM64";
      });
    }

    loadManifest();
    loadLauncherManifest();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
