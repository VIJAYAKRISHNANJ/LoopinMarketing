import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Blog" };

// Placeholder for every blog URL so navigation can be tested. Phase 11 replaces
// it with the real article page, which reads the post from WordPress and returns
// 404 for unknown or unpublished slugs (FR-07.11).
export default function BlogPostPage() {
  return (
    <PagePlaceholder
      eyebrow="Blog"
      title="Blog article"
      phase={11}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Blogs", href: "/blogs" },
        { label: "Article" },
      ]}
    />
  );
}
