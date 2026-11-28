import "../../../../(home)/guide/markdown/guide.css";

import GuideMarkdownZhTw from "@/components/guide/GuideMarkdownZhTw";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("zh-tw", "guide-markdown").meta);
}

export default function Page() {
  return <GuideMarkdownZhTw />;
}
