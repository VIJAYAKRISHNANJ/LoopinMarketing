"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isActivePath, mainNav } from "@/data/navigation";

/** Desktop links with the current section highlighted in gold (GC-01.2, GC-01.3). */
export function NavLinks() {
  const pathname = usePathname();
  return <NavLinkList pathname={pathname} />;
}

/** Same links without an active state: the prerendered fallback while the URL is unknown. */
export function NavLinkList({ pathname }: { pathname?: string }) {
  return (
    <ul className="flex items-center gap-gutter-xl">
      {mainNav.map((item) => {
        const active = pathname !== undefined && isActivePath(item.href, pathname);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-11 items-center font-label text-label-lg transition-colors duration-state-change ${
                active ? "text-gold" : "text-on-surface-muted hover:text-on-surface"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
