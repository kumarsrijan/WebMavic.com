import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SolutionsStack as Solutions } from "@/components/sections/SolutionsStack";
import { capabilities } from "@/content/site";

describe("SolutionsStack (homepage stacked cards)", () => {
  it("has the Solutions. heading", () => {
    render(<Solutions />);
    expect(screen.getByRole("heading", { level: 2, name: "Solutions." })).toBeInTheDocument();
  });

  it("renders one numbered card per capability with a period-ended title and tagline", () => {
    render(<Solutions />);
    const cards = screen.getAllByRole("listitem");
    expect(cards).toHaveLength(capabilities.length);
    capabilities.forEach((c, i) => {
      expect(cards[i]).toHaveTextContent(c.n);
      expect(cards[i]).toHaveTextContent(`${c.title}.`);
      expect(cards[i]).toHaveTextContent(c.tagline);
    });
  });

  it("links each card to its solution page", () => {
    render(<Solutions />);
    for (const c of capabilities) {
      expect(screen.getByRole("link", { name: new RegExp(`more on ${c.title.replace(/[&]/g, "\$&")}`, "i") })).toHaveAttribute("href", `/solutions/${c.slug}`);
    }
  });
});
