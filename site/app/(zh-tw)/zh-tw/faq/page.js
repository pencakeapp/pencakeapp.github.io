import "../../../(home)/faq/faq.css";

import FaqZhTw from "@/components/faq/FaqZhTw";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("zh-tw", "faq").meta);
}

export default function Page() {
  return <FaqZhTw />;
}
