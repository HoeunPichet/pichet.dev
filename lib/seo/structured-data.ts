import { education } from "@/content/education";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { socials } from "@/content/socials";
import type { Project } from "@/content/types";

/**
 * Person structured data. Only verified facts: no employer dates or
 * credentials that are not confirmed. Education is owner-confirmed.
 */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: profile.name,
    alternateName: profile.displayName,
    jobTitle: profile.role,
    url: `${site.url}/`,
    image: `${site.url}/og.png`,
    email: `mailto:${socials.find((s) => s.id === "email")?.handle ?? ""}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.locality,
      addressCountry: profile.countryCode,
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: education.school,
      alternateName: education.shortName,
      url: education.url,
    },
    sameAs: socials.filter((s) => s.id !== "email" && !s.evidence.review).map((s) => s.href),
    knowsAbout: [
      "Software engineering",
      "Full-stack web development",
      "Backend API design",
      "Next.js",
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Microservices",
      "AI-assisted software development",
    ],
  };
}

export function projectJsonLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.name,
    description: p.summary,
    codeRepository: p.repository,
    programmingLanguage: p.stack.slice(0, 4),
    dateCreated: p.year,
    author: { "@id": `${site.url}/#person` },
    url: `${site.url}/projects/${p.slug}/`,
  };
}

/** Serialises JSON-LD safely for an inline script (no "</script>" breakout). */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
