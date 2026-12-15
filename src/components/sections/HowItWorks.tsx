import type { Product } from "@/content/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemLabel } from "@/components/ui/SystemLabel";

export function HowItWorks({ product }: { product: Product }) {
  return (
    <section aria-labelledby="how-title" className="container-x border-t border-line py-[clamp(96px,12vw,180px)]">
      <SectionHeading eyebrow="How it works" title="Live in three steps." id="how-title" size="md" className="mb-14" />
      <ol className="grid-12 gap-y-10">
        {product.steps.map((s, i) => (
          <li key={s.title} className="col-span-12 border-t border-ink pt-6 md:col-span-4">
            <SystemLabel>Step {String(i + 1).padStart(2, "0")}</SystemLabel>
            <h3 className="mt-4 text-[clamp(24px,2.2vw,34px)] font-medium tracking-[-0.03em]">{s.title}</h3>
            <p className="mt-2 text-ink/70">{s.text}</p>
          </li>
        ))}
      </ol>
      {product.roles && (
        <div className="mt-16">
          <SystemLabel className="mb-4 block">A portal for every role</SystemLabel>
          <ul className="flex flex-wrap gap-2">
            {product.roles.map((r) => (
              <li key={r} className="rounded-full bg-ink px-4 py-2 text-sm text-bg">
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
