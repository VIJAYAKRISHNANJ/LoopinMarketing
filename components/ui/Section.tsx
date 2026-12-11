import type { ReactNode } from "react";

import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  /** Background: "surface" (page) or "container" (charcoal band), as in Stitch. */
  tone?: "surface" | "container";
  /** Add the hairline divider Stitch places between sections. */
  divider?: boolean;
  /** id of the section's heading, so screen readers can name the region. */
  labelledBy?: string;
  id?: string;
  className?: string;
  containerClassName?: string;
};

/** A full-width page section with the Stitch vertical rhythm (64px, 96px from 768px). */
export function Section({
  children,
  tone = "surface",
  divider = false,
  labelledBy,
  id,
  className = "",
  containerClassName = "",
}: SectionProps) {
  const bg = tone === "container" ? "bg-surface-container" : "bg-surface";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${bg} ${divider ? "border-b border-border-subtle" : ""} ${className}`}
    >
      <Container className={`py-section-md md:py-section-lg ${containerClassName}`}>
        {children}
      </Container>
    </section>
  );
}
