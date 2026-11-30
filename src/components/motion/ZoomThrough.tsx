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

      const letters = gsap.utils.toArray<HTMLElement>("[data-letter]", mark);
      const shine = mark.querySelectorAll("[data-shine] > span");
      const heavy = mark.querySelectorAll("[data-spot], [data-zoom-lights]");

      const tl = gsap.timeline({
        defaults: { ease: "sine.inOut" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=300%",
          pin: true,
          anticipatePin: 1,
          scrub: 1.2, // trail the scroll a little so every step glides
          invalidateOnRefresh: true,
          onRefresh: () => {
            gsap.set(mark, { x: 0, y: 0, scale: 1 });
            o = measure();
            gsap.set(mark, { transformOrigin: `${o.ox}px ${o.oy}px` });
          },
        },
      });

      // 1 · The message fades away; WEBMAVIC glides to the centre.
      tl.to(section.querySelectorAll("[data-zoom-fade]"), { autoAlpha: 0, y: -60, duration: 0.18 }, 0)
        .to(mark, { x: () => o.cx, y: () => o.cy, duration: 0.26, ease: "power2.inOut" }, 0.04)

        // 2 · Centred: a reflection sweeps across the glass, then the letters ripple.
        .fromTo(shine, { backgroundPosition: "130% 0" }, { backgroundPosition: "-30% 0", duration: 0.1, stagger: 0.013, ease: "none" }, 0.32)
        .to(letters, { yPercent: -9, duration: 0.07, stagger: 0.014 }, 0.4)
        .to(letters, { yPercent: 0, duration: 0.07, stagger: 0.014 }, 0.47)

        // Lighten the load before the big zoom: drop the spotlight mask and the blurred lights.
        .to(heavy, { autoAlpha: 0, duration: 0.06, ease: "none" }, 0.56)

        // 3 · Toward the green dot: letters scatter away and fade while the camera dives in.
        .to(mark, { x: () => o.dx, y: () => o.dy, duration: 0.24, ease: "power2.inOut" }, 0.6)
        .to(
          letters,
          {
            xPercent: (i) => -(letters.length - i) * 22,
            yPercent: (i) => (i % 2 ? -1 : 1) * (14 + i * 3),
            rotate: (i) => (i % 2 ? -1 : 1) * (4 + i),
            autoAlpha: 0,
            duration: 0.26,
            stagger: { each: 0.012, from: "end" },
            ease: "power2.in",
          },
          0.62,
        )
        .to(mark, { scale: 60, duration: 0.42, ease: "expo.in" }, 0.64)

        // 4 · Green fills the screen, then hands over to the next section.
        .to(mark, { autoAlpha: 0, duration: 0.08, ease: "none" }, 1.1);
    });
    return () => mm.revert();
  });

  return <span ref={marker} hidden />;
}
