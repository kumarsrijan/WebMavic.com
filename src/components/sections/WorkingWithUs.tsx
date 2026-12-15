import Link from "next/link";
import { nextSteps, values, workingWithUs } from "@/content/site";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Media } from "@/components/ui/Media";
import { StaggerIn } from "@/components/motion/StaggerIn";
import { TiltStack } from "@/components/motion/TiltStack";

/**
 * Shared close for solution pages.
 * Desktop: each block's heading stays pinned mid-screen while its cards scroll up over it, tilting into place.
 * Phones / reduced motion: heading, then a plain list of cards.
 */
export function WorkingWithUs() {
  return (
    <>
      <section aria-labelledby="working-title" className="theme-dark relative">
        <div className="container-x flex items-center py-24 md:sticky md:top-0 md:h-[100svh] md:py-0">
          <div className="md:max-w-[48%]">
            <SystemLabel className="mb-6 flex items-center gap-2 text-white/60">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              How we engage
            </SystemLabel>
            <h2 id="working-title" className="text-[clamp(56px,9vw,150px)] font-medium leading-[0.9] tracking-[-0.045em]">
              {workingWithUs.title}
            </h2>
            <p className="mt-8 max-w-[22ch] text-[clamp(24px,2.6vw,40px)] font-medium leading-[1.05] tracking-[-0.03em] text-white/80">
              {workingWithUs.lead}
            </p>
          </div>
        </div>

        <TiltStack
          className="container-x relative flex flex-col gap-6 pb-24 md:-mt-[55svh] md:gap-[40svh] md:pb-[30svh]"
          from={[4, -3, 3, -4]}
          settle={[0]}
        >
          {workingWithUs.items.map((p, i) => (
            <li
              key={p.title}
              style={{ ["--i" as string]: i }}
              className="md:sticky md:top-[calc(14svh+var(--i)*16px)] md:ml-auto md:w-[72%]"
            >
              <article className="grid overflow-hidden rounded-[var(--radius-media)] bg-[#EFEBE3] text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] md:min-h-[min(62svh,560px)] md:grid-cols-2">
                <div className="flex flex-col justify-between gap-10 p-[clamp(24px,3vw,44px)]">
                  <span className="label text-ink/60">{String(i + 1).padStart(2, "0")} / {String(workingWithUs.items.length).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[clamp(30px,3.4vw,56px)] font-medium leading-[0.95] tracking-[-0.04em]">{p.title}</h3>
                    <p className="mt-5 max-w-[34ch] text-[clamp(16px,1.3vw,20px)] leading-relaxed text-ink/75">{p.text}</p>
                  </div>
                </div>
                {p.image && (
                  <div className="relative aspect-[16/10] w-full self-center overflow-hidden rounded-[var(--radius-media)]">
                    <Media src={p.image} alt="" fill sizes="(min-width: 768px) 36vw, 100vw" className="object-cover" />
                  </div>
                )}
              </article>
            </li>
          ))}
        </TiltStack>
      </section>

      <section aria-labelledby="values-title" className="relative overflow-x-clip">
        <div className="container-x flex items-center py-24 md:sticky md:top-0 md:h-[100svh] md:py-0">
          <div>
            <SystemLabel className="mb-6 flex items-center gap-2">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              Our values
            </SystemLabel>
            <h2 id="values-title" className="max-w-[12ch] text-[clamp(56px,9vw,150px)] font-medium leading-[0.9] tracking-[-0.045em]">
              {values.title}
            </h2>
            <p className="mt-8 max-w-[30ch] text-[clamp(24px,2.6vw,40px)] font-medium leading-[1.05] tracking-[-0.03em] text-ink/80">
              {values.lead}
            </p>
          </div>
        </div>

        <TiltStack
          className="container-x relative flex flex-col gap-6 pb-24 md:-mt-[60svh] md:gap-[28svh] md:pb-[45svh]"
          from={[7, -6, 5, -7]}
          settle={[-2, 1.5, -1, 2]}
        >
          {values.items.map((v, i) => (
            <li
              key={v.title}
              style={{ ["--i" as string]: i }}
              className="md:sticky md:top-[calc(16svh+var(--i)*12px)] md:ml-[calc(var(--i)*min(19vw,300px))] md:w-[min(27vw,380px)]"
            >
              <article
                className={`flex flex-col justify-between gap-16 rounded-[var(--radius-media)] p-[clamp(24px,2.4vw,36px)] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)] md:min-h-[min(60svh,540px)] ${i === 0 ? "bg-accent text-ink" : "border border-line bg-[#E9E4DA]"}`}
              >
                <h3 className="text-[clamp(30px,2.8vw,48px)] font-medium leading-[0.95] tracking-[-0.04em]">{v.title}</h3>
                <div>
                  <p className="font-semibold">{v.kicker}</p>
                  <p className="mt-2 text-ink/70">{v.text}</p>
                </div>
              </article>
            </li>
          ))}
        </TiltStack>
      </section>

      <section aria-label="Next steps" className="container-x py-[clamp(72px,9vw,140px)]">
        <StaggerIn className="grid gap-[var(--gutter)] md:grid-cols-2" y={60}>
          {nextSteps.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              className={`group flex min-h-[260px] flex-col justify-between rounded-[var(--radius-media)] p-8 transition-[background-color,scale] duration-200 ease-snappy active:scale-[0.99] ${i === 0 ? "border border-line hover:bg-[#EFEBE3]" : "bg-accent text-ink"}`}
            >
              <span className="text-[clamp(36px,4.4vw,72px)] font-medium leading-none tracking-[-0.04em]">{n.title}</span>
              <span className="flex items-center justify-between text-lg">
                {n.text}
                <span aria-hidden className="text-2xl transition-transform duration-[250ms] ease-snappy group-hover:translate-x-2">
                  →
                </span>
              </span>
            </Link>
          ))}
        </StaggerIn>
      </section>
    </>
  );
}
