import { Suspense } from "react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { primaryCta } from "@/data/navigation";

import { MenuButton, MobileMenu } from "./MobileMenu";
import { NavLinkList, NavLinks } from "./NavLinks";

/**
 * Site header (GC-01), as in the Stitch screens. Sticky at a fixed 80px height,
 * so it never shifts the layout (GC-01.7). Links show from 1024px up; below
 * that, the menu button (GC-01.5).
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-surface/95 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between gap-gutter-lg">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          {/* The fallback is prerendered; the active link is filled in from the URL. */}
          <Suspense fallback={<NavLinkList />}>
            <NavLinks />
          </Suspense>
        </nav>

        <div className="flex items-center gap-gutter-md">
          {/* Wrapper controls visibility: Button sets its own display. */}
          <div className="hidden sm:block">
            <Button href={primaryCta.href}>{primaryCta.label} →</Button>
          </div>
          <div className="lg:hidden">
            <Suspense fallback={<MenuButton />}>
              <MobileMenu />
            </Suspense>
          </div>
        </div>
      </div>
    </header>
  );
}
