import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Blogs" };

export default function BlogsPage() {
  return <PagePlaceholder eyebrow="Blogs" title="Insights and ideas" phase={10} />;
}
