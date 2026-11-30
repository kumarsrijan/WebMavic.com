"use client";
import { useRef } from "react";
import { phases } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { Media } from "@/components/ui/Media";
import { SystemLabel } from "@/components/ui/SystemLabel";

/**
 * Process. Plain vertical list by default (mobile, reduced motion, no JS).
 * On desktop with motion it pins and crossfades phases while a progress line fills.
 */
export function Phases() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const section = root.current!;
        const items = gsap.utils.toArray<HTMLElement>("[data-phase]", section);
        section.classList.add("is-pinned");
        gsap.set(items.slice(1), { autoAlpha: 0, y: 40 });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: "top top", end: `+=${items.length * 80}%`, pin: true, scrub: 0.6 },
        });
        tl.fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: items.length }, 0);
        items.forEach((item, i) => {
          if (i === 0) return;
          tl.to(items[i - 1], { autoAlpha: 0, y: -40, duration: 0.3 }, i - 0.15).to(
            item,
            { autoAlpha: 1, y: 0, duration: 0.3 },
            i - 0.05,
          );
        });
        tl.to({}, { duration: 0.6 }); // hold the last phase before unpinning
        return () => section.classList.remove("is-pinned");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="phases-title" className="phases theme-dark">
      <div className="phases-inner container-x flex min-h-[100svh] flex-col pb-[max(32px,5svh)] pt-[max(96px,11svh)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SystemLabel className="mb-6 block text-white/50">Process / 04 phases</SystemLabel>
            <h2 id="phases-title" className="display-sm">
              How we work.
            </h2>
          </div>
          <SystemLabel className="text-white/50">Discover → Design → Engineer → Launch</SystemLabel>
        </div>

        <div data-progress-track className="relative mt-6 h-px w-full bg-white/15">
          <div data-progress className="absolute inset-0 origin-left bg-accent" />
        </div>

        <ol className="phases-stack mt-8 flex flex-1 flex-col gap-20">
          {phases.map((p) => (
            <li key={p.n} data-phase className="grid-12 items-center gap-y-8">
              <div className="col-span-12 md:col-span-5">
                <span className="label text-white/60">{p.n} / 04</span>
                <h3 className="mt-4 text-[clamp(44px,min(6vw,11svh),104px)] font-medium leading-[0.9] tracking-[-0.04em]">{p.title}</h3>
                <p className="mt-6 max-w-[38ch] text-[clamp(16px,1.3vw,20px)] leading-relaxed text-white/70">{p.text}</p>
              </div>
              <div className="relative col-span-12 aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] md:col-span-6 md:col-start-7 md:aspect-auto md:h-[min(46svh,560px)]">
                <Media src={p.image} alt={`${p.title} phase`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
