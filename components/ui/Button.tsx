import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * Buttons as designed in Stitch.
 * - primary:   gold fill, dark text, gold-soft on hover
 * - secondary: outline, gold on hover (Stitch's icon-button style, for second actions)
 * - text:      gold text link with a trailing arrow, e.g. "Learn More →"
 */
type Variant = "primary" | "secondary" | "text";
/** md = header button (px-gutter-lg py-gutter-sm), lg = page CTA (px-gutter-xl py-gutter-md). */
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-gutter-sm font-label text-label-lg whitespace-nowrap " +
  "transition-colors duration-state-change ease-state-change " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "rounded bg-gold text-on-gold hover:bg-gold-soft",
  secondary:
    "rounded border border-border-subtle text-on-surface hover:border-gold hover:text-gold",
  text: "gap-gutter-xs text-gold hover:text-gold-soft",
};

// min-h-11 keeps tap targets at least 44px tall (NFR-02); Stitch's md button is 36px.
const sizes: Record<Size, string> = {
  md: "min-h-11 px-gutter-lg py-gutter-sm",
  lg: "min-h-11 px-gutter-xl py-gutter-md",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = CommonProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "href" | "className" | "children"
  >;

type NativeButtonProps = CommonProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/** Renders a Next.js <Link> when given href, otherwise a <button>. */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const sizeClass = variant === "text" ? "" : sizes[size];
  const classes = `${base} ${variants[variant]} ${sizeClass} ${className}`;

  if (props.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    return (
      <Link {...rest} className={classes}>
        {children}
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } = props;
  return (
    <button type="button" {...rest} className={classes}>
      {children}
    </button>
  );
}
