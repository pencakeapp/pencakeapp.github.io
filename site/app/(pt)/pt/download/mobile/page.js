import "../../../../(home)/download/mobile/mobile.css";

import DownloadMobilePt from "@/components/download/DownloadMobilePt";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("pt", "download-mobile").meta);
}

export default function Page() {
  return <DownloadMobilePt />;
}
