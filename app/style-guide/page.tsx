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

/** Backgrounds text is checked against. */
const BACKGROUNDS = ["surface", "surface-container", "surface-elevated"] as const;

/** Colours used as backgrounds, borders or helpers: contrast is checked on the text placed on them. */
const NOT_TEXT = new Set([
  "obsidian",
  "charcoal",
  "surface",
  "surface-container",
  "surface-elevated",
  "border-subtle",
  "border-muted",
  "black",
  "on-gold",
  "on-error",
]);

// Class names are written out in full so Tailwind generates them.
const typeScale = [
  {
    cls: "font-display text-display-lg",
    token: "display-lg",
    font: "Mulish 600",
    sample: "Marketing that loops you in",
  },
  {
    cls: "font-display text-display-md",
    token: "display-md",
    font: "Mulish 600",
    sample: "Grow your brand with clarity",
  },
  {
    cls: "font-headline text-headline-lg",
    token: "headline-lg",
    font: "Mulish 600",
    sample: "Services built around results",
  },
  {
    cls: "font-headline text-headline-md",
    token: "headline-md",
    font: "Mulish 600",
    sample: "Social Media Marketing",
  },
  {
    cls: "font-title text-title-lg",
    token: "title-lg",
    font: "Mulish 600",
    sample: "What we offer",
  },
  {
    cls: "font-title text-title-md",
    token: "title-md",
    font: "Mulish 600",
    sample: "Campaign strategy",
  },
  {
    cls: "font-accent text-accent-serif-lg italic",
    token: "accent-serif-lg",
    font: "Cormorant 500",
    sample: "Growth, in a loop.",
  },
  {
    cls: "font-accent text-accent-serif-md",
    token: "accent-serif-md",
    font: "Cormorant 500",
    sample: "Clarity over noise",
  },
  {
    cls: "font-body text-body-lg",
    token: "body-lg",
    font: "Instrument Sans 400",
    sample: "We help founders, startups and growing businesses reach the right people.",
  },
  {
    cls: "font-body text-body-md",
    token: "body-md",
    font: "Instrument Sans 400",
    sample: "Body text is at least 16px on every screen size.",
  },
  {
    cls: "font-body text-body-sm",
    token: "body-sm",
    font: "Instrument Sans 400",
    sample: "4 Dec 2026 · 5 min read",
  },
  {
    cls: "font-label text-label-lg",
    token: "label-lg",
    font: "Instrument Sans 500",
    sample: "Let’s Talk →",
  },
  {
    cls: "font-label text-label-md",
    token: "label-md",
    font: "Instrument Sans 500",
    sample: "Learn More →",
  },
  {
    cls: "font-label text-label-sm uppercase",
    token: "label-sm",
    font: "Instrument Sans 500",
    sample: "Eyebrow label",
  },
] as const;

const spacing = [
  ["gutter-xs", "4px", "w-gutter-xs"],
  ["gutter-sm", "8px", "w-gutter-sm"],
  ["gutter-md", "16px", "w-gutter-md"],
  ["gutter-lg", "24px", "w-gutter-lg"],
  ["gutter-xl", "32px", "w-gutter-xl"],
  ["gutter-2xl", "48px", "w-gutter-2xl"],
  ["section-md", "64px", "w-section-md"],
  ["section-lg", "96px", "w-section-lg"],
] as const;

const radii = [
  ["rounded-sm", "2px"],
  ["rounded", "4px"],
  ["rounded-md", "6px"],
  ["rounded-lg", "8px"],
  ["rounded-full", "9999px"],
] as const;

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border-subtle py-section-md">
      <h2 className="font-headline text-headline-md">{title}</h2>
      <div className="mt-gutter-xl">{children}</div>
    </section>
  );
}

