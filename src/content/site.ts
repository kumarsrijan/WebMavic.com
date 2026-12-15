/**
 * All editable site content lives here. Change text, projects, stats and people in this file only.
 * Images: /images/* are real project screenshots and product designs.
 */
import type {
  Capability,
  Cta,
  Faq,
  MarqueeItem,
  NavItem,
  Partnership,
  Phase,
  Principle,
  Product,
  Project,
  Social,
  Stat,
  Testimonial,
} from "./types";

export const site = {
  name: "WebMavic",
  url: "https://webmavic.in",
  tagline: "An engineering studio that builds its own products — and builds yours.",
  description:
    "WebMavic is an engineering-led digital studio from Ranchi, India. We design and build websites, apps and software — and we ship our own products, EdMavic and CDC Platform.",
  email: "srijan@webmavic.com",
  whatsapp: "+917492929268",
  whatsappDisplay: "+91 74929 29268",
  location: "Ranchi, India — working globally",
  coords: "RANCHI 23.34° N",
  system: "WEBMAVIC / SYSTEM V2.0",
  /** Year founded. Leave undefined until confirmed; the EST. label hides itself. */
  established: undefined as number | undefined,
  socials: [] as Social[],
};

export const nav: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Products", href: "/#products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
];

export const hero = {
  eyebrow: "ENGINEERING STUDIO — BUILT BY ENGINEERS",
  title: "Engineered for growth.",
  /** Hero word roll (desktop): the headline's last word cycles through these and ends on the last one. */
  titleLead: "Engineered for",
  rollingWords: ["speed.", "scale.", "users.", "trust.", "launch.", "growth."],
  subhead: "Websites, apps and software for ambitious businesses — designed, built and shipped by engineers.",
  primary: { label: "See our work", href: "/#work" } satisfies Cta,
  secondary: { label: "Book a call", href: "/contact" } satisfies Cta,
};

export const showreel = {
  poster: "/images/showreel-poster.png",
  /** Set to a looping reel path (e.g. /images/showreel.mp4) to show video; ReelVideo adds a Sound on button. */
  video: undefined as string | undefined,
  label: "Products and client work.",
};

export const intro = {
  statement: "We make digital things that work as hard as you do.",
  text: "We are a small team of engineers and designers. We build websites that sell, apps people keep, and software institutions run on. Then we stay to make them better.",
  links: [
    { label: "Our work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About us", href: "/about" },
  ] satisfies Cta[],
};

export const marquee: { label: string; items: MarqueeItem[] } = {
  label: "Clients & stack",
  items: [
    { name: "VistaDrone" },
    { name: "ETS Services" },
    { name: "React", logo: "/images/react-logo.png" },
    { name: "Node.js", logo: "/images/node-logo.png" },
    { name: "MongoDB", logo: "/images/mongo-logo.png" },
    { name: "Firebase", logo: "/images/firebase-logo.png" },
    { name: "Figma", logo: "/images/figma-logo.png" },
    { name: "WordPress", logo: "/images/wp-logo.png" },
    { name: "Vite", logo: "/images/vite-logo.png" },
    { name: "JavaScript", logo: "/images/js-logo.png" },
    { name: "Photoshop", logo: "/images/photoshop-logo.png" },
    { name: "Illustrator", logo: "/images/illustrator-logo.png" },
  ],
};

