import { aiTools, aiWorkflow } from "@/content/ai-workflow";
import { Chapter, ActLabel } from "@/components/layout/chapter";
import { cn } from "@/lib/utilities/cn";

export function HumanAI() {
  return (
    <Chapter id="ai" className="section-pad py-32">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ActLabel id="ai" />
          <h2 id="ai-title" className="font-display text-step-5 mt-6">
            Human
            <span className="text-accent"> + </span>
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
          className="bg-accent absolute top-[0.55rem] right-0 left-0 hidden h-px lg:block"
        />
        <span
          aria-hidden
          className="bg-accent absolute top-0 bottom-0 left-[0.55rem] w-px lg:hidden"
        />
        <ol className="grid gap-10 lg:grid-cols-7 lg:gap-6">
          {aiWorkflow.map((s, i) => (
            <li key={s.id} data-flow-stage className="relative pl-10 lg:pl-0">
              <span
                aria-hidden
                className={cn(
                  "border-accent absolute top-0 left-0 block size-[1.1rem] rounded-full border-2 lg:relative",
                  s.owner === "human" ? "bg-accent" : "bg-bg",
                )}
              />
              <p className="meta mt-0 lg:mt-5">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-display text-step-1 mt-2 leading-tight">{s.title}</h3>
              <p className="text-muted mt-2 text-sm">{s.body}</p>
              {s.owner === "human" ? (
                <p className="meta text-accent mt-3">Human checkpoint</p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <div className="border-line mt-20 flex flex-wrap items-baseline gap-x-10 gap-y-4 border-t pt-6">
        <p className="meta">Tools in my workflow</p>
        <p>{aiTools.join("  ·  ")}</p>
        <p className="text-muted text-sm lg:ml-auto">
          Example: <span className="text-fg">Assory</span> ships written architecture rules that AI
          agents must follow.
        </p>
      </div>
    </Chapter>
  );
}
