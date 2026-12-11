import type { Metadata } from "next";

import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/** Custom 404 (GC-04): short message plus links to Home, Services and Blogs. */
export default function NotFound() {
  return (
    <div className="container-page flex flex-1 flex-col items-center justify-center py-section-md text-center md:py-section-lg">
      <p className="font-label text-label-md tracking-widest text-gold uppercase">Error 404</p>
      <h1 className="mt-gutter-lg font-display text-display-md-mobile text-on-surface md:text-display-md">
        Page not <span className="font-accent font-normal text-gold italic">found</span>
      </h1>
      <p className="mt-gutter-md max-w-xl font-body text-body-lg text-on-surface-muted">
        The page you’re looking for doesn’t exist or may have moved. Try one of these instead.
      </p>
      <div className="mt-gutter-xl flex flex-wrap justify-center gap-gutter-md">
        <Button href="/" size="lg">
          Back to Home →
        </Button>
        <Button href="/services" variant="secondary" size="lg">
          Our Services
        </Button>
        <Button href="/blogs" variant="secondary" size="lg">
          Read our Blogs
        </Button>
      </div>
    </div>
  );
}
