"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hero } from "@/content/site";

/**
 * Landing overlay for the hero (desktop + motion only; hidden otherwise, so no-JS/phones see the hero).
 * A black screen with an outlined white WEBMAVIC and a white dot. Scrolling (pinned) zooms into the centre
 * of the word; the outline turns green and glows, then fades. On the empty black screen that follows, the
 * rolling words flash one by one ("Engineered for speed. / scale. / …"), then the hero rises in on "growth.".
 */
const GREEN = "#06D889"; // --accent; attr tweens need a literal colour
// Same shape on both ends so GSAP can interpolate the glow.
const GLOW_OFF = "drop-shadow(0px 0px 0px rgba(6,216,137,0)) drop-shadow(0px 0px 0px rgba(6,216,137,0))";
const GLOW_ON = "drop-shadow(0px 0px 4px rgba(6,216,137,0.9)) drop-shadow(0px 0px 14px rgba(6,216,137,0.6))";

export function WordmarkReveal() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const section = el.closest("section");
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        el.style.display = "block";
        const text = el.querySelector<SVGTextElement>("[data-word]")!;
        const dot = el.querySelector<SVGCircleElement>("[data-dot]")!;
        const groups = el.querySelectorAll("[data-zoom]");
        const content = section.querySelectorAll("[data-reveal]");
        const bloom = el.querySelector<HTMLElement>("[data-bloom]");

        // Place the dot after the C and aim the zoom at the centre of the M.
        const layout = () => {
          const box = text.getBBox();
          const r = box.height * 0.09;
          dot.setAttribute("cx", String(box.x + box.width + r * 1.6));
          dot.setAttribute("cy", String(box.y + box.height * 0.86 - r));
          dot.setAttribute("r", String(r));
          const m = text.getExtentOfChar(3);
          // Aim at the centre of the M (the svg has no viewBox, so these are also CSS px on screen).
          const cx = m.x + m.width / 2;
          const cy = m.y + m.height * 0.55;
          gsap.set(groups, { svgOrigin: `${cx} ${cy}` });
          bloom?.style.setProperty("--bloom-at", `${cx}px ${cy}px`);
        };
        layout();

        const words = gsap.utils.toArray<HTMLElement>("[data-flash]", el);
        const lead = el.querySelector("[data-flash-lead]");
        gsap.set(content, { autoAlpha: 0, y: 60 });
        gsap.set(words, { autoAlpha: 0, yPercent: 60 });
        gsap.set(lead, { autoAlpha: 0 });
        gsap.set(text, { filter: GLOW_OFF });
        gsap.from(groups, { scale: 0.92, opacity: 0, duration: 1.2, ease: "expo.out", delay: 0.2 });

        const tl = gsap.timeline({
          // The scrub trails the scroll, so tell the header to re-check what's behind it as we animate.
          onUpdate: () => window.dispatchEvent(new Event("scroll")),
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=320%",
            pin: true,
            anticipatePin: 1,
            scrub: 1.2,
            invalidateOnRefresh: true,
            onRefresh: layout,
          },
        });
        // 1 · Centre zoom through the word. Capped at 14x and the glow is dropped before the letters get
        // huge: a blur on giant SVG text is what made the end of the zoom stutter.
        tl.to(el.querySelector("[data-hint]"), { autoAlpha: 0, duration: 0.05, ease: "none" }, 0)
          .to(dot, { attr: { fill: GREEN }, autoAlpha: 0, duration: 0.06, ease: "none" }, 0.02)
          .to(groups, { scale: 14, duration: 0.32, ease: "power3.in" }, 0.02)
          // The outline turns green and glows, the glow lets go, then the letters fade.
          .to(text, { attr: { stroke: GREEN }, filter: GLOW_ON, duration: 0.1, ease: "power1.out" }, 0.02)
          .to(text, { filter: GLOW_OFF, duration: 0.08, ease: "power1.in" }, 0.14)
          .to(text, { opacity: 0, duration: 0.12, ease: "power1.in" }, 0.2)
          // A soft green light blooms from the centre to cover the end of the zoom, then dies into black.
          .fromTo(bloom, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1.4, duration: 0.12, ease: "power2.out" }, 0.2)
          .to(bloom, { autoAlpha: 0, scale: 1.8, duration: 0.1, ease: "power1.in" }, 0.32);

        // 2 · On the empty black screen, flash each word in turn under "Engineered for".
        const from = 0.38;
        const step = 0.44 / Math.max(words.length, 1);
        tl.to(lead, { autoAlpha: 1, duration: 0.04, ease: "none" }, from);
        words.forEach((w, i) => {
          const at = from + i * step;
          tl.to(w, { autoAlpha: 1, yPercent: 0, duration: step * 0.4, ease: "power3.out" }, at).to(
            w,
            { autoAlpha: 0, yPercent: -60, duration: step * 0.4, ease: "power3.in" },
            at + step * 0.6,
          );
        });

        // 3 · The overlay clears and the hero rises in, landing on "growth.".
        tl.to(el, { autoAlpha: 0, duration: 0.05, ease: "none" }, from + words.length * step)
          .to(content, { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.03, ease: "power2.out" }, from + words.length * step);

        return () => {
          el.style.display = "";
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0 z-20 hidden">
      <svg className="absolute inset-0 h-full w-full">
        <rect width="100%" height="100%" fill="#000" />
        <g data-zoom>
          <text
            data-word
            x="50%"
            y="52%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="none"
            stroke="#fff"
            strokeWidth={2.5}
            style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "16.5vw", letterSpacing: "-0.05em" }}
          >
            WEBMAVIC
          </text>
          <circle data-dot fill="#fff" />
        </g>
      </svg>
      <div
        data-bloom
        className="pointer-events-none absolute inset-0 opacity-0 will-change-transform"
        style={{ background: "radial-gradient(circle at var(--bloom-at, 50% 52%), rgb(6 216 137 / 0.38), rgb(6 216 137 / 0.08) 35%, transparent 65%)" }}
      />
      {/* The words the zoom flashes through; the hero headline itself ends on the last one. */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span data-flash-lead className="label mb-4 text-white/60">
          {hero.titleLead}
        </span>
        <span className="grid">
          {hero.rollingWords.slice(0, -1).map((w) => (
            <span
              key={w}
              data-flash
              className="[grid-area:1/1] text-center text-[clamp(64px,13vw,240px)] font-medium leading-none tracking-[-0.045em]"
            >
              {w}
            </span>
          ))}
        </span>
      </div>
      <div data-hint className="absolute inset-x-0 bottom-8 flex justify-center">
        <span className="label text-white/50">Scroll to enter</span>
      </div>
    </div>
  );
}
