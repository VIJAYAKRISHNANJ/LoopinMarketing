import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PagePlaceholder } from "@/components/PagePlaceholder";
import { getServiceBySlug, services } from "@/data/services";

// All 10 service pages are built ahead of time (FR-04). Unknown slugs get a real
// 404 status from proxy.ts; notFound() below is the safety net.
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  return service ? { title: service.name } : {};
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <PagePlaceholder
      eyebrow="Service"
      title={service.name}
      phase={7}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: service.name },
      ]}
      ctaHref={`/contact?service=${service.slug}`}
    />
  );
}
