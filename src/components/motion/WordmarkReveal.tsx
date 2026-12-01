"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hero } from "@/content/site";

/**
 * Self-playing intro over the hero (desktop + motion only; hidden otherwise, so no-JS/phones see the hero).
 * A black screen with an outlined white WEBMAVIC zooms into the centre of the M (the outline turning green),
 * the words "Engineered for speed. / scale. / …" take over the screen one by one, then the hero rises in on
 * "growth.". It plays by itself after the splash; any scroll, key or touch skips straight to the hero.
 */
const GREEN = "#06D889"; // --accent; attr tweens need a literal colour
// Same shape on both ends so GSAP can interpolate the glow.
const GLOW_OFF = "drop-shadow(0px 0px 0px rgba(6,216,137,0)) drop-shadow(0px 0px 0px rgba(6,216,137,0))";
const GLOW_ON = "drop-shadow(0px 0px 4px rgba(6,216,137,0.9)) drop-shadow(0px 0px 14px rgba(6,216,137,0.6))";
const SKIP_EVENTS = ["wheel", "touchstart", "keydown"] as const;

export function WordmarkReveal() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const section = el.closest("section");
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        // Landing mid-page (reload/back): no intro.
        if (window.scrollY > window.innerHeight * 0.5) return;
        el.style.display = "block";
        const text = el.querySelector<SVGTextElement>("[data-word]")!;
        const dot = el.querySelector<SVGCircleElement>("[data-dot]")!;
        const group = el.querySelector("[data-zoom]");
        const words = gsap.utils.toArray<HTMLElement>("[data-flash]", el);
        const lead = el.querySelector("[data-flash-lead]");
        const content = section.querySelectorAll("[data-reveal]");

        // Place the dot after the C; aim the zoom at the centre of the M.
        const box = text.getBBox();
        const r = box.height * 0.09;
        dot.setAttribute("cx", String(box.x + box.width + r * 1.6));
        dot.setAttribute("cy", String(box.y + box.height * 0.86 - r));
        dot.setAttribute("r", String(r));
        const m = text.getExtentOfChar(3);
        gsap.set(group, { svgOrigin: `${m.x + m.width / 2} ${m.y + m.height * 0.55}` });

        gsap.set(content, { autoAlpha: 0, y: 60 });
        gsap.set(words, { yPercent: 110 });
        gsap.set(lead, { autoAlpha: 0 });
        gsap.set(text, { filter: GLOW_OFF });

        const tl = gsap.timeline({ paused: true, onComplete: () => (el.style.display = "none") });
        // 1 · WEBMAVIC settles in, then zooms into the M; the outline turns green, glows, lets go and fades.
        // Capped at 14x with the glow dropped early: a blur on giant SVG text stutters.
        tl.from(group, { scale: 0.92, opacity: 0, duration: 1, ease: "expo.out" })
          .addLabel("zoom", "+=0.35")
          .to(dot, { attr: { fill: GREEN }, autoAlpha: 0, duration: 0.25, ease: "none" }, "zoom")
          .to(group, { scale: 14, duration: 1.2, ease: "power3.in" }, "zoom")
          .to(text, { attr: { stroke: GREEN }, filter: GLOW_ON, duration: 0.4, ease: "power1.out" }, "zoom")
          .to(text, { filter: GLOW_OFF, duration: 0.3, ease: "power1.in" }, "zoom+=0.45")
          .to(text, { opacity: 0, duration: 0.45, ease: "power1.in" }, "zoom+=0.7");

        // 2 · Words take over as the letters go: each rises in from below its line and leaves upward.
        tl.to(lead, { autoAlpha: 1, duration: 0.3, ease: "none" }, "zoom+=0.9");
        const zoom = tl.labels.zoom;
        words.forEach((w, i) => {
          const at = zoom + 0.95 + i * 0.55;
          tl.to(w, { yPercent: 0, duration: 0.3, ease: "power3.out" }, at);
          if (i < words.length - 1) tl.to(w, { yPercent: -110, duration: 0.28, ease: "power3.in" }, at + 0.3);
        });

        // 3 · The last word lifts away with the overlay and the hero rises in on "growth.".
        tl.addLabel("out", "+=0.35")
          .to(words.at(-1)!, { yPercent: -110, duration: 0.3, ease: "power3.in" }, "out")
          .to(lead, { autoAlpha: 0, duration: 0.25, ease: "none" }, "out")
          .to(el, { autoAlpha: 0, duration: 0.45, ease: "power1.inOut" }, "out+=0.2")
          .to(content, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, "out+=0.25");

        // Any attempt to move on skips to the hero.
        const skip = () => tl.progress(1);
        SKIP_EVENTS.forEach((e) => window.addEventListener(e, skip, { once: true, passive: true }));

        // Wait for the splash screen if it is running.
        const html = document.documentElement;
        const start = () => tl.play();
        if (html.classList.contains("preload")) html.addEventListener("preloader:done", start, { once: true });
        else start();

        return () => {
          SKIP_EVENTS.forEach((e) => window.removeEventListener(e, skip));
          html.removeEventListener("preloader:done", start);
          tl.kill();
          el.style.display = "";
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0 z-20 hidden bg-black">
      <svg className="absolute inset-0 h-full w-full">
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
      {/* The words the intro flashes through; the hero headline itself ends on the last one. */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span data-flash-lead className="label mb-4 text-white/60">
          {hero.titleLead}
        </span>
        <span className="grid overflow-hidden pb-[0.08em]">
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
    </div>
  );
}
