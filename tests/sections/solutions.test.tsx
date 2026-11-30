import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Solutions } from "@/components/sections/Solutions";
import { capabilities } from "@/content/site";

describe("Solutions (bento grid)", () => {
  it("has the Solutions. heading", () => {
    render(<Solutions />);
    expect(screen.getByRole("heading", { level: 2, name: "Solutions." })).toBeInTheDocument();
  });

  it("renders one numbered tile per solution with a period-ended title and tagline", () => {
    render(<Solutions />);
    const tiles = screen.getAllByRole("listitem");
    expect(tiles).toHaveLength(capabilities.length);
    capabilities.forEach((c, i) => {
      expect(tiles[i]).toHaveTextContent(c.n);
      expect(within(tiles[i]).getByRole("heading", { level: 3 })).toHaveTextContent(`${c.title}.`);
      expect(tiles[i]).toHaveTextContent(c.tagline);
    });
  });

  it("makes each whole tile a link to its solution page", () => {
    render(<Solutions />);
    capabilities.forEach((c, i) => {
      const link = within(screen.getAllByRole("listitem")[i]).getByRole("link");
      expect(link).toHaveAttribute("href", `/solutions/${c.slug}`);
      expect(link).toHaveAccessibleName(expect.stringContaining(c.title));
    });
  });

  it("makes Working with AI the large green tile", () => {
    render(<Solutions />);
    const last = screen.getAllByRole("listitem").at(-1)!;
    expect(last).toHaveTextContent("Working with AI.");
    expect(within(last).getByRole("link").className).toContain("bg-accent");
  });
});
