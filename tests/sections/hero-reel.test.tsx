import { renderToString } from "react-dom/server";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSpotlight as Hero } from "@/components/sections/HeroSpotlight";
import { Showreel } from "@/components/sections/Showreel";
import { HeroToReel } from "@/components/motion/HeroToReel";

describe("hero-to-reel scroll", () => {
  it("marks the hero content and the reel so the zoom transition can find them", () => {
    const html = renderToString(
      <>
        <Hero />
        <Showreel />
      </>,
    );
    expect(html).toContain("data-hero-fade");
    expect(html).toContain("data-reel-grow");
  });

  it("server-renders the reel as a visible card (no hidden inline state)", () => {
    const html = renderToString(<Showreel />);
    expect(html).toContain("reel-card");
    expect(html).not.toMatch(/opacity:\s*0[;"]|visibility:\s*hidden/);
  });

  it("the scroll controller renders no markup of its own", () => {
    const { container } = render(<HeroToReel />);
    expect(container.innerHTML).toBe("");
  });
});
