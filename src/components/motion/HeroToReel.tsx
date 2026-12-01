"use client";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Zoom transition from hero to reel (desktop, motion allowed): the hero content recedes and fades
 * while the reel zooms up from an inset card to full width.
 * Renders nothing; finds [data-hero-fade] and [data-reel-grow] on the page.
 */
export function HeroToReel() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const hero = document.querySelector<HTMLElement>("[data-hero-fade]");
        const reel = document.querySelector<HTMLElement>("[data-reel-grow]");
        if (!reel) return;
        // Runs from when the reel peeks in until it reaches the top, i.e. after the hero's pin has finished.
        const scroll = {
          trigger: reel,
          start: "top bottom",
          end: "top 10%",
          scrub: true,
        };

        // The hero recedes: shrinks into the distance and fades.
        if (hero)
          gsap.to(hero, {
            // Moving down while the page moves up keeps it roughly in place, so it reads as zooming away.
            scale: 0.7,
            yPercent: 45,
            autoAlpha: 0,
            ease: "none",
            transformOrigin: "50% 40%",
            scrollTrigger: scroll,
          });

        // The reel zooms up from a small rounded card to full bleed, its picture settling from a close crop.
        const inset = Math.max(window.innerWidth * 0.12, 24);
        gsap.fromTo(
          reel,
          {
            scale: 0.8,
            clipPath: `inset(0px ${inset}px 0px ${inset}px round 24px)`,
          },
          {
            scale: 1,
            clipPath: "inset(0px 0px 0px 0px round 0px)",
            ease: "power2.out",
            transformOrigin: "50% 0%",
            scrollTrigger: scroll,
          },
        );
        const picture = reel.querySelector<HTMLElement>("[data-cursor]");
        if (picture)
          gsap.fromTo(
            picture,
            { scale: 1.3 },
            { scale: 1, ease: "power2.out", scrollTrigger: scroll },
          );
      },
    );
    return () => mm.revert();
  });
  return null;
}
