import type { Metadata } from "next";
import { solutionsIntro } from "@/content/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Solutions } from "@/components/sections/Solutions";
import { WorkingWithUs } from "@/components/sections/WorkingWithUs";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Brand strategy and design, products and platforms, websites and commerce, customer experience and working with AI.",
};

export default function SolutionsIndex() {
  return (
    <>
      <PageHeader eyebrow="Solutions / 01–05" title="Solutions." lead={solutionsIntro} />
      <Solutions showHeading={false} />
      <WorkingWithUs />
    </>
  );
}
