import type { Metadata } from "next";
import { getProduct, ProductPage } from "@/components/sections/ProductPage";

const product = getProduct("cdc");

export const metadata: Metadata = {
  title: "CDC Platform",
  description: product.description,
};

export default function Page() {
  return <ProductPage slug="cdc" />;
}
