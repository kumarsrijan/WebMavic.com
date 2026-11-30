"use client";
import { useRef } from "react";
import { gsap, inViewNow, useIdleGSAP } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

/** Wipes its child in from the bottom when it scrolls into view. */
export function ClipReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduced } = useMotionPrefs();

  useIdleGSAP(
    () => {
      if (!ref.current || reduced || inViewNow(ref.current)) return;
      gsap.from(ref.current, {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 1.2,
        ease: "power4.inOut",
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
