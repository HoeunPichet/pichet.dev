import { aiTools, aiWorkflow } from "@/content/ai-workflow";
import { Chapter, ActLabel } from "@/components/layout/chapter";
import { cn } from "@/lib/utilities/cn";
import { cssVar, fillAt } from "@/lib/utilities/palette";

export function HumanAI() {
  return (
    <Chapter id="ai" className="section-pad py-32">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ActLabel id="ai" />
          <h2 id="ai-title" className="font-display text-step-5 mt-6">
            Human
            <span className="text-sun"> + </span>
            Artificial Intelligence
          </h2>
        </div>
        <div className="space-y-4 lg:col-span-4 lg:col-start-9 lg:self-end">
          <p className="text-step-1 leading-snug">
            AI amplifies engineering. It does not replace understanding.
          </p>
          <p className="text-muted">
            I use AI agents for planning, repository analysis, implementation and review. The
            workflow is built so that a person sets direction, owns the architecture, reads every
            diff and decides what ships.
          </p>
        </div>
      </div>

      <div data-flow className="relative mt-24">
        <span
          data-flow-line
          aria-hidden
          className="absolute top-[1.1rem] right-0 left-0 hidden border-t-4 border-dotted border-(--sun) lg:block"
        />
        <span
          aria-hidden
          className="absolute top-0 bottom-0 left-[1.05rem] border-l-4 border-dotted border-(--sun) lg:hidden"
        />
        <ol className="grid gap-10 lg:grid-cols-7 lg:gap-6">
          {aiWorkflow.map((s, i) => (
            <li key={s.id} data-flow-stage className="relative pl-14 lg:pl-0">
              <span
                aria-hidden
                style={cssVar("--fill", s.owner === "human" ? "var(--c-sun)" : fillAt(i + 1))}
                className={cn("badge absolute top-0 left-0 !size-9 !text-base lg:relative")}
              >
                {i + 1}
              </span>
              <h3 className="font-display text-step-1 mt-0 leading-tight lg:mt-5">{s.title}</h3>
              <p className="text-muted mt-2 text-sm">{s.body}</p>
              {s.owner === "human" ? (
                <p className="chip mt-3" style={cssVar("--chip", "var(--c-sun)")}>
                  Human checkpoint
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <div className="sticker mt-20 flex flex-wrap items-center gap-x-6 gap-y-4 p-6">
        <p className="meta">Tools in my workflow</p>
        <ul className="flex flex-wrap gap-2">
          {aiTools.map((t, i) => (
            <li key={t} className="chip" style={cssVar("--chip", fillAt(i + 1))}>
              {t}
            </li>
          ))}
        </ul>
        <p className="text-muted text-sm lg:ml-auto">
          Example: <span className="text-fg">Assory</span> ships written architecture rules that AI
          agents must follow.
        </p>
      </div>
    </Chapter>
  );
}
