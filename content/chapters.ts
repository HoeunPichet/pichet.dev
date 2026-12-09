import type { Chapter } from "./types";

/**
 * Single registry for chapter order. The DOM sections, the navigation rail and
 * the WebGL scene keyframes all index into this list, so they cannot drift.
 */
export const chapters = [
  { id: "top", act: "01", title: "The Identity", short: "Identity" },
  { id: "about", act: "02", title: "Behind the Code", short: "About" },
  { id: "journey", act: "03", title: "The Engineering Journey", short: "Journey" },
  { id: "skills", act: "04", title: "The Technology Ecosystem", short: "Skills" },
  { id: "work", act: "05", title: "Selected Work", short: "Work" },
  { id: "experience", act: "06", title: "Professional Experience", short: "Experience" },
  { id: "mindset", act: "07", title: "Engineering Mindset", short: "Mindset" },
  { id: "ai", act: "08", title: "Human + AI", short: "Human + AI" },
  { id: "activity", act: "09", title: "In the Open", short: "GitHub" },
  { id: "next", act: "10", title: "The Next Chapter", short: "Next" },
  { id: "contact", act: "11", title: "Let's Build", short: "Contact" },
] as const satisfies readonly Chapter[];

export type ChapterId = (typeof chapters)[number]["id"];

export const navItems: { id: ChapterId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
