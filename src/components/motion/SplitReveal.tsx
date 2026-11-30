"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

type Props = {
  as?: "h1" | "h2" | "h3" | "p";
  by?: "lines" | "words" | "chars";
  /** Letters nudge on hover (desktop only). */
  hoverLetters?: boolean;
  /** Animate on mount instead of on scroll (hero). */
  immediate?: boolean;
  delay?: number;
  className?: string;
  id?: string;
  children: string;
};

/** Text rises from a masked line. Visible as plain text until JS runs. */
export function SplitReveal({ as: Tag = "h2", by = "lines", hoverLetters, immediate, delay = 0, className, id, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { reduced, coarse } = useMotionPrefs();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;
      const type = hoverLetters && !coarse ? "lines,words,chars" : by === "lines" ? "lines" : `lines,${by}`;
      const split = SplitText.create(el, { type, mask: "lines", aria: "auto" });
      // Masks clip at the line box; with tight leading that cuts descenders, so give them room.
      (split.masks as HTMLElement[]).forEach((m) => {
        m.style.paddingBottom = "0.14em";
        m.style.marginBottom = "-0.14em";
      });
      const targets = by === "chars" ? split.chars : by === "words" ? split.words : split.lines;
      gsap.from(targets, {
        yPercent: 110,
        duration: 1,
        ease: "power4.out",
        stagger: by === "chars" ? 0.02 : 0.08,
        // Immediate reveals wait for the first-visit preloader to finish.
        delay: immediate && document.documentElement.classList.contains("preload") ? delay + 1.25 : delay,
        scrollTrigger: immediate ? undefined : { trigger: el, start: "top 85%", once: true },
      });

      if (!hoverLetters || coarse) return () => split.revert();
      const enter = (e: Event) =>
        gsap.to(e.currentTarget as Element, { yPercent: -12, skewX: -6, duration: 0.3, ease: "power2.out" });
      const leave = (e: Event) =>
        gsap.to(e.currentTarget as Element, { yPercent: 0, skewX: 0, duration: 0.5, ease: "power2.out" });
      split.chars.forEach((c) => {
        c.addEventListener("pointerenter", enter);
        c.addEventListener("pointerleave", leave);
      });
      return () => {
        split.chars.forEach((c) => {
          c.removeEventListener("pointerenter", enter);
          c.removeEventListener("pointerleave", leave);
        });
        split.revert();
      };
    },
    { dependencies: [reduced, coarse], scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
