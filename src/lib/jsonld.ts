import { products, site } from "@/content/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/images/webmavic-logo.png`,
    description: site.description,
    email: site.email,
    telephone: site.whatsapp,
    address: { "@type": "PostalAddress", addressLocality: "Ranchi", addressRegion: "Jharkhand", addressCountry: "IN" },
    sameAs: site.socials.map((s) => s.href),
  };
}

export function productJsonLd(slug: "edmavic" | "cdc") {
  const p = products.find((x) => x.slug === slug)!;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    category: p.category,
    image: `${site.url}${p.screenshot}`,
    brand: { "@type": "Brand", name: site.name },
    url: `${site.url}/products/${p.slug}`,
  };
}
