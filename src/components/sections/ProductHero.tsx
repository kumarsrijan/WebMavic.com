import type { Product } from "@/content/types";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";

export function ProductHero({ product }: { product: Product }) {
  return (
    <section aria-labelledby="product-title" className="theme-dark pb-[clamp(72px,9vw,140px)] pt-40">
      <div className="container-x">
        <SystemLabel className="mb-6 block text-white/60">
          Product / {product.category}
        </SystemLabel>
        <SplitReveal as="h1" id="product-title" by="chars" immediate className="display">
          {product.name}
        </SplitReveal>
        <div className="grid-12 mt-10 items-end gap-y-8 border-t border-line pt-8">
          <div className="col-span-12 md:col-span-7">
            <p className="text-[clamp(24px,2.4vw,36px)] font-medium leading-tight tracking-[-0.03em]">{product.oneLiner}</p>
            <p className="mt-4 max-w-[52ch] text-white/70">{product.description}</p>
          </div>
          <div className="col-span-12 flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            {product.demoUrl && (
              <Button href={product.demoUrl} variant="ghost" external>
                Try the live demo
              </Button>
            )}
            <Button href="#demo" magnetic>
              Request a demo
            </Button>
          </div>
        </div>
        <ClipReveal className="relative mt-16 aspect-[16/10] overflow-hidden rounded-[var(--radius-media)] border border-line">
          <Media src={product.screenshot} alt={product.screenshotAlt} fill priority sizes="100vw" className="object-cover object-left-top" />
        </ClipReveal>
      </div>
    </section>
  );
}
