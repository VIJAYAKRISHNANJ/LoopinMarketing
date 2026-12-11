/** Main navigation, in the order required by GC-01.2. Header and footer both use it. */
export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalNav = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
] as const;

/** One primary call to action across the site (GC-03.1). */
export const primaryCta = { href: "/contact", label: "Let’s Talk" } as const;

/**
 * True when `href` is the current page or one of its child pages (GC-01.3):
 * /services/seo highlights Services, /blogs/my-post highlights Blogs.
 */
export function isActivePath(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
