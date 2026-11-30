/**
 * All editable site content lives here. Change text, projects, stats and people in this file only.
 * Images: /images/* are real; /placeholder/* are stand-ins listed in public/placeholder/README.md.
 */
import type {
  Capability,
  Cta,
  Faq,
  MarqueeItem,
  Member,
  NavItem,
  Partnership,
  Phase,
  Product,
  Project,
  Social,
  Stat,
  Testimonial,
} from "./types";

export const site = {
  name: "WebMavic",
  url: "https://webmavic.com",
  tagline: "An engineering studio that builds its own products — and builds yours.",
  description:
    "WebMavic is an engineering-led digital studio from Ranchi, India. We design and build websites, apps and software — and we ship our own products, EdMavic and CDC Platform.",
  email: "srijan@webmavic.com",
  whatsapp: "+917979772017",
  whatsappDisplay: "+91 79797 72017",
  location: "Ranchi, India — working globally",
  coords: "RANCHI 23.34° N",
  system: "WEBMAVIC / SYSTEM V2.0",
  /** Year founded. Leave undefined until confirmed; the EST. label hides itself. */
  established: undefined as number | undefined,
  credential: "Built by BIT Mesra engineers",
  socials: [] as Social[],
};

export const nav: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Products", href: "/#products" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

export const hero = {
  eyebrow: "WEBMAVIC — BY BIT MESRA ENGINEERS",
  title: "Engineered for growth.",
  subhead: "Websites, apps and software for ambitious businesses — designed, built and shipped by engineers.",
  primary: { label: "See our work", href: "/#work" } satisfies Cta,
  secondary: { label: "Book a call", href: "/contact" } satisfies Cta,
};

export const showreel = {
  poster: "/placeholder/showreel-poster.svg",
  /** Drop a looping reel at public/placeholder/showreel.mp4 and set this to its path. */
  video: undefined as string | undefined,
  label: "Products and client work, in motion.",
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
    slug: "edmavic",
    name: "EdMavic",
    kind: "product",
    categories: ["Product"],
    tags: ["Product", "ERP"],
    summary: "Our university and college ERP. Attendance, fees, exams, hostel, transport and more — one login for the whole campus.",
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
    desktopImage: "/placeholder/cdc-dashboard.png",
    mobileImage: "/placeholder/cdc-mobile.svg",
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
    demoUrl: "https://cdc-placement.vercel.app/login",
    screenshot: "/placeholder/cdc-dashboard.png",
    screenshotAlt: "CDC Platform admin command center with student, drive and offer counts and the placement funnel",
  },
];

export const stats: Stat[] = [
  { value: 40, suffix: "+", label: "Projects shipped", placeholder: true },
  { value: 25, suffix: "+", label: "Clients served", placeholder: true },
  { value: 3, suffix: "+", label: "Years building", placeholder: true },
  { value: 2, label: "Products live", placeholder: false },
];

export const phases: Phase[] = [
  {
    n: "01",
    title: "Discover",
    text: "We learn the business before we touch the pixels. Goals, users, constraints — written down and agreed.",
    image: "/placeholder/phase-01-discover.svg",
  },
  {
    n: "02",
    title: "Design",
    text: "Structure first, then style. You see real screens early and often, not a big reveal at the end.",
    image: "/placeholder/phase-02-design.svg",
  },
  {
    n: "03",
    title: "Engineer",
    text: "Modern, tested code built to last. Fast pages, clean handover, no glitches waiting in production.",
    image: "/placeholder/phase-03-engineer.svg",
  },
  {
    n: "04",
    title: "Launch & Grow",
    text: "We ship, measure and improve. Most of our clients stay with us long after launch.",
    image: "/placeholder/phase-04-launch.svg",
  },
];

export const solutionsIntro = "Engineering-led. Design-obsessed. Built to grow with you.";

