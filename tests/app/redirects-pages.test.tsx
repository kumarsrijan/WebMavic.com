import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import nextConfig from "../../next.config.mjs";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

import ServicesPage from "@/app/services/page";
import AboutPage from "@/app/about/page";
import ContactPage from "@/app/contact/page";
import { faqs } from "@/content/site";

const EXPECTED = [
  ["/web-design", "/services#websites"],
  ["/web-development", "/services#websites"],
  ["/app-development", "/services#products"],
  ["/graphic-design", "/services#brand"],
  ["/copywriting", "/services"],
  ["/seo", "/services"],
  ["/team", "/about#team"],
  ["/faq", "/contact#faq"],
];

describe("legacy redirects", () => {
  it("permanently redirects every old route", async () => {
    const redirects = await nextConfig.redirects!();
    for (const [source, destination] of EXPECTED) {
      expect(redirects).toContainEqual({ source, destination, permanent: true });
    }
  });
});

describe("pages", () => {
  it("services has one h1 and every capability anchor", () => {
    const { container } = render(<ServicesPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const id of ["brand", "products", "websites", "experience", "ai"]) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
  });

  it("about has one h1 and the team anchor", () => {
    const { container } = render(<AboutPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.querySelector("#team")).not.toBeNull();
  });

  it("contact has one h1, a form and every FAQ under #faq", () => {
    const { container } = render(<ContactPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.querySelector("form")).not.toBeNull();
    const faq = container.querySelector("#faq")!;
    for (const f of faqs) expect(faq.textContent).toContain(f.q);
  });
});
