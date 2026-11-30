import { Hero } from "@/components/sections/Hero";
import { Showreel } from "@/components/sections/Showreel";
import { Intro } from "@/components/sections/Intro";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { SelectedWork } from "@/components/sections/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Showreel />
      <Intro />
      <LogoMarquee />
      <SelectedWork />
    </>
  );
}
