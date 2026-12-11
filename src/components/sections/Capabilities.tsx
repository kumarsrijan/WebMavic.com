"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { capabilities } from "@/content/site";
import type { Capability, CapabilityGroup } from "@/content/types";
import { gsap } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Media } from "@/components/ui/Media";

const GROUPS: CapabilityGroup[] = ["BUILD", "BRAND", "GROW"];

/** Numbered service rows. Hover (desktop) or tap expands a row; a preview image follows the cursor. */
export function Capabilities({ variant = "home" }: { variant?: "home" | "full" }) {
  const full = variant === "full";
  const [open, setOpen] = useState<Set<string>>(() => new Set(full ? capabilities.map((c) => c.id) : []));
  const [hovered, setHovered] = useState<Capability | null>(null);
  const { coarse, reduced } = useMotionPrefs();
  const preview = useRef<HTMLDivElement>(null);
  const followCursor = !full && !coarse && !reduced;

  useEffect(() => {
    if (!followCursor || !preview.current) return;
    const xTo = gsap.quickTo(preview.current, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(preview.current, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 120);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [followCursor]);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section aria-labelledby="capabilities-title" className="container-x py-[clamp(96px,12vw,180px)]">
      {!full && <SectionHeading eyebrow="Capabilities / 01–05" title="Solutions." id="capabilities-title" className="mb-16" />}
      {full && (
        <h2 id="capabilities-title" className="sr-only">
          Capabilities
        </h2>
      )}
      <div className="flex flex-col gap-14">
        {GROUPS.map((group) => (
          <div key={group}>
            <SystemLabel className="mb-3 block">{group}</SystemLabel>
            <ul className="border-t border-line">
              {capabilities
                .filter((c) => c.group === group)
                .map((c) => {
                  const isOpen = open.has(c.id) || hovered?.id === c.id;
                  return (
                    <li
                      key={c.id}
                      id={c.id}
                      className="scroll-mt-28 border-b border-line"
                      onPointerEnter={() => followCursor && setHovered(c)}
                      onPointerLeave={() => followCursor && setHovered(null)}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${c.id}-panel`}
                        onClick={() => toggle(c.id)}
                        className="group flex min-h-11 w-full items-baseline gap-6 py-6 text-left"
                      >
                        <span className="label w-10 shrink-0 text-muted">{c.n}</span>
                        <span className="flex-1 text-[clamp(32px,5vw,80px)] font-medium leading-[0.95] tracking-[-0.04em] transition-transform duration-[250ms] ease-snappy group-hover:translate-x-3">
                          {c.title}
                        </span>
                        <span aria-hidden className={`text-2xl text-accent-strong transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                          +
                        </span>
                      </button>
                      <div
                        id={`${c.id}-panel`}
                        className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      >
                        <div className="overflow-hidden">
                          <div className="grid-12 gap-y-4 pb-8 pl-16">
                            <div className="col-span-12 md:col-span-7">
                              <p className="max-w-[52ch] text-[clamp(16px,1.3vw,20px)] leading-relaxed text-ink/80">{c.text}</p>
                              <Link href={`/solutions/${c.slug}`} className="label mt-4 inline-flex min-h-11 items-center gap-1 font-medium text-accent-strong underline-offset-4 hover:underline">
                                Explore <span className="sr-only">{c.title}</span>
                                <span aria-hidden>→</span>
                              </Link>
                            </div>
                            <ul className="col-span-12 flex flex-wrap content-start items-start gap-2 self-start md:col-span-5 md:justify-end">
                              {c.includes.map((i) => (
                                <li key={i} className="label rounded-full border border-line px-3 py-1.5">
                                  {i}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </div>

      {followCursor && (
        <div
          ref={preview}
          aria-hidden
          className={`pointer-events-none fixed left-0 top-0 z-30 w-[280px] overflow-hidden rounded-[var(--radius-media)] shadow-2xl transition-[opacity,scale] duration-300 ${hovered ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
        >
          {hovered && (
            <div className="relative aspect-[16/10]">
              <Media src={hovered.image} alt="" fill sizes="280px" className="object-cover" />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
