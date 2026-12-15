import Link from "next/link";
import { nav, products, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="theme-dark overflow-hidden pt-24">
      <div className="container-x grid-12 gap-y-12">
        <div className="col-span-12 md:col-span-5">
          <p className="display-sm">Got a project?</p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-xl underline decoration-1 underline-offset-8 hover:text-accent">
            {site.email}
          </a>
        </div>
        <FooterCol title="Studio" className="md:col-start-7">
          {[...nav, { label: "Services", href: "/services" }, { label: "Contact", href: "/contact" }].map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-accent">
              {l.label}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Products">
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="hover:text-accent">
              {p.name}
            </Link>
          ))}
        </FooterCol>
        <FooterCol title="Contact">
          <a href={`mailto:${site.email}`} className="hover:text-accent">
            {site.email}
          </a>
          <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`} className="hover:text-accent">
            WhatsApp
          </a>
          {site.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              {s.label}
            </a>
          ))}
          <span className="text-white/60">{site.location}</span>
        </FooterCol>
      </div>
      <div className="container-x mt-20 flex flex-wrap justify-between gap-4 border-t border-line py-6">
        <span className="label text-white/60">© {year} {site.name}</span>
        <span className="label text-white/60">{site.coords}</span>
      </div>
      <p
        aria-hidden
        className="select-none whitespace-nowrap pb-[1.5vw] text-center text-[17vw] font-semibold leading-[0.85] tracking-[-0.05em] text-white"
      >
        WEBMAVIC<span className="text-accent">.</span>
      </p>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`col-span-6 md:col-span-2 ${className}`}>
      <p className="label mb-4 text-white/60">{title}</p>
      <div className="flex flex-col gap-2 text-[15px]">{children}</div>
    </div>
  );
}