export const projects: Project[] = [
  {
    slug: "vistadrone",
    name: "VistaDrone",
    kind: "client",
    categories: ["Web", "Brand"],
    tags: ["Startup website", "Web", "Brand"],
    result: "Partner since March 2024",
    summary: "A drone company in Abu Dhabi needed a web presence as serious as its hardware. We built it, and kept going.",
    liveUrl: "https://www.vistadrone.me/",
    desktopImage: "/images/vistadrone-desktop.png",
    mobileImage: "/images/vistadrone-mobile.png",
    body: [
      {
        heading: "The brief.",
        text: "Vista Drone UAV LLC builds drone solutions in Abu Dhabi. They needed a website that earns trust with enterprise buyers on the first visit.",
      },
      {
        heading: "What we did.",
        text: "Website design and development, email migration, SEO and video editing. One team, one point of contact.",
      },
      {
        heading: "Where it stands.",
        text: "VistaDrone has worked with us since March 2024. The site keeps growing with the company.",
      },
    ],
    services: ["Web Design", "Web Development", "SEO", "Email migration", "Video editing"],
    year: 2024,
  },
  {
    slug: "bit-mesra-rpto",
    name: "BIT Mesra RPTO",
    kind: "client",
    categories: ["Web"],
    tags: ["Education", "Web", "Drone training"],
    summary: "The website for BIT Mesra's Remote Pilot Training Organisation: certified drone courses, gallery and applications in one place.",
    liveUrl: "https://bitmesrarpto.in/",
    desktopImage: "/images/rpto-desktop.png",
    mobileImage: "/images/rpto-mobile.png",
    body: [
      { heading: "The brief.", text: "BIT Mesra's RPTO trains certified remote pilots. They needed a site that explains the courses clearly and lets applicants apply without friction." },
      { heading: "What we did.", text: "Website design and development, with course pages, a gallery, contact and an application flow, plus the management tooling behind it." },
      { heading: "Where it stands.", text: "Live at bitmesrarpto.in and used for course enquiries and applications." },
    ],
    services: ["Web Design", "Web Development", "Management tooling"],
  },
  {
    slug: "bit-tbif",
    name: "BIT TBIF",
    kind: "client",
    categories: ["Web", "App"],
    tags: ["Incubation", "Web", "Dashboard"],
    summary: "Public website, staff dashboard and API for the Technology Business Incubation Foundation at BIT Mesra.",
    liveUrl: "https://bittbif.webmavic.com/",
    desktopImage: "/images/tbif-desktop.png",
    mobileImage: "/images/tbif-mobile.png",
    body: [
      { heading: "The brief.", text: "BIT Mesra's incubation foundation needed one public face for startups, mentors and partners, and a way for staff to manage content and applications." },
      { heading: "What we built.", text: "A public website, a staff dashboard and a backend API, each deployed on its own and sharing one source of truth." },
      { heading: "How it runs.", text: "Forms on the website flow into the dashboard, and published news and events flow back out to the site." },
    ],
    services: ["Web Design", "Web Development", "Dashboard", "API"],
  },
  {
    slug: "edmavic",
    name: "EdMavic",
    kind: "product",
    categories: ["Product"],
    tags: ["Product", "ERP"],
    summary: "Our university and college ERP. Attendance, fees, exams, hostel, transport and more — one login for the whole campus.",
    liveUrl: "https://edmavic.webmavic.com/",
    desktopImage: "/images/edmavic-dashboard.png",
    mobileImage: "/images/edmavic-mobile.png",
    body: [
      {
        heading: "The problem.",
        text: "Institutions run on a dozen disconnected tools and paper registers. Students and staff chase information instead of using it.",
      },
      {
        heading: "What we built.",
        text: "One system for academics, attendance, admissions, examinations, payments, hostel, transport, library, clubs and placements.",
      },
      {
        heading: "How it runs.",
        text: "Each institute gets its own space. Students see notices, schedules, attendance and a digital ID the moment they sign in.",
      },
    ],
    services: ["Product design", "Web app", "Platform engineering"],
  },
  {
    slug: "cdc",
    name: "CDC Platform",
    kind: "product",
    categories: ["Product"],
    tags: ["Product", "Web app"],
    summary: "Placement readiness, kept as a record — not a guess. Drives, eligibility, training and interviews in one system.",
    liveUrl: "https://cdc.webmavic.com/",
    desktopImage: "/images/cdc-dashboard.png",
    mobileImage: "/images/cdc-mobile.png",
    body: [
      {
        heading: "The problem.",
        text: "Placement cells track eligibility, drives and training across spreadsheets. Decisions get made without a paper trail.",
      },
      {
        heading: "What we built.",
        text: "A portal for every role in placements — students, admins, mentors, trainers, alumni, recruiters and departments.",
      },
      {
        heading: "How it runs.",
        text: "A live command center shows the placement funnel, branch and batch results, and offer packages at a glance.",
      },
    ],
    services: ["Product design", "Web app", "Analytics"],
  },
];

