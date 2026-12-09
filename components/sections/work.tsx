import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { labProjects, projects } from "@/content/projects";
import { Chapter, ActLabel } from "@/components/layout/chapter";
import { ExternalLink } from "@/components/ui/external-link";
import { ProjectPoster } from "@/components/ui/project-poster";
import { cssVar, fillAt } from "@/lib/utilities/palette";

const kindLabel = {
  personal: "Personal project",
  collaborative: "Team project",
  learning: "Learning build",
} as const;
const statusLabel = {
  active: "Active",
  complete: "Complete",
  prototype: "Prototype",
  archived: "Archived",
} as const;

export function Work() {
  return (
    <Chapter id="work" className="motion-full:lg:py-0 py-24">
      <div
        data-work-pin
        className="motion-full:lg:sticky motion-full:lg:top-0 motion-full:lg:flex motion-full:lg:h-svh motion-full:lg:flex-col motion-full:lg:justify-center motion-full:lg:overflow-hidden"
      >
        <div className="section-pad motion-full:lg:absolute motion-full:lg:inset-x-0 motion-full:lg:top-[calc(var(--nav-h)+1rem)] flex flex-wrap items-end justify-between gap-6">
          <div>
            <ActLabel id="work" />
            <h2
              id="work-title"
              className="font-display text-step-4 motion-full:lg:text-step-2 mt-4"
            >
              Selected work
            </h2>
          </div>
          <p className="meta">
            {String(projects.length).padStart(2, "0")} case studies · from public repositories
          </p>
        </div>

        <ol
          data-work-track
          className="section-pad motion-full:lg:mt-10 motion-full:lg:flex motion-full:lg:w-max motion-full:lg:gap-[6vw] motion-full:lg:pr-[12vw] mt-14 grid gap-20"
        >
          {projects.map((p, i) => (
            <li
              key={p.slug}
              data-project
              className="motion-full:lg:w-[78vw] motion-full:lg:max-w-[1500px] motion-full:lg:shrink-0 grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <Link
                href={`/projects/${p.slug}/`}
                className="group sticker relative block overflow-hidden !rounded-[1.75rem] lg:col-span-7"
                aria-hidden="true"
                tabIndex={-1}
              >
                <ProjectPoster
                  project={p}
                  className="ease-out-expo motion-full:lg:aspect-auto motion-full:lg:h-[58vh] aspect-[4/3] w-full transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                <span className="badge absolute top-4 left-4 !size-11 !text-base">{i + 1}</span>
              </Link>
              <div className="lg:col-span-5 lg:pl-4">
                <p className="flex flex-wrap gap-2">
                  <span className="chip" style={cssVar("--chip", fillAt(i))}>
                    {kindLabel[p.kind]}
                  </span>
                  <span className="chip" style={cssVar("--chip", "var(--c-mint)")}>
                    {statusLabel[p.status]}
                  </span>
                  <span className="chip" style={cssVar("--chip", "#fffaf0")}>
                    {p.year}
                  </span>
                </p>
                <h3 className="font-display text-step-4 mt-4 leading-[0.92]">{p.name}</h3>
                <p className="text-step-1 mt-4 leading-snug">{p.tagline}</p>
                <p className="text-muted mt-4 max-w-[48ch] text-sm">{p.role}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                  {p.stack.slice(0, 6).map((t) => (
                    <li
                      key={t}
                      className="border-line-strong text-muted rounded-full border-2 border-dashed px-3 py-0.5 text-xs font-bold"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/projects/${p.slug}/`} className="btn btn-primary">
                    Case study <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <ExternalLink href={p.repository} className="btn">
                    Repository <ArrowUpRight className="size-4" aria-hidden />
                  </ExternalLink>
                </div>
              </div>
            </li>
          ))}
          <li className="motion-full:lg:w-[38vw] motion-full:lg:shrink-0 flex flex-col justify-center">
            <p className="meta">Also in the lab</p>
            <ul className="mt-6 space-y-3">
              {labProjects.map((l) => (
                <li key={l.href} className="sticker px-5 py-4">
                  <ExternalLink
                    href={l.href}
                    className="group flex items-baseline justify-between gap-6"
                  >
                    <span className="font-display text-step-1">{l.label}</span>
                    <span className="meta">{l.year}</span>
                  </ExternalLink>
                  <p className="text-muted mt-1 text-sm">{l.note}</p>
                </li>
              ))}
            </ul>
          </li>
        </ol>
      </div>
    </Chapter>
  );
}
