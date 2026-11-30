"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const WORD = "WEBMAVIC";

/**
 * Outlined WEBMAVIC wordmark. On load (desktop) it draws in left→right; afterwards the cursor
 * acts as a spotlight that fills the letters in brand green. Touch / reduced motion: static outline.
 */
export function WordmarkSpotlight() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el.querySelector("[data-outline]"),
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", delay: 0.2 },
        );
        gsap.fromTo(el.querySelector("[data-dot]"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(3)", delay: 1.4 });
        // Smoothly trail the cursor; CSS vars need a px unit for the mask gradient.
        const setX = gsap.quickSetter(el, "--mx", "px");
        const setY = gsap.quickSetter(el, "--my", "px");
        const pos = { x: -999, y: -999 };
        const target = { x: -999, y: -999 };
        const tick = () => {
          pos.x += (target.x - pos.x) * 0.18;
          pos.y += (target.y - pos.y) * 0.18;
          setX(pos.x);
          setY(pos.y);
        };
        gsap.ticker.add(tick);
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          if (pos.x < -900) {
            pos.x = e.clientX - r.left;
            pos.y = e.clientY - r.top;
          }
          target.x = e.clientX - r.left;
          target.y = e.clientY - r.top;
        };
        const section = el.closest("section") ?? window;
        section.addEventListener("pointermove", move as EventListener);
        return () => {
          section.removeEventListener("pointermove", move as EventListener);
          gsap.ticker.remove(tick);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const type = "whitespace-nowrap text-center text-[15.8vw] font-semibold leading-[0.78] tracking-[-0.05em]";
  return (
    <div ref={root} aria-hidden="true" className="relative select-none [--mx:-999px] [--my:-999px]">
      <p data-outline className={`${type} text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.35)]`}>
        {WORD}
        <span data-dot className="inline-block text-accent [-webkit-text-stroke:0]">
          .
        </span>
      </p>
      {/* Spotlight layer: same word, solid green, visible only inside a soft circle around the cursor */}
      <p
        className={`${type} pointer-events-none absolute inset-0 text-accent [mask-image:radial-gradient(circle_190px_at_var(--mx)_var(--my),#000_0%,#000_35%,transparent_72%)]`}
      >
        {WORD}
        <span className="invisible">.</span>
      </p>
    </div>
  );
}
