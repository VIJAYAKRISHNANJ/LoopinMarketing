/**
 * The 10 services, in the approved order (FRD FR-03.1, URL-04).
 *
 * This is the one place services are defined. The footer, homepage cards,
 * /services, the service pages and the contact dropdown all read from here,
 * so adding, removing or reordering a service is one change.
 * Phase 6 adds the page content fields (description, offerings, FAQs, ...).
 *
 * Slugs are final once the client approves them (FRD 18.4).
 */
export type ServiceSummary = {
  slug: string;
  name: string;
};

export const services = [
  { slug: "social-media-marketing", name: "Social Media Marketing" },
  { slug: "meta-ads", name: "Meta Ads" },
  { slug: "google-ads", name: "Google Ads" },
  { slug: "seo", name: "SEO" },
  { slug: "branding", name: "Branding" },
  { slug: "content-creation", name: "Content Creation" },
  { slug: "linkedin-marketing", name: "LinkedIn Marketing" },
  { slug: "website-development", name: "Website Development" },
  { slug: "advertisement-commercials", name: "Advertisement Commercials" },
  { slug: "spotify-ads", name: "Spotify Ads" },
] as const satisfies readonly ServiceSummary[];

export type ServiceSlug = (typeof services)[number]["slug"];

export const serviceSlugs: readonly string[] = services.map((s) => s.slug);

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** Two-digit display number, e.g. "01" (FR-03.2). */
export function serviceNumber(slug: string): string {
  return String(serviceSlugs.indexOf(slug) + 1).padStart(2, "0");
}
