import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSpotlight as Hero } from "@/components/sections/HeroSpotlight";
import { hero } from "@/content/site";

describe("Hero", () => {
  it("has exactly one h1 with the full headline", () => {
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

  it("has a decorative scramble slot on the intro; the headline ends on the last rolling word", () => {
    const { container } = render(<Hero />);
    expect(container.querySelector("[data-scramble]")!.closest("[aria-hidden=true]")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(`${hero.titleLead} ${hero.rollingWords.at(-1)}`);
  });

});
