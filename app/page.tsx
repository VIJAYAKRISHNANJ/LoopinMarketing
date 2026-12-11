import Image from "next/image";

// Temporary holding page. The real homepage is built in Phase 4.
export default function HomePage() {
  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-section-lg text-center">
      <Image
        src="/brand/logo-full.png"
        alt="LoopIn Marketing"
        width={240}
        height={180}
        priority
        className="h-auto w-48"
      />
      <h1 className="mt-gutter-2xl font-display text-display-md-mobile md:text-display-md">
        Our new website is on its way.
      </h1>
      <p className="mt-gutter-md max-w-prose text-body-lg text-on-surface-muted">
        We&apos;re building something new. Please check back soon.
      </p>
    </main>
  );
}
