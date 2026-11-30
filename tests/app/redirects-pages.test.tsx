import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import nextConfig from "../../next.config.mjs";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

import ServicesPage from "@/app/services/page";
import AboutPage from "@/app/about/page";
import ContactPage from "@/app/contact/page";
import { faqs } from "@/content/site";

const EXPECTED = [
  ["/web-design", "/services#web-design"],
  ["/web-development", "/services#web-development"],
  ["/app-development", "/services#app-development"],
  ["/graphic-design", "/services#graphic-design"],
  ["/copywriting", "/services#copywriting"],
  ["/seo", "/services#seo"],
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
  it("services has one h1 and all six capability anchors", () => {
    const { container } = render(<ServicesPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const id of ["web-design", "web-development", "app-development", "graphic-design", "copywriting", "seo"]) {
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
