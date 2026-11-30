"use client";
import { useRef } from "react";
import { gsap, inViewNow, useIdleGSAP } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

/** Renders the final number on the server; counts up from 0 when scrolled into view. */
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reduced } = useMotionPrefs();

  useIdleGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced || inViewNow(el)) return;
      const counter = { v: 0 };
      gsap.to(counter, {
        v: value,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(counter.v));
        },
      });
    },
    { scope: ref, dependencies: [reduced, value, suffix] },
  );

  return (
    <span className={className}>
      <span ref={ref}>{value}</span>
      {suffix && <span className="text-accent-strong">{suffix}</span>}
    </span>
  );
}
