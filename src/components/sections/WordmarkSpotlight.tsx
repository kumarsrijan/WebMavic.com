"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const WORD = "WEBMAVIC";

/** Every layer renders the word the same way (one inline-block span per letter + dot slot) so they align exactly. */
function Letters({ letterClass = "", dataLetter = false }: { letterClass?: string; dataLetter?: boolean }) {
  return (
    <>
      {WORD.split("").map((ch, i) => (
        <span key={i} {...(dataLetter ? { "data-letter": "" } : {})} className={`inline-block ${letterClass}`}>
          {ch}
        </span>
      ))}
    </>
  );
}

/**
 * Glass WEBMAVIC wordmark: translucent gradient fill, bright edge, soft glow and drifting colour
 * blobs behind it. On load (desktop) it draws in left→right; the cursor acts as a spotlight that
 * fills the letters in brand green. Touch / reduced motion: static glass.
 */
export function WordmarkSpotlight() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(el.querySelectorAll("[data-draw]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", delay: 0.2 });
        gsap.fromTo(el.querySelector("[data-dot]"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(3)", delay: 1.4 });
        // Spotlight trails the cursor; CSS vars need a px unit for the mask gradient.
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
          // The wordmark may be scaled by the zoom; map the pointer into its unscaled box.
          const sx = r.width / el.offsetWidth || 1;
          const sy = r.height / el.offsetHeight || 1;
          const x = (e.clientX - r.left) / sx;
          const y = (e.clientY - r.top) / sy;
          if (pos.x < -900) Object.assign(pos, { x, y });
          Object.assign(target, { x, y });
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

  const type = "whitespace-nowrap text-center text-[15.8vw] font-semibold leading-[0.82] tracking-[-0.05em]";
  return (
    <div ref={root} data-zoom-wordmark aria-hidden="true" className="relative select-none will-change-transform [--mx:-999px] [--my:-999px]">
      {/* Soft neutral light behind the glass, so the letters seem to refract it */}
      <div data-zoom-lights className="pointer-events-none absolute inset-0">
        <div className="glass-blob absolute left-[18%] top-[10%] size-[22vw] rounded-full bg-white/10 blur-[80px]" />
        <div className="glass-blob glass-blob--slow absolute left-[55%] top-[30%] size-[18vw] rounded-full bg-white/20 blur-[80px]" />
      </div>

      {/* Glass letters: each letter carries its own gloss so it stays aligned while letters move. */}
      <p data-draw className={`${type} relative`}>
        <Letters dataLetter letterClass="glass-text will-change-transform" />
        {/* A real circle (not a "." glyph) so the zoom can aim at its exact centre. */}
        <span data-dot className="ml-[0.03em] inline-block size-[0.15em] rounded-full bg-accent align-baseline" />
      </p>

      {/* Light sweep across the glass, played while the wordmark holds in the centre */}
      <p data-shine className={`${type} pointer-events-none absolute inset-0`}>
        <Letters letterClass="shine-text" />
        <span className="ml-[0.03em] inline-block size-[0.15em]" />
      </p>

      {/* Spotlight: the same word in solid green, visible only in a soft circle around the cursor */}
      <p
        data-spot
        className={`${type} pointer-events-none absolute inset-0 text-accent [mask-image:radial-gradient(circle_190px_at_var(--mx)_var(--my),#000_0%,#000_35%,transparent_72%)]`}
      >
        <Letters />
        <span className="ml-[0.03em] inline-block size-[0.15em]" />
      </p>
    </div>
  );
}
