export type Social = { label: string; href: string };
export type NavItem = { label: "Work" | "Products" | "Services" | "About"; href: string };
export type Cta = { label: string; href: string };

export type ProjectCategory = "Web" | "App" | "Brand" | "Product";

export type Project = {
  slug: string;
  name: string;
  kind: "client" | "product";
  categories: ProjectCategory[];
  tags: string[];
  /** One-line result. Real facts only — leave undefined when there is none. */
  result?: string;
  summary: string;
  /** Public URL of the live product or site, if any. */
  liveUrl?: string;
  desktopImage: string;
  mobileImage: string;
  body: { heading: string; text: string }[];
  services: string[];
  year?: number;
};

export type ProductFeature = { title: string; text: string; image?: string };

export type Product = {
  slug: "edmavic" | "cdc";
  name: string;
  category: string;
  oneLiner: string;
  description: string;
  features: ProductFeature[];
  steps: { title: string; text: string }[];
  roles?: string[];
  modules: string[];
  demoUrl?: string;
  screenshot: string;
  screenshotAlt: string;
};

export type Stat = { value: number; suffix?: string; label: string; placeholder: boolean };

export type Phase = { n: "01" | "02" | "03" | "04"; title: string; text: string; image: string };

export type CapabilityGroup = "BUILD" | "BRAND" | "GROW";

export type Capability = {
  n: string;
  id: string;
  group: CapabilityGroup;
  title: string;
  /** One-line promise shown on the homepage Solutions cards. */
  tagline: string;
  text: string;
  includes: string[];
  image: string;
};

export type Testimonial = {
  author: string;
  role: string;
  avatar: string;
  quote: string;
  reactions: { emoji: string; label: string }[];
};

export type Member = { name: string; role: string; avatar: string; line: string; funFact?: string };

export type MarqueeItem = { name: string; logo?: string };

export type Faq = { q: string; a: string };

export type Partnership = { title: string; text: string };
