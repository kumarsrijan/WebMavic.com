"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Scroll zoom for the hero (desktop + motion only): pins the hero, fades [data-zoom-fade] away,
 * then zooms the [data-zoom-wordmark] toward its green dot ([data-dot]) until the dot fills the screen,
 * and finally fades the wordmark layer out to hand over to the next section. Renders nothing visible.
 */
export function ZoomThrough() {
  const marker = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const section = marker.current?.closest("section");
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const mark = section.querySelector<HTMLElement>("[data-zoom-wordmark]");
      const dot = section.querySelector<HTMLElement>("[data-zoom-wordmark] [data-dot]");
      if (!mark || !dot) return;

      // Measured at scale 1: where the wordmark centre and the dot sit relative to the viewport centre.
      const measure = () => {
        const m = mark.getBoundingClientRect();
        const d = dot.getBoundingClientRect();
        return {
          ox: d.left - m.left + d.width / 2,
          oy: d.top - m.top + d.height / 2,
          // step 1: bring the whole wordmark to the centre
          cx: innerWidth / 2 - (m.left + m.width / 2),
          cy: innerHeight / 2 - (m.top + m.height / 2),
          // step 3: bring the dot to the centre, then zoom around it
          dx: innerWidth / 2 - (d.left + d.width / 2),
          dy: innerHeight / 2 - (d.top + d.height / 2),
        };
      };
      let o = measure();
      gsap.set(mark, { transformOrigin: `${o.ox}px ${o.oy}px` });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=240%",
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onRefresh: () => {
            gsap.set(mark, { x: 0, y: 0, scale: 1 });
            o = measure();
            gsap.set(mark, { transformOrigin: `${o.ox}px ${o.oy}px` });
          },
        },
      });
      // 1. Message fades away; WEBMAVIC glides to the centre and owns the hero.
      tl.to(section.querySelectorAll("[data-zoom-fade]"), { autoAlpha: 0, y: -80, duration: 0.22, ease: "power2.in" }, 0)
        .to(mark, { x: () => o.cx, y: () => o.cy, duration: 0.3, ease: "power2.inOut" }, 0.05)
        // 2. Hold: the full wordmark sits centred for a beat (0.35 → 0.55).
        // 3. Dive into the green dot until it fills the screen, then hand over.
        .to(mark, { x: () => o.dx, y: () => o.dy, duration: 0.3, ease: "power2.inOut" }, 0.55)
        .to(mark, { scale: 60, duration: 0.5, ease: "power3.in" }, 0.6)
        .to(mark, { autoAlpha: 0, duration: 0.1, ease: "none" }, 1.1);
    });
    return () => mm.revert();
  });

  return <span ref={marker} hidden />;
}
