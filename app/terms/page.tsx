import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return <PagePlaceholder eyebrow="Legal" title="Terms of Use" phase={5} />;
}
