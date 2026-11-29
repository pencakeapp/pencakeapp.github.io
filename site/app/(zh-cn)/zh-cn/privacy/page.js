import "../../../(home)/privacy/privacy.css";

import PrivacyZhCn from "@/components/privacy/PrivacyZhCn";
import { buildMetadata } from "@/lib/metadata";
import { loadContent } from "@/lib/content";

// Head metadata still comes from the extracted legacy page (title,
// description, OG/twitter, canonical, hreflang) — only the body is new.
export function generateMetadata() {
  return buildMetadata(loadContent("zh-cn", "privacy").meta);
}

export default function Page() {
  return <PrivacyZhCn />;
}
