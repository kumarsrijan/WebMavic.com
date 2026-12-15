import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { preloaderScript } from "@/lib/preloader";
import { SplitReveal } from "@/components/motion/SplitReveal";

function stubMedia(matching: string[]) {
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: matching.some((m) => q.includes(m)),
    media: q,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

function runPreloaderScript() {
  document.documentElement.classList.remove("preload");
  sessionStorage.clear();
  new Function(preloaderScript)();
  return document.documentElement.classList.contains("preload");
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.classList.remove("preload");
});

describe("lighter motion on phones", () => {
  it("shows the preloader on a first desktop visit", () => {
    stubMedia(["(pointer: fine) and (min-width: 768px)"]);
    expect(runPreloaderScript()).toBe(true);
  });

  it("skips the preloader on phones and touch screens", () => {
    stubMedia(["(pointer: coarse)"]);
    expect(runPreloaderScript()).toBe(false);
  });

  it("leaves page-load headlines static on touch screens", () => {
    stubMedia(["(pointer: coarse)"]);
    const { container } = render(
      <SplitReveal as="h1" by="chars" immediate>
        Engineered for growth.
      </SplitReveal>,
    );
    const h1 = container.querySelector("h1")!;
    expect(h1.children).toHaveLength(0);
    expect(h1.textContent).toBe("Engineered for growth.");
  });
});
