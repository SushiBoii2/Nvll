#!/usr/bin/env node
/*
 * Build the public docs for the gh-pages site.
 *
 * Source of truth: docs/data/<id>.json for every app, plus docs/data/os.json
 * for nvll OS. The published app pages already exist; this build regenerates
 * docs/os.html, keeps the OS card on docs/index.html, keeps the OS callout on
 * updates.html, syncs the shared top navigation and footer links, and refreshes
 * assets/docs-data.js for the docs search box.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(ROOT, "docs");
const dataDir = path.join(docsDir, "data");

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slug(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso));
  if (!match) throw new Error(`Bad date: ${iso}`);
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) throw new Error(`Bad date: ${iso}`);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  if (bytes >= 1024) return Math.round(bytes / 1024) + " KB";
  return bytes + " B";
}

const manifest = readJson(path.join(ROOT, "os", "stable-os.json"));
const os = readJson(path.join(dataDir, "os.json"));

const version = manifest.version || os.version;
const sizeBytes = Number(manifest.size) || os.sizeBytes;
const sizeText = formatBytes(sizeBytes) || os.size;
const sha256 = manifest.sha256 || "";
const isoFile = path.basename(String(manifest.url || `nvll-os-${version}.iso`));
const isoHref = `../os/${isoFile}`;
const manifestHref = "../os/stable-os.json";
const notesHref = `../os/release-${version}.md`;
const releaseTitle = (os.history.find((h) => h.version === version) || os.history[0]).title;

function normalizeGuide(guide) {
  const tasks = (guide.tasks || []).map((task, index) => ({
    title: task.title,
    steps: task.steps || [],
    anchor: task.anchor || `task-${index + 1}`,
  }));
  return {
    firstStart: guide.firstStart || [],
    basicJob: { title: guide.basicJob.title, steps: guide.basicJob.steps || [] },
    tasks,
  };
}

const guide = normalizeGuide(os.guide);
const groups = os.groups || [];
const itemCount = groups.reduce((sum, group) => sum + (group.items || []).length, 0);

function renderSteps(steps, indent) {
  return steps
    .map((step) => `${indent}<li>${escapeHtml(step)}</li>`)
    .join("\n");
}

function renderTasks() {
  return guide.tasks
    .map(
      (task) => `          <article class="docs-task" id="${escapeHtml(task.anchor)}">
            <h4 class="docs-task__title">${escapeHtml(task.title)}</h4>
            <ol class="docs-steps">
${renderSteps(task.steps, "              ")}
            </ol>
          </article>`
    )
    .join("\n");
}

function renderGroups() {
  let n = 0;
  return groups
    .map((group) => {
      const groupId = `group-${slug(group.name)}`;
      const items = (group.items || [])
        .map((item) => {
          n += 1;
          const id = `fn-os-${n}`;
          const meta = [`<div><dt>How</dt><dd>${escapeHtml(item.how)}</dd></div>`];
          if (item.note) meta.push(`<div><dt>Note</dt><dd>${escapeHtml(item.note)}</dd></div>`);
          return `          <li class="docs-fn" id="${id}">
            <h4 class="docs-fn__name">${escapeHtml(item.name)}</h4>
            <p class="docs-fn__what">${escapeHtml(item.what)}</p>
            <dl class="docs-fn__meta">
              ${meta.join("\n              ")}
            </dl>
          </li>`;
        })
        .join("\n");
      return `        <section class="docs-group" id="${groupId}">
          <div class="docs-group__head">
            <h3 class="docs-group__name">${escapeHtml(group.name)}</h3>
            <span class="docs-count">${(group.items || []).length}</span>
          </div>
          <ul class="docs-fn-list">
${items}
          </ul>
        </section>`;
    })
    .join("\n");
}

function renderJump() {
  return groups
    .map((group) => `          <li><a href="#group-${slug(group.name)}">${escapeHtml(group.name)}</a></li>`)
    .join("\n");
}

function renderHistoryHtml() {
  return os.history
    .map((entry, index) => {
      const id = `history-${String(entry.version).replace(/\./g, "-")}`;
      const badge = index === 0 ? ' <span class="timeline__badge">Latest</span>' : "";
      const points = (entry.points || []).length
        ? `\n              <ul class="timeline__points">\n${entry.points
            .map((point) => `                <li>${escapeHtml(point)}</li>`)
            .join("\n")}\n              </ul>`
        : "";
      return `          <li class="timeline__item" id="${id}" data-app="os" data-version="${escapeHtml(entry.version)}">
            <div class="timeline__meta">
              <span class="timeline__app">nvll OS</span>
              <div class="timeline__version"><span>v${escapeHtml(entry.version)}</span>${badge}</div>
              <time datetime="${escapeHtml(entry.date)}">${formatDate(entry.date)}</time>
            </div>
            <div class="timeline__body">
              <h3 class="timeline__title">${escapeHtml(entry.title)}</h3>
              <p>${escapeHtml(entry.summary)}</p>${points}
            </div>
          </li>`;
    })
    .join("\n");
}

const footerDocs = [
  ["index.html", "All apps"],
  ["os.html", "nvll OS"],
  ["launcher.html", "nvll Launcher"],
  ["browser.html", "nvll Browser"],
  ["files.html", "nvll Files"],
  ["notes.html", "nvll Notes"],
  ["editor.html", "nvll Editor"],
  ["video.html", "nvll Video"],
  ["tasks.html", "nvll Tasks"],
  ["player.html", "nvll Player"],
  ["terminal.html", "nvll Terminal"],
  ["read.html", "nvll Read"],
  ["board.html", "nvll Board"],
  ["search.html", "nvll Search"],
  ["tables.html", "nvll Tables"],
  ["compress.html", "nvll Compress"],
  ["settings.html", "nvll Settings"],
  ["home.html", "nvll Home"],
  ["today.html", "nvll Today"],
  ["journal.html", "nvll Journal"],
  ["phone.html", "nvll Phone"],
]
  .map(([href, label]) => `            <li><a href="${href}">${label}</a></li>`)
  .join("\n");

const osHtml = `<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="How to download, install and use nvll OS. Desktop basics, settings, default apps, extensions, safe updates, known limits and the full release timeline from 0.1.0 to ${escapeHtml(version)}.">
  <meta name="theme-color" content="#0F0F10">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <link rel="canonical" href="https://sushiboii2.github.io/Nvll/docs/os.html">
  <title>nvll OS documentation — nvll</title>
  <script>
    try {
      var saved = localStorage.getItem("nvll-theme");
      if (saved === "light" || saved === "dark") {
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch (error) {}
  </script>
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../assets/nvll.css">
  <link rel="stylesheet" href="../assets/docs.css">
</head>
<body class="docs-body">
<a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header" id="top">
    <div class="shell header-inner">
      <a class="brand" href="../index.html" aria-label="nvll home">
        <svg class="brand__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="3.5" stroke="currentColor" stroke-width="1.4"/>
          <path d="M10.4 23V12.2h3v2c.85-1.53 2.35-2.4 4.3-2.4 2.93 0 4.78 1.9 4.78 5.2V23h-3.08v-5.7c0-1.83-.94-2.9-2.62-2.9-1.72 0-2.86 1.17-2.86 3.1V23h-3.52Z" fill="currentColor"/>
        </svg>
        <span class="brand__word">nvll</span>
        <span class="brand__kind">docs</span>
      </a>

      <nav class="nav" aria-label="Primary">
        <a href="../index.html#download">Launcher</a>
        <a href="../index.html#os">nvll OS</a>
        <a href="../index.html#apps">Apps</a>
        <a href="index.html">Documentation</a>
        <a class="nav__active" href="os.html" aria-current="page">OS docs</a>
        <a href="../index.html#features">Features</a>
        <a href="../updates.html">Updates</a>
        <a href="../index.html#privacy">Privacy</a>
        <a href="../index.html#faq">Questions</a>
      </nav>

      <div class="header-actions">
        <span class="channel"><span class="channel__dot" aria-hidden="true"></span>stable</span>
        <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme" title="Switch theme">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
            <circle cx="12" cy="12" r="7.5"/>
            <path d="M12 4.5a7.5 7.5 0 0 0 0 15Z" fill="currentColor" stroke="none"/>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <main id="main" tabindex="-1">
    <section class="docs-hero">
      <div class="shell">
        <p class="docs-crumb"><a href="index.html">Docs</a><span aria-hidden="true"> / </span><span>nvll OS</span></p>
        <h1 class="docs-title">nvll OS</h1>
        <p class="docs-lede">${escapeHtml(os.shortDescription)}</p>
        <dl class="docs-meta">
          <div class="docs-meta__item">
            <dt>Version</dt>
            <dd data-doc-app="os" data-doc-field="version">${escapeHtml(version)}</dd>
          </div>
          <div class="docs-meta__item">
            <dt>Size</dt>
            <dd><span data-doc-app="os" data-doc-field="size">${escapeHtml(sizeText)}</span> <span class="docs-meta__kind">${escapeHtml(os.sizeKind || "ISO")}</span></dd>
          </div>
          <div class="docs-meta__item">
            <dt>Platform</dt>
            <dd>${escapeHtml(os.platform)}</dd>
          </div>
          <div><dt>Source</dt><dd>${escapeHtml(os.source)}</dd></div>
        </dl>
        <p class="fine docs-meta__note">The version and size are the values published on this site. They refresh from os/stable-os.json when you are online.</p>
      </div>
    </section>

    <section class="docs-search-band" aria-label="Search the documentation">
      <div class="shell">
      <div class="docs-search" role="search">
        <svg class="docs-search__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5"/>
          <path d="m15.5 15.5 5 5"/>
        </svg>
        <label class="sr-only" for="docs-search-input">Search apps, OS and functions</label>
        <input id="docs-search-input" class="docs-search__input" type="search" placeholder="Search apps, OS and functions" autocomplete="off" spellcheck="false" data-docs-search>
        <button class="docs-search__clear" type="button" data-docs-clear hidden>Clear</button>
      </div>
      <p class="docs-search__status fine" role="status" aria-live="polite" data-docs-status>Type to filter apps, OS and functions.</p>
      <div class="docs-results" data-docs-results hidden>
        <ul class="docs-results__list" data-docs-results-list></ul>
      </div>
      </div>
    </section>

    <div class="shell">
      <section class="docs-block" id="get" aria-labelledby="get-title">
        <div class="section-head">
          <div>
            <span class="micro">Get nvll OS</span>
            <h2 class="section-title" id="get-title">Download and manifest</h2>
          </div>
          <p class="section-lede">The newest stable image, its checksum and the manifest the updater reads. The image is a bootable UEFI ISO, not a Windows installer. Do not double-click it in Windows.</p>
        </div>
        <div class="callout">
          <span class="micro">Latest stable · v${escapeHtml(version)}</span>
          <h3>nvll OS ${escapeHtml(version)} — ${escapeHtml(releaseTitle)}</h3>
          <p>A small x86-64 operating system with its own UEFI loader, kernel, desktop, nvlfs file system, network stack and updater. Boot it in a virtual machine with UEFI firmware, or install it to a disk for files and safe updates that survive reboot.</p>
          <p class="fine">SHA-256 <code>${escapeHtml(sha256)}</code></p>
          <p class="fine"><a class="btn btn--sm" href="${escapeHtml(isoHref)}" download>Download ISO (${escapeHtml(sizeText)})</a> <a class="link-btn" href="${escapeHtml(manifestHref)}">stable-os.json</a> <a class="link-btn" href="${escapeHtml(notesHref)}">Release notes</a> <a class="link-btn" href="../index.html#os">nvll OS on the home page</a></p>
        </div>
      </section>

      <section class="docs-block" id="guide" aria-labelledby="guide-title">
        <div class="section-head">
          <div>
            <span class="micro">Guide</span>
            <h2 class="section-title" id="guide-title">How to use nvll OS</h2>
          </div>
          <p class="section-lede">Short steps for a new virtual machine. Keys and paths match the desktop, Settings and Terminal.</p>
        </div>

        <div class="docs-guide-grid">
          <div class="docs-guide-panel" id="guide-first-start">
            <span class="micro">First start</span>
            <ol class="docs-steps">
${renderSteps(guide.firstStart, "            ")}
            </ol>
          </div>

          <div class="docs-guide-panel docs-guide-panel--raised" id="guide-basic">
            <span class="micro">Basic job</span>
            <h3 class="docs-guide__title">${escapeHtml(guide.basicJob.title)}</h3>
            <ol class="docs-steps">
${renderSteps(guide.basicJob.steps, "            ")}
            </ol>
          </div>
        </div>

        <div class="docs-tasks-wrap" id="guide-tasks">
          <h3 class="docs-subhead">Common tasks</h3>
          <div class="docs-tasks">
${renderTasks()}
          </div>
        </div>
      </section>

      <section class="docs-block" id="functions" aria-labelledby="functions-title">
        <div class="section-head">
          <div>
            <span class="micro">Reference</span>
            <h2 class="section-title" id="functions-title">Every feature and setting</h2>
          </div>
          <p class="section-lede">${itemCount} topics in ${groups.length} groups. Each entry says what it does and how to find it.</p>
        </div>

        <nav class="docs-jump" aria-label="Feature groups">
          <span class="micro">Jump to</span>
          <ul>
${renderJump()}
          </ul>
        </nav>

        <div class="docs-groups">
${renderGroups()}
        </div>
      </section>

      <section class="docs-block" id="history" aria-labelledby="history-title">
        <div class="section-head">
          <div>
            <span class="micro">History</span>
            <h2 class="section-title" id="history-title">Version history</h2>
          </div>
          <p class="section-lede">Every nvll OS release from 0.1.0 to ${escapeHtml(version)}, newest first. See app releases on the <a href="../updates.html">Updates page</a>.</p>
        </div>

        <ol class="timeline docs-history">
${renderHistoryHtml()}
        </ol>
      </section>

      <section class="docs-block docs-gaps" id="gaps" aria-labelledby="gaps-title">
        <div class="section-head">
          <div>
            <span class="micro">Known gaps</span>
            <h2 class="section-title" id="gaps-title">Does not work yet, or differs from the label</h2>
          </div>
          <p class="section-lede">These points come from the current build, release notes and docs/progress.md. They are listed so you do not look for a control that is not there.</p>
        </div>
        <ul class="docs-gap-list">
${(os.notIncluded || []).map((item) => `            <li>${escapeHtml(item)}</li>`).join("\n")}
        </ul>
      </section>

      <nav class="docs-appnav" aria-label="Other docs">
        <a class="docs-appnav__link" href="phone.html">← nvll Phone</a>
        <a class="docs-appnav__link docs-appnav__link--all" href="index.html">All apps</a>
        <a class="docs-appnav__link" href="../updates.html">Updates →</a>
      </nav>
    </div>
  </main>

<footer class="site-footer">
    <div class="shell">
      <div class="footer-top">
        <div class="footer-brand">
          <span class="footer-word">nvll</span>
          <p>Part of the nvll ecosystem.</p>
        </div>

        <div class="footer-col">
          <h3>Docs</h3>
          <ul>
${footerDocs}
          </ul>
        </div>

        <div class="footer-col">
          <h3>Site</h3>
          <ul>
            <li><a href="../index.html">Home</a></li>
            <li><a href="../index.html#download">Downloads</a></li>
            <li><a href="../updates.html">All updates</a></li>
            <li><a href="../index.html#release-notes">Release notes</a></li>
            <li><a href="../index.html#privacy">Privacy</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Release</h3>
          <ul>
            <li><span class="fine">Stable channel</span></li>
            <li><span class="fine">${escapeHtml(os.platform)}</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 nvll. All rights reserved.</span>
        <span class="footer-legal">nvll Browser is built on Microsoft Edge WebView2. Windows is a trademark of Microsoft Corporation.</span>
      </div>
    </div>
  </footer>

  <script src="../assets/docs-data.js"></script>
  <script src="../assets/docs.js"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(docsDir, "os.html"), osHtml);

function osCardHtml() {
  const groupLinks = groups
    .map((group) => `            <li><a href="os.html#group-${slug(group.name)}">${escapeHtml(group.name)}</a></li>`)
    .join("\n");
  return `        <li class="docs-card" data-doc-card="os">
          <div class="docs-card__top">
            <span class="micro">${escapeHtml(os.platform)}</span>
            <span class="docs-card__ver">v<span data-doc-app="os" data-doc-field="version">${escapeHtml(version)}</span></span>
          </div>
          <h2 class="docs-card__name">nvll OS</h2>
          <p class="docs-card__desc">${escapeHtml(os.shortDescription)}</p>
          <dl class="docs-card__specs">
            <div>
              <dt>Version</dt>
              <dd data-doc-app="os" data-doc-field="version">${escapeHtml(version)}</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd><span data-doc-app="os" data-doc-field="size">${escapeHtml(sizeText)}</span> ${escapeHtml(os.sizeKind || "ISO")}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>${escapeHtml(os.platform)}</dd>
            </div>
          </dl>
          <p class="docs-card__count">${itemCount} topics · ${groups.length} groups · ${guide.tasks.length} tasks</p>
          <ul class="docs-card__groups" aria-label="Feature groups">
${groupLinks}
          </ul>
          <a class="btn btn--sm docs-card__link" href="os.html">Open documentation</a>
        </li>
`;
}

function readDocsData() {
  const file = path.join(ROOT, "assets", "docs-data.js");
  let code = fs.readFileSync(file, "utf8");
  if (!code.includes("window.NVLL_DOCS")) {
    code += "\nwindow.NVLL_DOCS = { \"generated\": \"\", \"apps\": [] };";
  }
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return { file, data: sandbox.window.NVLL_DOCS || { generated: "", apps: [] } };
}

const { file: docsDataFile, data: docsData } = readDocsData();
const baseApps = (docsData.apps || []).filter((app) => app.id !== "os");
const osEntry = {
  id: "os",
  name: os.name,
  shortDescription: os.shortDescription,
  version,
  size: sizeText,
  sizeKind: os.sizeKind || "ISO",
  platform: os.platform,
  href: "os.html",
  guide,
  groups,
  history: os.history,
  notIncluded: os.notIncluded || [],
};
const apps = [...baseApps, osEntry];
const nextDocsData = {
  generated: new Date().toISOString(),
  apps,
};
fs.writeFileSync(docsDataFile, `window.NVLL_DOCS = ${JSON.stringify(nextDocsData, null, 2)};\n`);

// Docs index: OS card, heading and hero count.
const indexPath = path.join(docsDir, "index.html");
let indexHtml = fs.readFileSync(indexPath, "utf8");
indexHtml = indexHtml.replace(
  /<li class="docs-card" data-doc-card="os">[\s\S]*?<\/li>\s*/,
  ""
);
indexHtml = indexHtml.replace(
  /(<ul class="docs-cards" data-doc-cards>\n)/,
  `$1${osCardHtml()}`
);
const appFunctionCount = baseApps.reduce(
  (sum, app) => sum + (app.groups || []).reduce((n, group) => n + (group.items || []).length, 0),
  0
);
const totalEntries = appFunctionCount + itemCount;
indexHtml = indexHtml.replace(
  /(<p class="eyebrow">\s*<span>nvll docs<\/span>\s*<span class="eyebrow__dot" aria-hidden="true"><\/span>\s*<span>)[^<]*(<\/span>)/,
  `$1${baseApps.length} apps + nvll OS · ${totalEntries} entries$2`
);
indexHtml = indexHtml.replace(
  /<p class="docs-lede">Every nvll app, every function it has, and a short guide for each one\. Pick an app, or search for a function\.<\/p>/,
  '<p class="docs-lede">Every nvll app, every function it has, and a short guide for each one. Pick an app or nvll OS, or search for a function.</p>'
);
indexHtml = indexHtml.replace(/<span class="micro">Apps<\/span>/, '<span class="micro">Apps and OS</span>');
indexHtml = indexHtml.replace(
  /(<h2 class="section-title" id="apps-title">)Pick an app\.(<\/h2>)/,
  "$1Pick an app or nvll OS.$2"
);
indexHtml = indexHtml.replace(
  "Each page lists the published version and size, a short guide, and every function with the key or menu path that runs it. Search above looks in every app at once.",
  "Each page lists the published version and size, a short guide, and every function with the key or menu path that runs it. The nvll OS page adds install steps, settings, apps, extensions, safe updates, known limits and its full release timeline. Search above looks in every app and nvll OS at once."
);
indexHtml = indexHtml.replace(
  'placeholder="Search apps and functions"',
  'placeholder="Search apps, OS and functions"'
);
indexHtml = indexHtml.replace(
  "Type to filter apps and functions.",
  "Type to filter apps, OS and functions."
);
fs.writeFileSync(indexPath, indexHtml);

