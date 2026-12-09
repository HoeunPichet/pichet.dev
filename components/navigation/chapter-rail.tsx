"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { chapters } from "@/content/chapters";
import { useActiveChapter } from "@/hooks/use-scene-progress";
import { sceneState } from "@/lib/animation/scene-state";
import { cn } from "@/lib/utilities/cn";

/**
 * Chapter progress indicator. Re-renders only when the active chapter changes;
 * the progress line is written straight to the DOM from the shared ticker.
 */
export function ChapterRail() {
  const active = useActiveChapter();
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      if (barRef.current)
        barRef.current.style.transform = `scaleY(${sceneState.progress.toFixed(4)})`;
    };
    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <>
      <nav
        aria-label="Chapters"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 xl:block"
      >
        <div className="relative flex gap-4">
          <span aria-hidden className="bg-line absolute top-0 right-0 h-full w-px" />
          <span
            ref={barRef}
            aria-hidden
            className="bg-accent absolute top-0 right-0 h-full w-px origin-top"
            style={{ transform: "scaleY(0)" }}
          />
          <ol className="flex flex-col gap-2.5 pr-4 text-right">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={i === active ? "step" : undefined}
                  className={cn(
                    "group meta flex items-center justify-end gap-3 transition-colors duration-500",
                    i === active ? "text-fg" : "text-faint hover:text-muted",
                  )}
                >
                  <span
                    className={cn(
                      "transition-all duration-500",
                      i === active
                        ? "max-w-48 opacity-100"
                        : "max-w-0 overflow-hidden opacity-0 group-hover:max-w-48 group-hover:opacity-100 group-focus-visible:max-w-48 group-focus-visible:opacity-100",
                    )}
                  >
                    {c.short}
                  </span>
                  <span>{c.act}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  );
}
