import "../(home)/home.css";

import { EN_SERIF_FONT_CSS, ZH_CN_SERIF_FONT_CSS } from "@/lib/fonts";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Root layout for the redesigned Simplified Chinese (Mainland China) pages
// (/zh-cn/...). Same design system as the (home) group — home.css — with
// the document language set to zh-CN, the legacy pages' value. Loads both
// webfonts: Source Serif Pro for Latin glyphs (the wordmark and any Latin
// runs) and Noto Serif SC for Han characters. home.css re-points
// --pc-serif under :lang(zh-CN) so Chinese never falls into the Korean
// serif's Han forms.
//
// Both stylesheets are served from this site, not from Google Fonts: Google
// is blocked or unreliable in Mainland China, and a render-blocking request
// to it can leave the page blank until it times out (lib/fonts.js). So
// there is no preconnect to Google here either.
export default function ZhCnLayout({ children }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="stylesheet" href={EN_SERIF_FONT_CSS} />
        <link rel="stylesheet" href={ZH_CN_SERIF_FONT_CSS} />
      </head>
      <body className="pc-body">{children}</body>
    </html>
  );
}
