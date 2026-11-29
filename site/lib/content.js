import fs from "node:fs";
import path from "node:path";

// Loads a page's extracted content (see scripts/extract.mjs) at build time.
// Pages read only the head fields of its `meta` (title, description, og,
// twitter, canonical, hreflang, favicon and the few <meta> flags in
// lib/metadata.js). Everything else extract.mjs still writes is legacy and
// read by nothing: `blocks` / `bodyTemplate` / `bodyClass` (the Notion body)
// and `meta.cssLinks` / `htmlClass` / `htmlLang` / `viewport` — cssLinks even
// names Notion stylesheets that no longer exist.
export function loadContent(lang, pageKey) {
  const file = path.join(process.cwd(), "content", lang, `${pageKey}.json`);
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
