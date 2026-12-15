import { products } from "@/content/site";
import type { Product } from "@/content/types";
import { productJsonLd } from "@/lib/jsonld";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { ProductHero } from "./ProductHero";
import { FeatureBento } from "./FeatureBento";
import { HowItWorks } from "./HowItWorks";

export function getProduct(slug: Product["slug"]): Product {
  return products.find((p) => p.slug === slug)!;
}

export function ProductPage({ slug }: { slug: Product["slug"] }) {
  const product = getProduct(slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(slug)) }} />
      <ProductHero product={product} />
      <FeatureBento product={product} />
      <HowItWorks product={product} />
      <section id="demo" aria-labelledby="demo-title" className="theme-dark scroll-mt-20 py-[clamp(96px,12vw,180px)]">
        <div className="container-x grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <SystemLabel className="mb-6 block text-white/60">Pricing on request</SystemLabel>
            <h2 id="demo-title" className="display-sm">
              See {product.name} live.
            </h2>
            <p className="mt-6 max-w-[38ch] text-white/70">
              Pricing depends on the size of your institution and the modules you need. Book a demo and we&apos;ll walk you
              through it with your own use case.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <EnquiryForm source={`demo-${slug}`} fields={["institution"]} submitLabel="Request a demo" tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
