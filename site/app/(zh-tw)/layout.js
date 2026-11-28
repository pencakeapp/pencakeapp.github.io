import "../(home)/home.css";

import { EN_SERIF_FONT_CSS, ZH_TW_SERIF_FONT_CSS } from "@/lib/fonts";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Root layout for the redesigned Traditional Chinese (Taiwan) pages
// (/zh-tw/...). Same design system as the (home) group — home.css — with
// the document language set to zh-TW, the legacy pages' value. Loads both
// webfonts: Source Serif Pro for Latin glyphs (the wordmark and any Latin
// runs) and Noto Serif TC for Han characters. home.css re-points
// --pc-serif under :lang(zh-TW) so Chinese never falls into the Korean
// serif's Han forms.
export default function ZhTwLayout({ children }) {
  return (
    <html lang="zh-TW">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={EN_SERIF_FONT_CSS} />
        <link rel="stylesheet" href={ZH_TW_SERIF_FONT_CSS} />
      </head>
      <body className="pc-body">{children}</body>
    </html>
  );
}
