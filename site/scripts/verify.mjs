/**
 * Output verification for site/out/.
 *
 * Every page of every language is a redesigned React page; the legacy
 * Notion export they replaced is no longer compared against (that
 * comparison was removed with the legacy renderer). What is checked:
 *  1. every page of every language exists in out/
 *  2. anchors: each page still carries the legacy Notion block ids pinned
 *     in scripts/anchors.json, so old /…#id links keep working, and the
 *     FAQ anchors the app's help button opens (APP_DEEP_LINKS) exist
 *  3. desktop download links carry data-download attributes
 *  4. root files (CNAME, robots.txt, sitemap.xml, …) exist
 *
 * `node scripts/verify.mjs --update-anchors` rewrites anchors.json from the
 * current out/ — run it only after adding a page or language, never to
 * paper over an anchor that went missing. It runs every other check too and
 * writes nothing if any of them fails (a page missing from an incomplete
 * build would otherwise drop that page's anchors from the snapshot).
 */
import * as cheerio from "cheerio";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_LANGS } from "../lib/langs.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_ROOT = path.resolve(__dirname, "../out");

// FAQ anchors the PenCake apps open from their help screens
// (app.faqSyncFilesUrl in the app repo's locale files). They live in
// anchors.json too, but are listed here so that regenerating the snapshot
// can't drop one unnoticed.
const APP_DEEP_LINKS = {
  "faq/index.html": "f6052d5960f44f80a9d203216e2c6b65",
  "ko/faq/index.html": "c2eea6755dcb417fb00c8c25d363c47a",
  "ja/faq/index.html": "5c2b009c646441da9e1db39e153d98fb",
  "zh-tw/faq/index.html": "4d8cd19e491d4d3cbff47401ff614ae8",
  "zh-cn/faq/index.html": "49d86a2a81324ced8c57e78e5d233639",
  "es/faq/index.html": "cd53bfd85d034a8b8015ad0cf71fa6b2",
  "pt/faq/index.html": "b16e974104d9409c9313545d5a0a25d1",
  "fr/faq/index.html": "f6052d5960f44f80a9d203216e2c6b65",
  "de/faq/index.html": "f6052d5960f44f80a9d203216e2c6b65",
  "id/faq/index.html": "f6052d5960f44f80a9d203216e2c6b65",
};
const ANCHORS_FILE = path.join(__dirname, "anchors.json");
// Legacy Notion block ids are 32 lowercase hex characters.
const ANCHOR_ID = /^[0-9a-f]{32}$/;

const PAGES = [
  "index.html",
  "faq/index.html",
  "privacy/index.html",
  "guide/markdown/index.html",
  "download/desktop/index.html",
  "download/mobile/index.html",
];

let totalProblems = 0;

function anchorIds(html) {
  const $ = cheerio.load(html);
  return $("[id]")
    .map((_, el) => $(el).attr("id"))
    .get()
    .filter((id) => ANCHOR_ID.test(id));
}

function readSnapshot() {
  let text;
  try {
    text = fs.readFileSync(ANCHORS_FILE, "utf8");
  } catch {
    console.error(
      `MISSING ${path.relative(process.cwd(), ANCHORS_FILE)} — build the site, then run ` +
        "`node scripts/verify.mjs --update-anchors` to create it."
    );
    process.exit(1);
  }
  try {
    return JSON.parse(text);
  } catch (err) {
    console.error(`UNREADABLE ${path.relative(process.cwd(), ANCHORS_FILE)}: ${err.message}`);
    process.exit(1);
  }
}

const updateAnchors = process.argv.includes("--update-anchors");
const anchorSnapshot = updateAnchors ? {} : readSnapshot();
let anchorsChecked = 0;
let pagesChecked = 0;

for (const lang of ALL_LANGS) {
  const prefix = lang === "en" ? "" : lang + "/";
  for (const rel of PAGES) {
    const label = prefix + rel;
    const file = path.join(OUT_ROOT, label);
    // These URLs are in sitemap.xml and in every page's hreflang, so a route
    // that quietly stops building has to fail here.
    if (!fs.existsSync(file)) {
      console.error(`MISSING OUTPUT: ${file}`);
      totalProblems++;
      continue;
    }
    pagesChecked++;
    const present = new Set(anchorIds(fs.readFileSync(file, "utf8")));
    const pinned = anchorSnapshot[label];
    if (updateAnchors) {
      anchorSnapshot[label] = [...present].sort();
    } else if (!pinned) {
      console.log(`\n=== ${label}: not in scripts/anchors.json (new page? run with --update-anchors)`);
      totalProblems++;
    } else {
      const missing = pinned.filter((id) => !present.has(id));
      anchorsChecked += pinned.length;
      if (missing.length) {
        totalProblems += missing.length;
        console.log(`\n=== ${label}: ${missing.length} pinned anchor(s) missing`);
        for (const id of missing) console.log(`  - #${id}`);
      }
    }
    const deepLink = APP_DEEP_LINKS[label];
    if (deepLink && !present.has(deepLink)) {
      console.log(`\n=== ${label}: app deep-link anchor #${deepLink} missing`);
      totalProblems++;
    }
  }
}

// download links present? (the page repeats the buttons, so require that
// every platform target is covered rather than an exact count)
{
  const $ = cheerio.load(fs.readFileSync(path.join(OUT_ROOT, "download/desktop/index.html"), "utf8"));
  const targets = new Set($("a[data-download]").map((_, el) => $(el).attr("data-download")).get());
  for (const t of ["macos-x64", "macos-arm64", "windows-x64"]) {
    if (!targets.has(t)) {
      console.log(`\n=== download/desktop: missing data-download link for "${t}"`);
      totalProblems++;
    }
  }
}

// root files
for (const f of ["CNAME", "robots.txt", "sitemap.xml", "favicon.ico", "app-ads.txt", "changelog/desktop/index.html"]) {
  if (!fs.existsSync(path.join(OUT_ROOT, f))) {
    console.log(`MISSING OUTPUT FILE: ${f}`);
    totalProblems++;
  }
}

if (updateAnchors) {
  const rel = path.relative(process.cwd(), ANCHORS_FILE);
  if (totalProblems) {
    console.log(`\n${totalProblems} problem(s) — ${rel} was NOT rewritten.`);
    process.exit(1);
  }
  fs.writeFileSync(ANCHORS_FILE, JSON.stringify(anchorSnapshot, null, 2) + "\n");
  const count = Object.values(anchorSnapshot).reduce((n, ids) => n + ids.length, 0);
  console.log(`\nWrote ${rel}: ${count} anchors on ${Object.keys(anchorSnapshot).length} pages.`);
  process.exit(0);
}

console.log(
  `\nChecked ${pagesChecked} pages: ${anchorsChecked} pinned anchors` +
    ` + ${Object.keys(APP_DEEP_LINKS).length} app deep links. Problems: ${totalProblems}`
);
process.exit(totalProblems ? 1 : 0);
