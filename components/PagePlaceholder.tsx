import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";

type PagePlaceholderProps = {
  eyebrow: string;
  title: string;
  /** Which build phase fills this page in. */
  phase: number;
  breadcrumbs?: Crumb[];
  ctaHref?: string;
};

/**
 * Temporary page body so every URL in the sitemap exists and navigation can be
 * tested (Phase 3). Each page replaces this with its real content in a later phase.
 */
export function PagePlaceholder({
  eyebrow,
  title,
  phase,
  breadcrumbs,
  ctaHref,
}: PagePlaceholderProps) {
  return (
    <>
      <Container className="border-b border-border-subtle py-section-md md:py-section-lg">
        {breadcrumbs && (
          <div className="mb-gutter-xl">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        <div className="flex max-w-4xl flex-col gap-gutter-lg">
          <p className="font-label text-label-md tracking-widest text-gold uppercase">{eyebrow}</p>
          <h1 className="font-display text-display-md-mobile text-balance text-on-surface md:text-display-md">
            {title}
          </h1>
          <p className="max-w-2xl font-body text-body-lg text-on-surface-muted">
            [DRAFT] This page is a placeholder. Its content is built in Phase {phase}.
          </p>
        </div>
      </Container>
      <CtaBand href={ctaHref} />
    </>
  );
}
