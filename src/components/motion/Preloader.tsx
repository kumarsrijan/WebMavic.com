"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { markPreloaderSeen } from "@/lib/preloader";

/**
 * Shown only when the inline head script added `html.preload` (first visit this session, motion allowed).
 * Without JS the class is never set, so content is never covered.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("preload") || !root.current) return;
    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        html.classList.remove("preload");
        html.dispatchEvent(new Event("preloader:done"));
        markPreloaderSeen(safeSession());
      },
    });
    tl.to(counter, {
      v: 100,
      duration: 0.85,
      ease: "power2.inOut",
      onUpdate: () => {
        if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
      },
    }).to(root.current, { yPercent: -100, duration: 0.35, ease: "expo.inOut" });
    return () => {
      tl.kill();
      html.classList.remove("preload");
    };
  }, []);

  return (
    <div ref={root} aria-hidden className="preloader theme-dark fixed inset-0 z-[95] hidden flex-col justify-between p-[var(--gutter)]">
      <span className="label text-white/60">WEBMAVIC / SYSTEM V2.0</span>
      <div className="flex items-end justify-between">
        <span className="label text-white/60">Initializing</span>
        <span ref={count} className="font-mono text-[clamp(64px,14vw,200px)] leading-none tracking-[-0.04em]">
          000
        </span>
      </div>
    </div>
  );
}

function safeSession(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}
