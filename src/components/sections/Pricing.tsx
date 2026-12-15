import Link from "next/link";
import { pricing } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemLabel } from "@/components/ui/SystemLabel";

const inr = (n: number) => `₹${new Intl.NumberFormat("en-IN").format(n)}`;

/** Pricing in INR with the static-website special offer. Amounts live in `pricing` in site.ts. */
export function Pricing() {
  const { offer, custom } = pricing;
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="theme-dark scroll-mt-20 py-[clamp(96px,12vw,180px)]">
      <div className="container-x">
        <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} id="pricing-title" className="mb-16" />
        <div className="grid-12 gap-y-[var(--gutter)]">
          <article className="relative col-span-12 flex flex-col rounded-[var(--radius-media)] border border-accent bg-accent/[0.06] p-8 md:p-10 lg:col-span-7">
            <span className="label absolute right-6 top-6 rounded-full bg-accent px-3 py-1.5 text-ink">{offer.badge}</span>
            <SystemLabel className="text-white/60">{offer.name}</SystemLabel>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="text-[clamp(64px,9vw,128px)] font-medium leading-none tracking-[-0.05em]">{inr(offer.amount)}</span>
              <span className="text-[clamp(18px,1.6vw,24px)] text-white/70">/ {offer.period}</span>
            </p>
            <p className="label mt-4 text-accent">{offer.validTill}</p>
            <p className="mt-4 max-w-[48ch] text-white/75">{offer.text}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {offer.includes.map((x) => (
                <li key={x} className="flex gap-3 text-[16px]">
                  <span aria-hidden className="mt-[0.45em] size-2 shrink-0 rounded-full bg-accent" />
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-[10px] border border-white/15 p-4 text-[15px] leading-snug">
              <strong className="font-medium text-accent">{offer.condition}</strong> {offer.conditionText}
            </p>
            <Link
              href={offer.cta.href}
              className="mt-8 inline-flex min-h-12 w-fit items-center rounded-full bg-accent px-7 text-[15px] font-medium text-ink transition-[scale] duration-200 ease-snappy hover:scale-[1.03] active:scale-[0.97]"
            >
              {offer.cta.label} →
            </Link>
          </article>

          <article className="col-span-12 flex flex-col justify-between rounded-[var(--radius-media)] border border-line p-8 md:p-10 lg:col-span-5">
            <div>
              <SystemLabel className="text-white/60">{custom.name}</SystemLabel>
              <p className="mt-6 text-[clamp(36px,4vw,64px)] font-medium leading-none tracking-[-0.04em]">{custom.price}</p>
              <p className="mt-6 max-w-[40ch] text-white/75">{custom.text}</p>
            </div>
            <Link href={custom.cta.href} className="mt-8 inline-flex min-h-12 w-fit items-center rounded-full border border-line px-7 text-[15px] font-medium transition-colors hover:border-current">
              {custom.cta.label} →
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
