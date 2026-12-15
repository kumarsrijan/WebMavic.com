import { marquee } from "@/content/site";
import { Marquee } from "@/components/motion/Marquee";
import { Media } from "@/components/ui/Media";
import { SystemLabel } from "@/components/ui/SystemLabel";

export function LogoMarquee() {
  return (
    <section aria-label={marquee.label} className="border-y border-line py-10">
      <SystemLabel className="container-x mb-8 block">{marquee.label}</SystemLabel>
      <Marquee speed={45}>
        <ul className="flex items-center">
          {marquee.items.map((item) => (
            <li key={item.name} className="flex items-center gap-3 px-10 text-[clamp(22px,2.4vw,34px)] font-medium tracking-[-0.03em] text-ink/70">
              {item.logo ? (
                <>
                  <Media src={item.logo} alt="" width={36} height={36} className="size-9 object-contain opacity-70 brightness-0" />
                  <span>{item.name}</span>
                </>
              ) : (
                <span className="font-semibold text-ink">{item.name}</span>
              )}
            </li>
          ))}
        </ul>
      </Marquee>
    </section>
  );
}
