import "../../../../(home)/download/mobile/mobile.css";

import DownloadMobileId from "@/components/download/DownloadMobileId";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("id", "download-mobile").meta);
}

export default function Page() {
  return <DownloadMobileId />;
}
