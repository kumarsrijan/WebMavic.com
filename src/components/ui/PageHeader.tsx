import { SplitReveal } from "@/components/motion/SplitReveal";
import { SystemLabel } from "./SystemLabel";

export function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <header className="container-x pb-16 pt-40">
      <SystemLabel className="mb-6 block">{eyebrow}</SystemLabel>
      <SplitReveal as="h1" by="chars" immediate className="display">
        {title}
      </SplitReveal>
      {lead && <p className="mt-8 max-w-[44ch] text-[clamp(18px,1.6vw,24px)] leading-snug text-ink/80">{lead}</p>}
    </header>
  );
}
