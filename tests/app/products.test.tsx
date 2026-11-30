import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import EdMavicPage from "@/app/products/edmavic/page";
import CdcPage from "@/app/products/cdc/page";

const pages = [
  ["EdMavic", EdMavicPage],
  ["CDC Platform", CdcPage],
] as const;

describe.each(pages)("%s product page", (name, Page) => {
  it("has one h1 with the product name", () => {
    render(<Page />);
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveAccessibleName(name);
  });

  it("has a demo request form anchored at #demo", () => {
    const { container } = render(<Page />);
    const demo = container.querySelector("#demo");
    expect(demo).not.toBeNull();
    expect(demo!.querySelector("form")).not.toBeNull();
  });

  it("embeds Product JSON-LD", () => {
    const { container } = render(<Page />);
    const script = container.querySelector('script[type="application/ld+json"]');
    const data = JSON.parse(script!.textContent!);
    expect(data["@type"]).toBe("Product");
    expect(data.name).toBe(name);
  });

  it("says pricing is on request", () => {
    render(<Page />);
    expect(screen.getByText(/pricing on request/i)).toBeInTheDocument();
  });
});

describe("CDC live demo link", () => {
  it("opens the public demo safely in a new tab", () => {
    render(<CdcPage />);
    const link = screen.getByRole("link", { name: /try the live demo/i });
    expect(link).toHaveAttribute("href", "https://cdc-placement.vercel.app/login");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});
