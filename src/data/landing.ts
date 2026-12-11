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
    title: "AI features that survive production",
    description:
      "LLM-powered features built like the rest of your product: tested, monitored, and triaged fast when they misbehave.",
  },
  {
    title: "Product builds, end to end",
    description:
      "From the domain model to the screen your users touch: web, internal tools or mobile. Shipped in small, working increments.",
  },
  {
    title: "Architecture that can change its mind",
    description:
      "Modular monoliths, vertical slices and DDD. Structures that keep evolving without piling up technical debt.",
  },
  {
    title: "AI in your team’s dev loop",
    description:
      "Turn code review, test generation and repetitive chores into prompts and pipelines your engineers actually use.",
  },
];

export const JOBS = [
  {
    start: "2023-12",
    end: null,
    company: "iPractice",
    url: "https://ipractice.com",
    place: "Amsterdam",
    role: "Senior Full Stack Developer · Production AI Platforms & Products",
  },
  {
    start: "2021-04",
    end: "2023-11",
    company: "Apiumhub",
    url: "https://apiumhub.com",
    place: "A Coruña",
    role: "Senior Full Stack Developer",
  },
  {
    start: "2018-09",
    end: "2021-04",
    company: "Glownexus",
    url: "https://www.glownexus.com/",
    place: "Budapest",
    role: "Full Stack Developer",
  },
  {
    start: "2016-05",
    end: "2018-09",
    company: "Atos Consulting",
    url: "https://atos.net/en/",
    place: "Budapest",
    role: "Junior/Medior .NET Developer",
  },
];