export const capabilities: Capability[] = [
  {
    n: "01",
    id: "web-design",
    group: "BUILD",
    title: "Web Design",
    tagline: "Websites that sell, not just sit there.",
    text: "We design and develop powerful websites that not only catch attention but also bring money into your account.",
    includes: ["Advanced animations", "Responsive web design", "Design systems"],
    image: "/placeholder/capability-web-design.svg",
  },
  {
    n: "02",
    id: "web-development",
    group: "BUILD",
    title: "Web Development",
    tagline: "Built fast. Runs without glitches.",
    text: "Static or dynamic, we deliver the website you want without technical glitches. Smooth-running, fast and easy to grow.",
    includes: ["Latest technologies", "Custom features", "Web apps"],
    image: "/placeholder/capability-web-development.svg",
  },
  {
    n: "03",
    id: "app-development",
    group: "BUILD",
    title: "App Development",
    tagline: "Apps people keep on their phone.",
    text: "From a startup's first app to an enterprise's mobile presence — apps that drive engagement and growth.",
    includes: ["Android applications", "iOS applications", "Cross-platform"],
    image: "/placeholder/capability-app-development.svg",
  },
  {
    n: "04",
    id: "graphic-design",
    group: "BRAND",
    title: "Brand & Graphic Design",
    tagline: "A brand people recognise at a glance.",
    text: "Ideas turned into visuals with creativity and precision. A brand people recognise and trust.",
    includes: ["Creative visual solutions", "Tailored design for impact", "Brand identity"],
    image: "/placeholder/capability-graphic-design.svg",
  },
  {
    n: "05",
    id: "copywriting",
    group: "BRAND",
    title: "Copywriting",
    tagline: "Words that earn trust in one read.",
    text: "Copy that blends human emotion with the real benefits of your service. Instant credibility people trust.",
    includes: ["Website copy", "Product messaging", "Sales pages"],
    image: "/placeholder/capability-copywriting.svg",
  },
  {
    n: "06",
    id: "seo",
    group: "GROW",
    title: "SEO",
    tagline: "Found by the people looking for you.",
    text: "We optimise websites to rank higher on search engines and bring in targeted traffic that converts.",
    includes: ["Technical SEO", "On-page optimisation", "Search strategy"],
    image: "/placeholder/capability-seo.svg",
  },
];

export const partnerships: Partnership[] = [
  { title: "Never one and done.", text: "Launch is the start. We stay on to measure, fix and improve." },
  { title: "One team, end to end.", text: "Design, code, copy and SEO under one roof. One point of contact." },
  { title: "You own everything.", text: "On handover you get full ownership and complete rights to the work." },
];

export const testimonials: Testimonial[] = [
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

export const team: Member[] = [
  { name: "Kumar Srijan", role: "Founder", avatar: "/images/srijan.jpg", line: "Runs the studio and every client relationship." },
  { name: "Ashish Anand", role: "Design Lead", avatar: "/images/ashish.jpg", line: "Owns how everything we ship looks and feels." },
  { name: "Rakshit Raj", role: "Tech Lead", avatar: "/images/rakshit.jpg", line: "Owns architecture and engineering quality." },
  { name: "Aquib Alam", role: "Developer", avatar: "/images/akib.jpg", line: "Builds the features that ship every week." },
];

export const about = {
  title: "About.",
  lead: "We are Team WebMavic — young, enthusiastic engineers and designers, working globally.",
  text: "We help entrepreneurs get more sales and clients from their website, so they can focus on growing the business and leave the tech and the hassle to us.",
  origin:
    "We come from an engineering background at BIT Mesra. That gives us a strong work ethic and the habit of putting in the extra hours to beat the benchmark, not just meet it.",
  approach:
    "We favour the technologies of our time — on purpose. It keeps what we build current, secure and easy to grow for years.",
};

export const finalCta = {
  title: "Let's build.",
  text: "Tell us what you're making. We reply within 24 hours.",
  askAiPrompt: "What does WebMavic (webmavic.com), the engineering studio from Ranchi, India, do and who is it for?",
};

export const budgets = ["Under ₹1L / $1.2k", "₹1–3L / $1.2–3.6k", "₹3–8L / $3.6–10k", "₹8L+ / $10k+", "Not sure yet"];

export const foundVia = ["Google", "Referral", "LinkedIn", "Instagram", "AI assistant", "Other"];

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
