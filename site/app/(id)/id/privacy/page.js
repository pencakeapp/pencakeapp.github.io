import "../../../(home)/privacy/privacy.css";

import PrivacyId from "@/components/privacy/PrivacyId";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("id", "privacy").meta);
}

export default function Page() {
  return <PrivacyId />;
}
