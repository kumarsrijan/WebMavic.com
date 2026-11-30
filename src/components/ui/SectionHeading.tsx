import { SplitReveal } from "@/components/motion/SplitReveal";
import { SystemLabel } from "./SystemLabel";

/** Eyebrow label + large heading. Titles end with a period by convention. */
export function SectionHeading({
  eyebrow,
  title,
  size = "lg",
  id,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  size?: "lg" | "md";
  id?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <SystemLabel className="mb-6 flex items-center gap-2">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          {eyebrow}
        </SystemLabel>
      )}
      <SplitReveal as="h2" id={id} className={size === "lg" ? "display" : "display-sm"}>
        {title}
      </SplitReveal>
    </div>
  );
}
