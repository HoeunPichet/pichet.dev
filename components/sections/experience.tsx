import { conceptualLayers, experience } from "@/content/experience";
import { Chapter, ActLabel } from "@/components/layout/chapter";

export function Experience() {
  return (
    <Chapter id="experience" className="section-pad py-32">
      <ActLabel id="experience" />
      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2
            id="experience-title"
            className="font-display text-step-5 tracking-[-0.05em] uppercase"
          >
            {experience.organisation}
          </h2>
          <dl className="border-line mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-t pt-6">
            <dt className="meta">Role</dt>
            <dd>{experience.role}</dd>
            <dt className="meta">Product</dt>
            <dd>{experience.product}</dd>
            <dt className="meta">Scope</dt>
            <dd>Manager Web · Manager API</dd>
            <dt className="meta">Status</dt>
            <dd className="flex items-center gap-2">
              <span className="bg-accent size-1.5 rounded-full" aria-hidden /> {experience.period}
            </dd>
          </dl>
          <p className="text-step-1 mt-8 leading-snug">{experience.summary}</p>
          <p className="text-muted mt-4 text-sm">{experience.organisationNote}</p>
        </div>

        <figure className="lg:col-span-6 lg:col-start-7" data-diagram>
          <div className="relative">
            <svg
              viewBox="0 0 40 400"
              className="absolute top-0 left-6 h-full w-10"
              aria-hidden
              preserveAspectRatio="none"
            >
              {conceptualLayers.slice(0, -1).map((l, i) => (
                <path
                  key={l.id}
                  data-link
                  d={`M20 ${40 + i * 80} L20 ${120 + i * 80}`}
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                />
              ))}
            </svg>
            <ol className="relative space-y-4">
              {conceptualLayers.map((l, i) => (
                <li
                  key={l.id}
                  data-layer
                  className="border-line relative ml-0 flex h-16 items-center gap-6 border bg-[color-mix(in_oklab,var(--surface)_82%,transparent)] px-5 backdrop-blur-[2px]"
                  style={{ marginLeft: `${i * 0.6}rem` }}
                >
                  <span className="meta w-6">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-step-1 whitespace-nowrap">{l.label}</span>
                  <span className="meta ml-auto hidden text-right text-xs tracking-normal normal-case sm:inline">
                    {l.detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <figcaption className="meta mt-5 tracking-normal normal-case">
            Illustrative diagram of how management software layers relate in general. It is not the
            architecture of {experience.product} and contains no product details.
          </figcaption>
        </figure>
      </div>

      <div className="mt-28 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" data-areas>
        {experience.areas.map((a, i) => (
          <div key={a.title} data-area className="border-line border-t pt-5">
            <p className="meta">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="font-display text-step-1 mt-3">{a.title}</h3>
            <p className="text-muted mt-2 text-sm">{a.body}</p>
          </div>
        ))}
      </div>
    </Chapter>
  );
}
