"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { useLenis } from "@/components/motion/SmoothScroll";
import { Magnetic } from "@/components/motion/Magnetic";
import { MenuOverlay } from "./MenuOverlay";

const MENU_ID = "site-menu";
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const [open, setOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const lenis = useLenis();
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Smooth scroll pauses while the menu is open.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open, lenis]);

  // Close on route change.
  useEffect(() => setOpen(false), [pathname]);

  // Match the section behind the bar: dark sections get a dark bar with white text.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      if (typeof document.elementsFromPoint !== "function") return;
      const behind = document
        .elementsFromPoint(window.innerWidth / 2, 40)
        .find((el) => !headerRef.current?.contains(el));
      // An explicit light layer (e.g. the landing cut-out) wins over a dark section underneath.
      setOverDark(Boolean(behind?.closest(".theme-dark")) && !behind?.closest("[data-tone=light]"));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // Escape closes; Tab stays inside the header + menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !headerRef.current) return;
      const items = Array.from(headerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => !el.closest("[data-hide-when-open]"),
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <header ref={headerRef}>
      <div
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-200 ${open ? "border-transparent bg-transparent text-white" : overDark ? "border-white/10 bg-dark/80 text-white backdrop-blur-md" : "border-line bg-bg/95 text-ink backdrop-blur-md"}`}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Link href="/" className="text-[18px] font-semibold tracking-[0.02em]" aria-label="WebMavic home">
            WEBMAVIC
          </Link>
          <div className="flex items-center gap-2 md:gap-8">
            <nav aria-label="Main" data-hide-when-open className={`hidden md:block ${open ? "invisible" : ""}`}>
              <ul className="flex gap-7 text-[15px]">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="relative py-2 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div data-hide-when-open className={open ? "invisible" : ""}>
              <Magnetic>
                <Link
                  href="/contact"
                  className={`inline-flex min-h-11 items-center rounded-full border border-current px-5 text-[15px] font-medium transition-[color,background-color,scale] duration-200 ease-snappy active:scale-[0.97] ${overDark || open ? "hover:bg-white hover:text-ink" : "hover:border-ink hover:bg-ink hover:text-bg"}`}
                >
                  Let&apos;s talk
                </Link>
              </Magnetic>
            </div>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls={MENU_ID}
              onClick={() => (open ? close() : setOpen(true))}
              className="label inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-[12px] transition-transform duration-150 active:scale-[0.97]"
            >
              {open ? "Close menu" : "Menu"}
            </button>
          </div>
        </div>
      </div>
      {open && <MenuOverlay id={MENU_ID} onNavigate={() => setOpen(false)} />}
    </header>
  );
}
