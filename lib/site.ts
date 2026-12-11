/**
 * Site-wide settings. Values that differ per environment come from
 * environment variables (see .env.example); everything else lives here.
 */

/** Which deployment this is. Anything other than "production" is never indexed. */
export const siteEnv = process.env.NEXT_PUBLIC_SITE_ENV ?? "development";

export const isProduction = siteEnv === "production";

/** Canonical origin, without a trailing slash (URL-01, URL-02). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/+$/,
  "",
);

export const site = {
  name: "LoopIn Marketing",
  // [DRAFT] Replace with the client-approved tagline (SEO-01).
  tagline: "Digital Marketing Agency",
  // [DRAFT] Replace with the client-approved one-line description (GC-02.1).
  description:
    "LoopIn Marketing helps businesses grow with social media, paid ads, SEO, branding and content.",
  locale: "en_IN",
} as const;
