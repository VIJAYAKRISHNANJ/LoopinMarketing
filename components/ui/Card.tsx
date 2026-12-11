import Link from "next/link";
import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  /** When set, the whole card is one link (FR-03.3, FR-06.4). */
  href?: string;
  className?: string;
};

const base =
  "group flex flex-col gap-gutter-md rounded border border-border-subtle bg-surface-container " +
  "p-gutter-lg md:p-gutter-xl transition-colors duration-state-change";

/** Content card. With href, the entire card is clickable and gets a gold hover border. */
export function Card({ children, href, className = "" }: CardProps) {
  if (href) {
    return (
      <Link
        href={href}
        className={`${base} hover:border-gold hover:bg-surface-elevated ${className}`}
      >
        {children}
      </Link>
    );
  }
  return <div className={`${base} ${className}`}>{children}</div>;
}
