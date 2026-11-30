import { renderToString } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WorkingWithUs } from "@/components/sections/WorkingWithUs";
import { values, workingWithUs } from "@/content/site";

describe("Working with us + How we show up", () => {
  it("renders the Working with us heading, lead and one card per principle with its image", () => {
    render(<WorkingWithUs />);
    const section = screen.getByRole("heading", { level: 2, name: "Working with us." }).closest("section")!;
    expect(section).toHaveTextContent(workingWithUs.lead);
    const cards = within(section).getAllByRole("listitem");
    expect(cards).toHaveLength(workingWithUs.items.length);
    cards.forEach((card, i) => {
      expect(card).toHaveTextContent(workingWithUs.items[i].title);
      expect(card.querySelector("img")).not.toBeNull();
    });
  });

  it("renders the values section with every value card", () => {
    render(<WorkingWithUs />);
    const section = screen.getByRole("heading", { level: 2, name: values.title }).closest("section")!;
    expect(section).toHaveTextContent(values.lead);
    const cards = within(section).getAllByRole("listitem");
    expect(cards).toHaveLength(values.items.length);
    values.items.forEach((v, i) => expect(cards[i]).toHaveTextContent(v.title));
  });

  it("server-renders everything visible (no hidden or tilted inline state)", () => {
    const html = renderToString(<WorkingWithUs />);
    expect(html).not.toMatch(/opacity:\s*0[;"]|visibility:\s*hidden|rotate\(/);
    for (const v of values.items) expect(html).toContain(v.title.replace("'", "&#x27;"));
  });
});
