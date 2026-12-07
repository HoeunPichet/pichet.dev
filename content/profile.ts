import type { Evidence } from "./types";

export const profile = {
  name: "Hoeun Pichet",
  displayName: "Pichet",
  role: "Software Engineer",
  location: "Phnom Penh, Cambodia",
  locality: "Phnom Penh",
  countryCode: "KH",
  concept: "Beyond the Code",
  tagline: "Building reliable systems. Creating meaningful digital experiences.",
  heroLine: "Engineering systems. Creating experiences.",
  intro:
    "Software engineer in Phnom Penh, working across frontend and backend on enterprise software, security-oriented products and the systems that connect them.",
  about: [
    "I am a software engineer based in Cambodia. I like the part of the job where a vague problem becomes a reliable system: the questions, the trade-offs, the boundaries between services, and the details that make a product feel considered.",
    "My work spans frontend development, backend engineering, enterprise software, cybersecurity and system integration. I keep exploring how architecture, collaboration and artificial intelligence can change the way teams build software, without giving up the understanding that makes software trustworthy.",
  ],
  interests: [
    "Full-stack application development",
    "Backend engineering and API design",
    "Frontend architecture",
    "Enterprise and security-oriented software",
    "Microservices and distributed systems",
    "Database design",
    "AI-assisted software development",
    "Software architecture",
  ],
  values: [
    "Engineering excellence",
    "Maintainable architecture",
    "Teamwork and clear communication",
    "Continuous improvement",
    "Practical innovation",
    "Responsible use of AI",
    "Software that solves real problems",
  ],
  evidence: {
    source: "Owner-provided brief (Dec 2026); location matches the public GitHub profile",
  } satisfies Evidence,
} as const;
