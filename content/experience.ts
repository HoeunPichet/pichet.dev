import type { Evidence } from "./types";

export type Experience = {
  organisation: string;
  organisationNote: string;
  role: string;
  product: string;
  productNote: string;
  period: string;
  summary: string;
  areas: { title: string; body: string }[];
  practices: string[];
  evidence: Evidence;
};

/**
 * Public-safe description only. No internal architecture, endpoints,
 * specifications, customer information or security findings belong here.
 */
export const experience: Experience = {
  organisation: "HUNESION",
  organisationNote:
    "Hunesion Cambodia, the Phnom Penh engineering team working with Hunesion Co., Ltd. (Seoul) on enterprise cybersecurity software.",
  role: "Software Engineer",
  product: "Filtered WAF",
  productNote:
    "A web application firewall product. I contribute to both its management web console and its management API.",
  period: "Current",
  summary:
    "I contribute to the Manager Web and Manager API of Filtered WAF: the interfaces and services administrators use to configure and operate the product. The work sits where security, enterprise UX and system integration meet.",
  areas: [
    {
      title: "Enterprise web application",
      body: "Building management screens that stay clear under complex configuration, with consistent states for loading, empty, error and success.",
    },
    {
      title: "Backend API implementation",
      body: "Implementing management API endpoints with input validation, consistent error handling and predictable behaviour.",
    },
    {
      title: "API contract integration",
      body: "Keeping frontend and backend aligned through shared contracts so both sides change together instead of drifting apart.",
    },
    {
      title: "Permission-aware interfaces",
      body: "Designing UI that reflects what each user is allowed to see and do, rather than hiding authorization in one place.",
    },
    {
      title: "Security-oriented development",
      body: "Treating validation, authorization and safe failure as product requirements, not as later hardening.",
    },
    {
      title: "Quality and collaboration",
      body: "Code review, automated testing and GitHub-based workflows, coordinated across a distributed team.",
    },
  ],
  practices: [
    "Code review",
    "Automated testing",
    "GitHub pull-request workflow",
    "Engineering coordination",
    "AI-assisted engineering",
  ],
  evidence: {
    source:
      "Owner-provided brief; organisation and product publicly described on cambodia-portfolio.vercel.app. Start date not published — needs confirmation.",
  },
};

/** Illustrative only. Not the product's real architecture. */
export const conceptualLayers = [
  { id: "client", label: "Administrator", detail: "Browser" },
  { id: "web", label: "Management web", detail: "Permission-aware UI" },
  { id: "contract", label: "API contract", detail: "Shared, versioned shapes" },
  { id: "api", label: "Management API", detail: "Validation · authorization" },
  { id: "runtime", label: "Protection runtime", detail: "Policies applied to traffic" },
] as const;
