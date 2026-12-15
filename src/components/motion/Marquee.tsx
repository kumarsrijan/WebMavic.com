"use client";
import { useRef } from "react";

/** Infinite horizontal loop. Slows to a quarter speed on hover. CSS-driven; stops under reduced motion. */
export function Marquee({ children, speed = 40, className }: { children: React.ReactNode; speed?: number; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const setRate = (rate: number) => track.current?.getAnimations?.().forEach((a) => (a.playbackRate = rate));

  return (
    <div
      className={`group overflow-hidden ${className ?? ""}`}
      onPointerEnter={() => setRate(0.25)}
      onPointerLeave={() => setRate(1)}
    >
      <div ref={track} className="marquee-track flex w-max" style={{ ["--marquee-duration" as string]: `${speed}s` }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
