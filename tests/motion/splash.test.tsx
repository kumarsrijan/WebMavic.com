import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { preloaderScript } from "@/lib/preloader";
import { Preloader } from "@/components/motion/Preloader";

function stubMedia(matching: string[]) {
  vi.stubGlobal("matchMedia", (q: string) => ({ matches: matching.some((m) => q.includes(m)), media: q, addEventListener: () => {}, removeEventListener: () => {} }));
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.classList.remove("preload");
  window.history.replaceState(null, "", "/");
});

describe("splash screen", () => {
  it("replays on demand with ?splash even after it has been seen", () => {
    stubMedia(["(pointer: fine) and (min-width: 768px)"]);
    sessionStorage.setItem("wm:preloaded", "1");
    window.history.replaceState(null, "", "/?splash");
    new Function(preloaderScript)();
    expect(document.documentElement.classList.contains("preload")).toBe(true);
  });

  it("still never shows with reduced motion, even with ?splash", () => {
    stubMedia(["(pointer: fine) and (min-width: 768px)", "prefers-reduced-motion"]);
    window.history.replaceState(null, "", "/?splash");
    new Function(preloaderScript)();
    expect(document.documentElement.classList.contains("preload")).toBe(false);
  });

  it("server-renders hidden (only html.preload shows it), with the wordmark, counter and status", () => {
    const html = renderToString(<Preloader />);
    expect(html).toMatch(/class="[^"]*preloader[^"]*hidden/);
    expect(html).toContain('aria-hidden="true"');
    for (const ch of "WEBMAVIC") expect(html).toContain(`>${ch}<`);
    expect(html).toContain("000");
    expect(html).toContain("Initializing");
  });
});
