/**
 * Typed content model. Every professional claim carries a `source` so it can be
 * traced back to evidence (see docs/content-sources.md). Items flagged with
 * `review: true` are intentionally kept out of the rendered site until confirmed.
 */

export type Evidence = {
  /** Short description of where the claim is supported. */
  source: string;
  /** True when the claim still needs the owner's confirmation. */
  review?: boolean;
};

export type ExternalLink = {
  label: string;
  href: string;
};

export type SocialLink = ExternalLink & {
  id: "github" | "email" | "linkedin";
  handle: string;
  evidence: Evidence;
};

export type ProjectKind = "personal" | "collaborative" | "learning";
export type ProjectStatus = "active" | "complete" | "prototype" | "archived";

export type ProjectSection = {
  title: string;
  body: string[];
};

export type Project = {
  slug: string;
  name: string;
  /** One-line purpose statement. */
  tagline: string;
  kind: ProjectKind;
  status: ProjectStatus;
  year: string;
  role: string;
  problem: string;
  summary: string;
  stack: string[];
  features: string[];
  decisions: ProjectSection[];
  lessons: string[];
  repository: string;
  /** Only set for demos that were verified to work. */
  demo?: string;
  /** Visual identity for the poster composition. */
  poster: { hue: number; motif: "grid" | "layers" | "orbit" | "branches" };
  evidence: Evidence;
};

export type SkillLevel = "applied" | "learning";

export type Skill = {
  name: string;
  level: SkillLevel;
  evidence: Evidence;
};

export type SkillDomain = {
  id: string;
  title: string;
  summary: string;
  skills: Skill[];
};

export type JourneyStage = {
  id: string;
  marker: string;
  title: string;
  body: string;
  /** Repositories or other public artefacts that illustrate the stage. */
  artefacts?: ExternalLink[];
  evidence: Evidence;
};

export type Principle = {
  title: string;
  body: string;
};

export type WorkflowStage = {
  id: string;
  title: string;
  owner: "human" | "shared";
  body: string;
};

export type Chapter = {
  id: string;
  act: string;
  title: string;
  /** Short label for the chapter rail. */
  short: string;
};
