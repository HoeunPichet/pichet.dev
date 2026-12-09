import { principles } from "@/content/mindset";
import { Chapter, ActLabel } from "@/components/layout/chapter";
import { cssVar, fillAt } from "@/lib/utilities/palette";

export function Mindset() {
  return (
    <Chapter id="mindset" className="section-pad py-32">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <ActLabel id="mindset" />
          <h2 id="mindset-title" className="font-display text-step-3 mt-6">
            How I approach the work
          </h2>
        </div>
      </div>
      <ol className="mt-20">
        {principles.map((p, i) => (
          <li
            key={p.title}
            data-principle
            className="border-line grid gap-4 border-t-2 border-dashed py-10 lg:grid-cols-12 lg:items-center lg:py-12"
          >
            <span className="lg:col-span-1">
              <span className="badge" style={cssVar("--fill", fillAt(i))} aria-hidden>
                {i + 1}
              </span>
            </span>
            <h3 data-principle-title className="font-display text-step-3 leading-[1] lg:col-span-7">
              {p.title}
            </h3>
            <p data-principle-body className="text-muted max-w-[44ch] lg:col-span-4">
              {p.body}
            </p>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
