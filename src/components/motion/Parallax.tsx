"use client";
import { useRef } from "react";
import { gsap, useIdleGSAP } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

/** Moves its child by ±amount of its height while scrolling past. Off on touch and reduced motion. */
export function Parallax({ children, amount = 0.12, className }: { children: React.ReactNode; amount?: number; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const { reduced, coarse } = useMotionPrefs();

  useIdleGSAP(
    () => {
      if (!outer.current || !inner.current || reduced || coarse) return;
      gsap.fromTo(
        inner.current,
        { yPercent: -amount * 100, scale: 1 + amount * 2 },
        {
          yPercent: amount * 100,
          scale: 1 + amount * 2,
          ease: "none",
          scrollTrigger: { trigger: outer.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: outer, dependencies: [reduced, coarse, amount] },
  );

  return (
    <div ref={outer} className={`overflow-hidden ${className ?? ""}`}>
      <div ref={inner} className="relative h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
