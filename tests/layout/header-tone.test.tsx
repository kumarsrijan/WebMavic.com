import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/motion/SmoothScroll", () => ({ useLenis: () => null }));
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

import { Header } from "@/components/layout/Header";
import HomePage from "@/app/page";

function stubBehind(dark: boolean) {
  const behind = document.createElement("div");
  if (dark) behind.className = "theme-dark";
  const inner = document.createElement("p");
  behind.appendChild(inner);
  document.body.appendChild(behind);
  (document as unknown as { elementsFromPoint: () => Element[] }).elementsFromPoint = () => [inner];
}

afterEach(() => {
  delete (document as unknown as { elementsFromPoint?: unknown }).elementsFromPoint;
});

describe("header tone follows the section behind it", () => {
  it("goes dark with white text over a dark section", () => {
    stubBehind(true);
    const { container } = render(<Header />);
    act(() => void window.dispatchEvent(new Event("scroll")));
    expect(container.querySelector("header > div")!.className).toContain("text-white");
  });

  it("is the light bar over a light section", () => {
    stubBehind(false);
    const { container } = render(<Header />);
    act(() => void window.dispatchEvent(new Event("scroll")));
    expect(container.querySelector("header > div")!.className).toContain("bg-bg/95");
  });
});

describe("homepage", () => {
  it("opens with the dark hero", () => {
    const { container } = render(<HomePage />);
    expect(container.querySelector("section")!.className).toContain("theme-dark");
  });
});
