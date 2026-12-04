export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  motif: "boardwalk" | "spiral" | "shield";
}

export interface ProjectItem {
  id: string;
  name: string;
  category: "Digital Presence" | "Performance & Growth" | "Creative Solutions";
  summary: string;
  tags: string[];
  palette: [string, string, string];
  photo?: string;
  accentLabel: string;
  metrics: { label: string; value: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  body: string[];
  type: string;
  categories: string[];
  date: string;
  readTime: string;
  palette: [string, string];
  photo?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  company: string;
  monogram: string;
}

export interface BondPillar {
  id: string;
  title: string;
  description: string;
  caption: string;
  palette: [string, string, string];
  photo?: string;
}

export const SITE_BRAND = {
  name: "Agats",
  wordmark: "agats",
  taglineLine1: "Crafted from Papua,",
  taglineLine2: "bold motion DNA",
  phonetic: "[ah-gahts] noun ● Papua",
  definitionPrefix: "The name ",
  definitionWord: "agats",
  definitionMiddle: " honors the boardwalk town of ",
  definitionAccent: "Asmat, South Papua",
  definitionSuffix: "—where wooden bridges and timeless craft connect communities.",
  transitionLine1: "CRAFTED FROM PAPUA",
  transitionLine2: "BOLD MOTION DNA",
};

export const HERO_WORDS = ["all-in-one", "creative", "digital", "branding"];

export const SERVICES: ServiceItem[] = [
  {
    id: "performance-growth",
    title: "Performance & Growth",
    description:
      "We track, measure, and optimize every touchpoint to build durable momentum.",
    tags: [
      "Digital advertising strategy",
      "Analytics & reporting",
      "Campaign tracking & optimization",
      "Conversion rate optimization (CRO)",
      "SEO",
      "Email marketing",
      "Web design & development",
    ],
    motif: "spiral",
  },
  {
    id: "creative-solutions",
    title: "CREATIVE SOLUTIONS",
    description:
      "We help you define who you are, what you stand for, and how to express it boldly.",
    tags: [
      "Brand identity",
      "Social media presence strategy",
      "Creative concepts",
      "ATL & OOH campaigns",
      "Integrated campaigns",
    ],
    motif: "shield",
  },
  {
    id: "digital-presence",
    title: "Digital Presence",
    description:
      "We connect your brand with the right audience through thoughtful digital storytelling.",
    tags: [
      "Social media management",
      "Content creation",
      "Community management",
      "Influencer marketing",
      "Digital campaigns",
      "Online & offline activations",
    ],
    motif: "boardwalk",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "client-one",
    photo: "photo-1496181133206-80ce9b88a853",
    name: "CLIENT ONE",
    category: "Digital Presence",
    summary:
      "We built a playful, instantly recognizable digital identity for Client One. Through expressive visuals, crisp copywriting, and curated creator partnerships, we turned everyday moments into a memorable brand launch.",
    tags: [
      "Social Media",
      "Influencer Marketing",
      "Creative Concepts",
      "Digital Advertising",
      "Creative Campaigns",
      "Copywriting",
      "Graphic Design",
    ],
    palette: ["#DCECE4", "#B8D9CA", "#0F7A55"],
    accentLabel: "BRAND LAUNCH 01",
    metrics: [
      { label: "Campaign Reach", value: "2.4M+" },
      { label: "Engagement Lift", value: "+64%" },
    ],
  },
  {
    id: "client-two",
    photo: "photo-1760180139823-527522243bae",
    name: "CLIENT TWO",
    category: "Creative Solutions",
    summary:
      "Following the rebrand of Client Two, we designed an integrated awareness campaign built to make community impact visible and deeply human across digital channels, press, and out-of-home formats.",
    tags: [
      "Creative Concepts",
      "Creative Campaigns",
      "PR",
      "Graphic Design",
      "OOH",
      "Social Media",
      "Digital Advertising",
    ],
    palette: ["#F9E2EC", "#F4C4D8", "#FF9EC4"],
    accentLabel: "AWARENESS 02",
    metrics: [
      { label: "Volunteer Signups", value: "3.1x" },
      { label: "Earned Media", value: "48 Stories" },
    ],
  },
  {
    id: "client-three",
    photo: "photo-1743228672550-8b8f22cf0031",
    name: "CLIENT THREE",
    category: "Performance & Growth",
    summary:
      "For Client Three's multi-market retail ecosystem, we paired always-on performance funnels with sharp editorial storytelling—driving measurable e-commerce growth and sustained brand loyalty.",
    tags: [
      "Social Media",
      "Digital Advertising",
      "E-Commerce",
      "Copywriting",
      "Content Creation",
      "Creative Campaigns",
      "Graphic Design",
    ],
    palette: ["#E3EDE8", "#C3DDD0", "#0F7A55"],
    accentLabel: "RETAIL GROWTH 03",
    metrics: [
      { label: "ROAS Improvement", value: "+42%" },
      { label: "Repeat Orders", value: "+29%" },
    ],
  },
];

export const CLIENT_LOGOS = [
  { name: "NORTHLINE", style: "pill" as const },
  { name: "KINETA", style: "bubble" as const },
  { name: "SOLARIS", style: "arc" as const },
  { name: "VELOUR", style: "box" as const },
  { name: "CRESTED", style: "dot" as const },
  { name: "MONOLITH", style: "underline" as const },
  { name: "LUMINA", style: "pill" as const },
  { name: "VERDANT", style: "arc" as const },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "“A HIGHLY PROFESSIONAL AND SKILLED TEAM WHOSE COMMUNICATION IS WARM AND APPROACHABLE. FROM THE START, THEY BUILT TRUST AND CREATED A SENSE OF CLARITY WHILE KEEPING A FRIENDLY, HUMAN APPROACH. WE TRULY FELT LIKE PARTNERS, NOT JUST CLIENTS.”",
    author: "ELENA K., CLIENT ONE",
    company: "CLIENT ONE",
    monogram: "C1",
  },
  {
    id: "t-2",
    quote:
      "“THE COLLABORATION WAS MARKED BY HIGH-QUALITY, THOUGHTFUL, AND TIMELY DELIVERY ACROSS EVERY MILESTONE. COMMUNICATION WAS FAST AND TRANSPARENT, BUILT ON MUTUAL TRUST AND A CLEAR FOCUS ON MEASURABLE OUTCOMES.”",
    author: "MARKO V., CLIENT TWO",
    company: "CLIENT TWO",
    monogram: "C2",
  },
  {
    id: "t-3",
    quote:
      "“THEIR ABILITY TO PAIR SHARP ANALYTICS WITH BOLD CREATIVE DIRECTION CHANGED HOW WE LAUNCH CAMPAIGNS. EVERY SPRINT FELT ENERGIZED, DECISIVE, AND ROOTED IN REAL AUDIENCE INSIGHT.”",
    author: "SARA M., CLIENT THREE",
    company: "CLIENT THREE",
    monogram: "C3",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "peak-season-starts-early",
    photo: "photo-1551288049-bebda4e38f71",
    title: "Peak Season Starts in October: What Our Data Taught Us",
    excerpt:
      "Seasonal campaigns now stretch from early autumn through December. Seven lessons from our ad and analytics data, and how smarter attribution changes how teams read results.",
    body: [
      "Waiting until late November to warm up acquisition audiences means paying peak CPMs for cold traffic. Across multi-market retail accounts, early upper-funnel touchpoints in October consistently lowered blended CPA by more than a fifth.",
      "High-intent shoppers research earlier, compare offers across channels, and convert faster when creative sequencing aligns with search and email reminders.",
      "Build modular creative sprints six weeks ahead, lock measurement hygiene early, and reserve budget flexibility for breakout cohorts.",
    ],
    type: "Blog",
    categories: ["Digital Advertising", "AI"],
    date: "Oct 2026",
    readTime: "5 min read",
    palette: ["#B8DFCE", "#FF9EC4"],
  },
  {
    id: "transparent-ai-creative-guidelines",
    photo: "photo-1677442136019-21780ecad995",
    title: "Navigating Transparent Creative Standards in Modern Marketing",
    excerpt:
      "Clear labeling and responsible workflows build lasting audience trust as synthetic media becomes part of everyday production pipelines.",
    body: [
      "Audience trust is earned through clarity. Teams that establish transparent creative disclosure rules early avoid last-minute compliance bottlenecks.",
      "Documenting where assistive tools accelerate ideation versus where human art direction leads keeps brand voices distinctive and unmistakable.",
    ],
    type: "Blog",
    categories: ["Marketing", "AI"],
    date: "Sep 2026",
    readTime: "4 min read",
    palette: ["#F9C5DA", "#A8D5C2"],
  },
  {
    id: "inside-agats-leadership",
    photo: "photo-1573496359142-b8d87734a5a2",
    title: "From First Brief to Agats Lead: Building a 15-Year Craft",
    excerpt:
      "Lessons in curiosity, resilience, and nurturing multidisciplinary teams that care deeply about both craft and outcomes.",
    body: [
      "Great agencies are rarely built overnight. They grow out of hundreds of honest client conversations, brave creative pivots, and a culture where junior voices are heard in the room.",
      "When strategists, motion designers, and media buyers share one table from day one, ideas stay cohesive from pitch deck to live launch.",
    ],
    type: "Blog",
    categories: ["Marketing"],
    date: "Aug 2026",
    readTime: "6 min read",
    palette: ["#C8E4D7", "#FFB6D3"],
  },
  {
    id: "organic-vs-paid-social",
    photo: "photo-1724862936518-ae7fcfc052c1",
    title: "Organic Social vs. Paid Social: Stop Choosing Sides",
    excerpt:
      "Why the strongest brands treat community storytelling and paid amplification as two halves of the exact same engine.",
    body: [
      "Organic content reveals what resonates naturally with your audience; paid media turns those proven narratives into predictable reach.",
      "Testing hooks organically before scaling spend cuts creative waste and keeps feeds feeling human instead of transactional.",
    ],
    type: "Blog",
    categories: ["Social Media", "Digital Advertising"],
    date: "Jul 2026",
    readTime: "4 min read",
    palette: ["#F7D1E1", "#8AC9AE"],
  },
  {
    id: "century-of-marketing-craft",
    photo: "photo-1505682634904-d7c8d95cdc50",
    title: "A Century of Change: How Storytelling Evolves Next",
    excerpt:
      "From print posters to interactive motion systems, the mediums keep shifting—yet human connection stays at the center.",
    body: [
      "Every generation of tools promised to automate persuasion, yet the work people remember still hinges on empathy, timing, and distinct visual rhythm.",
      "The next chapter belongs to teams fluent in both kinetic design craft and real-time behavioral signals.",
    ],
    type: "Blog",
    categories: ["Marketing"],
    date: "Jun 2026",
    readTime: "5 min read",
    palette: ["#A8D5C2", "#FF9EC4"],
  },
  {
    id: "bond-behind-brand-success",
    photo: "photo-1522071820081-009f0129c71c",
    title: "Introducing Agats: The Bond Behind Brand Success",
    excerpt:
      "A closer look at why we unite strategy, design, motion, and performance under one roof for ambitious partners.",
    body: [
      "Siloed agencies create fragmented brand experiences. We built Agats so research, identity, motion, and growth speak the same language.",
      "Every engagement starts with listening closely and ends with work that moves both culture and business metrics.",
    ],
    type: "Blog",
    categories: ["Marketing"],
    date: "May 2026",
    readTime: "3 min read",
    palette: ["#FBC9DD", "#B8DFCE"],
  },
  {
    id: "reciprocity-in-brand-design",
    photo: "photo-1512909006721-3d6018887383",
    title: "Reciprocity in Marketing: Giving Value Before Asking",
    excerpt:
      "How generous experiences, useful content, and thoughtful micro-interactions earn lasting brand preference.",
    body: [
      "When a brand teaches, entertains, or simplifies someone's day without demanding immediate conversion, audiences remember how it felt.",
      "Generosity compounds over time into higher organic recall and stronger customer advocacy.",
    ],
    type: "Blog",
    categories: ["Marketing", "Social Media"],
    date: "Apr 2026",
    readTime: "4 min read",
    palette: ["#DCECE4", "#FF9EC4"],
  },
  {
    id: "motion-systems-for-web-brands",
    photo: "photo-1626785774625-ddcddc3445e9",
    title: "Motion Systems That Feel Effortless on Every Screen",
    excerpt:
      "Why disciplined timing curves and restrained scroll choreography outperform flashy effects every single time.",
    body: [
      "Good motion guides attention without calling attention to itself. Centralizing durations, easings, and staggers keeps an entire product feeling cohesive.",
      "Always pair scroll choreography with reduced-motion fallbacks so every visitor gets a smooth, legible experience.",
    ],
    type: "Blog",
    categories: ["Marketing", "AI"],
    date: "Mar 2026",
    readTime: "5 min read",
    palette: ["#A8D5C2", "#FF9EC4"],
  },
  {
    id: "creative-testing-at-scale",
    photo: "photo-1572044162444-ad60f128bdea",
    title: "Creative Testing at Scale Without Losing Brand Soul",
    excerpt:
      "Structuring modular ad concepts so performance data informs art direction instead of flattening it.",
    body: [
      "High-performing campaigns test bold hooks and fresh visual angles—not tiny button color tweaks.",
      "When media buyers and art directors review weekly signal decks together, creative quality compounds fast.",
    ],
    type: "Blog",
    categories: ["Digital Advertising", "Social Media"],
    date: "Feb 2026",
    readTime: "4 min read",
    palette: ["#F4C4D8", "#9AD1BA"],
  },
  {
    id: "building-brand-memory-structures",
    photo: "photo-1763705857736-2b4f16a33758",
    title: "Distinctive Assets: How Audiences Remember You in Two Seconds",
    excerpt:
      "Color, silhouette, typography, and signature motion cues do the heavy lifting long before someone reads your tagline.",
    body: [
      "Consistent visual codes—like a bold hue, recognizable shape language, or unmistakable kinetic rhythm—make every impression work harder.",
      "Audit your touchpoints quarterly so every channel reinforces the same unmistakable brand signature.",
    ],
    type: "Blog",
    categories: ["Marketing"],
    date: "Jan 2026",
    readTime: "4 min read",
    palette: ["#C8E4D7", "#F9C5DA"],
  },
];