// Updates page: OS callout section and copy.
const updatesPath = path.join(ROOT, "updates.html");
let updatesHtml = fs.readFileSync(updatesPath, "utf8");
updatesHtml = updatesHtml.replace(
  /\n*    <!-- os-docs-callout:start -->[\s\S]*?<!-- os-docs-callout:end -->\n*/,
  "\n\n"
);
const callout = `    <!-- os-docs-callout:start -->
    <section class="section updates-section" id="os-updates" aria-labelledby="os-updates-title">
      <div class="shell">
        <div class="callout">
          <span class="micro">nvll OS</span>
          <h2 class="updates-os-title" id="os-updates-title">nvll OS documentation and timeline</h2>
          <p>nvll OS has its own release notes and a full timeline from 0.1.0 to ${escapeHtml(version)}, newest first. Read how to install it, use the desktop, change settings, handle safe updates and see the known limits.</p>
          <p class="fine updates-os-links"><a class="btn btn--sm" href="docs/os.html">Open nvll OS docs</a> <a class="link-btn" href="docs/os.html#history">Jump to the OS timeline</a> <a class="link-btn" href="os/stable-os.json">stable-os.json</a> <a class="link-btn" href="os/${escapeHtml(isoFile)}">Latest ISO (${escapeHtml(sizeText)})</a></p>
        </div>
      </div>
    </section>
    <!-- os-docs-callout:end -->

`;
const allUpdatesSection = '    <section class="section updates-section" aria-labelledby="all-updates-title">';
if (!updatesHtml.includes(allUpdatesSection)) throw new Error("No all-updates section in updates.html");
updatesHtml = updatesHtml.replace(allUpdatesSection, `${callout}${allUpdatesSection}`);
updatesHtml = updatesHtml.replace(
  /<p class="docs-lede">Every release for every nvll app[\s\S]*?<\/p>/,
  '<p class="docs-lede">Every release for every nvll app, newest first. Each app also keeps its own dated history on its documentation page. The nvll OS timeline is on the nvll OS docs page.</p>'
);
updatesHtml = updatesHtml.replace(
  '<meta name="description" content="One combined timeline of every nvll app update, newest first. Each app also keeps its own dated history on its documentation page.">',
  '<meta name="description" content="One combined timeline of every nvll app update, newest first, with a link to the nvll OS documentation and release timeline. Each app also keeps its own dated history on its documentation page.">'
);
updatesHtml = updatesHtml.replace(
  "<title>nvll updates — every app release</title>",
  "<title>nvll updates — app releases and nvll OS docs</title>"
);
fs.writeFileSync(updatesPath, updatesHtml);

