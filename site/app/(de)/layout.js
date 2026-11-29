import "../(home)/home.css";

import { EN_SERIF_FONT_CSS } from "@/lib/fonts";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Root layout for the redesigned German pages (/de/...). Same design
// system as the (home) group — home.css — with the document language set
// to German, the legacy pages' value. German is set entirely in Latin type,
// so the one webfont is Source Serif Pro (self-hosted, lib/fonts.js); its
// latin slice covers ä ö ü ß and the „ “ ‚ ‘ quotation marks.
export default function DeLayout({ children }) {
  return (
    <html lang="de">
      <head>
        <link rel="stylesheet" href={EN_SERIF_FONT_CSS} />
      </head>
      <body className="pc-body">{children}</body>
    </html>
  );
}
