import type { MetadataRoute } from "next";
import { products, projects, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    ...projects.map((p) => `/work/${p.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    "/services",
    "/about",
    "/contact",
  ];
  const now = new Date();
  return paths.map((path) => ({ url: `${site.url}${path}`, lastModified: now, priority: path === "" ? 1 : 0.7 }));
}
