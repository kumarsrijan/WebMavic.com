import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Pricing } from "@/components/sections/Pricing";
import { site } from "@/content/site";

describe("Pricing (webmavic.in)", () => {
  it("shows the static website offer at ₹999 a month", () => {
    render(<Pricing />);
    expect(screen.getByText("₹999")).toBeInTheDocument();
    expect(screen.getByText(/\/ month/)).toBeInTheDocument();
    expect(screen.getByText(/new year offer/i)).toBeInTheDocument();
  });
  it("shows the offer expiry date", () => {
    render(<Pricing />);
    expect(screen.getByText("Valid till 15 January 2027")).toBeInTheDocument();
  });
  it("states the client must own the domain", () => {
    render(<Pricing />);
    expect(screen.getByText(/must own your domain/i)).toBeInTheDocument();
  });
  it("quotes in rupees and never in dollars", () => {
    const { container } = render(<Pricing />);
    expect(container.textContent).not.toMatch(/\$|USD/);
  });
  it("uses the .in domain", () => {
    expect(site.url).toBe("https://webmavic.in");
  });
});
