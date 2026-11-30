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

      // Zoom origin = the dot's centre inside the wordmark; then slide the dot to the viewport centre.
      const origin = () => {
        const m = mark.getBoundingClientRect();
        const d = dot.getBoundingClientRect();
        return { ox: d.left - m.left + d.width / 2, oy: d.top - m.top + d.height / 2, dx: innerWidth / 2 - (d.left + d.width / 2), dy: innerHeight / 2 - (d.top + d.height / 2) };
      };
      let o = origin();
      gsap.set(mark, { transformOrigin: `${o.ox}px ${o.oy}px` });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=180%",
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onRefresh: () => {
            o = origin();
            gsap.set(mark, { transformOrigin: `${o.ox}px ${o.oy}px` });
          },
        },
      });
      tl.to(section.querySelectorAll("[data-zoom-fade]"), { autoAlpha: 0, y: -80, duration: 0.25, ease: "power2.in" }, 0)
        .to(mark, { x: () => o.dx, y: () => o.dy, duration: 0.45, ease: "power2.inOut" }, 0.1)
        .to(mark, { scale: 60, duration: 0.9, ease: "power3.in" }, 0.15)
        .to(mark, { autoAlpha: 0, duration: 0.12, ease: "none" }, 1.0);
    });
    return () => mm.revert();
  });

  return <span ref={marker} hidden />;
}
