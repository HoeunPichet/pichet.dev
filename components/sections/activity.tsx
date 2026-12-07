import { ArrowUpRight } from "lucide-react";
import { github } from "@/content/github";
import { githubUrl } from "@/content/socials";
import { Chapter, ActLabel } from "@/components/layout/chapter";
import { ExternalLink } from "@/components/ui/external-link";

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

export function Activity() {
  return (
    <Chapter id="activity" className="overflow-hidden py-32">
      {/* Decorative: drawn with CSS content so it is not text for assistive tech. */}
      <div
        data-drift
        aria-hidden
        data-text="IN THE OPEN"
        className="font-display text-line pointer-events-none text-[clamp(6rem,22vw,24rem)] leading-none font-medium tracking-[-0.06em] whitespace-nowrap opacity-60 select-none before:content-[attr(data-text)]"
      />
      <div className="section-pad -mt-[clamp(1rem,4vw,4rem)] grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ActLabel id="activity" />
          <h2 id="activity-title" className="font-display text-step-4 mt-6">
            Work you can read
          </h2>
          <p className="text-muted mt-6 max-w-[44ch]">
            Selected public repositories. The list is a build-time snapshot, so the site never
            depends on a live API call and never shows numbers that cannot be checked.
          </p>
          <p className="meta mt-6">Snapshot · {fmt(github.generatedAt)}</p>
          <ExternalLink href={githubUrl} className="btn mt-8">
            github.com/HoeunPichet <ArrowUpRight className="size-4" aria-hidden />
          </ExternalLink>
        </div>
        <ol className="lg:col-span-7">
          {github.repositories.map((r) => (
            <li key={r.name} data-repo className="border-line border-t last:border-b">
              <ExternalLink
                href={`${githubUrl}/${r.name}`}
                className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5"
              >
                <span className="font-display text-step-1 group-hover:text-accent transition-colors">
                  {r.name}
                </span>
                <span className="meta self-center">{r.language}</span>
                <span className="text-muted text-sm">{r.summary}</span>
                <span className="meta text-faint self-center">{fmt(r.lastCommit)}</span>
              </ExternalLink>
            </li>
          ))}
        </ol>
      </div>
    </Chapter>
  );
}
