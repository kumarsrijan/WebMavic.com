"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

/** Renders the final number on the server; counts up from 0 when scrolled into view. */
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reduced } = useMotionPrefs();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;
      const counter = { v: 0 };
      gsap.to(counter, {
        v: value,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = `${Math.round(counter.v)}${suffix}`;
        },
      });
    },
    { dependencies: [reduced, value, suffix], scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
