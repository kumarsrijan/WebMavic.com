import { showreel } from "@/content/site";
import { Parallax } from "@/components/motion/Parallax";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { Media } from "@/components/ui/Media";
import { Placeholder } from "@/components/ui/Placeholder";
import { SystemLabel } from "@/components/ui/SystemLabel";

export function Showreel() {
  return (
    <section aria-label="Showreel" className="container-x pb-24">
      <ClipReveal className="relative overflow-hidden rounded-[var(--radius-media)]">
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
          {!showreel.video && (
            <span className="absolute left-4 top-4">
              <Placeholder label="Placeholder reel" />
            </span>
          )}
        </div>
      </ClipReveal>
      <div className="mt-4 flex justify-between">
        <SystemLabel>Reel — {new Date().getFullYear()}</SystemLabel>
        <SystemLabel>{showreel.label}</SystemLabel>
      </div>
    </section>
  );
}
