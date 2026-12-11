import Link from "next/link";

import { site } from "@/lib/site";

/**
 * PLACEHOLDER logo: replace the mark and wordmark with the client's SVG logo
 * (FRD section 15). Keep the link to "/" and the accessible name.
 */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="var(--color-black)" />
      <path
        d="M44.5 21.5A16 16 0 1 0 48 32"
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="5" fill="var(--color-gold)" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl font-semibold tracking-tight text-white">
          LoopIn
        </span>
        <span className="mt-1 text-[0.625rem] font-semibold tracking-[0.3em] text-grey uppercase">
          Marketing
        </span>
      </span>
    </Link>
  );
}