export const products: Product[] = [
  {
    slug: "edmavic",
    name: "EdMavic",
    category: "University & college ERP",
    oneLiner: "The whole campus. One login.",
    description:
      "EdMavic is a multi-tenant ERP that runs academics, attendance, fees, exams and campus life for universities and colleges — built and supported by our own engineers.",
    features: [
      { title: "Attendance", text: "Class-wise attendance with a live percentage for every student." },
      { title: "Fees & payments", text: "Fee collection and payment records without the ledger." },
      { title: "Exams & results", text: "Schedules, notices and results in one place." },
      { title: "Campus life", text: "Hostel, transport, library and clubs, managed in the same system." },
      { title: "Role-based access", text: "Students, faculty, registrar, finance, library, exams and placements each see exactly what they need." },
    ],
    steps: [
      { title: "Set up your institute", text: "We configure courses, sessions and roles with your team." },
      { title: "Bring your data", text: "We import students, staff and fee structures." },
      { title: "Go live", text: "Everyone signs in with their institute ID. We stay on for support." },
    ],
    roles: ["Student", "Faculty", "Registrar", "Finance Officer", "Librarian", "Exam Controller", "Placement Officer", "Admin"],
    modules: [
      "Courses", "Calendar", "Academics", "Attendance", "Admissions", "Examination", "Payments",
      "Hostel", "Transport", "Library", "Clubs", "Placements", "Folders", "Helpdesk",
    ],
    screenshot: "/images/edmavic-dashboard.png",
    screenshotAlt: "EdMavic student dashboard with notices, today's class schedule, attendance and digital student ID",
  },
  {
    slug: "cdc",
    name: "CDC Platform",
    category: "Career development & placements",
    oneLiner: "Placement readiness, kept as a record — not a guess.",
    description:
      "CDC Platform tracks eligibility, drives, training, attendance and interviews in one system, so every placement decision has a paper trail.",
    features: [
      { title: "Student profiles", text: "Eligibility, resumes with ATS checks, and readiness in one record." },
      { title: "Placement drives", text: "Companies, drives, applications and results, end to end." },
      { title: "Assessments", text: "Tests with a question bank, plus mock interviews with mentors and alumni." },
      { title: "Training", text: "Sessions with QR check-in and attendance tracking." },
      { title: "Analytics", text: "Placement funnel, branch-wise and batch-wise results, offer packages." },
    ],
    steps: [
      { title: "Onboard your cell", text: "We set up branches, batches and eligibility rules." },
      { title: "Invite every role", text: "Students, faculty, trainers, alumni and recruiters get their own portal." },
      { title: "Run the season", text: "Drives, training and results flow through one record." },
    ],
    roles: ["Student", "CDC Admin", "Faculty / Mentor", "Trainer", "Alumni", "Company / HR", "Department Coordinator"],
    modules: [
      "Students", "Companies", "Placement Drives", "Eligibility", "Applications", "Assessments", "Question Bank",
      "Company Results", "Training", "Attendance", "Mock Interviews", "Resume & ATS", "Alumni", "Reports", "Analytics",
    ],
    demoUrl: "https://cdc.webmavic.com/login",
    screenshot: "/images/cdc-dashboard.png",
    screenshotAlt: "CDC Platform admin command center with student, drive and offer counts and the placement funnel",
  },
];

export const stats: Stat[] = [
  { value: 5, label: "Projects delivered" },
  { value: 2, label: "Products live" },
  { value: 3, label: "Client websites live" },
  { value: 24, suffix: "h", label: "Reply time" },
];

export const phases: Phase[] = [
  {
    n: "01",
    title: "Discover",
    text: "We learn the business before we touch the pixels. Goals, users, constraints — written down and agreed.",
    image: "/images/phase-discover.png",
  },
  {
    n: "02",
    title: "Design",
    text: "Structure first, then style. You see real screens early and often, not a big reveal at the end.",
    image: "/images/phase-design.png",
  },
  {
    n: "03",
    title: "Engineer",
    text: "Modern, tested code built to last. Fast pages, clean handover, no glitches waiting in production.",
    image: "/images/phase-engineer.png",
  },
  {
    n: "04",
    title: "Launch & Grow",
    text: "We ship, measure and improve. Most of our clients stay with us long after launch.",
    image: "/images/phase-launch.png",
  },
];

export const solutionsIntro = "Engineering-led. Design-obsessed. Built to grow with you.";

