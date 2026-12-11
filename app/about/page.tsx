import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return <PagePlaceholder eyebrow="About Us" title="About LoopIn Marketing" phase={5} />;
}