export default function StyleGuidePage() {
  const colors = readColorTokens();
  const hex = Object.fromEntries(colors.map((c) => [c.name, c.value]));

  return (
    <main className="container-page py-section-md">
      <header className="pb-gutter-2xl">
        <p className="font-label text-label-sm text-gold uppercase">Internal · not indexed</p>
        <h1 className="mt-gutter-md font-display text-display-md-mobile md:text-display-md">
          Style guide
        </h1>
        <p className="mt-gutter-md max-w-prose text-body-lg text-on-surface-muted">
          Design tokens copied from the approved Stitch screens. Source of truth:{" "}
          <code className="text-on-surface">styles/globals.css</code>.
        </p>
      </header>

      <Block title="Logo">
        <div className="flex flex-wrap items-center gap-gutter-2xl">
          <Logo />
          <LogoMark className="h-16 w-auto" />
        </div>
        <p className="mt-gutter-md text-body-sm text-on-surface-muted">
          Temporary: cut from a screenshot of the live site. Replace with the original logo file.
        </p>
      </Block>

      <Block title="Colours">
        <ul className="grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
          {colors.map((color) => (
            <li key={color.name} className="overflow-hidden rounded-lg border border-border-subtle">
              <div className="h-20" style={{ backgroundColor: color.value }} />
              <div className="bg-surface-container p-gutter-md">
                <p className="font-title text-title-md">{color.name}</p>
                <p className="text-body-sm text-on-surface-muted">
                  {color.value} · {color.note}
                </p>
                <p className="mt-gutter-sm text-body-sm text-on-surface-muted">
                  {NOT_TEXT.has(color.name)
                    ? "Background / border colour"
                    : BACKGROUNDS.map((bg) => {
                        const ratio = contrastRatio(color.value, hex[bg]);
                        return (
                          <span key={bg} className="mr-gutter-md inline-block">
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
      </Block>

      <Block title="Typography">
        <p className="text-body-sm text-on-surface-muted">
          Headings: Mulish. Body and labels: Instrument Sans. Serif accents: Cormorant. Display and
          headline sizes have smaller “-mobile” versions used below 768px.
        </p>
        <div className="mt-gutter-xl space-y-gutter-xl">
          {typeScale.map(({ cls, token, font, sample }) => (
            <div
              key={token}
              className="grid gap-gutter-sm md:grid-cols-[11rem_1fr] md:items-baseline"
            >
              <p className="text-body-sm text-on-surface-muted">
                {token}
                <br />
                {font}
              </p>
              <p className={cls}>{sample}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Buttons and links">
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Button href="/contact">Let&apos;s Talk →</Button>
          <Button href="/contact" size="lg">
            Start Your Project <ArrowRight className="size-4" aria-hidden />
          </Button>
          <Button href="/services" variant="secondary">
            View All Services
          </Button>
          <Button href="/services" variant="text">
            Learn More <ArrowUpRight className="size-4" aria-hidden />
          </Button>
          <Button disabled>Sending…</Button>
        </div>
      </Block>

      <Block title="Icons (Lucide, inline SVG)">
        <ul className="flex flex-wrap gap-gutter-lg text-gold">
          {[ArrowRight, ArrowUpRight, Check, Mail, Phone, Menu, X].map((Icon, i) => (
            <li key={i}>
              <Icon className="size-6" aria-hidden />
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Spacing">
        <ul className="space-y-gutter-sm">
          {spacing.map(([name, px, width]) => (
            <li key={name} className="flex items-center gap-gutter-md">
              <span className="w-28 text-body-sm text-on-surface-muted">{name}</span>
              <span className={`h-4 rounded-sm bg-gold ${width}`} />
              <span className="text-body-sm text-on-surface-muted">{px}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Radius and surfaces">
        <div className="grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
          {radii.map(([cls, px]) => (
            <div
              key={cls}
              className={`${cls} border border-border-muted bg-surface-elevated p-gutter-lg text-body-sm`}
            >
              {cls} · {px}
            </div>
          ))}
        </div>
      </Block>
    </main>
  );
}
