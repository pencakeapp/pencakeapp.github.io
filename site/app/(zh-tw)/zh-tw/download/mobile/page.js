import "../../../../(home)/download/mobile/mobile.css";

import DownloadMobileZhTw from "@/components/download/DownloadMobileZhTw";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("zh-tw", "download-mobile").meta);
}

export default function Page() {
  return <DownloadMobileZhTw />;
}
