import "../../../../(home)/download/desktop/download.css";

import DownloadDesktopFr from "@/components/download/DownloadDesktopFr";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("fr", "download-desktop").meta);
}

export default function Page() {
  return <DownloadDesktopFr />;
}