export const capabilities: Capability[] = [
  {
    n: "01",
    id: "brand",
    slug: "brand-strategy-and-design",
    group: "BRAND",
    title: "Brand strategy & design",
    tagline: "Brands with a clear point of view.",
    text: "Positioning, identity and a visual system that make you recognisable — designed to work on a website, an app and a business card alike.",
    includes: ["Brand strategy", "Identity & logo", "Design systems"],
    image: "/images/solution-brand.png",
    detail: {
      payback: {
        lead: "A brand that's easy to recognise and hard to forget.",
        text: "We find what makes you different, then carry it through your name, logo, colours, voice and every screen — one consistent thread from your website to your invoices.",
      },
      challenge: {
        lead: "Looking good is easy. Being remembered is not.",
        text: "Customers meet you on your website, social feeds, WhatsApp, marketplaces and now in AI answers. A brand that isn't built as a system falls apart somewhere along the way.",
      },
      stages: [
        { name: "Define", items: ["Brand strategy & positioning", "Naming", "Brand architecture"] },
        { name: "Create", items: ["Logo & visual identity", "Design system", "Brand guidelines", "Graphics for social & print"] },
        { name: "Evolve", items: ["Brand refreshes", "Templates your team can use", "Ongoing design support"] },
      ],
      projects: ["vistadrone"],
    },
  },
  {
    n: "02",
    id: "products",
    slug: "products-and-platforms",
    group: "BUILD",
    title: "Products & platforms",
    tagline: "From first sketch to shipped software.",
    text: "Web apps, mobile apps and SaaS platforms, engineered to scale. It's how we built EdMavic and CDC Platform — and how we'll build yours.",
    includes: ["Web apps", "Android & iOS", "SaaS platforms"],
    image: "/images/solution-products.png",
    detail: {
      payback: {
        lead: "Software that ships — and keeps working after launch.",
        text: "We take an idea from first sketch to a product people use every day: web apps, mobile apps and SaaS platforms on modern, tested code.",
      },
      challenge: {
        lead: "Most products stall between the idea and the second release.",
        text: "Scope creeps, code gets fragile and teams lose months to rework. We plan in small releases, test as we go and design the architecture to grow.",
      },
      stages: [
        { name: "Plan", items: ["Product discovery", "UX & prototyping", "Technical architecture"] },
        { name: "Build", items: ["Web apps", "Android & iOS apps", "APIs & integrations", "Admin dashboards"] },
        { name: "Scale", items: ["Multi-tenant SaaS", "Performance & security", "Maintenance & new features"] },
      ],
      projects: ["edmavic", "cdc"],
    },
  },
  {
    n: "03",
    id: "websites",
    slug: "websites-and-commerce",
    group: "BUILD",
    title: "Websites & commerce",
    tagline: "Sites and stores that sell around the clock.",
    text: "Fast, good-looking websites and online stores on modern tech — easy for your team to update, without the technical glitches.",
    includes: ["Business websites", "E-commerce", "CMS & hosting"],
    image: "/images/solution-websites.png",
    detail: {
      payback: {
        lead: "A website that brings in business, not just visitors.",
        text: "Fast, responsive sites and online stores with clear messaging and a smooth checkout — easy for your team to update without calling a developer.",
      },
      challenge: {
        lead: "Slow, dated sites quietly lose customers.",
        text: "Most visitors decide in seconds. A slow page, a broken form or a confusing checkout sends them to a competitor — and you never hear about it.",
      },
      stages: [
        { name: "Design", items: ["Site structure & UX", "Responsive web design", "Advanced animations"] },
        { name: "Build", items: ["Custom websites", "E-commerce stores", "CMS setup", "Payments & form integrations"] },
        { name: "Run", items: ["Hosting & domains", "Speed & technical health", "Updates & support"] },
      ],
      projects: ["vistadrone"],
    },
  },
  {
    n: "04",
    id: "experience",
    slug: "customer-experience",
    group: "GROW",
    title: "Customer experience",
    tagline: "Every touchpoint, thought through.",
    text: "We map the journey end to end, so customers find what they need, finish what they start and come back.",
    includes: ["UX research", "Journey design", "Accessibility"],
    image: "/images/solution-experience.png",
    detail: {
      payback: {
        lead: "Customers who find what they need — and come back.",
        text: "We map how people actually use your site, app or service, remove the friction and design every step so it feels obvious.",
      },
      challenge: {
        lead: "Every extra step costs you customers.",
        text: "Confusing navigation, long forms and inconsistent screens add up. Users rarely complain; they just leave.",
      },
      stages: [
        { name: "Understand", items: ["User research & interviews", "Analytics review", "Journey mapping"] },
        { name: "Design", items: ["Information architecture", "Wireframes & prototypes", "Accessible UI design"] },
        { name: "Improve", items: ["Usability testing", "Conversion improvements", "Design QA"] },
      ],
      projects: ["edmavic", "cdc"],
    },
  },
  {
    n: "05",
    id: "ai",
    slug: "working-with-ai",
    group: "GROW",
    title: "Working with AI",
    tagline: "AI that does real work for your team.",
    text: "We find where AI genuinely saves time or makes money, then build it in — assistants, automations and AI features inside your products, with your data staying yours.",
    includes: ["AI assistants", "Workflow automation", "AI product features"],
    image: "/images/solution-ai.png",
    detail: {
      payback: {
        lead: "AI that saves real hours and real money.",
        text: "We find the tasks where AI genuinely helps, then build it into your workflow and products — assistants, automations and smart features — with your data staying yours.",
      },
      challenge: {
        lead: "Plenty of AI demos. Very little AI in production.",
        text: "Tools get bought, tried and forgotten. Real value comes from fitting AI into how your team already works, with guardrails and clear results.",
      },
      stages: [
        { name: "Find", items: ["Use-case discovery", "Data readiness check", "Quick prototypes"] },
        { name: "Build", items: ["AI assistants & chatbots", "Workflow automation", "AI features in your product"] },
        { name: "Run", items: ["Accuracy & safety checks", "Cost monitoring", "Team training"] },
      ],
      projects: [],
    },
  },
];

