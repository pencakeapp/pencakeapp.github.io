import "../../../(home)/privacy/privacy.css";

import PrivacyZhTw from "@/components/privacy/PrivacyZhTw";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("zh-tw", "privacy").meta);
}

export default function Page() {
  return <PrivacyZhTw />;
}
