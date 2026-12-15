import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Plain function, not vi.fn: vi.fn's result tracking leaves an unhandled copy of a rejected promise.
const calls: unknown[][] = [];
let impl: () => Promise<unknown> = () => Promise.resolve();
vi.mock("@emailjs/browser", () => ({
  default: {
    send: (...a: unknown[]) => {
      calls.push(a);
      return impl();
    },
  },
}));
vi.mock("react-turnstile", () => ({
  default: ({ onVerify }: { onVerify: (t: string) => void }) => {
    onVerify("test-token");
    return <div data-testid="turnstile" />;
  },
}));

import { EnquiryForm } from "@/components/forms/EnquiryForm";

const ENV = {
  NEXT_PUBLIC_SERVICE_ID: "svc",
  NEXT_PUBLIC_TEMPLATE_ID1: "tpl",
  NEXT_PUBLIC_PUBLIC_KEY: "pk",
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: "site",
};

async function fillValid() {
  await userEvent.type(screen.getByLabelText(/^name/i), "Asha");
  await userEvent.type(screen.getByLabelText(/^email/i), "asha@example.com");
  await userEvent.type(screen.getByLabelText(/project details/i), "We need a new website for our clinic.");
}

beforeEach(() => {
  calls.length = 0;
  impl = () => Promise.resolve();
});
afterEach(() => vi.unstubAllEnvs());

describe("EnquiryForm without email keys", () => {
  it("hands the enquiry to WhatsApp and never claims it was emailed", async () => {
    for (const k of Object.keys(ENV)) vi.stubEnv(k, "");
    const open = vi.fn();
    vi.stubGlobal("open", open);
    render(<EnquiryForm source="contact" />);
    await fillValid();
    await userEvent.click(screen.getByRole("button", { name: /send/i }));
    expect(open).toHaveBeenCalledOnce();
    expect(open.mock.calls[0][0]).toContain("https://wa.me/917492929268?text=");
    expect(decodeURIComponent(open.mock.calls[0][0])).toContain("We need a new website for our clinic.");
    expect(screen.getByRole("status")).toHaveTextContent(/WhatsApp/);
    expect(screen.queryByText(/thanks/i)).toBeNull();
    expect(calls).toHaveLength(0);
    vi.unstubAllGlobals();
  });
});

describe("EnquiryForm with email keys", () => {
  beforeEach(() => {
    for (const [k, v] of Object.entries(ENV)) vi.stubEnv(k, v);
  });

  it("links an invalid email to its error message", async () => {
    render(<EnquiryForm source="contact" />);
    await userEvent.type(screen.getByLabelText(/^email/i), "a@");
    await userEvent.click(screen.getByRole("button", { name: /send/i }));
    const email = screen.getByLabelText(/^email/i);
    expect(email).toHaveAttribute("aria-invalid", "true");
    const errId = email.getAttribute("aria-describedby")!;
    expect(document.getElementById(errId)).toHaveTextContent(/valid email/i);
    expect(calls).toHaveLength(0);
  });

  it("sends once and shows success even when clicked twice quickly", async () => {
    let resolve!: () => void;
    const pending = new Promise<void>((r) => (resolve = r));
    impl = () => pending;
    render(<EnquiryForm source="contact" />);
    await fillValid();
    const btn = screen.getByRole("button", { name: /send/i });
    await userEvent.click(btn);
    await userEvent.click(btn);
    resolve();
    expect(await screen.findByText(/thanks/i)).toBeInTheDocument();
    expect(calls).toHaveLength(1);
    expect(calls[0][0]).toBe("svc");
    expect(calls[0][2]).toMatchObject({ name: "Asha", captcha_token: "test-token", services: "contact" });
  });

  it("shows an error and keeps the values when sending fails", async () => {
    impl = () => Promise.reject(new Error("network"));
    render(<EnquiryForm source="contact" />);
    await fillValid();
    await userEvent.click(screen.getByRole("button", { name: /send/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn.t send/i);
    expect(screen.getByLabelText(/^name/i)).toHaveValue("Asha");
  });
});

describe("EnquiryForm service dropdown", () => {
  it("is a themed listbox, offers services and no budget or rupee options", async () => {
    render(<EnquiryForm source="contact" />);
    expect(screen.queryByText(/budget|₹/i)).toBeNull();
    await userEvent.click(screen.getByRole("combobox"));
    const options = screen.getAllByRole("option");
    expect(options.length).toBeGreaterThan(3);
    await userEvent.click(options[2]);
    expect(screen.getByRole("combobox")).toHaveTextContent(options[2].textContent!.replace("✓", ""));
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});
