import type { Metadata } from "next";
import { faqs, site } from "@/content/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your project. We reply within 24 hours.",
};

export default function ContactPage() {
  const wa = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
  return (
    <>
      <PageHeader eyebrow="Contact / reply within 24h" title="Let's talk." />
      <section aria-label="Enquiry" className="container-x grid-12 gap-y-14 pb-[clamp(96px,12vw,180px)]">
        <div className="col-span-12 flex flex-col gap-6 lg:col-span-4">
          <div>
            <SystemLabel className="mb-2 block">Email</SystemLabel>
            <a href={`mailto:${site.email}`} className="text-xl underline-offset-4 hover:underline">
              {site.email}
            </a>
          </div>
          <div>
            <SystemLabel className="mb-2 block">WhatsApp</SystemLabel>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="text-xl underline-offset-4 hover:underline">
              {site.whatsappDisplay}
            </a>
          </div>
          <div>
            <SystemLabel className="mb-2 block">Studio</SystemLabel>
            <p className="text-xl">{site.location}</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <EnquiryForm source="contact" />
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="container-x scroll-mt-24 border-t border-line py-[clamp(96px,12vw,180px)]">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <SystemLabel className="mb-6 block">FAQ</SystemLabel>
            <h2 id="faq-title" className="display-sm">
              Questions.
            </h2>
          </div>
          <div className="col-span-12 border-t border-line lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(18px,1.6vw,24px)] font-medium tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-2xl transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-[60ch] pb-6 text-ink/75">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
