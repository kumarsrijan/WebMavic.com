import { showreel } from "@/content/site";
import { Media } from "@/components/ui/Media";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { ReelVideo } from "./ReelVideo";

/**
 * Full-bleed reel. Rendered as an inset rounded card (CSS clip-path, visible without JS);
 * Sits on the same black as the hero; HeroToReel zooms it up to full width as it scrolls in on desktop.
 */
export function Showreel() {
  return (
    <section aria-label="Selected work" style={{ background: "#000" }} className="theme-dark pb-24">
      <div data-reel-grow className="reel-card relative overflow-hidden">
        <div data-cursor="reel" className="relative aspect-[16/9] w-full bg-[#E6E2D9]">
          {showreel.video ? (
            <ReelVideo src={showreel.video} poster={showreel.poster} label={showreel.label} />
          ) : (
            <Media src={showreel.poster} alt={showreel.label} fill sizes="100vw" className="object-contain" priority />
          )}
        </div>
      </div>
      <div className="container-x mt-4 flex justify-between">
        <SystemLabel>Selected work — {new Date().getFullYear()}</SystemLabel>
        <SystemLabel>{showreel.label}</SystemLabel>
      </div>
    </section>
  );
}
