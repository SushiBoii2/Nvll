#!/usr/bin/env node
/*
 * Static checks for the gh-pages site: accessibility basics, docs navigation,
 * internal links, the combined Updates timeline and the nvll OS documentation
 * page plus its full 0.1.0 to 0.3.78 timeline.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
let passed = 0;

function check(condition, message) {
  if (condition) {
    passed += 1;
  } else {
    failures.push(message);
  }
}

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

const docFiles = fs
  .readdirSync(path.join(ROOT, "docs"))
  .filter((name) => name.endsWith(".html"))
  .map((name) => `docs/${name}`);
const topFiles = ["index.html", "updates.html"];
const pages = [...topFiles, ...docFiles];

const htmlCache = new Map();
function htmlOf(rel) {
  if (!htmlCache.has(rel)) htmlCache.set(rel, read(rel));
  return htmlCache.get(rel);
}

// Expected OS release order.
const expectedVersions = ["0.1.0", "0.2.0"];
for (let i = 0; i <= 78; i += 1) expectedVersions.push(`0.3.${i}`);
const expectedNewestFirst = [...expectedVersions].reverse();

const stableOs = JSON.parse(read("os/stable-os.json"));
const osData = JSON.parse(read("docs/data/os.json"));

// Basic page accessibility and navigation checks.
for (const rel of pages) {
  const html = htmlOf(rel);
  const label = rel;
  check(/<html lang="en"/.test(html), `${label}: missing lang="en"`);
  check(/<meta charset="utf-8">/i.test(html), `${label}: missing charset`);
  check(/<meta name="viewport" content="width=device-width, initial-scale=1">/i.test(html), `${label}: missing viewport`);
  check(/<title>[^<]+<\/title>/.test(html), `${label}: missing title`);
  check(/<meta name="description" content="[^"]+"/i.test(html), `${label}: missing meta description`);
  check(/<link rel="canonical" href="https:\/\/sushiboii2\.github\.io\/Nvll\//.test(html), `${label}: missing canonical URL`);
  check(/<a class="skip-link" href="#main">Skip to content<\/a>/.test(html), `${label}: missing skip link`);
  check(/<main id="main"[^>]*>/.test(html), `${label}: missing main#main`);
  check((html.match(/<h1\b/gi) || []).length === 1, `${label}: expected exactly one h1`);
  check(/<nav class="nav" aria-label="Primary">/.test(html), `${label}: missing primary nav with label`);
  check(/<header class="site-header"/.test(html), `${label}: missing header`);
  check(/<footer class="site-footer"/.test(html), `${label}: missing footer`);

  const navMatch = html.match(/<nav class="nav" aria-label="Primary">([\s\S]*?)<\/nav>/);
  if (rel.startsWith("docs/")) {
    check(navMatch && /href="os\.html"[^>]*>OS docs<\/a>/.test(navMatch[1]), `${label}: top nav missing OS docs link`);
  } else {
    check(navMatch && /href="docs\/os\.html"[^>]*>OS docs<\/a>/.test(navMatch[1]), `${label}: top nav missing OS docs link`);
  }

  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  check(duplicateIds.length === 0, `${label}: duplicate ids: ${[...new Set(duplicateIds)].join(", ")}`);

  for (const img of html.matchAll(/<img\b[^>]*>/gi)) {
    check(/\balt=/.test(img[0]), `${label}: img without alt: ${img[0].slice(0, 80)}`);
  }

  // Inputs need a label or an aria-label.
  for (const input of html.matchAll(/<input\b[^>]*>/gi)) {
    const tag = input[0];
    const idMatch = tag.match(/\bid="([^"]+)"/);
    const labelled =
      /\baria-label=/.test(tag) ||
      /\baria-labelledby=/.test(tag) ||
      (idMatch && new RegExp(`<label[^>]*for="${idMatch[1]}"`).test(html));
    check(labelled, `${label}: input without label: ${tag.slice(0, 100)}`);
  }
}

// Local links, assets and fragments.
for (const rel of pages) {
  const html = htmlOf(rel);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (!url || /^(https?:|mailto:|data:|tel:)/i.test(url)) continue;
    const [pathPart, fragment] = url.split("#");
    let target;
    if (!pathPart) {
      target = rel;
    } else {
      target = path.relative(ROOT, path.resolve(path.dirname(path.join(ROOT, rel)), pathPart)).split(path.sep).join("/");
    }
    const targetFile = path.join(ROOT, target);
    check(fs.existsSync(targetFile), `${rel}: broken local link ${url}`);
    if (fragment && fs.existsSync(targetFile) && targetFile.endsWith(".html")) {
      const targetHtml = htmlOf(target);
      const escaped = fragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      check(
        new RegExp(`\\bid="${escaped}"`).test(targetHtml),
        `${rel}: broken fragment ${url}`
      );
    }
  }
}

// nvll OS page content.
const osHtml = htmlOf("docs/os.html");
const osText = stripTags(osHtml);
const osTextLower = osText.toLowerCase();
const requiredTerms = [
  "stable-os.json",
  "nvll-os-0.3.78.iso",
  "10,067,968",
  "6da0f60b27c9b95a2fbe3e65a0834c0876961954553a9265846eabe95d77cb2e",
  "105 passed",
  "112_update_boot",
  "113_lock_wait_grow",
  "last update finished",
  "0.3.77 to 0.3.78",
  "Wait 120",
  "Video snap layout",
  "videolayout.nvl",
  "108_video_snap_layout",
  "109_lock_code",
  "103 passed",
  "110_lock_retry",
  "111_lock_recovery",
  "Forgot password",
  "Wrong recovery code",
  "30 seconds",
  "300,000 ms",
  "lock idle 306177 ms waited 300,000 ms",
  "lock idle 306577 ms waited 300,000 ms",
  "lock_idle",
  "recovery code",
  "/lock.txt",
  "salted SHA-256",
  "Win+L only hides the screen",
  "Wrong password",
  "10,063,872",
  "ac7217",
  "0.3.75",
  "0.3.75 to 0.3.76",
  "0.3.76 to 0.3.77",
  "keep77.txt",
  "update77.txt",
  "0.3.77 note survives at 150",
  "keep76.txt",
  "441880",
  "53ea35bc7efb825e971f3d176880412a4005b88c5364cb4c1a3e8d4a6c00f9cc",
  "138 shortcuts",
  "9 groups",
  "147 display rows",
  "two Video windows at most",
  "not an AVI video file",
  "keep75.txt",
  "0.3.74 to 0.3.75",
  "videoplay.nvl",
  "0.3.73 to 0.3.74",
  "keep74.txt",
  "Play a video file",
  "uncompressed 24-bit RGB AVI only",
  "no audio",
  "no compressed codecs",
  "no other containers",
  "15 fps",
  "66 ms",
  "video file is too large (max 8 MiB)",
  "video frame is cut short",
  "unsupported video codec (only uncompressed RGB AVI plays)",
  "pdfbook.nvl",
  "pdftext.nvl",
  "Page N of M",
  "images not shown",
  "merged document export",
  "base-14",
  "approximate",
  "deflate.nvl",
  "def_max_in",
  "def_max_probes",
  "LZ77",
  "fixed Huffman",
  "unzip -t",
  "epub.nvl",
  "zip_read_entry_mem",
  "META-INF/container.xml",
  "DRM-protected EPUB not supported",
  "Chapter N of M",
  "mostly images",
  "256 KiB",
  "inflate.nvl",
  "zipread.nvl",
  "8 MiB",
  "Sites app",
  "Home window",
  "Quick apps",
  "Recent files",
  "Open Home at boot",
  "homeboot=1",
  "Win+H",
  "Sites 3/16",
  "homerules.nvl",
  "site limit reached: max 16 sites",
  "Start writing here.",
  "sitesrules.nvl",
  "Save, Discard or Cancel",
  "64 KiB",
  "Files map",
  "disk map",
  "split panes",
  "Shift+F6",
  "move failed: folder into itself",
  "before the extension",
  "report (2).txt",
  "top 12 folders by size",
  "purple 2 px",
  "96 nodes",
  "up to 8 tabs",
  "case-insensitive substring",
  "match count",
  "first 4 KiB",
  "not text",
  "select a file",
  "Preview header button",
  "folder no longer exists - back at /",
  "Files preview",
  "18 entries",
  "65536",
  "VirtualBox",
  "Intel PRO/1000 MT Desktop",
  "1024x768",
  "1280x800",
  "Alt+Tab",
  "Alt+F4",
  "100%",
  "125%",
  "150%",
  "Time zone",
  "Daylight saving",
  "NTP",
  "DHCP",
  "static",
  "Storage",
  "About",
  "Files",
  "Editor",
  "Terminal",
  "Settings",
  "Notes",
  "Compress",
  "Read",
  "Player",
  "Browser",
  "Launcher",
  "Tasks",
  "Journal",
  "Today",
  "Search",
  "Board",
  "Tables",
  "update check",
  "update download",
  "update apply",
  "backup",
  "last update failed: old version is running",
  "last update incomplete: old version is running",
  "6144",
  "US English",
  "OCSP",
  "Certificate Transparency",
  "horizontal table scroll",
  "Win+Left",
  "Win+Right",
  "Win+Up",
  "Win+Down",
  "Snap a window",
  "Win+V",
  "Clipboard",
  "Restart",
  "Shut down",
  "session.txt",
  "Power menu",
  "Win+K",
  "Command palette",
  "No focused window",
  "0.3.43 to 0.3.64",
  "0.3.62 to 0.3.64",
  "apply after a restart",
  "rechecks size and SHA-256",
  "Win+Shift+Left",
  "Win+Shift+Right",
  "Win+Shift+Up",
  "Multiple desktops",
  "New desktop",
  "Next desktop",
  "4 desktops open",
  "Only one desktop",
  "nvll-session 2",
  "Notices",
  "toasts",
  "Show notices",
  "notices=0",
  "Update found",
  "Saved:",
  "Settings saved",
  "Closed <app>",
  "Lock screen",
  "Win+L",
  "Press Enter to unlock",
  "Wrong password",
  "No password set",
  "salted SHA-256",
  "/lock.txt",
  "Lock after 5 minutes idle",
  "lock_idle=1",
  "scale=125",
  "820x615",
  "nvll Wallpaper",
  "wallpaper.bmp",
  "wallpaper=custom",
  "wallpaper file missing",
  "disk write failed",
  "file is too large",
  "Clear",
  "Undo",
  "at once",
  "Trash",
  "Trash is empty",
  "Delete permanently?",
  "Empty Trash",
  "moved to Trash",
  "/trash",
  "original path",
  "restores",
  "Editor and Notes tabs",
  "Ctrl+T",
  "Ctrl+W",
  "Shift+Ctrl+Tab",
  "24 MiB",
  "720,896",
  "Sound blips",
  "sound=0",
  "sound=1",
  "PC speaker",
  "0x43",
  "0x42",
  "0x61",
  "speed numbers",
  "Last boot:",
  "Used memory:",
  "Free memory:",
  "slowest open",
  "/speed.txt",
  "boot_ms=",
  "mem_used_kib=",
  "slowest_app=",
  "not available",
  "Speed block",
  "Save changes to",
  "before closing?",
  "active dirty tab first",
  "another window-close request is ignored",
  "Close a whole Editor or Notes window with unsaved tabs",
  "Preview Markdown in Editor or Notes",
  "Ctrl+Shift+P",
  "Preview Markdown",
  "H1 and H2",
  "task boxes",
  "blockquotes",
  "Preview/Edit button",
  "no HTML rendering",
  "Find words in Editor or Notes",
  "Ctrl+F",
  "Ctrl+Shift+S",
  "Find bar",
  "No matches",
  "Type to find",
  "1 of 4",
  "Shift+Enter",
  "Shift+F3",
];
for (const term of requiredTerms) {
  check(osTextLower.includes(term.toLowerCase()), `docs/os.html: missing required term "${term}"`);
}
check(/href="\.\.\/os\/nvll-os-0\.3\.78\.iso"/.test(osHtml), "docs/os.html: missing ISO link");
check(/href="\.\.\/os\/stable-os\.json"/.test(osHtml), "docs/os.html: missing stable-os.json link");
check(/href="\.\.\/os\/release-0\.3\.78\.md"/.test(osHtml), "docs/os.html: missing release notes link");
check(/<a class="nav__active" href="os\.html" aria-current="page">OS docs<\/a>/.test(osHtml), "docs/os.html: OS docs nav link is not active");
check(/id="guide"/.test(osHtml) && /id="functions"/.test(osHtml) && /id="history"/.test(osHtml) && /id="gaps"/.test(osHtml), "docs/os.html: missing main sections");
check(/id="get"/.test(osHtml), "docs/os.html: missing get/download section");

// OS version history in docs/os.html.
function parseTimeline(html, className) {
  const re = new RegExp(`<ol class="[^"]*${className}[^"]*">([\\s\\S]*?)<\\/ol>`);
  const block = html.match(re);
  if (!block) return null;
  const items = [];
  const parts = block[1].split(/(?=<li class="timeline__item")/).filter((part) => part.includes('timeline__item'));
  for (const part of parts) {
    const match = part.match(/^<li class="timeline__item"([^>]*)>([\s\S]*)/);
    if (!match) continue;
    const attrs = match[1];
    const body = match[2];
    const getAttr = (name) => {
      const m = attrs.match(new RegExp(`\\b${name}="([^"]*)"`));
      return m ? m[1] : "";
    };
    const id = getAttr("id");
    const app = getAttr("data-app");
    const version = getAttr("data-version");
    const time = body.match(/<time datetime="([^"]+)">/);
    const title = body.match(/<h3 class="timeline__title">([\s\S]*?)<\/h3>/);
    const summary = body.match(/<p>([\s\S]*?)<\/p>/);
    const pointsBlock = body.match(/<ul class="timeline__points">([\s\S]*?)<\/ul>/);
    const points = pointsBlock ? [...pointsBlock[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => stripTags(m[1])) : [];
    items.push({
      id,
      app,
      version,
      date: time ? time[1] : "",
      title: title ? stripTags(title[1]) : "",
      summary: summary ? stripTags(summary[1]) : "",
      points,
    });
  }
  return items;
}

const osTimeline = parseTimeline(osHtml, "docs-history");
check(Array.isArray(osTimeline), "docs/os.html: no docs-history timeline");
if (osTimeline) {
  check(osTimeline.length === 81, `docs/os.html: expected 81 releases, found ${osTimeline.length}`);
  check(
    osTimeline.map((item) => item.version).join(",") === expectedNewestFirst.join(","),
    "docs/os.html: release timeline is not a complete newest-first 0.1.0 to 0.3.78 list"
  );
  const seenIds = new Set();
  let previousDate = "9999-99-99";
  for (const [index, item] of osTimeline.entries()) {
    check(item.app === "os", `docs/os.html: timeline item ${item.version} has wrong data-app`);
    check(/^0\.(1\.0|2\.0|3\.\d+)$/.test(item.version), `docs/os.html: bad version ${item.version}`);
    check(item.id === `history-${item.version.replace(/\./g, "-")}`, `docs/os.html: bad id ${item.id}`);
    check(!seenIds.has(item.id), `docs/os.html: duplicate timeline id ${item.id}`);
    seenIds.add(item.id);
    check(/^\d{4}-\d{2}-\d{2}$/.test(item.date), `docs/os.html: bad date for ${item.version}`);
    check(!Number.isNaN(Date.parse(item.date)), `docs/os.html: invalid date for ${item.version}`);
    check(item.date <= previousDate, `docs/os.html: dates not newest first at ${item.version}`);
    previousDate = item.date;
    check(item.title.length > 0, `docs/os.html: empty title for ${item.version}`);
    check(item.summary.length > 0, `docs/os.html: empty summary for ${item.version}`);
    check(item.points.length > 0, `docs/os.html: no change points for ${item.version}`);
    if (index === 0) {
      check(new RegExp(`id="history-0-3-78"[\\s\\S]*?v0\\.3\\.78[\\s\\S]*?timeline__badge">Latest<`).test(osHtml), "docs/os.html: latest badge missing on 0.3.78");
    }
  }
}

// docs/data/os.json checks.
check(osData.id === "os" && osData.name === "nvll OS", "docs/data/os.json: id/name mismatch");
check(osData.version === stableOs.version, "docs/data/os.json: version does not match os/stable-os.json");
check(osData.sizeBytes === Number(stableOs.size), "docs/data/os.json: size does not match os/stable-os.json");
check(
  osData.history.map((h) => h.version).join(",") === expectedNewestFirst.join(","),
  "docs/data/os.json: history is not complete newest-first 0.1.0 to 0.3.78"
);
check(osData.history.every((h) => /^\d{4}-\d{2}-\d{2}$/.test(h.date) && h.title && h.summary && h.points?.length), "docs/data/os.json: history entry missing date/title/summary/points");

// docs index checks.
const docsIndex = htmlOf("docs/index.html");
check(/<li class="docs-card" data-doc-card="os">/.test(docsIndex), "docs/index.html: missing OS card");
const osCard = docsIndex.match(/<li class="docs-card" data-doc-card="os">[\s\S]*?\n        <\/li>/);
check(osCard && /href="os\.html"/.test(osCard[0]), "docs/index.html: OS card has no docs link");
check(osCard && /Open documentation<\/a>/.test(osCard[0]), "docs/index.html: OS card has no Open documentation link");
check((docsIndex.match(/class="docs-card"/g) || []).length === 21, "docs/index.html: expected 21 doc cards");
check(/href="os\.html">nvll OS<\/a>/.test(docsIndex), "docs/index.html: footer missing nvll OS link");
check(/20 apps \+ nvll OS/.test(docsIndex), "docs/index.html: hero count not updated");

// Updates tab checks.
const updatesHtml = htmlOf("updates.html");
check(/href="docs\/os\.html">OS docs<\/a>/.test(updatesHtml), "updates.html: top nav missing OS docs");
check(/href="docs\/os\.html">Open nvll OS docs<\/a>/.test(updatesHtml), "updates.html: missing OS docs callout link");
check(/href="docs\/os\.html#history"/.test(updatesHtml), "updates.html: missing OS timeline link");
check(/id="os-updates"/.test(updatesHtml), "updates.html: missing OS updates section");
const appTimeline = parseTimeline(updatesHtml, "updates-timeline");
check(Array.isArray(appTimeline), "updates.html: no updates-timeline");
if (appTimeline) {
  const ids = new Set();
  for (const item of appTimeline) {
    check(!!item.app && !!item.version && !!item.date && !Number.isNaN(Date.parse(item.date)), `updates.html: incomplete timeline entry ${item.id}`);
    check(!ids.has(item.id), `updates.html: duplicate timeline id ${item.id}`);
    ids.add(item.id);
    check(item.title && item.summary, `updates.html: empty text in ${item.id}`);
  }
  check(appTimeline.length === 108, `updates.html: expected 108 app releases, found ${appTimeline.length}`);
}

// Home page checks.
const homeHtml = htmlOf("index.html");
check(/href="docs\/os\.html">OS docs<\/a>/.test(homeHtml), "index.html: top nav missing OS docs");
check(/href="docs\/os\.html">Documentation for nvll OS<\/a>/.test(homeHtml), "index.html: OS section missing docs link");

// Shared search data and script.
const sandbox = { window: {} };
vm.runInNewContext(read("assets/docs-data.js"), sandbox);
const docsData = sandbox.window.NVLL_DOCS;
check(docsData && Array.isArray(docsData.apps), "assets/docs-data.js: window.NVLL_DOCS.apps missing");
if (docsData && Array.isArray(docsData.apps)) {
  check(docsData.apps.length === 21, `assets/docs-data.js: expected 21 entries, found ${docsData.apps.length}`);
  const osEntry = docsData.apps.find((app) => app.id === "os");
  check(!!osEntry, "assets/docs-data.js: missing OS entry");
  if (osEntry) {
    check(osEntry.href === "os.html", "assets/docs-data.js: OS href wrong");
    check(osEntry.version === stableOs.version, "assets/docs-data.js: OS version stale");
    check(osEntry.history?.length === 81, "assets/docs-data.js: OS history incomplete");
    check(
      osEntry.history?.map((h) => h.version).join(",") === expectedNewestFirst.join(","),
      "assets/docs-data.js: OS history order wrong"
    );
    check(osEntry.groups?.length === osData.groups.length, "assets/docs-data.js: OS groups mismatch");
    check(osEntry.guide?.tasks?.length === osData.guide.tasks.length, "assets/docs-data.js: OS tasks mismatch");
    for (const task of osEntry.guide?.tasks || []) {
      const anchor = task.anchor || "";
      check(anchor && new RegExp(`id="${anchor}"`).test(osHtml), `assets/docs-data.js: OS task anchor missing: ${anchor}`);
    }
    for (const group of osEntry.groups || []) {
      const slug = group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      check(new RegExp(`id="group-${slug}"`).test(osHtml), `assets/docs-data.js: OS group anchor missing: ${group.name}`);
    }
  }
  for (const app of docsData.apps) {
    check(fs.existsSync(path.join(ROOT, "docs", app.href)), `assets/docs-data.js: missing page docs/${app.href}`);
  }
}
const docsJs = read("assets/docs.js");
check(docsJs.includes('fetchJson("../os/stable-os.json")'), "assets/docs.js: missing live OS version refresh");

// Sitemap.
check(read("sitemap.xml").includes("https://sushiboii2.github.io/Nvll/docs/os.html"), "sitemap.xml: missing docs/os.html");

if (failures.length) {
  console.error(`site checks failed: ${failures.length} failure(s), ${passed} passed`);
  for (const failure of failures) console.error(`  FAIL ${failure}`);
  process.exit(1);
}

console.log(`site checks passed: ${passed} checks`);
console.log(`pages checked: ${pages.length} (${docFiles.length} docs pages + index + updates)`);
console.log(`nvll OS timeline: ${osTimeline ? osTimeline.length : 0} releases (${expectedNewestFirst[0]} to ${expectedNewestFirst[expectedNewestFirst.length - 1]})`);
console.log(`app updates timeline: ${appTimeline ? appTimeline.length : 0} releases`);
console.log(`search index: ${docsData?.apps?.length || 0} entries`);
