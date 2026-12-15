"use client";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import { ScrollTrigger } from "@/lib/gsap";

// First page load gets the preloader instead of the wipe.
let firstMount = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const { reduced } = useMotionPrefs();
  const lenis = useLenis();
  const animate = !firstMount && !reduced;

  useEffect(() => {
    firstMount = false;
    lenis?.scrollTo(0, { immediate: true });
    // Layout settles after fonts/images; recompute trigger positions.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => window.clearTimeout(id);
  }, [lenis]);

  return (
    <>
      {animate && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] bg-dark"
          style={{ originY: 0 }}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
      {children}
    </>
  );
}
