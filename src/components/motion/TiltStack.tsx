"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  as?: "ol" | "ul";
  className?: string;
  /** Rotation (deg) each card starts at as it enters, cycled by index. */
  from?: number[];
  /** Rotation (deg) each card settles at, cycled by index. */
  settle?: number[];
  children: React.ReactNode;
};

/**
 * Cards rise and straighten (or settle at a slight angle) as they scroll into place.
 * Desktop with motion only; elsewhere the list renders static.
 */
export function TiltStack({ as: Tag = "ol", className, from = [3, -3], settle = [0], children }: Props) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(ref.current!.children).forEach((card, i) => {
          gsap.fromTo(
            card,
            { rotate: from[i % from.length], y: 120 },
            {
              rotate: settle[i % settle.length],
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "top 25%", scrub: 0.6 },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
