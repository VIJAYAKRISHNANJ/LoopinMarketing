import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return <PagePlaceholder eyebrow="Services" title="Our services" phase={6} />;
}