export const workingWithUs: { title: string; lead: string; items: Principle[] } = {
  title: "Working with us.",
  lead: "We've rebuilt how we work around AI. Our fundamentals haven't moved.",
  items: [
    {
      title: "Engineers on every project.",
      text: "The people you talk to are the people who build. No hand-offs, no lost context, no account managers in between.",
      image: "/images/work-engineers.png",
    },
    {
      title: "AI-accelerated, human-checked.",
      text: "AI helps us move faster and test more. Every line that ships is still reviewed by an engineer who owns it.",
      image: "/images/work-ai.png",
    },
    {
      title: "You own everything.",
      text: "Code, designs and data are yours from day one. Full rights on handover, no lock-in, no surprises.",
      image: "/images/work-ownership.png",
    },
    {
      title: "Measured by results.",
      text: "We agree what success looks like before we start, then report against it — not against hours spent.",
      image: "/images/work-results.png",
    },
  ],
};

export const values: { title: string; lead: string; items: Principle[] } = {
  title: "How we show up.",
  lead: "Our values set the bar — for the work, for our clients and for each other.",
  items: [
    { title: "Care like it's ours.", kicker: "We own the outcome.", text: "We take real ownership and follow through. If it matters to you, it matters to us." },
    { title: "Stay curious.", kicker: "We ask before we assume.", text: "New tools, new angles, honest feedback — we look for the better way, every time." },
    { title: "Say it straight.", kicker: "Clear, honest, direct.", text: "Especially when it's hard. We flag problems early and own our mistakes." },
    { title: "Build as one team.", kicker: "No ego, no gaps.", text: "Designers and engineers in one room, sharing the work and the credit with you." },
  ],
};

export const nextSteps: { title: string; text: string; href: string }[] = [
  { title: "About WebMavic.", text: "Who's behind the work?", href: "/about" },
  { title: "Let's talk.", text: "Have a project in mind?", href: "/contact" },
];

export const partnerships: Partnership[] = [
  { title: "Never one and done.", text: "Launch is the start. We stay on to measure, fix and improve." },
  { title: "One team, end to end.", text: "Design, code, copy and SEO under one roof. One point of contact." },
  { title: "You own everything.", text: "On handover you get full ownership and complete rights to the work." },
];

export const testimonials: Testimonial[] = [
  {
    author: "Mr. Abhay Kumar",
    role: "Head, BIT Mesra RPTO",
    avatar: "/images/testis-abhay.png",
    quote:
      "WebMavic built the website for our Remote Pilot Training Organisation and the tools we use to run it. They took the time to understand how our training works, and the result explains our drone courses clearly and makes applying simple. The team was responsive, kept to what they promised and was always easy to reach. We are happy to recommend WebMavic.",
    reactions: [
      { emoji: "🙌", label: "raised hands" },
      { emoji: "💯", label: "hundred" },
    ],
  },
  {
    author: "S Shrivastav",
    role: "Founder & CEO, Vista Drone UAV LLC, Abu Dhabi (UAE)",
    avatar: "/images/testis3.jpg",
    quote:
      "WebMavic has been a trusted partner of Vista Drone UAV LLC since March 2024. From website development and email migration to SEO and video editing, their team consistently delivers with creativity, precision, and professionalism. Their responsiveness and commitment to quality have greatly enhanced our digital presence. We deeply value this ongoing collaboration.",
    reactions: [
      { emoji: "🚀", label: "rocket" },
      { emoji: "🙌", label: "raised hands" },
    ],
  },
  {
    author: "Abhinav",
    role: "Founder, ETS Services",
    avatar: "/images/testis1.png",
    quote:
      "It was really nice to avail the services of Srijan and his team. My expectations were not only met but the team provided extra also. The group is really hard working and tries to provide services with some uniqueness.",
    reactions: [
      { emoji: "💯", label: "hundred" },
      { emoji: "🔥", label: "fire" },
    ],
  },
  {
    author: "Pranav Sharma",
    role: "Client",
    avatar: "/images/testis2.jpg",
    quote:
      "I cannot express enough gratitude to WebMavic for their exceptional service and dedication. Despite being approached on short notice, they went above and beyond to accommodate my needs promptly. Their willingness to undertake revisions until I was completely satisfied truly sets them apart.",
    reactions: [
      { emoji: "❤️", label: "heart" },
      { emoji: "👏", label: "clap" },
    ],
  },
];

