import { career } from "@/content/career";
import { Chapter, ActLabel } from "@/components/layout/chapter";
import { cssVar, fillAt } from "@/lib/utilities/palette";

export function NextChapter() {
  const steps = [
    { label: career.current, note: "Now" },
    ...career.path.map((p) => ({ label: p, note: "Direction" })),
  ];
  return (
    <Chapter id="next" className="relative min-h-[150svh] overflow-hidden py-32">
      <div
        data-horizon-plane
        aria-hidden
        className="absolute inset-x-[-40%] bottom-0 h-[55%] origin-bottom [transform:perspective(600px)_rotateX(68deg)] [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [mask-image:linear-gradient(to_top,black,transparent)] [background-size:80px_80px] opacity-60"
      />
      <div className="section-pad relative">
        <ActLabel id="next" />
        <h2 id="next-title" className="font-display text-step-5 mt-6">
          The next chapter
        </h2>
        <ol className="mt-20 flex flex-col items-center gap-10 text-center [perspective:900px]">
          {steps.map((s, i) => (
            <li key={s.label} data-horizon-step className="flex flex-col items-center">
              <span className="meta mb-3">{s.note}</span>
              <span
                className={
                  i === 0
                    ? "sticker-fill font-display text-step-3 px-7 py-3"
                    : "sticker font-display text-step-2 px-6 py-2.5"
                }
                style={i === 0 ? cssVar("--fill", "var(--c-sun)") : undefined}
              >
                {s.label}
              </span>
              {i < steps.length - 1 ? (
                <span
                  aria-hidden
                  className="mt-8 block h-14 w-0 border-l-4 border-dotted border-(--sun)"
                />
              ) : null}
            </li>
          ))}
        </ol>
        <p className="text-muted mx-auto mt-10 max-w-[50ch] text-center text-sm">{career.note}</p>
        <ul className="mx-auto mt-16 flex max-w-5xl flex-wrap justify-center gap-3">
          {career.interests.map((t, i) => (
            <li
              key={t}
              className="chip !text-step-0 !whitespace-normal"
              style={cssVar("--chip", fillAt(i))}
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}
