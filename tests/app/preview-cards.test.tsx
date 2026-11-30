import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/preview/solution-cards" }));

import PreviewPage, { metadata } from "@/app/preview/solution-cards/page";
import { capabilities } from "@/content/site";

describe("/preview/solution-cards", () => {
  it("shows four labelled variants, each linking to every solution page", () => {
    const { container } = render(<PreviewPage />);
    const variants = container.querySelectorAll("[data-variant]");
    expect([...variants].map((v) => v.getAttribute("data-variant"))).toEqual(["A", "B", "C", "D"]);
    for (const v of variants) {
      for (const c of capabilities) expect(v.querySelector(`a[href="/solutions/${c.slug}"]`), `${v.getAttribute("data-variant")} ${c.slug}`).not.toBeNull();
    }
  });

  it("is hidden from search engines", () => {
    expect(metadata.robots).toMatchObject({ index: false });
  });
});
