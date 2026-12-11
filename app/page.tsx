import { LogoMark } from "@/components/Logo";

// Temporary holding page. The real homepage is built in Phase 4.
export default function HomePage() {
  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-section text-center">
      <LogoMark className="size-16" />
      <p className="mt-8 eyebrow">LoopIn Marketing</p>
      <h1 className="mt-4 text-h1">Our new website is on its way.</h1>
      <p className="mt-6 max-w-prose text-body-lg text-grey">
        We&apos;re building something new. Please check back soon.
      </p>
    </main>
  );
}
