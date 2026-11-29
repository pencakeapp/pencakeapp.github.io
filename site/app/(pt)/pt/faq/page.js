import "../../../(home)/faq/faq.css";

import FaqPt from "@/components/faq/FaqPt";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("pt", "faq").meta);
}

export default function Page() {
  return <FaqPt />;
}
