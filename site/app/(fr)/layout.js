import "../(home)/home.css";

import { EN_SERIF_FONT_CSS } from "@/lib/fonts";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Root layout for the redesigned French pages (/fr/...). Same design
// system as the (home) group — home.css — with the document language set
// to French, the legacy pages' value. French is set entirely in Latin
// type, so the one webfont is Source Serif Pro (self-hosted, lib/fonts.js);
// its latin slice covers the accented letters (é è ç œ …), « » and the
// no-break space (U+00A0) French sets before ":". It has no glyph for the
// narrow no-break space (U+202F) set before ; ! ? % and inside « », so the
// browser draws that one space from the next font in the stack — it is
// blank either way; only its width comes from the other font.
export default function FrLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href={EN_SERIF_FONT_CSS} />
      </head>
      <body className="pc-body">{children}</body>
    </html>
  );
}