// Shared top navigation and docs footer links.
function syncDocPage(file) {
  const full = path.join(ROOT, file);
  let html = fs.readFileSync(full, "utf8");
  if (!/<nav class="nav" aria-label="Primary">[\s\S]*?<a[^>]*href="os\.html"[^>]*>OS docs<\/a>/.test(html)) {
    const navLink = '<a href="os.html">OS docs</a>';
    if (/<a[^>]*href="index\.html"[^>]*>Documentation<\/a>/.test(html)) {
      html = html.replace(
        /(<a[^>]*href="index\.html"[^>]*>Documentation<\/a>)/,
        `$1\n        ${navLink}`
      );
    } else {
      throw new Error(`No Documentation nav link in ${file}`);
    }
  }
  if (!html.includes('<li><a href="os.html">nvll OS</a></li>')) {
    if (html.includes('<li><a href="index.html">All apps</a></li>')) {
      html = html.replace(
        '<li><a href="index.html">All apps</a></li>',
        '<li><a href="index.html">All apps</a></li>\n            <li><a href="os.html">nvll OS</a></li>'
      );
    }
  }
  html = html
    .replace('placeholder="Search apps and functions"', 'placeholder="Search apps, OS and functions"')
    .replace('>Search apps and functions</label>', '>Search apps, OS and functions</label>')
    .replace('Type to filter apps and functions.', 'Type to filter apps, OS and functions.');
  fs.writeFileSync(full, html);
}