export const BOND_PILLARS: BondPillar[] = [
  {
    id: "curious",
    photo: "photo-1762380137576-1c696108f6e9",
    title: "CURIOUS BE(E)INGS",
    description:
      "What connects us is curiosity. It keeps us moving, learning, and exploring fresh directions. We do our best work when we share, question, and build something meaningful together.",
    caption: "EXPLORATION 01",
    palette: ["#E6EDE8", "#C8DBD1", "#FF9EC4"],
  },
  {
    id: "diverse",
    photo: "photo-1758691736975-9f7f643d178e",
    title: "DIVERSE BUNCH",
    description:
      "We are strategists, creatives, motion engineers, and analysts. Each of us brings a distinct perspective—listening closely so the strongest ideas surface as one.",
    caption: "COLLABORATION 02",
    palette: ["#F9E2EC", "#F3C3D7", "#0F7A55"],
  },
  {
    id: "built",
    photo: "photo-1669225313299-dcae29b817e8",
    title: "BUILT TO MATTER",
    description:
      "Everything we create has a purpose. From first concept to final interaction, we focus on work that moves the needle for brands, people, and craft alike.",
    caption: "IMPACT 03",
    palette: ["#DCECE4", "#B8D9CA", "#1D2B25"],
  },
  {
    id: "click",
    photo: "photo-1752650735509-58f11eaa2e10",
    title: "TOGETHER, WE CLICK",
    description:
      "We care deeply about what we do and who we build with. Strong bonds make everything flow better—turning brave ideas into solutions that truly work.",
    caption: "PARTNERSHIP 04",
    palette: ["#F3F0EA", "#D5E3DC", "#FF9EC4"],
  },
];

