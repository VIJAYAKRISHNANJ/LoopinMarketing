import type { Metadata } from "next";

import { ArrowRight, ArrowUpRight, Check, Mail, Menu, Phone, X } from "@/components/icons";
import { Logo, LogoMark } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { contrastRatio, readColorTokens } from "@/lib/design-tokens";

// Internal reference page for the design system. Not linked anywhere and never indexed.
export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const BACKGROUNDS = ["black", "charcoal"] as const;
// Surface colours: contrast is checked for the text placed on them, not for themselves.
const SURFACES = new Set(["black", "ink", "charcoal", "charcoal-raised", "line"]);

const typeScale = [
  { token: "text-display", label: "Display", sample: "Marketing that loops you in" },
  { token: "text-h1", label: "H1", sample: "Grow your brand with clarity" },
  { token: "text-h2", label: "H2", sample: "Services built around results" },
  { token: "text-h3", label: "H3", sample: "Social Media Marketing" },
  { token: "text-h4", label: "H4", sample: "What we offer" },
] as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-16">
      <h2 className="text-h3">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function StyleGuidePage() {
  const colors = readColorTokens();
  const hex = Object.fromEntries(colors.map((c) => [c.name, c.value]));

  return (
    <main className="container-page py-16">
      <header className="pb-12">
        <p className="eyebrow">Internal · not indexed</p>
        <h1 className="mt-4 text-h1">Style guide</h1>
        <p className="mt-4 max-w-prose text-body-lg text-grey">
          Design tokens for the LoopIn Marketing website. Values come from{" "}
          <code className="text-white">styles/globals.css</code>, and must match the approved Stitch
          screens.
        </p>
      </header>

      <Section title="Logo">
        <div className="flex flex-wrap items-center gap-10">
          <Logo />
          <LogoMark className="size-16" />
        </div>
        <p className="mt-4 text-small text-grey-dim">Placeholder until the client logo arrives.</p>
      </Section>

      <Section title="Colours">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colors.map((color) => (
            <li key={color.name} className="overflow-hidden rounded-lg border border-line">
              <div className="h-20" style={{ backgroundColor: color.value }} />
              <div className="bg-charcoal p-4">
                <p className="font-semibold">{color.name}</p>
                <p className="text-small text-grey">
                  {color.value} · {color.note}
                </p>
                <p className="mt-2 text-small text-grey-dim">
                  {SURFACES.has(color.name)
                    ? "Background / surface colour"
                    : BACKGROUNDS.map((bg) => {
                        const ratio = contrastRatio(color.value, hex[bg]);
                        return (
                          <span key={bg} className="mr-3 inline-block">
                            on {bg}: {ratio.toFixed(1)}:1{" "}
                            {ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA large/UI" : "fail"}
                          </span>
                        );
                      })}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Typography">
        <p className="text-small text-grey">
          Headings: Cormorant (font-display). Body and UI: Instrument Sans (font-sans).
        </p>
        <div className="mt-8 space-y-8">
          <p className="eyebrow">Eyebrow label · text-eyebrow</p>
          {typeScale.map(({ token, label, sample }) => (
            <div key={token} className="grid gap-2 md:grid-cols-[8rem_1fr] md:items-baseline">
              <p className="text-small text-grey-dim">
                {label} · {token}
              </p>
              <p className={`${token} ${label === "H4" ? "font-semibold" : "font-display"}`}>
                {sample}
              </p>
            </div>
          ))}
          <div className="grid gap-2 md:grid-cols-[8rem_1fr]">
            <p className="text-small text-grey-dim">Body large</p>
            <p className="max-w-prose text-body-lg">
              We help founders, startups and growing businesses reach the right people with
              strategy, creative and paid media that work together.
            </p>
          </div>
          <div className="grid gap-2 md:grid-cols-[8rem_1fr]">
            <p className="text-small text-grey-dim">Body</p>
            <p className="max-w-prose text-body text-grey">
              Body text is at least 16px on every screen. Secondary text uses the grey token and
              still meets WCAG AA contrast on black and charcoal backgrounds.{" "}
              <a href="#" className="text-gold underline underline-offset-4 hover:text-gold-bright">
                This is a link
              </a>
              .
            </p>
          </div>
          <div className="grid gap-2 md:grid-cols-[8rem_1fr]">
            <p className="text-small text-grey-dim">Small</p>
            <p className="text-small text-grey">4 Dec 2026 · 5 min read</p>
          </div>
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/contact">Let&apos;s Talk</Button>
          <Button href="/contact" size="lg">
            Let&apos;s Talk <ArrowRight className="size-5" aria-hidden />
          </Button>
          <Button href="/services" variant="secondary">
            View All Services
          </Button>
          <Button href="/services" variant="ghost">
            Learn More <ArrowUpRight className="size-4" aria-hidden />
          </Button>
          <Button disabled>Sending…</Button>
        </div>
      </Section>

      <Section title="Icons (Lucide, inline SVG)">
        <ul className="flex flex-wrap gap-6 text-gold">
          {[ArrowRight, ArrowUpRight, Check, Mail, Phone, Menu, X].map((Icon, i) => (
            <li key={i}>
              <Icon className="size-6" aria-hidden />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Surfaces and radius">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-sm bg-black p-6 ring-1 ring-line">bg-black · rounded-sm</div>
          <div className="rounded-md bg-charcoal p-6">bg-charcoal · rounded-md</div>
          <div className="rounded-lg bg-charcoal-raised p-6">bg-charcoal-raised · rounded-lg</div>
        </div>
      </Section>
    </main>
  );
}
