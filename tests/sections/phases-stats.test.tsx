import { renderToString } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Phases } from "@/components/sections/Phases";
import { Stats } from "@/components/sections/Stats";
import { Products } from "@/components/sections/Products";
import { stats } from "@/content/site";

describe("Phases", () => {
  it("server-renders all four phases in order so content exists without JS", () => {
    const html = renderToString(<Phases />);
    const order = ["Discover", "Design", "Engineer", "Launch &amp; Grow"].map((t) => html.indexOf(t));
    order.forEach((i) => expect(i).toBeGreaterThan(-1));
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
});

describe("Stats", () => {
  it("tags placeholder stats and leaves real ones untagged", () => {
    render(<Stats />);
    for (const s of stats) {
      const item = screen.getByText(s.label).closest("li")!;
      const chip = within(item).queryByText(/placeholder/i);
      if (s.placeholder) expect(chip).not.toBeNull();
      else expect(chip).toBeNull();
    }
  });
});

describe("Products", () => {
  it("offers a demo request for each product", () => {
    render(<Products />);
    expect(screen.getByRole("link", { name: /request a demo.*edmavic/i })).toHaveAttribute("href", "/products/edmavic#demo");
    expect(screen.getByRole("link", { name: /request a demo.*cdc/i })).toHaveAttribute("href", "/products/cdc#demo");
  });
});
