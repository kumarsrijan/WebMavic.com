"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import { nav, site } from "@/content/site";
import { Clock } from "@/components/ui/Clock";

const LINKS = [{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }];

export function MenuOverlay({ id, onNavigate }: { id: string; onNavigate: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduced } = useMotionPrefs();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(ref.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.6, ease: "power4.inOut" });
      gsap.from("[data-menu-link]", { yPercent: 110, duration: 0.8, ease: "power4.out", stagger: 0.06, delay: 0.2 });
      gsap.from("[data-menu-meta]", { opacity: 0, duration: 0.6, delay: 0.5 });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div
      ref={ref}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="theme-dark fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto pb-8 pt-28"
    >
      <nav aria-label="Menu" className="container-x">
        <ul className="flex flex-col">
          {LINKS.map((item, i) => (
            <li key={item.href} className="overflow-hidden border-b border-line">
              <Link
                href={item.href}
                onClick={onNavigate}
                data-menu-link
                className="flex items-baseline gap-4 py-2 text-[clamp(44px,9vw,128px)] font-medium leading-[1] tracking-[-0.04em] transition-colors hover:text-accent"
              >
                <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div data-menu-meta className="container-x mt-12 grid gap-4 text-sm sm:grid-cols-3">
        <div className="label text-muted">
          <Clock /> · {site.coords}
        </div>
        <a href={`mailto:${site.email}`} className="label hover:text-accent">
          {site.email}
        </a>
        <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`} className="label hover:text-accent">
          WhatsApp {site.whatsappDisplay}
        </a>
      </div>
    </div>
  );
}
