import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const lenis = { stop: vi.fn(), start: vi.fn() };
vi.mock("@/components/motion/SmoothScroll", () => ({ useLenis: () => lenis }));
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { nav } from "@/content/site";

beforeEach(() => {
  lenis.stop.mockClear();
  lenis.start.mockClear();
});

describe("Header menu", () => {
  it("opens the full-screen menu with every nav link", async () => {
    render(<Header />);
    const toggle = screen.getByRole("button", { name: /menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const dialog = screen.getByRole("dialog");
    for (const item of nav) {
      expect(dialog.querySelector(`a[href="${item.href}"]`)).not.toBeNull();
    }
  });

  it("closes on Escape and returns focus to the toggle", async () => {
    render(<Header />);
    const toggle = screen.getByRole("button", { name: /menu/i });
    await userEvent.click(toggle);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("stops smooth scroll while open and restarts it on close", async () => {
    render(<Header />);
    const toggle = screen.getByRole("button", { name: /menu/i });
    await userEvent.click(toggle);
    expect(lenis.stop).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{Escape}");
    expect(lenis.start).toHaveBeenCalled();
  });

  it("always shows a Let's talk link to contact", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: /let's talk/i })).toHaveAttribute("href", "/contact");
  });
});

describe("Footer", () => {
  it("shows the current year and contact email", () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()}`))).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /srijan@webmavic\.com/ }).length).toBeGreaterThan(0);
  });
});
