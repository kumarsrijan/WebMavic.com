"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

type Mode = "default" | "hover" | "view" | "play";
const LABEL: Record<Mode, string> = { default: "", hover: "", view: "View", play: "Play reel" };

/** Dot cursor that grows over links/media. Hidden on touch devices. */
export function Cursor() {
  const { coarse } = useMotionPrefs();
  const dot = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (coarse || !dot.current) return;
    const xTo = gsap.quickTo(dot.current, "x", { duration: 0.25, ease: "power3.out" });
    const yTo = gsap.quickTo(dot.current, "y", { duration: 0.25, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      setVisible(true);
      const t = e.target as Element | null;
      const custom = t?.closest?.("[data-cursor]")?.getAttribute("data-cursor");
      if (custom === "view" || custom === "play") setMode(custom);
      else setMode(t?.closest?.("a, button, [role=button], input, select, textarea, label") ? "hover" : "default");
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.classList.add("has-cursor");
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [coarse]);

  if (coarse) return null;

  const size = mode === "default" ? 10 : mode === "hover" ? 44 : 96;
  return (
    <div
      ref={dot}
      data-cursor-dot
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
    >
      <div
        className="label flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-center text-[10px] text-black transition-[width,height,opacity] duration-300 ease-out"
        style={{ width: size, height: size, opacity: visible ? 1 : 0 }}
      >
        {LABEL[mode]}
      </div>
    </div>
  );
}
