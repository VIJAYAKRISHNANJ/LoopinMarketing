"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { Menu, X } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { isActivePath, mainNav, primaryCta } from "@/data/navigation";

const iconButton =
  "inline-flex size-11 items-center justify-center rounded border border-border-subtle " +
  "text-on-surface transition-colors duration-state-change hover:border-gold hover:text-gold";

/**
 * Full-screen menu for screens under 1024px (GC-01.5, GC-01.6).
 *
 * Uses a native modal <dialog>: the browser keeps focus inside it and makes the
 * rest of the page inert (focus trap), and closes it on Escape. We add: close
 * on link tap and on the close button, background scroll lock, and focus back
 * on the menu button after closing.
 */
export function MobileMenu() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => dialogRef.current?.close(), []);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };

  // Runs for every way the dialog closes: close button, link tap, Escape.
  const handleClose = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  // Lock background scrolling while open.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  // Close if the window grows to desktop width while the menu is open.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = (e: MediaQueryListEvent) => e.matches && close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [open, close]);

  return (
    <>
      <MenuButton ref={toggleRef} expanded={open} onClick={openMenu} />

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu"
        onClose={handleClose}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-surface text-on-surface backdrop:bg-surface"
      >
        <div className="container-page flex h-full flex-col">
          <div className="flex h-20 shrink-0 items-center justify-between border-b border-border-subtle">
            <Logo onClick={close} />
            {/* autoFocus: the dialog puts focus here when it opens, not on the logo. */}
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className={iconButton}
              autoFocus
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <nav aria-label="Main" className="flex-1 overflow-y-auto py-gutter-lg">
            <ul className="flex flex-col">
              {mainNav.map((item) => {
                const active = isActivePath(item.href, pathname);
                return (
                  <li key={item.href} className="border-b border-border-subtle">
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-16 items-center font-headline text-headline-md transition-colors duration-state-change ${
                        active ? "text-gold" : "text-on-surface hover:text-gold"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 pt-gutter-md pb-gutter-xl">
            <Button href={primaryCta.href} onClick={close} size="lg" className="w-full">
              {primaryCta.label} →
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}

type MenuButtonProps = {
  expanded?: boolean;
  onClick?: () => void;
  ref?: React.Ref<HTMLButtonElement>;
};

/** The ☰ button (Stitch icon-button style). Also the prerendered fallback, without a handler. */
export function MenuButton({ expanded = false, onClick, ref }: MenuButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label="Open menu"
      aria-haspopup="dialog"
      aria-expanded={expanded}
      aria-controls="mobile-menu"
      className={iconButton}
    >
      <Menu className="size-5" aria-hidden />
    </button>
  );
}
