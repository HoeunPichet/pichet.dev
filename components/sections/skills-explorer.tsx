"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { SkillDomain } from "@/content/types";
import { sceneState } from "@/lib/animation/scene-state";
import { cn } from "@/lib/utilities/cn";
import { cssVar, fillAt } from "@/lib/utilities/palette";

/**
 * Accessible tabs (WAI-ARIA tabs pattern, manual activation by click/Enter,
 * arrow keys move focus and select). Selecting a domain also turns the 3D
 * camera toward that cluster; the DOM is the source of the information.
 */
export function SkillsExplorer({ domains }: { domains: SkillDomain[] }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    sceneState.focus = selected;
  }, [selected]);
  useEffect(() => () => void (sceneState.focus = -1), []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = domains.length - 1;
    let nextIndex: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") nextIndex = i === last ? 0 : i + 1;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") nextIndex = i === 0 ? last : i - 1;
    if (e.key === "Home") nextIndex = 0;
    if (e.key === "End") nextIndex = last;
    if (nextIndex === null) return;
    e.preventDefault();
    setSelected(nextIndex);
    tabs.current[nextIndex]?.focus();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Engineering domains"
        aria-orientation="vertical"
        className="flex flex-col gap-3 lg:col-span-5"
      >
        {domains.map((d, i) => (
          <button
            key={d.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`tab-${d.id}`}
            role="tab"
            type="button"
            data-domain-tab
            aria-selected={i === selected}
            aria-controls={`panel-${d.id}`}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => onKey(e, i)}
            style={cssVar("--fill", fillAt(i))}
            className={cn(
              "group flex items-center gap-4 rounded-full border-2 px-3 py-2 text-left transition-[transform,background-color,box-shadow,color] duration-400 ease-(--ease-pop)",
              i === selected
                ? "translate-x-2 border-(--ink) bg-(--fill) text-[#1c1a33] shadow-[4px_4px_0_var(--ink)]"
                : "text-muted hover:text-fg border-transparent hover:translate-x-1",
            )}
          >
            <span
              aria-hidden
              className="font-display grid size-9 shrink-0 place-items-center rounded-full border-2 border-(--ink) bg-(--fill) text-[#1c1a33]"
            >
              {i + 1}
            </span>
            <span className="font-display text-step-1 leading-none">{d.title}</span>
          </button>
        ))}
      </div>

      {domains.map((d, i) => {
        const applied = d.skills.filter((s) => s.level === "applied");
        const learning = d.skills.filter((s) => s.level === "learning");
        return (
          <div
            key={d.id}
            id={`panel-${d.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${d.id}`}
            hidden={i !== selected}
            tabIndex={0}
            className="sticker p-6 sm:p-8 lg:col-span-7 lg:col-start-6"
          >
            <p className="font-display text-step-2 leading-tight">{d.summary}</p>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="meta mb-4">Applied</h3>
                <ul className="flex flex-wrap gap-2">
                  {applied.map((s) => (
                    <li key={s.name} className="chip" style={cssVar("--chip", fillAt(i))}>
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
              {learning.length > 0 ? (
                <div>
                  <h3 className="meta mb-4">Learning</h3>
                  <ul className="flex flex-wrap gap-2">
                    {learning.map((s) => (
                      <li
                        key={s.name}
                        className="text-fg border-line-strong inline-flex rounded-full border-2 border-dashed px-3 py-1 text-sm font-bold"
                      >
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
