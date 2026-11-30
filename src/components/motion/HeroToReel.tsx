"use client";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Scroll link between hero and reel (desktop, motion allowed):
 * the hero content shrinks and fades out while the reel card opens to full width.
 * Renders nothing; finds [data-hero-fade] and [data-reel-grow] on the page.
 */
export function HeroToReel() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector<HTMLElement>("[data-hero-fade]");
      const reel = document.querySelector<HTMLElement>("[data-reel-grow]");
      if (hero)
        gsap.to(hero, {
        scale: 0.86,
        yPercent: -10,
        opacity: 0,
        ease: "none",
        transformOrigin: "50% 100%",
          scrollTrigger: { trigger: hero.closest("section") ?? hero, start: "top top", end: "bottom top", scrub: true },
        });
      if (!reel) return;

      const inset = Math.max(window.innerWidth * 0.12, 24);
      gsap.fromTo(
        reel,
        { clipPath: `inset(0px ${inset}px 0px ${inset}px round 14px)` },
        {
          clipPath: "inset(0px 0px 0px 0px round 0px)",
          ease: "none",
          scrollTrigger: { trigger: reel, start: "top 95%", end: "top 12%", scrub: true },
        },
      );
    });
    return () => mm.revert();
  });
  return null;
}
