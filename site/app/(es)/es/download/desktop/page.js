import "../../../../(home)/download/desktop/download.css";

import DownloadDesktopEs from "@/components/download/DownloadDesktopEs";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("es", "download-desktop").meta);
}

export default function Page() {
  return <DownloadDesktopEs />;
}
