"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Landing overlay for the hero (desktop + motion only; hidden otherwise, so no-JS/phones see the hero).
 * An off-white screen with WEBMAVIC cut out of it: the letters are windows onto the hero behind.
 * Scrolling (pinned) zooms into the "I" until the windows swallow the screen and reveal the hero.
 */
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

        // Place the dot after the C and aim the zoom at the middle of the I's stem.
        const layout = () => {
          const box = text.getBBox();
          const r = box.height * 0.09;
          dot.setAttribute("cx", String(box.x + box.width + r * 1.6));
          dot.setAttribute("cy", String(box.y + box.height * 0.86 - r));
          dot.setAttribute("r", String(r));
          const i = text.getExtentOfChar(6);
          gsap.set(groups, { svgOrigin: `${i.x + i.width / 2} ${i.y + i.height * 0.55}` });
        };
        layout();

        gsap.set(content, { autoAlpha: 0, y: 60 });
        gsap.from(groups, { scale: 0.92, opacity: 0, duration: 1.2, ease: "expo.out", delay: 0.2 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=180%",
            pin: true,
            anticipatePin: 1,
            scrub: 1.2,
            invalidateOnRefresh: true,
            onRefresh: layout,
          },
        });
        tl.to(el.querySelector("[data-hint]"), { autoAlpha: 0, duration: 0.1, ease: "none" }, 0)
          .to(dot, { autoAlpha: 0, duration: 0.15, ease: "none" }, 0.05)
          .to(groups, { scale: 80, duration: 0.85, ease: "expo.in" }, 0.05)
          .to(el, { autoAlpha: 0, duration: 0.1, ease: "none" }, 0.85)
          .to(content, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.06, ease: "power2.out" }, 0.72);

        return () => {
          el.style.display = "";
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" data-tone="light" className="absolute inset-0 z-20 hidden">
      <svg className="absolute inset-0 h-full w-full">
        <defs>
          <mask id="wm-cutout" maskUnits="userSpaceOnUse">
            <rect width="100%" height="100%" fill="white" />
            <g data-zoom>
              <text
                data-word
                x="50%"
                y="52%"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="black"
                style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "16.5vw", letterSpacing: "-0.05em" }}
              >
                WEBMAVIC
              </text>
            </g>
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="var(--bg)" mask="url(#wm-cutout)" />
        <g data-zoom>
          <circle data-dot fill="var(--accent)" />
        </g>
      </svg>
      <div data-hint className="absolute inset-x-0 bottom-8 flex justify-center">
        <span className="label text-ink/60">Scroll to enter</span>
      </div>
    </div>
  );
}
