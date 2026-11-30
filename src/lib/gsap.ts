"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export { gsap, ScrollTrigger, SplitText, useGSAP };

/**
 * Like useGSAP, but defers the setup until the element is about to scroll into view,
 * so below-the-fold animations cost nothing at load. Reverted on unmount via the gsap context.
 * Pass idle: false to run immediately (hero).
 */
export function useIdleGSAP(setup: () => void, opts: { scope: React.RefObject<Element>; dependencies?: unknown[]; idle?: boolean }) {
  const { scope, dependencies = [], idle = true } = opts;
  const { contextSafe } = useGSAP({ scope, dependencies, revertOnUpdate: true });
  useEffect(() => {
    const run = contextSafe(setup);
    const el = scope.current;
    if (!idle) {
      run();
      return;
    }
    // No IntersectionObserver (very old browsers, test DOMs): skip the reveal and leave content visible.
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        run();
      },
      { rootMargin: "0px 0px 35% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}

/** True when the element is already on screen (so a deferred reveal would only flicker). */
export function inViewNow(el: Element): boolean {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight * 0.95 && r.bottom > 0;
}
