"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hero } from "@/content/site";

/**
 * Self-playing intro over the hero (desktop + motion only; hidden otherwise, so no-JS/phones see the hero).
 * On black, the WEBMAVIC outline draws itself, zooms into the centre of the M (turning green), then one word
 * under "Engineered for" scrambles through speed. / scale. / … / growth. and the hero rises in.
 * It plays by itself after the splash; any scroll, key or touch skips straight to the hero.
 */
const GREEN = "#06D889"; // --accent; attr tweens need a literal colour
// Same shape on both ends so GSAP can interpolate the glow.
const GLOW_OFF = "drop-shadow(0px 0px 0px rgba(6,216,137,0)) drop-shadow(0px 0px 0px rgba(6,216,137,0))";
const GLOW_ON = "drop-shadow(0px 0px 4px rgba(6,216,137,0.9)) drop-shadow(0px 0px 14px rgba(6,216,137,0.6))";
const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*/<>";
const SKIP_EVENTS = ["wheel", "touchstart", "keydown"] as const;

export function WordmarkReveal() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const section = el.closest("section");
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        // Landing mid-page (reload/back): no intro.
        if (window.scrollY > window.innerHeight * 0.5) return;
        el.style.display = "block";
        const text = el.querySelector<SVGTextElement>("[data-word]")!;
        const dot = el.querySelector<SVGCircleElement>("[data-dot]")!;
        const group = el.querySelector("[data-zoom]");
        const word = el.querySelector<HTMLElement>("[data-scramble]")!;
        const lead = el.querySelector("[data-flash-lead]");
        const content = section.querySelectorAll("[data-reveal]");

        // Place the dot after the C; aim the zoom at the centre of the M.
        const box = text.getBBox();
        const r = box.height * 0.09;
        dot.setAttribute("cx", String(box.x + box.width + r * 1.6));
        dot.setAttribute("cy", String(box.y + box.height * 0.86 - r));
        dot.setAttribute("r", String(r));
        const m = text.getExtentOfChar(3);
        gsap.set(group, { svgOrigin: `${m.x + m.width / 2} ${m.y + m.height * 0.55}` });

        gsap.set(content, { autoAlpha: 0, y: 60 });
        gsap.set(lead, { autoAlpha: 0 });
        // Dash longer than any glyph outline so each letter draws from nothing (scaled with the font size).
        const dash = box.height * 5.5;
        gsap.set(text, { strokeDasharray: dash, strokeDashoffset: dash });
        gsap.set(dot, { autoAlpha: 0, scale: 0, transformOrigin: "center" });
        gsap.set(text, { filter: GLOW_OFF });

        const tl = gsap.timeline({ paused: true, onComplete: () => (el.style.display = "none") });
        // 1 · The outline draws itself and the dot pops in.
        tl.to(text, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" })
          .to(dot, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(3)" }, "-=0.25")
          // 2 · Zoom into the centre of the M; the outline turns green, glows, lets go and fades.
          // Capped at 14x with the glow dropped early: a blur on giant SVG text stutters.
          .addLabel("zoom", "+=0.35")
          .to(dot, { attr: { fill: GREEN }, autoAlpha: 0, duration: 0.25, ease: "none" }, "zoom")
          .to(group, { scale: 14, duration: 1.2, ease: "power3.in" }, "zoom")
          .to(text, { attr: { stroke: GREEN }, filter: GLOW_ON, duration: 0.4, ease: "power1.out" }, "zoom")
          .to(text, { filter: GLOW_OFF, duration: 0.3, ease: "power1.in" }, "zoom+=0.45")
          .to(text, { opacity: 0, duration: 0.45, ease: "power1.in" }, "zoom+=0.7")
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

        // 4 · "growth." flies from the centre into its place in the headline while the hero rises in;
        // the hero is the same black, so the overlay can stay until the word lands, then swap them.
        const target = section.querySelector<HTMLElement>("[data-growth]");
        // Where the headline word will be once its content has risen the last 60px.
        const shift = () => {
          const t = target!.getBoundingClientRect();
          const w = word.getBoundingClientRect();
          return { x: t.left + t.width / 2 - (w.left + w.width / 2), y: t.top - 60 + t.height / 2 - (w.top + w.height / 2) };
        };
        // Once resolved, "growth." takes the headline's typeface so the flight ends seamlessly.
        tl.set(word, { fontFamily: "var(--font-display)", fontWeight: 500, letterSpacing: "-0.045em" }, "+=0.15");
        tl.addLabel("out", "+=0.3").to(lead, { autoAlpha: 0, duration: 0.25, ease: "none" }, "out");
        if (target) {
          gsap.set(target, { autoAlpha: 0 });
          tl.to(
            word,
            {
              x: () => shift().x,
              y: () => shift().y,
              scale: () => target.getBoundingClientRect().height / word.getBoundingClientRect().height,
              duration: 0.9,
              ease: "power3.inOut",
            },
            "out",
          )
            .set(target, { autoAlpha: 1 })
            .set(word, { autoAlpha: 0 });
        }
        tl.to(content, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06, ease: "power3.inOut" }, "out").set(el, { autoAlpha: 0 });

        // Any attempt to move on skips to the hero.
        const skip = () => tl.progress(1);
        SKIP_EVENTS.forEach((e) => window.addEventListener(e, skip, { once: true, passive: true }));

        // Wait for the splash screen if it is running.
        const html = document.documentElement;
        const start = () => tl.play();
        if (html.classList.contains("preload")) html.addEventListener("preloader:done", start, { once: true });
        else start();

        return () => {
          SKIP_EVENTS.forEach((e) => window.removeEventListener(e, skip));
          html.removeEventListener("preloader:done", start);
          tl.kill();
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
        <span data-scramble className="font-mono text-[clamp(56px,11vw,200px)] leading-none tracking-[-0.04em]" />
      </div>
    </div>
  );
}
