import "../../../../(home)/download/mobile/mobile.css";

import DownloadMobileEs from "@/components/download/DownloadMobileEs";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("es", "download-mobile").meta);
}

export default function Page() {
  return <DownloadMobileEs />;
}
