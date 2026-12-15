"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hero } from "@/content/site";

/**
 * Scroll-driven intro over the hero (desktop + motion only; hidden otherwise, so no-JS/phones see the hero).
 * The hero pins while you scroll: the WEBMAVIC outline draws itself, zooms into the centre of the M (turning
 * green), one word under "Engineered for" scrambles through speed. / scale. / … / growth., "growth." flies
 * into the headline, then "Engineered for" and the rest follow. Scrolling back plays it in reverse.
 */
const GREEN = "#06D889"; // --accent; attr tweens need a literal colour
// Same shape on both ends so GSAP can interpolate the glow.
const GLOW_OFF = "drop-shadow(0px 0px 0px rgba(6,216,137,0)) drop-shadow(0px 0px 0px rgba(6,216,137,0))";
const GLOW_ON = "drop-shadow(0px 0px 4px rgba(6,216,137,0.9)) drop-shadow(0px 0px 14px rgba(6,216,137,0.6))";
const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*/<>";

export function WordmarkReveal() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const section = el.closest("section");
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        el.style.display = "block";
        const text = el.querySelector<SVGTextElement>("[data-word]")!;
        const dot = el.querySelector<SVGCircleElement>("[data-dot]")!;
        const group = el.querySelector("[data-zoom]");
        const word = el.querySelector<HTMLElement>("[data-scramble]")!;
        const lead = el.querySelector("[data-flash-lead]");
        const content = section.querySelectorAll("[data-reveal]");
        const ghost = el.querySelector("[data-ghost]");
        const hint = el.querySelector("[data-hint]");

        // Place the dot after the C; aim the zoom at the centre of the M.
        const box = text.getBBox();
        const r = box.height * 0.09;
        dot.setAttribute("cx", String(box.x + box.width + r * 1.6));
        dot.setAttribute("cy", String(box.y + box.height * 0.86 - r));
        dot.setAttribute("r", String(r));
        const m = text.getExtentOfChar(3);
        gsap.set(group, { svgOrigin: `${m.x + m.width / 2} ${m.y + m.height * 0.55}` });

        gsap.set(content, { autoAlpha: 0, y: 60 });
        gsap.set([lead, word], { autoAlpha: 0 });
        // Dash longer than any glyph outline so each letter draws from nothing (scaled with the font size).
        const dash = box.height * 5.5;
        gsap.set(text, { strokeDasharray: dash, strokeDashoffset: dash });
        gsap.set(dot, { autoAlpha: 0, scale: 0, transformOrigin: "center" });
        gsap.set(text, { filter: GLOW_OFF });

        const tl = gsap.timeline({
          // The scrub trails the scroll, so tell the header to re-check what's behind it as we animate.
          onUpdate: () => window.dispatchEvent(new Event("scroll")),
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=400%",
            pin: true,
            anticipatePin: 1,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        // 1 · The outline draws itself over its faint ghost and the dot pops in.
        tl.to(hint, { autoAlpha: 0, duration: 0.3, ease: "none" })
          .to(text, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }, 0)
          .to(dot, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(3)" }, "-=0.25")
          // 2 · Zoom into the centre of the M; the outline turns green, glows, lets go and fades.
          // Capped at 14x with the glow dropped early: a blur on giant SVG text stutters.
          .addLabel("zoom", "+=0.35")
          .to(dot, { attr: { fill: GREEN }, autoAlpha: 0, duration: 0.25, ease: "none" }, "zoom")
          .to(group, { scale: 14, duration: 1.2, ease: "power3.in" }, "zoom")
          .to(text, { attr: { stroke: GREEN }, filter: GLOW_ON, duration: 0.4, ease: "power1.out" }, "zoom")
          .to(text, { filter: GLOW_OFF, duration: 0.3, ease: "power1.in" }, "zoom+=0.45")
          .to([text, ghost], { opacity: 0, duration: 0.45, ease: "power1.in" }, "zoom+=0.7")
          .set(word, { autoAlpha: 1 }, "zoom+=1")
          .to(lead, { autoAlpha: 1, duration: 0.3, ease: "none" }, "zoom+=0.9");

        // 3 · One word scrambles through every rolling word, resolving letter by letter.
        hero.rollingWords.forEach((w, i) => {
          const s = { p: 0 };
          tl.to(
            s,
            {
              p: 1,
              duration: i === hero.rollingWords.length - 1 ? 0.8 : 0.45,
              ease: "none",
              onUpdate: () => {
                const keep = Math.floor(s.p * w.length);
                const noise = Array.from(w.slice(keep), () => SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)]);
                word.textContent = w.slice(0, keep) + noise.join("");
              },
            },
            i === 0 ? "zoom+=1" : ">0.2",
          );
        });

        // 4 · "growth." flies from the centre into its place in the headline, alone; then "Engineered for"
        // comes in beside it, then the rest of the hero. The hero is the same black, so the overlay can stay
        // until the word lands, then the two swap.
        const target = section.querySelector<HTMLElement>("[data-growth]");
        const titleLead = section.querySelector("[data-title-lead]");
        const after = section.querySelectorAll("[data-after]");
        const shift = () => {
          const t = target!.getBoundingClientRect();
          const w = word.getBoundingClientRect();
          return { x: t.left + t.width / 2 - (w.left + w.width / 2), y: t.top + t.height / 2 - (w.top + w.height / 2) };
        };
        tl.addLabel("out", "+=0.45")
          .to(lead, { autoAlpha: 0, duration: 0.25, ease: "none" }, "out")
          // The hero is laid out in place but empty, so the flight can aim at the real headline.
          .set(content, { autoAlpha: 1, y: 0 }, "out")
          .set([titleLead, ...after, target], { autoAlpha: 0 }, "out");
        if (target)
          tl.to(
            word,
            {
              x: () => shift().x,
              y: () => shift().y,
              // Same typeface on both, so the font-size ratio is the exact scale (box heights differ by leading).
              scale: () => parseFloat(getComputedStyle(target).fontSize) / parseFloat(getComputedStyle(word).fontSize),
              duration: 0.9,
              ease: "power3.inOut",
            },
            "out",
          )
            .set(target, { autoAlpha: 1 })
            .set(word, { autoAlpha: 0 });
        tl.set(el, { autoAlpha: 0 })
          .fromTo(titleLead, { autoAlpha: 0, x: -60 }, { autoAlpha: 1, x: 0, duration: 0.7, ease: "power3.out" }, "+=0.1")
          .fromTo(after, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, "-=0.35");

        return () => {
          el.style.display = "";
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0 z-20 hidden bg-black">
      <svg className="absolute inset-0 h-full w-full">
        <g data-zoom>
          <text
            data-ghost
            x="50%"
            y="52%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="none"
            stroke="rgb(255 255 255 / 0.14)"
            strokeWidth={1.5}
            style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "16.5vw", letterSpacing: "-0.05em" }}
          >
            WEBMAVIC
          </text>
          <text
            data-word
            x="50%"
            y="52%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="none"
            stroke="#fff"
            strokeWidth={2.5}
            style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "16.5vw", letterSpacing: "-0.05em" }}
          >
            WEBMAVIC
          </text>
          <circle data-dot fill="#fff" />
        </g>
      </svg>
      {/* The word the intro scrambles through; the hero headline itself ends on the last one. */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span data-flash-lead className="label mb-4 text-white/60">
          {hero.titleLead}
        </span>
        <span data-scramble className="text-[clamp(56px,11vw,200px)] font-medium leading-none tracking-[-0.045em]" />
      </div>
      <div data-hint className="absolute inset-x-0 bottom-8 flex justify-center">
        <span className="label text-white/50">Scroll</span>
      </div>
    </div>
  );
}
