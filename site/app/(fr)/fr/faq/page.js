import "../../../(home)/faq/faq.css";

import FaqFr from "@/components/faq/FaqFr";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("fr", "faq").meta);
}

export default function Page() {
  return <FaqFr />;
}
