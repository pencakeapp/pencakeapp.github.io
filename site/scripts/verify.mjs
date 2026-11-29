/**
 * Output verification for site/out/.
 *
 * Every page has been redesigned, so none is compared with the legacy
 * static page it replaced any more (the comparison below only runs for a
 * page left out of REDESIGNED). What is checked now:
 *  1. every page of every language exists in out/
 *  2. anchors: each page still carries the legacy Notion block ids pinned
 *     in scripts/anchors.json, so old /…#id links keep working, and the
 *     FAQ anchors the app's help button opens (APP_DEEP_LINKS) exist
 *  3. desktop download links carry data-download attributes
 *  4. root files (CNAME, robots.txt, sitemap.xml, …) exist
 *
 * `node scripts/verify.mjs --update-anchors` rewrites anchors.json from the
 * current out/ — run it only after adding a page or language, never to
 * paper over an anchor that went missing.
 *
 * For a page not in REDESIGNED it would also compare, against the legacy
 * page: anchor ids + data-block-ids, a full DOM walk of #notion-app, and
 * head metadata.
 */
import * as cheerio from "cheerio";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_LANGS } from "../lib/langs.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_ROOT = path.resolve(__dirname, "../..");
const OUT_ROOT = path.resolve(__dirname, "../out");

const LANGS = ALL_LANGS;
// Pages intentionally redesigned in the Next app; they no longer mirror
// the legacy export, so the fidelity comparison is skipped for them —
// they are still required to exist in out/.
const REDESIGNED = new Set([
  "index.html",
  "faq/index.html",
  "privacy/index.html",
  "guide/markdown/index.html",
  "download/desktop/index.html",
  "download/mobile/index.html",
  "ko/index.html",
  "ko/faq/index.html",
  "ko/privacy/index.html",
  "ko/guide/markdown/index.html",
  "ko/download/desktop/index.html",
  "ko/download/mobile/index.html",
  "ja/index.html",
  "ja/faq/index.html",
  "ja/privacy/index.html",
  "ja/guide/markdown/index.html",
  "ja/download/desktop/index.html",
  "ja/download/mobile/index.html",
  "zh-tw/index.html",
  "zh-tw/faq/index.html",
  "zh-tw/privacy/index.html",
  "zh-tw/guide/markdown/index.html",
  "zh-tw/download/desktop/index.html",
  "zh-tw/download/mobile/index.html",
  "zh-cn/index.html",
  "zh-cn/faq/index.html",
  "zh-cn/privacy/index.html",
  "zh-cn/guide/markdown/index.html",
  "zh-cn/download/desktop/index.html",
  "zh-cn/download/mobile/index.html",
  "es/index.html",
  "es/faq/index.html",
  "es/privacy/index.html",
  "es/guide/markdown/index.html",
  "es/download/desktop/index.html",
  "es/download/mobile/index.html",
  "pt/index.html",
  "pt/faq/index.html",
  "pt/privacy/index.html",
  "pt/guide/markdown/index.html",
  "pt/download/desktop/index.html",
  "pt/download/mobile/index.html",
  "fr/index.html",
  "fr/faq/index.html",
  "fr/privacy/index.html",
  "fr/guide/markdown/index.html",
  "fr/download/desktop/index.html",
  "fr/download/mobile/index.html",
  "de/index.html",
  "de/faq/index.html",
  "de/privacy/index.html",
  "de/guide/markdown/index.html",
  "de/download/desktop/index.html",
  "de/download/mobile/index.html",
  "id/index.html",
  "id/faq/index.html",
  "id/privacy/index.html",
  "id/guide/markdown/index.html",
  "id/download/desktop/index.html",
  "id/download/mobile/index.html",
]);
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

