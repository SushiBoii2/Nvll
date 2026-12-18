/*
 * nvll docs — search, theme and live version/size values.
 * Plain JavaScript. No services, no tracking, no third-party requests.
 */
(function () {
  "use strict";

  var docs = window.NVLL_DOCS && Array.isArray(window.NVLL_DOCS.apps) ? window.NVLL_DOCS.apps : [];
  var MAX_RESULTS = 80;

  function all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return null;
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    if (bytes >= 1024) return Math.round(bytes / 1024) + " KB";
    return bytes + " B";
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
     Search index
     ---------------------------------------------------------------------- */

  var entries = [];

  function buildIndex() {
    entries = [];
    docs.forEach(function (app) {
      entries.push({
        kind: "App",
        app: app.name,
        appId: app.id,
        title: app.name,
        what: app.shortDescription || "",
        how: "Version " + app.version + " · " + app.size + " " + (app.sizeKind || ""),
        href: app.href,
        text: [app.name, app.shortDescription || ""].join(" ").toLowerCase()
      });

      var guide = app.guide || {};
      (guide.tasks || []).forEach(function (task) {
        var steps = (task.steps || []).join(" ");
        entries.push({
          kind: "Guide",
          app: app.name,
          appId: app.id,
          title: task.title,
          what: steps,
          how: "Guide task in " + app.name,
          href: app.href + "#" + task.anchor,
          text: [app.name, "guide task", task.title, steps].join(" ").toLowerCase()
        });
      });

      (app.groups || []).forEach(function (group) {
        (group.items || []).forEach(function (item) {
          entries.push({
            kind: "Function",
            app: app.name,
            appId: app.id,
            title: item.name,
            what: item.what || "",
            how: item.how || "",
            group: group.name,
            href: app.href + "#" + item.anchor,
            text: [app.name, group.name, item.name, item.what || "", item.how || "", item.setting || "", item.note || ""]
              .join(" ")
              .toLowerCase()
          });
        });
      });
    });
  }

  function tokenize(query) {
    return query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  function matches(entry, tokens) {
    for (var i = 0; i < tokens.length; i += 1) {
      if (entry.text.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function renderResults(query) {
    var input = document.querySelector("[data-docs-search]");
    var clear = document.querySelector("[data-docs-clear]");
    var status = document.querySelector("[data-docs-status]");
    var panel = document.querySelector("[data-docs-results]");
    var list = document.querySelector("[data-docs-results-list]");
    if (!input || !panel || !list) return;

    var tokens = tokenize(query);
    var cards = all("[data-doc-card]");
    var empty = document.querySelector("[data-doc-empty]");

    if (clear) clear.hidden = tokens.length === 0;

    if (!tokens.length) {
      panel.hidden = true;
      list.replaceChildren();
      if (status) status.textContent = "Type to filter apps and functions.";
      cards.forEach(function (card) {
        card.hidden = false;
      });
      if (empty) empty.hidden = true;
      return;
    }

    var hits = entries.filter(function (entry) {
      return matches(entry, tokens);
    });
    var appHits = hits.filter(function (entry) {
      return entry.kind === "App";
    });
    var fnHits = hits.filter(function (entry) {
      return entry.kind === "Function";
    });
    var taskHits = hits.filter(function (entry) {
      return entry.kind === "Guide";
    });

    if (status) {
      var parts = [];
      if (appHits.length) parts.push(appHits.length + (appHits.length === 1 ? " app" : " apps"));
      if (fnHits.length) parts.push(fnHits.length + (fnHits.length === 1 ? " function" : " functions"));
      if (taskHits.length) parts.push(taskHits.length + (taskHits.length === 1 ? " guide task" : " guide tasks"));
      status.textContent = hits.length
        ? parts.join(" · ") + " match \"" + query.trim() + "\"."
        : "No apps or functions match \"" + query.trim() + "\".";
    }

    if (cards.length) {
      var byApp = new Map();
      hits.forEach(function (entry) {
        byApp.set(entry.appId, true);
      });
      cards.forEach(function (card) {
        card.hidden = !byApp.has(card.getAttribute("data-doc-card"));
      });
      if (empty) empty.hidden = hits.length > 0;
    }

    panel.hidden = hits.length === 0;
    var fragment = document.createDocumentFragment();
    hits.slice(0, MAX_RESULTS).forEach(function (entry) {
      var item = el("li", "docs-result");
      var head = el("div", "docs-result__head");
      var link = el("a", "docs-result__link", entry.title);
      link.setAttribute("href", entry.href);
      head.appendChild(link);
      head.appendChild(el("span", "docs-result__kind", entry.kind));
      if (entry.kind !== "App") head.appendChild(el("span", "docs-result__app", entry.app));
      item.appendChild(head);
      if (entry.what) item.appendChild(el("p", "docs-result__what", entry.what));
      if (entry.how) item.appendChild(el("p", "docs-result__how", entry.how));
      fragment.appendChild(item);
    });
    if (hits.length > MAX_RESULTS) {
      var more = el("li", "docs-result");
      more.appendChild(
        el(
          "p",
          "docs-result__what",
          "Showing the first " + MAX_RESULTS + " of " + hits.length + " matches. Type more words to narrow the list."
        )
      );
      fragment.appendChild(more);
    }
    list.replaceChildren(fragment);
  }

  function initSearch() {
    var input = document.querySelector("[data-docs-search]");
    var clear = document.querySelector("[data-docs-clear]");
    if (!input) return;

    buildIndex();
    input.addEventListener("input", function () {
      renderResults(input.value);
    });
    if (clear) {
      clear.addEventListener("click", function () {
        input.value = "";
        renderResults("");
        input.focus();
      });
    }
    input.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        input.value = "";
        renderResults("");
      }
    });
    var params = new URLSearchParams(window.location.search);
    if (params.has("q")) {
      input.value = params.get("q");
      renderResults(input.value);
    }
  }

  /* ------------------------------------------------------------------------
     Live version and size from the site release files
     ---------------------------------------------------------------------- */

  function setField(appId, field, value) {
    if (!value) return;
    all('[data-doc-app="' + appId + '"][data-doc-field="' + field + '"]').forEach(function (node) {
      node.textContent = value;
    });
  }

  async function fetchJson(url) {
    var response = await fetch(url, { cache: "no-store", headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  }

  async function refreshLiveValues() {
    if (window.location.protocol === "file:") return;
    var jobs = [];

    jobs.push(
      fetchJson("../apps/launcher.json")
        .then(function (manifest) {
          if (!manifest || !manifest.installer) return;
          setField("launcher", "version", manifest.version);
          var size = formatBytes(Number(manifest.installer.size));
          if (size) setField("launcher", "size", size);
        })
        .catch(function () {})
    );

    jobs.push((async function () {
      // The shelf catalogue carries the current ZIP build of every app, including
      // the browser. Fall back to the signed installer manifest when it is absent.
      var sawBrowser = false;
      try {
        var catalog = await fetchJson("../apps/catalog.json");
        (catalog.apps || []).forEach(function (app) {
          var id = String(app.id || "").replace(/^nvll-/, "");
          if (!id || id === "launcher") return;
          if (id === "browser") sawBrowser = true;
          setField(id, "version", app.version);
          var download = app.downloads && app.downloads.x64;
          var size = download ? formatBytes(Number(download.size)) : null;
          if (size) setField(id, "size", size);
        });
      } catch (error) {}
      if (sawBrowser) return;
      try {
        var manifest = await fetchJson("../releases/stable.json");
        if (!manifest || !manifest.installer) return;
        setField("browser", "version", manifest.version);
        var size = formatBytes(Number(manifest.installer.size));
        if (size) setField("browser", "size", size);
      } catch (error) {}
    })());

    jobs.push(
      fetchJson("../os/stable-os.json")
        .then(function (manifest) {
          if (!manifest) return;
          setField("os", "version", manifest.version);
          var size = formatBytes(Number(manifest.size));
          if (size) setField("os", "size", size);
        })
        .catch(function () {})
    );

    await Promise.all(jobs);
  }

  /* ------------------------------------------------------------------------
     Init
     ---------------------------------------------------------------------- */

  function init() {
    initTheme();
    initSearch();
    refreshLiveValues();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
