"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { capabilities } from "@/content/site";
import type { Capability } from "@/content/types";
import { gsap } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import { Media } from "@/components/ui/Media";
import { StaggerIn } from "@/components/motion/StaggerIn";

/** B — full-width rows; hover wipes green in from the left and a preview follows the cursor. */
export function IndexList() {
  const [hovered, setHovered] = useState<Capability | null>(null);
  const { coarse, reduced } = useMotionPrefs();
  const preview = useRef<HTMLDivElement>(null);
  const follow = !coarse && !reduced;

  useEffect(() => {
    if (!follow || !preview.current) return;
    const xTo = gsap.quickTo(preview.current, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(preview.current, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX + 28);
      yTo(e.clientY - 130);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [follow]);

  return (
    <div className="container-x">
      <StaggerIn as="ul" className="border-t border-line" y={30}>
        {capabilities.map((c) => (
          <li key={c.slug} className="border-b border-line" onPointerEnter={() => follow && setHovered(c)} onPointerLeave={() => follow && setHovered(null)}>
            <Link href={`/solutions/${c.slug}`} className="group relative flex min-h-11 items-center gap-6 overflow-hidden py-7">
              <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              <span className="label relative w-10 shrink-0 text-muted transition-colors group-hover:text-ink">{c.n}</span>
              <span className="relative flex-1 text-[clamp(32px,5.6vw,92px)] font-medium leading-[0.95] tracking-[-0.045em] transition-transform duration-500 group-hover:translate-x-4">
                {c.title}.
              </span>
              <span className="relative hidden max-w-[26ch] text-right text-ink/70 transition-colors group-hover:text-ink lg:block">{c.tagline}</span>
              <span aria-hidden className="relative pr-2 text-3xl transition-transform duration-500 group-hover:-rotate-45">
                →
              </span>
            </Link>
          </li>
        ))}
      </StaggerIn>
      {follow && (
        <div
          ref={preview}
          aria-hidden
          className={`pointer-events-none fixed left-0 top-0 z-30 w-[300px] overflow-hidden rounded-[var(--radius-media)] shadow-2xl transition-[opacity,scale] duration-300 ${hovered ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
        >
          {hovered && (
            <div className="relative aspect-[4/3]">
              <Media src={hovered.image} alt="" fill sizes="300px" className="object-cover" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