for (const name of fs.readdirSync(docsDir)) {
  if (name.endsWith(".html") && name !== "os.html") syncDocPage(`docs/${name}`);
}

for (const file of ["index.html", "updates.html"]) {
  const full = path.join(ROOT, file);
  let html = fs.readFileSync(full, "utf8");
  if (!/<nav class="nav" aria-label="Primary">[\s\S]*?href="docs\/os\.html">OS docs<\/a>/.test(html)) {
    if (/<a href="docs\/index\.html">Documentation<\/a>/.test(html)) {
      html = html.replace(
        /(<a href="docs\/index\.html">Documentation<\/a>)/,
        '$1\n        <a href="docs/os.html">OS docs</a>'
      );
    } else {
      throw new Error(`No Documentation nav link in ${file}`);
    }
  }
  fs.writeFileSync(full, html);
}

// Footer Site list on the home page and Updates page: add an OS docs link.
for (const file of ["index.html", "updates.html"]) {
  const full = path.join(ROOT, file);
  let html = fs.readFileSync(full, "utf8");
  const target = '<li><a href="docs/index.html">Documentation</a></li>';
  if (html.includes(target) && !html.includes('<li><a href="docs/os.html">nvll OS docs</a></li>')) {
    html = html.replace(target, `${target}\n            <li><a href="docs/os.html">nvll OS docs</a></li>`);
    fs.writeFileSync(full, html);
  }
}

console.log(`built docs/os.html (${os.history.length} releases, ${itemCount} topics in ${groups.length} groups)`);
console.log(`docs index: ${baseApps.length} apps + nvll OS, ${totalEntries} entries`);
console.log(`docs-data: ${apps.length} entries`);
