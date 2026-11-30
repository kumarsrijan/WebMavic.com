import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  usePathname: () => "/solutions",
}));

import SolutionsIndex from "@/app/solutions/page";
import SolutionPage, { generateMetadata, generateStaticParams } from "@/app/solutions/[slug]/page";
import { capabilities, projects } from "@/content/site";

const SLUGS = ["brand-strategy-and-design", "products-and-platforms", "websites-and-commerce", "customer-experience", "working-with-ai"];

describe("/solutions/[slug]", () => {
  it("prerenders one page per solution", () => {
    expect(generateStaticParams()).toEqual(SLUGS.map((slug) => ({ slug })));
  });

  it("sends unknown slugs to the 404 page", () => {
    expect(() => SolutionPage({ params: { slug: "marketing" } })).toThrow("NEXT_NOT_FOUND");
  });

  it.each(capabilities.map((c) => [c.slug, c] as const))("%s has its title as the h1 and the core sections", (slug, c) => {
    render(SolutionPage({ params: { slug } }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(`${c.title}.`);
    for (const h of ["The payback.", "The challenge.", "Capabilities.", "Working with us."]) {
      expect(screen.getByRole("heading", { level: 2, name: h })).toBeInTheDocument();
    }
    expect(generateMetadata({ params: { slug } }).title).toBe(c.title);
  });

  it("only shows Shipped. with real projects, each linked to its case study", () => {
    for (const c of capabilities) {
      const { unmount } = render(SolutionPage({ params: { slug: c.slug } }));
      const shipped = screen.queryByRole("heading", { level: 2, name: "Shipped." });
      if (c.detail.projects.length === 0) {
        expect(shipped).toBeNull();
      } else {
        expect(shipped).not.toBeNull();
        for (const slug of c.detail.projects) {
          expect(projects.some((p) => p.slug === slug)).toBe(true);
          expect(document.querySelector(`a[href="/work/${slug}"]`)).not.toBeNull();
        }
      }
      unmount();
    }
  });

  it("Working with AI claims no shipped projects", () => {
    expect(capabilities.find((c) => c.slug === "working-with-ai")!.detail.projects).toEqual([]);
  });
});

describe("/solutions", () => {
  it("has one h1 and links to every solution page", () => {
    render(<SolutionsIndex />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const slug of SLUGS) expect(document.querySelector(`a[href="/solutions/${slug}"]`)).not.toBeNull();
  });
});
