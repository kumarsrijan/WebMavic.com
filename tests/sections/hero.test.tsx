import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DarkHero as Hero } from "@/components/sections/DarkHero";

describe("Hero", () => {
  it("has exactly one h1 with the headline", () => {
    render(<Hero />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent("Engineered for growth.");
  });

  it("links both CTAs", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: /see our work/i })).toHaveAttribute("href", "/#work");
    expect(screen.getByRole("link", { name: /book a call/i })).toHaveAttribute("href", "/contact");
  });

  it("shows the BIT Mesra credential instead of award badges", () => {
    render(<Hero />);
    expect(screen.getByText("Built by BIT Mesra engineers")).toBeInTheDocument();
  });
});

describe("Hero wordmark", () => {
  it("leads with a solid, decorative WEBMAVIC wordmark above the headline", () => {
    const { container } = render(<Hero />);
    const mark = container.querySelector("[data-wordmark]")!;
    expect(mark).not.toBeNull();
    expect(mark.getAttribute("aria-hidden")).toBe("true");
    expect(mark.textContent).toContain("WEBMAVIC");
    expect(mark.className).not.toMatch(/text-white\/\[0\.0/);
    const h1 = container.querySelector("h1")!;
    expect(mark.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
