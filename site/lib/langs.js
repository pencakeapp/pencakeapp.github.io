// Single source of truth for the site's languages.
// "en" lives at the root; all others under /<lang>/.
// Node scripts (scripts/extract.mjs, scripts/verify.mjs) import ALL_LANGS
// from here too, so a language is added in exactly one place.
export const DEFAULT_LANG = "en";
export const OTHER_LANGS = ["ko", "ja", "zh-cn", "zh-tw", "de", "es", "pt", "fr", "id"];
export const ALL_LANGS = [DEFAULT_LANG, ...OTHER_LANGS];

// Every language now has its own redesigned route group (en at the root,
// the others under app/(<lang>)/<lang>/). The legacy (i18n) group that
// rendered the Notion export, and the NOTION_LANGS list that fed it, were
// removed when the last language (id) was redesigned — Next's static export
// rejects a dynamic route that generates no pages.

export function langPrefix(lang) {
  return lang === DEFAULT_LANG ? "" : `/${lang}`;
}