function normStyle(style) {
  if (!style) return "";
  return style
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((decl) => {
      const i = decl.indexOf(":");
      if (i < 0) return decl;
      const prop = decl.slice(0, i).trim().toLowerCase();
      let value = decl.slice(i + 1).trim().replace(/\s+/g, " ");
      // drop trailing !important spacing variants
      value = value.replace(/\s*!\s*important/i, "!important");
      // normalize quotes
      value = value.replace(/"/g, "'");
      // numeric normalization: 0px == 0
      return `${prop}:${value}`;
    })
    .sort()
    .join(";");
}

function normText(t) {
  return (t || "").replace(/\s+/g, " ").trim();
}

const SKIP_TAGS = new Set(["script", "link", "iframe", "template", "style"]);

function collectNodes($, root) {
  const out = [];
  const walk = (el) => {
    for (const node of $(el).contents().toArray()) {
      if (node.type === "tag" || node.type === "script" || node.type === "style") {
        if (SKIP_TAGS.has(node.name)) continue;
        out.push(node);
        walk(node);
      }
    }
  };
  walk(root);
  return out;
}

function describe(node) {
  const a = node.attribs || {};
  const cls = a.class ? `.${a.class.split(/\s+/).join(".")}` : "";
  return `<${node.name}${a.id ? "#" + a.id : ""}${cls.slice(0, 80)}>`;
}

function compareDom(origHtml, newHtml, label, problems) {
  const $o = cheerio.load(origHtml);
  const $n = cheerio.load(newHtml);
  const oApp = $o("#notion-app");
  const nApp = $n("#notion-app");
  if (!oApp.length || !nApp.length) {
    problems.push(`${label}: #notion-app missing (orig=${oApp.length}, new=${nApp.length})`);
    return;
  }
  const oNodes = collectNodes($o, oApp.get(0));
  const nNodes = collectNodes($n, nApp.get(0));
  const max = Math.max(oNodes.length, nNodes.length);
  if (oNodes.length !== nNodes.length) {
    problems.push(`${label}: element count differs orig=${oNodes.length} new=${nNodes.length}`);
  }
  for (let i = 0; i < Math.min(oNodes.length, nNodes.length); i++) {
    const o = oNodes[i];
    const n = nNodes[i];
    if (o.name !== n.name) {
      problems.push(`${label}: node[${i}] tag ${describe(o)} vs ${describe(n)}`);
      return; // trees diverged; further comparison is noise
    }
    const oa = o.attribs || {};
    const na = n.attribs || {};
    // data-download is intentionally added (replaces legacy inline onclick)
    for (const key of ["id", "data-block-id", "class", "href", "src", "alt"]) {
      if ((oa[key] || "") !== (na[key] || "")) {
        problems.push(`${label}: node[${i}] ${describe(o)} attr ${key}: "${oa[key]}" vs "${na[key]}"`);
      }
    }
    if (normStyle(oa.style) !== normStyle(na.style)) {
      problems.push(
        `${label}: node[${i}] ${describe(o)} style differs\n  orig: ${normStyle(oa.style)}\n  new : ${normStyle(na.style)}`
      );
    }
  }
  // Whitespace-only text nodes directly inside table structure have no
  // rendering effect; React strips them, so ignore them on both sides.
  const stripTableWhitespace = ($) => {
    $("table, thead, tbody, tr").each((_, el) => {
      for (const node of [...el.children]) {
        if (node.type === "text" && !node.data.trim()) $(node).remove();
      }
    });
  };
  stripTableWhitespace($o);
  stripTableWhitespace($n);
  const oText = normText($o("#notion-app").text());
  const nText = normText($n("#notion-app").text());
  if (oText !== nText) {
    let i = 0;
    while (i < Math.min(oText.length, nText.length) && oText[i] === nText[i]) i++;
    problems.push(
      `${label}: text differs at char ${i}: orig="…${oText.slice(Math.max(0, i - 40), i + 40)}…" new="…${nText.slice(Math.max(0, i - 40), i + 40)}…"`
    );
  }
}

function metaMap($) {
  const m = {};
  m.title = $("title").first().text();
  m.description = $('meta[name="description"]').attr("content") || "";
  m.canonical = $('link[rel="canonical"]').attr("href") || "";
  m.hreflang = $('link[rel="alternate"][hreflang]')
    .map((_, el) => `${$(el).attr("hreflang")}=${$(el).attr("href")}`)
    .get()
    .sort()
    .join("|");
  for (const p of ["og:title", "og:description", "og:image", "og:url", "og:type", "og:locale"]) {
    m[p] = $(`meta[property="${p}"]`).attr("content") || "";
  }
  m["og:locale:alternate"] = $('meta[property="og:locale:alternate"]')
    .map((_, el) => $(el).attr("content"))
    .get()
    .sort()
    .join("|");
  for (const n of ["twitter:card", "twitter:title", "twitter:description", "twitter:image", "twitter:url"]) {
    m[n] = $(`meta[name="${n}"]`).attr("content") || "";
  }
  for (const n of ["apple-mobile-web-app-capable", "format-detection", "msapplication-tap-highlight"]) {
    m[n] = $(`meta[name="${n}"]`).attr("content") || "";
  }
  return m;
}

function compareMeta(origHtml, newHtml, label, problems) {
  const om = metaMap(cheerio.load(origHtml));
  const nm = metaMap(cheerio.load(newHtml));
  for (const key of Object.keys(om)) {
    if (om[key] !== nm[key]) {
      problems.push(`${label}: meta ${key}:\n  orig: ${om[key]}\n  new : ${nm[key]}`);
    }
  }
}

function compareIds(origHtml, newHtml, label, problems) {
  const collect = (html) => {
    const $ = cheerio.load(html);
    const ids = new Set();
    $("[id]").each((_, el) => ids.add($(el).attr("id")));
    const blockIds = new Set();
    $("[data-block-id]").each((_, el) => blockIds.add($(el).attr("data-block-id")));
    return { ids, blockIds };
  };
  const o = collect(origHtml);
  const n = collect(newHtml);
  for (const id of o.ids) {
    if (!n.ids.has(id)) problems.push(`${label}: missing id "${id}"`);
  }
  for (const id of o.blockIds) {
    if (!n.blockIds.has(id)) problems.push(`${label}: missing data-block-id "${id}"`);
  }
}

function anchorIds(html) {
  const $ = cheerio.load(html);
  return $("[id]")
    .map((_, el) => $(el).attr("id"))
    .get()
    .filter((id) => ANCHOR_ID.test(id));
}

const updateAnchors = process.argv.includes("--update-anchors");
const anchorSnapshot = updateAnchors
  ? {}
  : JSON.parse(fs.readFileSync(ANCHORS_FILE, "utf8"));
let anchorsChecked = 0;

let pagesChecked = 0;
for (const lang of LANGS) {
  const prefix = lang === "en" ? "" : lang + "/";
  for (const rel of PAGES) {
    const origFile = path.join(SRC_ROOT, prefix + rel);
    const newFile = path.join(OUT_ROOT, prefix + rel);
    const label = prefix + rel;
    // Existence is checked ahead of the REDESIGNED skip: a redesigned page
    // is exempt from the comparison below, not from having to ship at all.
    // These URLs are in sitemap.xml and in every page's hreflang, so a route
    // that quietly stops building has to fail here.
    if (!fs.existsSync(newFile)) {
      console.error(`MISSING OUTPUT: ${newFile}`);
      totalProblems++;
      continue;
    }
    if (REDESIGNED.has(label)) {
      const present = new Set(anchorIds(fs.readFileSync(newFile, "utf8")));
      if (updateAnchors) {
        anchorSnapshot[label] = [...present].sort();
        continue;
      }
      const pinned = anchorSnapshot[label];
      if (!pinned) {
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
      continue;
    }
    const problems = [];
    const origHtml = fs.readFileSync(origFile, "utf8");
    const newHtml = fs.readFileSync(newFile, "utf8");
    compareIds(origHtml, newHtml, label, problems);
    compareMeta(origHtml, newHtml, label, problems);
    compareDom(origHtml, newHtml, label, problems);
    pagesChecked++;
    if (problems.length) {
      totalProblems += problems.length;
      console.log(`\n=== ${label}: ${problems.length} problem(s)`);
      for (const p of problems.slice(0, 12)) console.log("  - " + p);
      if (problems.length > 12) console.log(`  … and ${problems.length - 12} more`);
    }
  }
}

// download links present? (the redesigned page may repeat the buttons,
// so require that every platform target is covered rather than an exact count)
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
  fs.writeFileSync(ANCHORS_FILE, JSON.stringify(anchorSnapshot, null, 2) + "\n");
  const count = Object.values(anchorSnapshot).reduce((n, ids) => n + ids.length, 0);
  console.log(`\nWrote ${path.relative(process.cwd(), ANCHORS_FILE)}: ${count} anchors on ${Object.keys(anchorSnapshot).length} pages.`);
  process.exit(totalProblems ? 1 : 0);
}

console.log(
  `\nChecked ${anchorsChecked} pinned anchors on ${Object.keys(anchorSnapshot).length} pages` +
    ` (+ ${Object.keys(APP_DEEP_LINKS).length} app deep links), ${pagesChecked} legacy comparisons. Problems: ${totalProblems}`
);
process.exit(totalProblems ? 1 : 0);
