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

export const metadata: Metadata = {
  title: { absolute: "WebMavic — An engineering studio that builds its own products, and yours" },
  description:
    "Websites, apps and software for ambitious businesses — designed, built and shipped by engineers from BIT Mesra. Makers of EdMavic and CDC Platform.",
};

export default function HomePage() {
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
