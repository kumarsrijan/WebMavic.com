import { showreel } from "@/content/site";
import { Parallax } from "@/components/motion/Parallax";
import { Media } from "@/components/ui/Media";
import { SystemLabel } from "@/components/ui/SystemLabel";

/**
 * Full-bleed reel. Rendered as an inset rounded card (CSS clip-path, visible without JS);
 * Sits on the same black as the hero; HeroToReel zooms it up to full width as it scrolls in on desktop.
 */
export function Showreel() {
  return (
    <section aria-label="Showreel" style={{ background: "#000" }} className="theme-dark pb-24">
      <div data-reel-grow className="reel-card relative overflow-hidden">
        <div data-cursor="play" className="relative aspect-[16/9] w-full bg-[#E6E2D9]">
          <Parallax amount={0.08} className="absolute inset-0">
            {showreel.video ? (
              <video
                className="h-full w-full object-cover"
                src={showreel.video}
                poster={showreel.poster}
                muted
                loop
                playsInline
                autoPlay
                preload="none"
                aria-label={showreel.label}
              />
            ) : (
              <Media src={showreel.poster} alt={showreel.label} fill sizes="100vw" className="object-cover" priority />
            )}
          </Parallax>
        </div>
      </div>
      <div className="container-x mt-4 flex justify-between">
        <SystemLabel>Reel — {new Date().getFullYear()}</SystemLabel>
        <SystemLabel>{showreel.label}</SystemLabel>
      </div>
    </section>
  );
}
