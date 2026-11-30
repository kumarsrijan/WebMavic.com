import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Capabilities } from "@/components/sections/Capabilities";
import { Team } from "@/components/sections/Team";
import { Testimonials } from "@/components/sections/Testimonials";
import { capabilities, team, testimonials } from "@/content/site";

describe("Capabilities", () => {
  it("renders one row per capability, anchored by id, grouped BUILD / BRAND / GROW", () => {
    const { container } = render(<Capabilities />);
    for (const c of capabilities) expect(container.querySelector(`#${c.id}`)).not.toBeNull();
    for (const g of ["BUILD", "BRAND", "GROW"]) expect(screen.getByText(g)).toBeInTheDocument();
  });

  it("toggles a row open and closed from the keyboard", async () => {
    render(<Capabilities />);
    const btn = screen.getByRole("button", { name: /brand strategy/i });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    btn.focus();
    await userEvent.keyboard("{Enter}");
    expect(btn).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Enter}");
    expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  it("starts fully expanded in the full variant", () => {
    render(<Capabilities variant="full" />);
    for (const b of screen.getAllByRole("button")) expect(b).toHaveAttribute("aria-expanded", "true");
  });
});

describe("Team", () => {
  it("shows all four members and no fun facts when none are set", () => {
    const { container } = render(<Team />);
    for (const m of team) expect(screen.getByText(m.name)).toBeInTheDocument();
    expect(container.querySelector("[data-funfact]")).toBeNull();
  });
});

describe("Testimonials", () => {
  it("shows every quote's author with a labelled reaction", () => {
    render(<Testimonials />);
    for (const t of testimonials) {
      expect(screen.getByText(t.author)).toBeInTheDocument();
      expect(screen.getAllByLabelText(t.reactions[0].label).length).toBeGreaterThan(0);
    }
    // role="img" belongs on an inner element, never on the <li> itself
    expect(document.querySelectorAll("li[role]")).toHaveLength(0);
  });
});
