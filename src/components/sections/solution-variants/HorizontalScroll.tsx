"use client";
import Link from "next/link";
import { useRef } from "react";
import { capabilities } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { Media } from "@/components/ui/Media";

/**
 * D — the section pins and the cards travel sideways as you scroll down; each tilts as it crosses the centre.
 * Without motion / on touch it's a native horizontal scroller with snap.
 */
export function HorizontalScroll() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        root.current!.classList.add("is-pinned");
        const distance = () => el.scrollWidth - window.innerWidth;
        const move = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-hcard]", el).forEach((card) => {
          gsap.fromTo(
            card,
            { rotate: 3, y: 30 },
            { rotate: -3, y: -30, ease: "none", scrollTrigger: { trigger: card, containerAnimation: move, start: "left right", end: "right left", scrub: true } },
          );
        });
        return () => root.current?.classList.remove("is-pinned");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="hscroll overflow-hidden">
      <div className="flex min-h-[100svh] flex-col justify-center py-16">
        <div
          ref={track}
          className="flex snap-x snap-mandatory gap-[var(--gutter)] overflow-x-auto px-[var(--gutter)] pb-6 [.is-pinned_&]:w-max [.is-pinned_&]:overflow-visible"
        >
          {capabilities.map((c, i) => (
            <Link
              key={c.slug}
              href={`/solutions/${c.slug}`}
              data-hcard
              className={`group flex w-[min(82vw,520px)] shrink-0 snap-center flex-col justify-between rounded-[var(--radius-media)] p-7 ${i % 2 ? "theme-dark" : "bg-[#EFEBE3]"} ${i === capabilities.length - 1 ? "!bg-accent !text-ink" : ""}`}
              style={{ minHeight: "min(70svh, 620px)" }}
            >
              <div className="flex items-start justify-between">
                <span className="text-[clamp(48px,5vw,80px)] font-medium leading-none tracking-[-0.04em]">{c.n}</span>
                <span className="label">{c.group}</span>
              </div>
              <div className="relative my-6 aspect-[4/3] overflow-hidden rounded-[10px]">
                <Media src={c.image} alt="" fill sizes="520px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div>
                <h3 className="text-[clamp(30px,3vw,48px)] font-medium leading-[0.95] tracking-[-0.04em]">{c.title}.</h3>
                <p className="mt-3 flex items-center justify-between opacity-80">
                  {c.tagline}
                  <span aria-hidden className="text-2xl transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
