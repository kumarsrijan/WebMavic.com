import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSpotlight as Hero } from "@/components/sections/HeroSpotlight";
import { hero } from "@/content/site";

describe("Hero", () => {
  it("has exactly one h1 named with the full headline", () => {
    render(<Hero />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveAccessibleName("Engineered for growth.");
  });

  it("links both CTAs", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: /see our work/i })).toHaveAttribute("href", "/#work");
    expect(screen.getByRole("link", { name: /book a call/i })).toHaveAttribute("href", "/contact");
  });

  it("rolls through every word and shows only the last one without JS", () => {
    const { container } = render(<Hero />);
    const words = [...container.querySelectorAll("[data-roll]")];
    expect(words.map((w) => w.textContent)).toEqual(hero.rollingWords);
    expect(words.at(-1)!.textContent).toBe("growth.");
    expect(words.at(-1)!.className).not.toContain("invisible");
    words.slice(0, -1).forEach((w) => expect(w.className).toContain("invisible"));
  });
});