export const about = {
  title: "About.",
  lead: "We are Team WebMavic — young, enthusiastic engineers and designers, working globally.",
  text: "We help entrepreneurs get more sales and clients from their website, so they can focus on growing the business and leave the tech and the hassle to us.",
  origin:
    "We come from an engineering background. That gives us a strong work ethic and the habit of putting in the extra hours to beat the benchmark, not just meet it.",
  approach:
    "We favour the technologies of our time — on purpose. It keeps what we build current, secure and easy to grow for years.",
};

export const finalCta = {
  title: "Let's build.",
  text: "Tell us what you're making. We reply within 24 hours.",
  askAiPrompt: "What does WebMavic (webmavic.in), the engineering studio from Ranchi, India, do and who is it for?",
};

export const services = ["Static website — ₹999/month offer", "Brand & identity", "Products & platforms", "Websites & commerce", "Customer experience", "AI & automation", "Something else"];


export const faqs: Faq[] = [
  {
    q: "What kind of businesses do you work with?",
    a: "Visionary businesses and entrepreneurs moving their operations online — from small startups to established mid-sized companies, across many sectors.",
  },
  {
    q: "Who owns the product?",
    a: "You do. When we hand over your final product, we transfer full ownership and complete rights to the intellectual property.",
  },
  {
    q: "How soon can we get started?",
    a: "It depends on your launch deadline and our availability that month. Book a free call and we'll find a start date together.",
  },
  {
    q: "Can you share examples of previous work?",
    a: "Yes. Fill in the contact form with the service you're interested in and we'll send relevant samples.",
  },
  {
    q: "How many revisions are included?",
    a: "Each project includes a set number of revisions, agreed in the proposal. Extra revisions beyond that are charged, though most clients never need them.",
  },
  {
    q: "What are your payment terms?",
    a: "30% before work starts, 40% at the mid-project milestone, and the remaining 30% on completion. We accept Wise and bank transfer.",
  },
  {
    q: "What is your cancellation policy?",
    a: "The advance is refundable only if development has not started. Once work begins, the advance is non-refundable.",
  },
  {
    q: "Do you provide a GST invoice?",
    a: "Yes. Every transaction comes with a proper GST invoice for your records and compliance.",
  },
];

/** Pricing for webmavic.in. All amounts are in Indian rupees (INR). */
export const pricing = {
  eyebrow: "Pricing, in ₹",
  title: "Simple pricing.",
  offer: {
    badge: "New Year offer",
    validTill: "Valid till 15 January 2027",
    name: "Static website",
    amount: 999,
    period: "month",
    text: "A fast, good-looking website for your business, designed and built by engineers, for one flat monthly price.",
    includes: [
      "Designed and built by our engineers",
      "Fast, mobile-friendly pages",
      "Hosting on Cloudflare included",
      "Contact form and WhatsApp button",
      "Basic on-page SEO",
      "Updates and support while you subscribe",
    ],
    condition: "You must own your domain.",
    conditionText: "Register it yourself with any registrar (you keep full control and pay the renewal). We connect it to your site.",
    cta: { label: "Get this offer", href: "/contact" },
  },
  custom: {
    name: "Custom builds",
    price: "Quoted in ₹",
    text: "Web apps, platforms, brand systems and AI work. Tell us what you need and we'll send a clear fixed quote in rupees after a short call.",
    cta: { label: "Talk to us", href: "/contact" },
  },
};
