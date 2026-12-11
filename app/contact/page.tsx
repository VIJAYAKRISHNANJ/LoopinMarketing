import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return <PagePlaceholder eyebrow="Contact Us" title="Let’s talk about your goals" phase={13} />;
}
