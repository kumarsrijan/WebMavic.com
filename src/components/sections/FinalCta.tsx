import { finalCta, site } from "@/content/site";
import { askAiLinks } from "@/lib/ask-ai";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export function FinalCta() {
  const wa = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
  return (
    <section id="contact" aria-labelledby="cta-title" className="container-x scroll-mt-24 border-t border-line py-[clamp(96px,12vw,180px)]">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SplitReveal as="h2" id="cta-title" by="chars" className="display text-[clamp(72px,15vw,240px)]">
          {finalCta.title}
        </SplitReveal>
        <Magnetic strength={0.4}>
          <a
            href={`mailto:${site.email}`}
            className="flex size-[clamp(120px,12vw,168px)] items-center justify-center rounded-full bg-accent text-center text-[15px] font-medium text-ink transition-transform duration-250 ease-snappy hover:scale-105 active:scale-[0.97]"
          >
            Start a
            <br />
            project
          </a>
        </Magnetic>
      </div>

      <div className="grid-12 mt-16 gap-y-14">
        <div className="col-span-12 flex flex-col gap-8 lg:col-span-4">
          <p className="max-w-[30ch] text-[clamp(18px,1.6vw,24px)] leading-snug">{finalCta.text}</p>
          <div className="flex flex-col gap-2">
            <SystemLabel>Direct</SystemLabel>
            <a href={`mailto:${site.email}`} className="text-lg underline-offset-4 hover:underline">
              {site.email}
            </a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-line px-4 hover:border-current">
              <span aria-hidden className="size-2 rounded-full bg-[#25D366]" />
              WhatsApp {site.whatsappDisplay}
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <SystemLabel>Ask AI about WebMavic</SystemLabel>
            <ul className="flex flex-wrap gap-2">
              {askAiLinks(finalCta.askAiPrompt).map((l) => (
                <li key={l.name}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="label inline-flex min-h-11 items-center rounded-full border border-line px-4 hover:bg-ink hover:text-bg">
                    {l.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <EnquiryForm source="contact" />
        </div>
      </div>
    </section>
  );
}