export const NAV_LINKS = [
  { label: "ABOUT", href: "/about/" },
  { label: "BLOG", href: "/blog/" },
  { label: "WORK", href: "/work/" },
  { label: "CONTACT", href: "/contact/" },
];

/* ------------------------------------------------------------------ */
/* Pricing (About page). Prices are starting points in IDR; edit here. */
/* ------------------------------------------------------------------ */
export type PricingTone = "cream" | "emerald" | "pink";

export type PricingPlan = {
  id: string;
  name: string;
  forWho: string;
  price: string;
  priceNote: string;
  timeline: string;
  features: string[];
  tone: PricingTone;
  badge?: string;
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    forWho: "A sharp one-page landing for launches, events, and new businesses.",
    price: "IDR 3.5M",
    priceNote: "starting from",
    timeline: "1–2 weeks",
    tone: "cream",
    features: [
      "One-page responsive landing",
      "Layout and copy direction",
      "WhatsApp or contact form",
      "Basic SEO and speed setup",
      "1 revision round",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    forWho: "A full company website your team can update on its own.",
    price: "IDR 8.5M",
    priceNote: "starting from",
    timeline: "3–5 weeks",
    tone: "emerald",
    badge: "Most loved",
    features: [
      "Up to 8 custom-designed pages",
      "CMS so you can edit content",
      "Motion and micro-interactions",
      "SEO and analytics setup",
      "3 revision rounds",
      "1 month free maintenance",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    forWho: "Custom web apps, online stores, and products built to scale.",
    price: "IDR 25M",
    priceNote: "starting from",
    timeline: "6–12 weeks",
    tone: "pink",
    features: [
      "UX research and clickable prototype",
      "Custom web app or e-commerce",
      "Payment, dashboard, and API integration",
      "Performance and security hardening",
      "3 months priority support",
    ],
  },
];

export const PRICING_ADDONS: { name: string; price: string }[] = [
  { name: "Maintenance and updates", price: "IDR 750K / month" },
  { name: "Brand identity kit", price: "IDR 3M" },
  { name: "SEO content, 4 articles", price: "IDR 1.5M / month" },
  { name: "Extra page", price: "IDR 750K" },
];
