import type { Metadata } from "next";
import { getProduct, ProductPage } from "@/components/sections/ProductPage";

const product = getProduct("edmavic");

export const metadata: Metadata = {
  title: "EdMavic",
  description: product.description,
};

export default function Page() {
  return <ProductPage slug="edmavic" />;
}
