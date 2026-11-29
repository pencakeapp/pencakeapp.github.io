// Webfont stylesheets for the redesigned pages. Each font comes as
// unicode-range slices, so browsers only fetch the glyph ranges a page
// actually renders, and font-display: swap (the display=swap parameter in
// the Google URLs; written into each rule in the self-hosted stylesheets)
// shows system-font text until they load.
// Weights (400/600/700) match the design's serif usage: 400 (headings,
// body quotes), 600 (subheadings), 700 (<strong>).
//
// Two of them are served from this site rather than the Google Fonts CDN:
// the Latin serif, which every redesigned page loads in <head>, and the
// Simplified Chinese serif. Google's servers are blocked or unreliable in
// Mainland China, and a render-blocking stylesheet that never answers keeps
// the page blank until the request times out — on the zh-CN pages and on
// the shared changelog alike. public/assets/fonts/ holds unmodified copies
// of Google's files (same slices, same unicode-ranges) with the url()s
// pointed at the local copies; see the header of each stylesheet there.
// The Korean, Japanese and Traditional Chinese serifs still come from
// Google, for readers who can reach it.

// Latin serif for the redesigned pages (--pc-serif's first choice),
// self-hosted. To revert to the original system-font serif stack, stop
// loading this and drop "Source Serif Pro" from --pc-serif in home.css
// (see the commented-out original stack there).
export const EN_SERIF_FONT_CSS =
  "/assets/fonts/source-serif-pro/source-serif-pro.css";

// Korean serif — Noto Serif KR (used for Hangul on the Korean pages).
export const KO_SERIF_FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;600;700&display=swap";

// Japanese serif — Noto Serif JP (used for kana and kanji on the Japanese
// pages). Loaded only there: Korean pages keep Noto Serif KR, whose Han
// glyphs follow Korean forms.
export const JA_SERIF_FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;600;700&display=swap";

// Traditional Chinese serif — Noto Serif TC (used for Han characters on the
// Taiwan pages). Its glyphs follow the Taiwan standard forms and set the
// full-width punctuation centered in the em box, as Taiwan typesetting does.
export const ZH_TW_SERIF_FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;600;700&display=swap";

// Simplified Chinese serif — Noto Serif SC (used for Han characters on the
// Mainland China pages), self-hosted. Its glyphs follow the Mainland
// standard forms and set the full-width punctuation low in the em box, as
// GB typesetting does.
export const ZH_CN_SERIF_FONT_CSS =
  "/assets/fonts/noto-serif-sc/noto-serif-sc.css";
