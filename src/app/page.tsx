import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Showreel } from "@/components/sections/Showreel";
import { Intro } from "@/components/sections/Intro";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Products } from "@/components/sections/Products";
import { Stats } from "@/components/sections/Stats";
import { Phases } from "@/components/sections/Phases";
import { Capabilities } from "@/components/sections/Capabilities";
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
      <Hero />
      <Showreel />
      <Intro />
      <LogoMarquee />
      <SelectedWork />
      <Products />
      <Stats />
      <Phases />
      <Capabilities />
      <Testimonials />
      <Team />
      <FinalCta />
    </>
  );
}
