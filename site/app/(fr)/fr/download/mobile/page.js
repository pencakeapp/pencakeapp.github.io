import "../../../../(home)/download/mobile/mobile.css";

import DownloadMobileFr from "@/components/download/DownloadMobileFr";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("fr", "download-mobile").meta);
}

export default function Page() {
  return <DownloadMobileFr />;
}
