"use client";
import { useRef } from "react";
import { gsap, inViewNow, useIdleGSAP } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

type Props = {
  as?: "ul" | "ol" | "div";
  className?: string;
  /** Vertical travel in px. */
  y?: number;
  children: React.ReactNode;
};

/** Direct children rise and fade in one after another when the group scrolls into view. Visible without JS. */
export function StaggerIn({ as: Tag = "div", className, y = 40, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { reduced } = useMotionPrefs();

  useIdleGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced || inViewNow(el)) return;
      gsap.from(el.children, {
        y,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    },
    { scope: ref, dependencies: [reduced, y] },
  );

  return (
    // @ts-expect-error -- ref type differs per tag; all are HTMLElements
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
