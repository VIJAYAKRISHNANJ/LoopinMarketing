import Link from "next/link";

export type Crumb = { label: string; href?: string };

/**
 * Breadcrumb trail for service and blog pages (SEO-10). The last item is the
 * current page and is not a link. Phase 14 adds the BreadcrumbList structured data.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-label text-label-md text-on-surface-muted">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-gutter-sm">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center transition-colors duration-state-change hover:text-gold"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="text-on-surface">
                  {item.label}
                </span>
              )}
              {!isLast && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
