import type { Product } from "@/content/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemLabel } from "@/components/ui/SystemLabel";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

export function FeatureBento({ product }: { product: Product }) {
  return (
    <section aria-labelledby="features-title" className="container-x py-[clamp(96px,12vw,180px)]">
      <SectionHeading eyebrow={`${product.name} / features`} title="What it does." id="features-title" size="md" className="mb-14" />
      <ul className="grid-12 gap-y-[var(--gutter)]">
        {product.features.map((f, i) => (
          <li
            key={f.title}
            className={`col-span-12 flex min-h-[220px] flex-col justify-between rounded-[var(--radius-media)] p-7 md:col-span-6 ${SPANS[i % SPANS.length]} ${i === 0 ? "bg-ink text-bg" : "border border-line"}`}
          >
            <SystemLabel className={i === 0 ? "text-bg/60" : ""}>{String(i + 1).padStart(2, "0")}</SystemLabel>
            <div>
              <h3 className="text-[clamp(24px,2.2vw,34px)] font-medium tracking-[-0.03em]">{f.title}</h3>
              <p className={`mt-2 max-w-[40ch] ${i === 0 ? "text-bg/70" : "text-ink/70"}`}>{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-14">
        <SystemLabel className="mb-4 block">All modules</SystemLabel>
        <ul className="flex flex-wrap gap-2">
          {product.modules.map((m) => (
            <li key={m} className="label rounded-full border border-line px-3 py-1.5">
              {m}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
