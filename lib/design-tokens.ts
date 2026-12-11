import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Reads the colour tokens straight from styles/globals.css, so the style guide
 * always shows the real values and can never drift from them. Server-only.
 */
export type ColorToken = { name: string; value: string; note: string };

export function readColorTokens(): ColorToken[] {
  const css = readFileSync(path.join(process.cwd(), "styles/globals.css"), "utf8");
  const tokens: ColorToken[] = [];
  const pattern = /--color-([a-z-]+):\s*(#[0-9a-fA-F]{6});\s*(?:\/\*\s*(.*?)\s*\*\/)?/g;
  for (const match of css.matchAll(pattern)) {
    tokens.push({ name: match[1], value: match[2].toLowerCase(), note: match[3] ?? "" });
  }
  return tokens;
}

/** WCAG 2.1 contrast ratio between two #rrggbb colours. */
export function contrastRatio(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
