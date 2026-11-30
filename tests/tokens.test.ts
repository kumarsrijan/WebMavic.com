import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/app/globals.css", "utf8");

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const f = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
const token = (name: string) => css.match(new RegExp(`--${name}: (#[0-9A-Fa-f]{6})`))![1];

describe("design tokens", () => {
  it("globals.css defines the brief's core colors as CSS variables", () => {
    for (const decl of ["--bg: #F7F4EE", "--ink: #0E0E0E", "--dark: #0A0A0A", "--accent: #3D5AFE"]) {
      expect(css).toContain(decl);
    }
  });

  it("muted meta text meets WCAG AA (4.5:1) on the page background", () => {
    expect(contrast(token("muted"), token("bg"))).toBeGreaterThanOrEqual(4.5);
  });
});
