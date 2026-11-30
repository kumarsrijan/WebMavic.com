import type { Metadata } from "next";
import { partnerships } from "@/content/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Capabilities } from "@/components/sections/Capabilities";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Services",
  description: "Brand strategy and design, products and platforms, websites and commerce, customer experience and working with AI — by engineers.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services / 01–05" title="Services." lead="Brand, build and grow — five capabilities, one team." />
      <Capabilities variant="full" />
      <section aria-labelledby="partner-title" className="theme-dark py-[clamp(96px,12vw,180px)]">
        <div className="container-x">
          <SectionHeading eyebrow="How we partner" title="Long term." id="partner-title" size="md" className="mb-14" />
          <ul className="grid-12 gap-y-[var(--gutter)]">
            {partnerships.map((p, i) => (
              <li key={p.title} className="col-span-12 flex min-h-[260px] flex-col justify-between rounded-[var(--radius-media)] border border-line p-7 md:col-span-4">
                <span className="label text-white/60">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[clamp(24px,2.2vw,34px)] font-medium tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-2 text-white/70">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
