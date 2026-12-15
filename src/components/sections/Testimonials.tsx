import Image from "next/image";
import { site, testimonials } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemLabel } from "@/components/ui/SystemLabel";

/** Testimonials as replies in a chat thread. */
export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="container-x border-t border-line py-[clamp(96px,12vw,180px)]">
      <div className="grid-12 gap-y-14">
        <div className="col-span-12 self-start lg:sticky lg:top-28 lg:col-span-5">
          <SectionHeading eyebrow="Clients / thread" title="Kind words." id="testimonials-title" />
        </div>
        <div className="col-span-12 lg:col-span-7">
          <div className="flex items-start gap-3">
            <Avatar src="/images/webmavic-icon.png" alt={site.name} />
            <div>
              <p className="text-sm font-semibold">
                {site.name} <span className="label ml-2 font-normal text-muted">asked</span>
              </p>
              <p className="mt-2 inline-block rounded-2xl rounded-tl-sm bg-ink px-4 py-3 text-bg">How was working with us?</p>
            </div>
          </div>
          <ol className="ml-6 mt-6 flex flex-col gap-8 border-l border-line pl-6">
            {testimonials.map((t) => (
              <li key={t.author} className="flex items-start gap-3">
                <Avatar src={t.avatar} alt={t.author} />
                <div className="min-w-0">
                  <p className="text-sm">
                    <span className="font-semibold">{t.author}</span>
                    <span className="ml-2 text-muted">{t.role}</span>
                  </p>
                  <blockquote className="mt-2 rounded-2xl rounded-tl-sm border border-line bg-white px-5 py-4 text-[clamp(16px,1.2vw,18px)] leading-relaxed">
                    {t.quote}
                  </blockquote>
                  <ul className="mt-2 flex gap-2">
                    {t.reactions.map((r) => (
                      <li key={r.label} className="rounded-full border border-line bg-white px-2.5 py-1 text-sm">
                        <span role="img" aria-label={r.label}>
                          {r.emoji}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <SystemLabel className="mt-6 block pl-12">{testimonials.length} replies</SystemLabel>
        </div>
      </div>
    </section>
  );
}

function Avatar({ src, alt }: { src: string; alt: string }) {
  return <Image src={src} alt={alt} width={40} height={40} className="size-10 shrink-0 rounded-full bg-[#E6E2D9] object-cover" />;
}
