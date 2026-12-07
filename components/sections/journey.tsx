import { ArrowUpRight } from "lucide-react";
import { journey } from "@/content/journey";
import { Chapter, ActLabel } from "@/components/layout/chapter";
import { ExternalLink } from "@/components/ui/external-link";
import { cn } from "@/lib/utilities/cn";

export function Journey() {
  return (
    <Chapter id="journey" className="py-32">
      <div className="section-pad grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ActLabel id="journey" />
          <h2 id="journey-title" className="font-display text-step-5 mt-6">
            The engineering
            <br />
            journey
          </h2>
        </div>
        <p className="meta self-end tracking-normal normal-case lg:col-span-4 lg:col-start-9">
          Thematic milestones. Each links to public work that shows the stage; dates are only
          implied by those repositories.
        </p>
      </div>

      <div className="relative mt-24">
        <svg
          className="pointer-events-none absolute top-0 left-[calc(var(--gutter)+1.1rem)] h-full w-24 lg:left-1/2 lg:-translate-x-1/2"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            data-journey-path
            d="M50 0 C 90 120, 10 240, 50 360 S 90 600, 50 720 S 10 900, 50 1000"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ol className="section-pad relative space-y-24 lg:space-y-36">
          {journey.map((stage, i) => (
            <li
              key={stage.id}
              data-stage
              className={cn("relative grid gap-6 pl-12 lg:grid-cols-12 lg:pl-0")}
            >
              <span
                data-stage-num
                aria-hidden
                className={cn(
                  "font-display text-step-5 text-faint leading-none lg:row-start-1",
                  i % 2
                    ? "lg:col-span-4 lg:col-start-8"
                    : "lg:col-span-4 lg:col-start-2 lg:text-right",
                )}
              >
                {stage.marker}
              </span>
              <div
                data-stage-body
                className={cn(
                  "lg:row-start-1",
                  i % 2
                    ? "lg:col-span-4 lg:col-start-2 lg:text-right"
                    : "lg:col-span-4 lg:col-start-8",
                )}
              >
                <h3 className="font-display text-step-2">{stage.title}</h3>
                <p className="text-muted mt-3">{stage.body}</p>
                {stage.artefacts ? (
                  <ul
                    className={cn(
                      "mt-4 flex flex-wrap gap-x-5 gap-y-2",
                      i % 2 ? "lg:justify-end" : "",
                    )}
                  >
                    {stage.artefacts.map((a) => (
                      <li key={a.href}>
                        <ExternalLink
                          href={a.href}
                          className="meta link-underline hover:text-fg inline-flex items-center gap-1"
                        >
                          {a.label}
                          <ArrowUpRight className="size-3" aria-hidden />
                        </ExternalLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Chapter>
  );
}
