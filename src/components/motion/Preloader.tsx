"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { markPreloaderSeen } from "@/lib/preloader";

const WORD = "WEBMAVIC";
const STATUS = ["Loading assets", "Compiling motion", "Ready"];

/**
 * Splash screen. Shown only when the inline head script added `html.preload`
 * (first desktop visit this session, or `?splash`). Without JS it never covers the page.
 * Sequence (~1.8s): wordmark letters rise → green dot pops → counter + progress line fill → screen splits open.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!html.classList.contains("preload") || !el) return;

    const q = gsap.utils.selector(el);
    const count = q("[data-count]")[0] as HTMLElement;
    const status = q("[data-status]")[0] as HTMLElement;
    const counter = { v: 0 };

    gsap.set(q("[data-letter]"), { yPercent: 110 });
    gsap.set(q("[data-dot]"), { scale: 0 });
    gsap.set(q("[data-line]"), { scaleX: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        html.classList.remove("preload");
        html.dispatchEvent(new Event("preloader:done"));
        markPreloaderSeen(safeSession());
      },
    });
    tl.to(q("[data-letter]"), { yPercent: 0, duration: 0.6, ease: "expo.out", stagger: 0.045 }, 0)
      .to(q("[data-dot]"), { scale: 1, duration: 0.45, ease: "back.out(3)" }, 0.5)
      .to(q("[data-line]"), { scaleX: 1, duration: 1.15, ease: "power2.inOut" }, 0.05)
      .to(
        counter,
        {
          v: 100,
          duration: 1.15,
          ease: "power2.inOut",
          onUpdate: () => {
            const v = Math.round(counter.v);
            count.textContent = String(v).padStart(3, "0");
            status.textContent = STATUS[v < 45 ? 0 : v < 95 ? 1 : 2];
          },
        },
        0.05,
      )
      .to(q("[data-content]"), { autoAlpha: 0, duration: 0.2, ease: "power1.out" }, 1.3)
      .to(q("[data-panel=top]"), { yPercent: -100, duration: 0.55, ease: "expo.inOut" }, 1.3)
      .to(q("[data-panel=bottom]"), { yPercent: 100, duration: 0.55, ease: "expo.inOut" }, 1.3);

    // Only stop the timeline: React may re-run this effect (Strict Mode), and the re-run
    // restarts the splash from the top while html.preload is still set.
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="preloader fixed inset-0 z-[95] hidden">
      <div data-panel="top" className="absolute inset-x-0 top-0 h-[calc(50%+1px)] bg-dark" />
      <div data-panel="bottom" className="absolute inset-x-0 bottom-0 h-[calc(50%+1px)] bg-dark" />

      <div data-content className="relative flex h-full flex-col justify-between p-[var(--gutter)] text-white">
        <div className="flex justify-between">
          <span className="label text-white/60">WEBMAVIC / SYSTEM V2.0</span>
          <span className="label text-white/60">RANCHI 23.34° N</span>
        </div>

        <p className="flex items-end justify-center text-[clamp(64px,13vw,220px)] font-semibold leading-[0.85] tracking-[-0.05em]">
          {WORD.split("").map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.04em]">
              <span data-letter className="inline-block">
                {ch}
              </span>
            </span>
          ))}
          <span data-dot className="mb-[0.08em] ml-[0.02em] inline-block size-[0.16em] rounded-full bg-accent" />
        </p>

        <div>
          <div className="mb-5 flex items-end justify-between">
            <div className="flex flex-col gap-1">
              <span className="label text-white/60">Initializing</span>
              <span data-status className="label text-accent">
                {STATUS[0]}
              </span>
            </div>
            <span data-count className="font-mono text-[clamp(48px,7vw,112px)] leading-none tracking-[-0.04em]">
              000
            </span>
          </div>
          <div className="h-px w-full bg-white/15">
            <div data-line className="h-full w-full origin-left bg-accent" />
          </div>
        </div>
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
