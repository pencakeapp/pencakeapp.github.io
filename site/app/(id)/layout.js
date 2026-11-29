import "../(home)/home.css";

import { EN_SERIF_FONT_CSS } from "@/lib/fonts";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Root layout for the redesigned Indonesian pages (/id/...). Same design
// system as the (home) group — home.css — with the document language set
// to Indonesian, the legacy pages' value. Indonesian is written in plain
// Latin letters, so the one webfont is Source Serif Pro (self-hosted,
// lib/fonts.js).
export default function IdLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="stylesheet" href={EN_SERIF_FONT_CSS} />
      </head>
      <body className="pc-body">{children}</body>
    </html>
  );
}
