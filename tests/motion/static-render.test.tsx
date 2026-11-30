import { renderToString } from "react-dom/server";
import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { Parallax } from "@/components/motion/Parallax";
import { CountUp } from "@/components/motion/CountUp";
import { Marquee } from "@/components/motion/Marquee";
import { Cursor } from "@/components/motion/Cursor";
import { StaggerIn } from "@/components/motion/StaggerIn";

const HIDDEN = /opacity:\s*0[;"]|visibility:\s*hidden|clip-path:\s*inset\(100%/;

function mockMatchMedia(matching: string[]) {
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: matching.some((m) => q.includes(m)),
    media: q,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

afterEach(() => vi.unstubAllGlobals());

describe("motion primitives render visible content on the server", () => {
  const cases: [string, JSX.Element, string][] = [
    ["SplitReveal", <SplitReveal as="h2">Built in-house.</SplitReveal>, "Built in-house."],
    ["ClipReveal", <ClipReveal><img alt="shot" src="/x.png" /></ClipReveal>, 'alt="shot"'],
    ["Parallax", <Parallax><p>depth</p></Parallax>, "depth"],
    ["CountUp", <CountUp value={42} suffix="+" />, "42"],
    ["Marquee", <Marquee><span>VistaDrone</span></Marquee>, "VistaDrone"],
    ["StaggerIn", <StaggerIn as="ul"><li>Naming</li><li>Design system</li></StaggerIn>, "Design system"],
  ];
  for (const [name, el, text] of cases) {
    it(`${name} shows its content with no hidden inline state`, () => {
      const html = renderToString(el);
      expect(html).toContain(text);
      expect(html).not.toMatch(HIDDEN);
    });
  }
});

describe("Cursor", () => {
  it("renders nothing on touch devices", () => {
    mockMatchMedia(["pointer: coarse"]);
    const { container } = render(<Cursor />);
    expect(container.innerHTML).toBe("");
  });
  it("renders the dot on fine pointers", () => {
    mockMatchMedia([]);
    const { container } = render(<Cursor />);
    expect(container.querySelector("[data-cursor-dot]")).not.toBeNull();
  });
});
