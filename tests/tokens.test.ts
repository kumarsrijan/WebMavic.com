import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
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
    for (const decl of ["--bg: #F7F4EE", "--ink: #0E0E0E", "--dark: #0A0A0A"]) {
      expect(css).toContain(decl);
    }
  });

  it("muted meta text meets WCAG AA (4.5:1) on the page background", () => {
    expect(contrast(token("muted"), token("bg"))).toBeGreaterThanOrEqual(4.5);
  });

  it("uses the old site's brand green as the accent", () => {
    expect(token("accent").toUpperCase()).toBe("#06D889");
  });

  it("dark ink on the green accent meets AA", () => {
    expect(contrast(token("ink"), token("accent"))).toBeGreaterThanOrEqual(4.5);
  });

  it("the strong green used for text on light backgrounds meets AA", () => {
    expect(contrast(token("accent-strong"), token("bg"))).toBeGreaterThanOrEqual(4.5);
  });

  it("never puts white text on the green accent", () => {
    const files = execSync("git ls-files src", { encoding: "utf8" })
      .split(/\r?\n/)
      .filter((f) => /\.(tsx|css)$/.test(f));
    const offenders: string[] = [];
    for (const f of files) {
      for (const cls of readFileSync(f, "utf8").match(/className=(?:"[^"]*"|`[^`]*`)/g) ?? []) {
        const parts = cls.split(/\s+/);
        for (const prefix of ["", "hover:", "group-hover:", "focus:"]) {
          const onAccent = parts.some((t) => t.replace(/^className=["`]/, "") === `${prefix}bg-accent`);
          const white = parts.some((t) => t.replace(/["`]$/, "") === `${prefix}text-white`);
          if (onAccent && white) offenders.push(`${f}: ${cls.slice(0, 90)}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});
