import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/motion/SmoothScroll", () => ({ useLenis: () => null }));
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

import { Button } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Solutions } from "@/components/sections/Solutions";

const srcFiles = execSync("git ls-files src", { encoding: "utf8" })
  .split(/\r?\n/)
  .filter((f) => /\.(tsx|ts|css)$/.test(f));

describe("design polish", () => {
  it("buttons scale down slightly when pressed", () => {
    render(<Button href="/contact">Book a call</Button>);
    expect(screen.getByRole("link", { name: /book a call/i }).className).toContain("active:scale-[0.97]");
  });

  it("the header is a solid bar, not a blend-mode overlay", () => {
    const { container } = render(<Header />);
    expect(container.innerHTML).not.toContain("mix-blend");
  });

  it("paragraph reveals don't put aria-label on a <p>", () => {
    const { container } = render(
      <SplitReveal as="p" immediate>
        From first sketch to shipped software.
      </SplitReveal>,
    );
    expect(container.querySelector("p")!.hasAttribute("aria-label")).toBe(false);
  });

  it("on /solutions the first row of tile images loads eagerly", () => {
    const { container } = render(<Solutions showHeading={false} />);
    const imgs = [...container.querySelectorAll("img")];
    imgs.slice(0, 3).forEach((img) => expect(img.getAttribute("loading")).not.toBe("lazy"));
  });

  it("no transition-all anywhere", () => {
    const offenders = srcFiles.filter((f) => readFileSync(f, "utf8").includes("transition-all"));
    expect(offenders).toEqual([]);
  });
});
