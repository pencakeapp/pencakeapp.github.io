import "../../../../(home)/guide/markdown/guide.css";

import GuideMarkdownEs from "@/components/guide/GuideMarkdownEs";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("es", "guide-markdown").meta);
}

export default function Page() {
  return <GuideMarkdownEs />;
}
