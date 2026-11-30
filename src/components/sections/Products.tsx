import { products } from "@/content/site";
import type { Product } from "@/content/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { ClipReveal } from "@/components/motion/ClipReveal";

export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="theme-dark scroll-mt-20 py-[clamp(96px,12vw,180px)]">
      <div className="container-x">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Our products / 02 live" title="Built in-house." id="products-title" />
          <p className="max-w-[38ch] text-white/70">
            We don&apos;t just build for clients. We run our own software, used by real institutions every day.
          </p>
        </div>
        <div className="flex flex-col gap-[var(--gutter)]">
          {products.map((p, i) => (
            <ProductBento key={p.slug} product={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductBento({ product, flip }: { product: Product; flip: boolean }) {
  const tiles = product.features.slice(0, 4);
  return (
    <article aria-labelledby={`${product.slug}-name`} className="grid-12 gap-y-[var(--gutter)]">
      <div className={`col-span-12 flex flex-col overflow-hidden rounded-[var(--radius-media)] border border-line bg-white/[0.03] lg:col-span-8 ${flip ? "lg:order-2" : ""}`}>
        <div className="flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <SystemLabel className="text-white/50">{product.category}</SystemLabel>
            <h3 id={`${product.slug}-name`} className="mt-2 text-[clamp(32px,3.4vw,56px)] font-medium leading-none tracking-[-0.04em]">
              {product.name}
            </h3>
          </div>
          <Button href={`/products/${product.slug}#demo`} variant="ghost">
            Request a demo<span className="sr-only"> of {product.name}</span>
          </Button>
        </div>
        <ClipReveal className="relative mx-6 mb-6 aspect-[16/9] overflow-hidden rounded-[10px]">
          <Media src={product.screenshot} alt={product.screenshotAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-left-top" />
        </ClipReveal>
      </div>
      <div className="col-span-12 grid grid-cols-2 gap-[var(--gutter)] lg:col-span-4">
        <div className="col-span-2 flex flex-col justify-between rounded-[var(--radius-media)] bg-accent p-6 text-white">
          <SystemLabel className="text-white/80">{product.name} / system</SystemLabel>
          <p className="mt-10 text-[clamp(22px,2vw,30px)] font-medium leading-tight tracking-[-0.03em]">{product.oneLiner}</p>
        </div>
        {tiles.map((f) => (
          <div key={f.title} className="rounded-[var(--radius-media)] border border-line p-5">
            <p className="font-medium">{f.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{f.text}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
