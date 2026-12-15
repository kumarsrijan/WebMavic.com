import { describe, expect, it, vi } from "vitest";

// next/font only works inside a Next build.
vi.mock("next/font/local", () => ({ default: () => ({ variable: "font-local" }) }));
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import * as home from "@/app/page";
import * as work from "@/app/work/page";
import * as services from "@/app/services/page";
import * as about from "@/app/about/page";
import * as contact from "@/app/contact/page";
import * as edmavic from "@/app/products/edmavic/page";
import * as cdc from "@/app/products/cdc/page";
import { generateMetadata } from "@/app/work/[slug]/page";
import { metadata as rootMetadata } from "@/app/layout";

const BASE = "https://webmavic.com";

describe("sitemap", () => {
  const urls = sitemap().map((e) => e.url);

  it("lists every new page", () => {
    for (const path of ["", "/work", "/work/vistadrone", "/work/edmavic", "/work/cdc", "/products/edmavic", "/products/cdc", "/services", "/about", "/contact", "/solutions", "/solutions/working-with-ai"]) {
      expect(urls).toContain(`${BASE}${path}`);
    }
  });

  it("lists none of the old redirected routes", () => {
    for (const old of ["/seo", "/web-design", "/team", "/faq"]) expect(urls).not.toContain(`${BASE}${old}`);
  });
});

describe("robots", () => {
  it("allows crawling and points at the sitemap", () => {
    const r = robots();
    expect(r.sitemap).toBe(`${BASE}/sitemap.xml`);
  });
});

describe("metadata", () => {
  it("every static page has a title and description", () => {
    for (const mod of [home, work, services, about, contact, edmavic, cdc]) {
      expect(mod.metadata?.title, JSON.stringify(mod.metadata)).toBeTruthy();
      expect(mod.metadata?.description).toBeTruthy();
    }
  });

  it("case studies get their own title", () => {
    expect(generateMetadata({ params: { slug: "cdc" } }).title).toBe("CDC Platform");
  });

  it("root sets metadataBase and a title template", () => {
    expect(rootMetadata.metadataBase?.toString()).toBe(`${BASE}/`);
    expect(rootMetadata.title).toMatchObject({ template: "%s — WebMavic" });
  });
});
