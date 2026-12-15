import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  usePathname: () => "/work",
}));

import WorkPage from "@/app/work/page";
import CaseStudyPage, { generateStaticParams } from "@/app/work/[slug]/page";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { projects } from "@/content/site";
import type { Project } from "@/content/types";

describe("/work/[slug]", () => {
  it("prerenders exactly the five projects", () => {
    expect(generateStaticParams()).toEqual([{ slug: "vistadrone" }, { slug: "bit-mesra-rpto" }, { slug: "bit-tbif" }, { slug: "edmavic" }, { slug: "cdc" }]);
  });

  it("sends unknown slugs to the 404 page", () => {
    expect(() => CaseStudyPage({ params: { slug: "nope" } })).toThrow("NEXT_NOT_FOUND");
  });

  it("links VistaDrone's live site in a new tab", () => {
    render(CaseStudyPage({ params: { slug: "vistadrone" } }));
    const link = screen.getByRole("link", { name: /visit the live site/i });
    expect(link).toHaveAttribute("href", "https://www.vistadrone.me/");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renders a known case study with its name as the h1", () => {
    render(CaseStudyPage({ params: { slug: "vistadrone" } }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("VistaDrone");
  });
});

describe("/work", () => {
  it("lists all five projects with a category filter", () => {
    render(<WorkPage />);
    expect(screen.getAllByRole("article")).toHaveLength(5);
    expect(screen.getByRole("group", { name: /filter/i })).toBeTruthy();
  });

  it("shows the filter once two categories each have two projects", () => {
    const more: Project[] = [
      ...projects,
      { ...projects[0], slug: "x1", name: "X1", categories: ["Web"] },
      { ...projects[0], slug: "x2", name: "X2", categories: ["App"] },
    ];
    render(<WorkGrid projects={more} />);
    expect(screen.getByRole("group", { name: /filter/i })).toBeInTheDocument();
  });
});
