import type { SocialPlatform } from "@/components/icons/social";

/**
 * Company contact details (GC-02.4, FR-08.2).
 *
 * [DRAFT] Every value must be the client's real, approved detail before launch
 * (DEP-C1). Leave a value empty ("") until it arrives: empty items are hidden
 * instead of showing a fake placeholder like "+1 (555) 234-8910".
 */
export const contact = {
  email: "hello@loopinmarketing.com", // [DRAFT] confirm with the client
  /** Display format, with country code, e.g. "+91 98765 43210". */
  phone: "",
  /** City or full business address. */
  address: "",
  /** Business hours, e.g. "Mon–Fri, 10:00–19:00 IST". */
  hours: "",
} as const;

export type SocialLink = { platform: SocialPlatform; label: string; href: string };

/**
 * Social profiles, shown as icons in the footer and on Contact.
 * Add each real profile URL, e.g.
 * { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/..." }
 */
export const socialLinks: SocialLink[] = [];

/** "tel:" link built from the display number: keeps + and digits only. */
export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
