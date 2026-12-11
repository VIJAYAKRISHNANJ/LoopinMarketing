import { primaryCta } from "@/data/navigation";

import { Button } from "./Button";
import { Container } from "./Container";

type CtaBandProps = {
  /** [DRAFT] defaults until the client approves the copy. */
  title?: string;
  text?: string;
  /** Override the link, e.g. /contact?service=seo on a service page (GC-03.2). */
  href?: string;
  headingId?: string;
};

/** The contact band before the footer (FR-01.7, FR-03.4), as in the Stitch screens. */
export function CtaBand({
  title = "Ready to grow your brand?",
  text = "Tell us about your goals and we’ll suggest the right mix of services.",
  href = primaryCta.href,
  headingId = "cta-band-title",
}: CtaBandProps) {
  return (
    <section aria-labelledby={headingId} className="bg-surface-container">
      <Container className="flex flex-col justify-between gap-gutter-xl py-section-md md:flex-row md:items-center">
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id={headingId}
            className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
          >
            {title}
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">{text}</p>
        </div>
        <Button href={href} size="lg" className="shrink-0">
          {primaryCta.label} →
        </Button>
      </Container>
    </section>
  );
}
