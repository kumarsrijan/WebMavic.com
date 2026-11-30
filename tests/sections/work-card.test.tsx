import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WorkCard } from "@/components/sections/WorkCard";
import { projects } from "@/content/site";

const vistadrone = projects.find((p) => p.slug === "vistadrone")!;
const edmavic = projects.find((p) => p.slug === "edmavic")!;

describe("WorkCard", () => {
  it("links to the case study", () => {
    render(<WorkCard project={vistadrone} />);
    expect(screen.getByRole("link", { name: /view case study/i })).toHaveAttribute("href", "/work/vistadrone");
  });

  it("shows the result line when the project has one", () => {
    render(<WorkCard project={vistadrone} />);
    expect(screen.getByText("Partner since March 2024")).toBeInTheDocument();
  });

  it("shows tags and no empty result element when there is no result", () => {
    const { container } = render(<WorkCard project={edmavic} />);
    for (const tag of edmavic.tags) expect(screen.getByText(tag)).toBeInTheDocument();
    expect(container.querySelector("[data-result]")).toBeNull();
  });

  it("gives every image alt text", () => {
    const { container } = render(<WorkCard project={vistadrone} />);
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBeGreaterThanOrEqual(2);
    imgs.forEach((img) => expect(img.getAttribute("alt")).toBeTruthy());
  });
});
