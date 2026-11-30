import type { Metadata } from "next";
import { HeroSpotlight } from "@/components/sections/HeroSpotlight";
import { Showreel } from "@/components/sections/Showreel";
import { HeroToReel } from "@/components/motion/HeroToReel";
import { Intro } from "@/components/sections/Intro";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Products } from "@/components/sections/Products";
import { Stats } from "@/components/sections/Stats";
import { Phases } from "@/components/sections/Phases";
import { SolutionsStack } from "@/components/sections/SolutionsStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { Team } from "@/components/sections/Team";
import { FinalCta } from "@/components/sections/FinalCta";

// SPIKE: homepage with the spotlight hero — compare with /. Delete when decided.
export const metadata: Metadata = { title: "Hero preview", robots: { index: false, follow: false } };

export default function HeroPreview() {
  return (
    <>
      <HeroSpotlight />
      <Showreel />
      <HeroToReel />
      <Intro />
      <LogoMarquee />
      <SelectedWork />
      <Products />
      <Stats />
      <Phases />
      <SolutionsStack />
      <Testimonials />
      <Team />
      <FinalCta />
    </>
  );
}
