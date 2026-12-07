import { profile } from "./profile";

/** Canonical origin. Override with NEXT_PUBLIC_SITE_URL at build time. */
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pichet.dev";

export const site = {
  url: rawSiteUrl.replace(/\/+$/, ""),
  title: `${profile.name} — ${profile.role}`,
  shortTitle: `${profile.displayName.toUpperCase()} — ${profile.concept}`,
  description:
    "Hoeun Pichet is a software engineer in Phnom Penh, Cambodia, working on enterprise web applications, backend APIs and security-oriented software. Projects in Next.js, TypeScript, Java and Spring Boot.",
  locale: "en_US",
  themeColor: { dark: "#060607", light: "#F4F1EC" },
} as const;
