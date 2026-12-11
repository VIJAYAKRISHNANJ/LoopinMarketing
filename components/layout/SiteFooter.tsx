import { cacheLife } from "next/cache";
import Link from "next/link";

import { socialIcons } from "@/components/icons/social";
import { Logo } from "@/components/Logo";
import { contact, phoneHref, socialLinks } from "@/data/contact";
import { legalNav, mainNav } from "@/data/navigation";
import { services } from "@/data/services";
import { site } from "@/lib/site";

/** Current year for the copyright line (GC-02.6). Re-checked daily; no redeploy needed. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const headingClass = "font-label text-label-md tracking-wider text-on-surface uppercase";
const listClass = "flex flex-col font-body text-body-sm text-on-surface-muted md:gap-gutter-xs";
// Links are 44px tall on touch screens (NFR-02) and compact from 768px up, as in Stitch.
const linkClass =
  "inline-flex min-h-11 items-center transition-colors duration-state-change hover:text-on-surface md:min-h-0";

/** Site footer (GC-02), laid out as in the Stitch screens. Empty contact items are hidden. */
export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border-subtle bg-surface">
      <div className="container-page grid grid-cols-1 gap-gutter-2xl py-section-md sm:grid-cols-2 lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-md sm:col-span-2 lg:col-span-4">
          <Logo />
          <p className="max-w-xs font-body text-body-sm text-pretty text-on-surface-muted">
            {site.description}
          </p>
          {socialLinks.length > 0 && (
            <ul className="-ml-3 flex items-center" aria-label="Social media">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.platform];
                return (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${site.name} on ${social.label} (opens in a new tab)`}
                      className="inline-flex size-11 items-center justify-center text-on-surface-muted transition-colors duration-state-change hover:text-gold"
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <nav
          aria-labelledby="footer-navigation"
          className="flex flex-col gap-gutter-sm lg:col-span-2"
        >
          <h2 id="footer-navigation" className={headingClass}>
            Navigation
          </h2>
          <ul className={listClass}>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav
          aria-labelledby="footer-services"
          className="flex flex-col gap-gutter-sm lg:col-span-3"
        >
          <h2 id="footer-services" className={headingClass}>
            Services
          </h2>
          <ul className={listClass}>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className={linkClass}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-gutter-sm lg:col-span-3">
          <h2 className={headingClass}>Contact</h2>
          <ul className={listClass}>
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className={`${linkClass} hover:text-gold`}>
                  {contact.email}
                </a>
              </li>
            )}
            {contact.phone && (
              <li>
                <a href={phoneHref(contact.phone)} className={`${linkClass} hover:text-gold`}>
                  {contact.phone}
                </a>
              </li>
            )}
            {contact.address && <li className="py-gutter-xs md:py-0">{contact.address}</li>}
          </ul>
        </div>
      </div>

      <div className="border-t border-border-subtle">
        <div className="container-page flex flex-col items-center justify-between gap-gutter-md py-gutter-lg font-body text-body-sm text-on-surface-muted sm:flex-row">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-gutter-lg">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
