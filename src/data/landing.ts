export const CONTACT_EMAIL = "daniel.adam.agg@proton.me";

export const NAV_LINKS = [
  { href: "/#services", label: "what I do" },
  { href: "/#work", label: "work" },
  { href: "/#about", label: "about" },
  { href: "/#contact", label: "contact" },
];

export const SOCIAL_LINKS = [
  { href: "https://github.com/danielagg", label: "github" },
  { href: "https://www.linkedin.com/in/danielagg/", label: "linkedin" },
  { href: "https://x.com/a13dan", label: "x" },
];

/** The steps of the fake `agg ship` run in the hero. */
export const SHIP_STEPS = [
  { what: "model the domain", how: "DDD" },
  { what: "slice it vertically", how: "modular monolith" },
  { what: "wire up the LLM", how: "tests · monitoring" },
  { what: "merge to trunk", how: "behind a flag" },
  { what: "deploy", how: "azure · aws" },
];

export const COMPANIES = ["iPractice", "Apiumhub", "Glownexus", "Atos Consulting"];

export const SERVICES = [
  {
    title: "AI products & workflows",
    description:
      "Software built with models, retrieval, agents, and tool calling. Wired into your existing codebase and real workflows, past the prototype stage.",
  },
  {
    title: "AI platform & operations",
    description:
      "The engineering around the model: evals, security, observability, deployment, scaling, and cost control so your AI systems stay predictable in production.",
  },
  {
    title: "Full-stack product engineering",
    description:
      "End-to-end delivery for web and B2B software, from domain design to UI. I work in whatever stack fits your team: .NET, TypeScript, Go, Python, or Rust.",
  },
  {
    title: "Architecture & cloud delivery",
    description:
      "Event-driven systems, identity, CI/CD, and production ops on Azure or AWS. Experience scaling enterprise platforms, including a B2B system for 20,000+ suppliers.",
  },
];

export const FEATURED_WORK: {
  name: string;
  domain: string;
  url: string;
  tagline: string;
  description: string;
}[] = [
  {
    name: "Bonuur",
    domain: "bonuur.nl",
    url: "https://bonuur.nl/",
    tagline: "Time tracking, receipts, and mileage for Dutch freelancers and small teams.",
    description:
      "Log hours with manual entry or a live timer, upload receipts with Dutch BTW rates, and track kilometers — then export CSV, Excel, PDF timesheets, and a zip archive for your boekhouder.",
  },
  {
    name: "Metgeregeld",
    domain: "metgeregeld.nl",
    url: "https://metgeregeld.nl/",
    tagline: "Bookings without the hassle, for small businesses.",
    description:
      "Built for businesses that work by appointment. Set your availability, share a link or embed it in your site, and manage bookings and customers in one place.",
  },
];

export const JOBS: {
  start: string;
  end: string | null;
  company: string;
  url: string;
  role: string;
  focus?: string;
}[] = [
  {
    start: "2023-12",
    end: null,
    company: "iPractice",
    url: "https://ipractice.com",
    role: "Senior Full Stack Developer",
    focus: "Production AI Platforms & Products",
  },
  {
    start: "2021-04",
    end: "2023-11",
    company: "Apiumhub",
    url: "https://apiumhub.com",
    role: "Senior Full Stack Developer",
  },
  {
    start: "2018-09",
    end: "2021-04",
    company: "Glownexus",
    url: "https://www.glownexus.com/",
    role: "Full Stack Developer",
  },
  {
    start: "2016-05",
    end: "2018-09",
    company: "Atos Consulting",
    url: "https://atos.net/en/",
    role: "Junior/Medior .NET Developer",
  },
];
