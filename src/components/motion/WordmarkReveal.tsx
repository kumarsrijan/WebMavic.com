"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Landing overlay for the hero (desktop + motion only; hidden otherwise, so no-JS/phones see the hero).
 * A black screen with an outlined white WEBMAVIC and a white dot. Scrolling (pinned) zooms into the centre
 * of the word; the outline turns green and lights up with a green glow, then fades, so you fly through onto the black hero; then the headline's last word rolls through [data-roll] words and lands on the final one.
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

        // Place the dot after the C and aim the zoom at the centre of the word (the M's right stem sits there).
        const layout = () => {
          const box = text.getBBox();
          const r = box.height * 0.09;
          dot.setAttribute("cx", String(box.x + box.width + r * 1.6));
          dot.setAttribute("cy", String(box.y + box.height * 0.86 - r));
          dot.setAttribute("r", String(r));
          const m = text.getExtentOfChar(3);
          gsap.set(groups, { svgOrigin: `${m.x + m.width * 0.86} ${m.y + m.height * 0.55}` });
        };
        layout();

        const words = gsap.utils.toArray<HTMLElement>("[data-roll]", section);
        gsap.set(content, { autoAlpha: 0, y: 60 });
        // Start the roll on the first word; the rest wait below the line.
        words.forEach((w, i) => gsap.set(w, { autoAlpha: i === 0 ? 1 : 0, yPercent: i === 0 ? 0 : 100 }));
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
        // 1 · Centre zoom through the word, revealing the hero.
        tl.to(el.querySelector("[data-hint]"), { autoAlpha: 0, duration: 0.06, ease: "none" }, 0)
          .to(dot, { attr: { fill: GREEN }, autoAlpha: 0, duration: 0.08, ease: "none" }, 0.03)
          .to(groups, { scale: 80, duration: 0.5, ease: "expo.in" }, 0.03)
          // The outline turns green and glows as it grows, then fades so the screen never floods.
          .to(text, { attr: { stroke: GREEN }, filter: GLOW_ON, duration: 0.18, ease: "power1.out" }, 0.03)
          .to(text, { opacity: 0, duration: 0.24, ease: "power1.in" }, 0.24)
          .to(el, { autoAlpha: 0, duration: 0.06, ease: "none" }, 0.5)
          .to(content, { autoAlpha: 1, y: 0, duration: 0.16, stagger: 0.04, ease: "power2.out" }, 0.44);

        // 2 · Word roll: each word slides up and out as the next rises in; ends on the last word.
        const step = 0.34 / Math.max(words.length - 1, 1);
        words.slice(1).forEach((w, i) => {
          const at = 0.64 + i * step;
          tl.to(words[i], { yPercent: -100, autoAlpha: 0, duration: step * 0.8, ease: "power3.inOut" }, at).to(
            w,
            { yPercent: 0, autoAlpha: 1, duration: step * 0.8, ease: "power3.inOut" },
            at,
          );
        });
        // The final word turns white as it locks in.
        tl.to(words[words.length - 1], { color: "#fff", duration: 0.04, ease: "none" }, 0.98);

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
      <div data-hint className="absolute inset-x-0 bottom-8 flex justify-center">
        <span className="label text-white/50">Scroll to enter</span>
      </div>
    </div>
  );
}
