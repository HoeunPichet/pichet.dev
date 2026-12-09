import { describe, expect, it } from "vitest";
import { projects, labProjects } from "@/content/projects";
import { skillDomains, publishedSkillDomains } from "@/content/skills";
import { socials, EMAIL } from "@/content/socials";
import { chapters, navItems } from "@/content/chapters";
import { journey } from "@/content/journey";
import { mailtoHref, safeExternalUrl } from "@/lib/utilities/url";
import { personJsonLd, jsonLdString } from "@/lib/seo/structured-data";

describe("content integrity", () => {
  it("has 4–6 featured projects with unique slugs and real repository links", () => {
    expect(projects.length).toBeGreaterThanOrEqual(4);
    expect(projects.length).toBeLessThanOrEqual(6);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects) {
      expect(safeExternalUrl(p.repository)).toMatch(/^https:\/\/github\.com\/HoeunPichet\//);
      expect(p.evidence.source.length).toBeGreaterThan(10);
      expect(p.repository).not.toContain("#");
    }
  });

  it("never lists an unverified demo link", () => {
    for (const p of projects) expect(p.demo).toBeUndefined();
  });

  it("keeps every outbound link on the allow-list", () => {
    const links = [
      ...labProjects.map((l) => l.href),
      ...journey.flatMap((j) => j.artefacts?.map((a) => a.href) ?? []),
      ...socials.filter((s) => s.id !== "email").map((s) => s.href),
    ];
    for (const l of links) expect(safeExternalUrl(l)).not.toBeNull();
  });

  it("hides skills flagged for review", () => {
    const flagged = skillDomains.flatMap((d) => d.skills).filter((s) => s.evidence.review);
    expect(flagged.length).toBeGreaterThan(0);
    const published = publishedSkillDomains.flatMap((d) => d.skills.map((s) => s.name));
    for (const f of flagged) expect(published).not.toContain(f.name);
  });

  it("never uses proficiency percentages", () => {
    for (const s of skillDomains.flatMap((d) => d.skills)) expect(s.name).not.toMatch(/%/);
  });

  it("nav items point at real chapters", () => {
    const ids = chapters.map((c) => c.id as string);
    for (const n of navItems) expect(ids).toContain(n.id);
  });

  it("builds a safe mailto and rejects junk", () => {
    expect(mailtoHref(EMAIL)).toBe(`mailto:${EMAIL}`);
    expect(mailtoHref("x@y.z?bcc=evil@a.b")).toBeNull();
    expect(safeExternalUrl("javascript:alert(1)")).toBeNull();
    expect(safeExternalUrl("http://github.com/x")).toBeNull();
    expect(safeExternalUrl("https://evil.example/")).toBeNull();
  });

  it("structured data claims only owner-confirmed education and escapes script breakouts", () => {
    const ld = personJsonLd();
    // KSHRD was confirmed by the owner on 9 Dec 2026; nothing else may be added.
    expect(ld.alumniOf).toEqual({
      "@type": "EducationalOrganization",
      name: "Korea Software HRD Center",
      alternateName: "KSHRD",
      url: "https://www.kshrd.com.kh/",
    });
    expect(ld).not.toHaveProperty("hasCredential");
    expect(ld.jobTitle).toBe("Software Engineer");
    expect(jsonLdString({ a: "</script>" })).not.toContain("</script>");
  });
});
