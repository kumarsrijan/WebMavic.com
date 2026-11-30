import type { Metadata } from "next";
import { about, site } from "@/content/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Intro } from "@/components/sections/Intro";
import { Stats } from "@/components/sections/Stats";
import { Team } from "@/components/sections/Team";
import { Phases } from "@/components/sections/Phases";

export const metadata: Metadata = {
  title: "About",
  description: "WebMavic is a studio of engineers and designers from BIT Mesra, based in Ranchi and working globally.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={`About / ${site.coords}`} title={about.title} lead={about.lead} />
      <section aria-label="Our story" className="container-x grid-12 gap-y-10 border-t border-line py-[clamp(72px,9vw,140px)]">
        <SystemLabel className="col-span-12 md:col-span-3">Our story</SystemLabel>
        <div className="col-span-12 flex max-w-[60ch] flex-col gap-6 text-[clamp(17px,1.4vw,21px)] leading-relaxed text-ink/80 md:col-span-8 md:col-start-5">
          <p>{about.text}</p>
          <p>{about.origin}</p>
          <p>{about.approach}</p>
        </div>
      </section>
      <Intro />
      <Stats />
      <Team id="team" />
      <Phases />
    </>
  );
}
