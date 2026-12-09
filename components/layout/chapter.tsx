import type { ReactNode } from "react";
import { chapters, type ChapterId } from "@/content/chapters";
import { cn } from "@/lib/utilities/cn";

type Props = {
  id: ChapterId;
  children: ReactNode;
  className?: string;
  /** Section is labelled by its heading element with this id. */
  labelledBy?: string;
};

/** A chapter of the film: anchor target, scene index and choreography hook. */
export function Chapter({ id, children, className, labelledBy }: Props) {
  const index = chapters.findIndex((c) => c.id === id);
  return (
    <section
      id={id}
      data-chapter-index={index}
      data-choreo={id}
      aria-labelledby={labelledBy ?? `${id}-title`}
      className={cn("relative", className)}
    >
      {children}
    </section>
  );
}

/** Per-act sticker colours, cycling through the cartoon palette. */
const actColours = [
  "var(--c-sun)",
  "var(--c-sky)",
  "var(--c-coral)",
  "var(--c-mint)",
  "var(--c-lilac)",
];

export function actColour(id: ChapterId) {
  const i = chapters.findIndex((c) => c.id === id);
  return actColours[Math.max(0, i) % actColours.length]!;
}

export function ActLabel({ id }: { id: ChapterId }) {
  const c = chapters.find((ch) => ch.id === id);
  if (!c) return null;
  return (
    <p className="act-label" style={{ ["--act" as string]: actColour(id) }}>
      <span>Act {c.act}</span>
      <span aria-hidden>·</span>
      <span>{c.title}</span>
    </p>
  );
}

/** Splits a heading into masked lines for reveal choreography. */
export function MaskLines({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className={cn("mask-line", className)}>
          <span>{line}</span>
        </span>
      ))}
    </>
  );
}
