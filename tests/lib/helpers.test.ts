import { describe, expect, it } from "vitest";
import { formatIST } from "@/lib/ist";
import { askAiLinks } from "@/lib/ask-ai";
import { composeEnquiryMessage, toTemplateParams, validateEnquiry, type Enquiry } from "@/lib/enquiry";
import { markPreloaderSeen, shouldShowPreloader } from "@/lib/preloader";
import { organizationJsonLd, productJsonLd } from "@/lib/jsonld";

const valid: Enquiry = {
  name: "Asha",
  email: "asha@example.com",
  details: "We need a new website for our clinic.",
  source: "contact",
};

function memoryStorage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
}
const throwing = {
  getItem: () => { throw new Error("blocked"); },
  setItem: () => { throw new Error("blocked"); },
};

describe("formatIST", () => {
  it("formats UTC midnight as 05:30 IST", () => {
    expect(formatIST(new Date("2026-12-01T00:00:00Z"))).toBe("05:30 IST");
  });
  it("uses 24-hour time", () => {
    expect(formatIST(new Date("2026-12-01T10:00:00Z"))).toBe("15:30 IST");
  });
});

describe("askAiLinks", () => {
  it("builds ChatGPT, Claude and Perplexity links with the encoded prompt", () => {
    const links = askAiLinks("What does WebMavic do?");
    expect(links.map((l) => l.name)).toEqual(["ChatGPT", "Claude", "Perplexity"]);
    expect(links[1].href).toBe("https://claude.ai/new?q=What%20does%20WebMavic%20do%3F");
    expect(links[0].href.startsWith("https://chatgpt.com/?q=")).toBe(true);
    expect(links[2].href.startsWith("https://www.perplexity.ai/search?q=")).toBe(true);
  });
});

describe("validateEnquiry", () => {
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });
  it("requires a name", () => {
    expect(validateEnquiry({ ...valid, name: "  " }).name).toBeTruthy();
  });
  it("rejects an invalid email", () => {
    expect(validateEnquiry({ ...valid, email: "a@" }).email).toBeTruthy();
  });
  it("rejects details shorter than 10 characters", () => {
    expect(validateEnquiry({ ...valid, details: "hi" }).details).toBeTruthy();
  });
  it("rejects details longer than 5000 characters", () => {
    expect(validateEnquiry({ ...valid, details: "x".repeat(5001) }).details).toBeTruthy();
  });
});

describe("composeEnquiryMessage", () => {
  it("includes the service line when given", () => {
    expect(composeEnquiryMessage({ ...valid, service: "Websites & commerce" })).toContain("Interested in: Websites & commerce");
  });
  it("omits the service line when absent", () => {
    expect(composeEnquiryMessage(valid)).not.toContain("Interested in:");
  });
  it("keeps the project details", () => {
    expect(composeEnquiryMessage(valid)).toContain(valid.details);
  });
});

describe("toTemplateParams", () => {
  it("maps to the old EmailJS template variable names", () => {
    const p = toTemplateParams({ ...valid, phone: "+91 99999 00000" }, "tok");
    expect(p).toMatchObject({
      name: "Asha",
      email: "asha@example.com",
      phone: "+91 99999 00000",
      whatsapp: "+91 99999 00000",
      services: "contact",
      captcha_token: "tok",
    });
    expect(p.message).toContain(valid.details);
  });
});

describe("preloader decision", () => {
  it("shows on a first visit", () => {
    expect(shouldShowPreloader(memoryStorage(), false)).toBe(true);
  });
  it("skips after it has been seen", () => {
    const s = memoryStorage();
    markPreloaderSeen(s);
    expect(shouldShowPreloader(s, false)).toBe(false);
  });
  it("skips with reduced motion", () => {
    expect(shouldShowPreloader(memoryStorage(), true)).toBe(false);
  });
  it("skips without throwing when storage is blocked or missing", () => {
    expect(shouldShowPreloader(throwing, false)).toBe(false);
    expect(shouldShowPreloader(null, false)).toBe(false);
    expect(() => markPreloaderSeen(throwing)).not.toThrow();
    expect(() => markPreloaderSeen(null)).not.toThrow();
  });
});

describe("JSON-LD", () => {
  it("describes the organization", () => {
    expect(organizationJsonLd()["@type"]).toBe("Organization");
  });
  it("describes a product", () => {
    expect(productJsonLd("cdc").name).toBe("CDC Platform");
    expect(productJsonLd("edmavic")["@type"]).toBe("Product");
  });
});
