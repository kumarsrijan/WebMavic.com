import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("design tokens", () => {
  it("globals.css defines the brief's colors as CSS variables", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    for (const decl of ["--bg: #F7F4EE", "--ink: #0E0E0E", "--dark: #0A0A0A", "--muted: #8A8A85", "--accent: #3D5AFE"]) {
      expect(css).toContain(decl);
    }
  });
});
