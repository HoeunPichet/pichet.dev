"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { SkillDomain } from "@/content/types";
import { sceneState } from "@/lib/animation/scene-state";
import { cn } from "@/lib/utilities/cn";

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
        className="flex flex-col lg:col-span-5"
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
            className={cn(
              "group border-line flex items-baseline gap-5 border-t py-4 text-left transition-colors duration-500 last:border-b",
              i === selected ? "text-fg" : "text-faint hover:text-muted",
            )}
          >
            <span className="meta w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-display text-step-2 leading-none">{d.title}</span>
            <span
              aria-hidden
              className={cn(
                "bg-accent ml-auto h-px self-center transition-all duration-700",
                i === selected ? "w-12" : "w-0",
              )}
            />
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
            className="lg:col-span-6 lg:col-start-7"
          >
            <p className="font-display text-step-2 leading-tight">{d.summary}</p>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="meta mb-4 flex items-center gap-2">
                  <span className="bg-accent size-2 rounded-full" aria-hidden /> Applied
                </h3>
                <ul className="space-y-2">
                  {applied.map((s) => (
                    <li key={s.name} className="border-line border-b pb-2">
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
              {learning.length > 0 ? (
                <div>
                  <h3 className="meta mb-4 flex items-center gap-2">
                    <span className="border-muted size-2 rounded-full border" aria-hidden />{" "}
                    Learning
                  </h3>
                  <ul className="text-muted space-y-2">
                    {learning.map((s) => (
                      <li key={s.name} className="border-line border-b pb-2">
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
