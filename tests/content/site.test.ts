import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import * as content from "@/content/site";
import { capabilities, phases, projects, stats, team, testimonials } from "@/content/site";

const RESULT_ALLOWLIST = ["Partner since March 2024"];

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => collectStrings(v, out));
  return out;
}

const allStrings = collectStrings(content);

describe("site content", () => {
  it("has exactly the five real projects, with unique slugs", () => {
    expect(projects.map((p) => p.slug)).toEqual(["vistadrone", "bit-mesra-rpto", "bit-tbif", "edmavic", "cdc"]);
  });

  it("never states a numeric result unless it is a known real fact", () => {
    for (const p of projects) {
      if (p.result === undefined) continue;
      expect(p.result.trim()).not.toBe("");
      if (/\d/.test(p.result)) expect(RESULT_ALLOWLIST).toContain(p.result);
    }
  });

  it("has five solutions (no marketing) covering BRAND, BUILD and GROW, ending with AI", () => {
    expect(capabilities.map((c) => c.id)).toEqual(["brand", "products", "websites", "experience", "ai"]);
    expect(new Set(capabilities.map((c) => c.group))).toEqual(new Set(["BUILD", "BRAND", "GROW"]));
    expect(capabilities.map((c) => c.n)).toEqual(["01", "02", "03", "04", "05"]);
    expect(capabilities.at(-1)!.title).toBe("Working with AI");
    expect(capabilities.some((c) => /marketing|copywriting|seo/i.test(c.title))).toBe(false);
  });

  it("has four phases numbered 01 to 04", () => {
    expect(phases.map((p) => p.n)).toEqual(["01", "02", "03", "04"]);
    expect(phases.map((p) => p.title)).toEqual(["Discover", "Design", "Engineer", "Launch & Grow"]);
  });

  it("marks every stat as placeholder or real explicitly", () => {
    for (const s of stats) expect(typeof s.placeholder).toBe("boolean");
  });

  it("carries the real team and testimonials, no invented fun facts", () => {
    expect(team.map((m) => m.name)).toEqual(["Kumar Srijan", "Ashish Anand", "Rakshit Raj", "Aquib Alam"]);
    expect(team.every((m) => m.funFact === undefined)).toBe(true);
    expect(testimonials).toHaveLength(3);
  });

  it("only references images that exist under /images or /placeholder", () => {
    const paths = allStrings.filter((s) => /^\/(images|placeholder)\/.+\.(png|jpe?g|svg|webp|mp4)$/.test(s));
    expect(paths.length).toBeGreaterThan(10);
    for (const p of paths) expect(existsSync(`public${p}`), p).toBe(true);
    const otherImages = allStrings.filter((s) => /\.(png|jpe?g|svg|webp)$/.test(s) && !paths.includes(s));
    expect(otherImages).toEqual([]);
  });

  it("contains no filler or carried-over typos", () => {
    const bad = allStrings.filter((s) => /lorem|ipsum|deeep|\bbanding\b|andriod|illustartor|finaly/i.test(s));
    expect(bad).toEqual([]);
  });
});
