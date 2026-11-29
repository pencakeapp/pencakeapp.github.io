import "../(home)/home.css";

import { EN_SERIF_FONT_CSS } from "@/lib/fonts";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Root layout for the redesigned Spanish pages (/es/...). Same design
// system as the (home) group — home.css — with the document language set
// to Spanish, the legacy pages' value. Spanish is set entirely in Latin
// type, so the one webfont is Source Serif Pro (self-hosted, lib/fonts.js);
// its latin and latin-ext slices cover the accented letters and ¿ ¡.
export default function EsLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="stylesheet" href={EN_SERIF_FONT_CSS} />
      </head>
      <body className="pc-body">{children}</body>
    </html>
  );
}
