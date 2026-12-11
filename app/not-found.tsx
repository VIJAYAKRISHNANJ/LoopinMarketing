import { Button } from "@/components/ui/Button";

// Minimal 404 for now; Phase 3 adds the header, footer and links to Services and Blogs.
export default function NotFound() {
  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-section-lg text-center">
      <p className="font-label text-label-sm text-gold uppercase">Error 404</p>
      <h1 className="mt-gutter-md font-display text-display-md-mobile md:text-display-md">
        Page not found
      </h1>
      <p className="mt-gutter-md max-w-prose text-body-lg text-on-surface-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Button href="/" size="lg" className="mt-gutter-xl">
        Back to Home →
      </Button>
    </main>
  );
}
