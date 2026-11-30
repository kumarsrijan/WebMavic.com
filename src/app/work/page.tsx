import type { Metadata } from "next";
import { projects } from "@/content/site";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { WorkGrid } from "@/components/sections/WorkGrid";

export const metadata: Metadata = {
  title: "Work",
  description: "Client websites and our own products — VistaDrone, EdMavic and CDC Platform.",
};

export default function WorkPage() {
  return (
    <div className="container-x pb-[clamp(96px,12vw,180px)] pt-40">
      <SystemLabel className="mb-6 block">Work / {String(projects.length).padStart(2, "0")} projects</SystemLabel>
      <SplitReveal as="h1" by="chars" immediate className="display">
        Our work.
      </SplitReveal>
      <p className="mb-20 mt-8 max-w-[44ch] text-[clamp(17px,1.4vw,21px)] text-ink/80">
        Client sites we build and run, and the products we ship ourselves.
      </p>
      <WorkGrid projects={projects} />
    </div>
  );
}
