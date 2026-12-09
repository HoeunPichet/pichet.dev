import type { CSSProperties } from "react";
import type { SkillDomain } from "@/content/types";
import { fillAt } from "@/lib/utilities/palette";
import { LazyScene } from "@/components/three/lazy-scene";
import { ClassroomScene } from "@/components/three/classroom-scene";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The Skills chapter as a cartoon classroom. Each engineering domain is one
 * lesson on the chalkboard; scrolling writes the lesson, the eraser wipes it
 * and the next lesson begins. Everything is real text in reading order.
 *
 * Full motion: the stage is pinned (CSS sticky) and choreography.ts drives it
 * from scroll, so scrolling up plays it backwards. Reduced motion or no JS:
 * the classroom props are hidden and every lesson is its own static board.
 */
export function SkillsClassroom({ domains }: { domains: SkillDomain[] }) {
  const total = domains.length;
  return (
    <div
      data-classroom
      className="classroom"
      style={{ "--lessons": total } as CSSProperties}
      aria-label={`${total} lessons, one per engineering domain`}
      role="group"
    >
      <div data-classroom-stage className="classroom-stage">
        {/* Room props: decoration only. */}
        <div className="classroom-props" aria-hidden>
          <ol className="classroom-bunting">
            {domains.map((d, i) => (
              <li key={d.id} style={{ "--fill": fillAt(i) } as CSSProperties}>
                <span data-flag-fill />
              </li>
            ))}
          </ol>
          <svg className="classroom-clock" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" />
            {Array.from({ length: 12 }, (_, i) => (
              <line
                key={i}
                x1="32"
                y1="9"
                x2="32"
                y2={i % 3 === 0 ? 14 : 12}
                transform={`rotate(${i * 30} 32 32)`}
              />
            ))}
            <line data-clock-hour x1="32" y1="32" x2="32" y2="20" className="hand" />
            <line data-clock-hand x1="32" y1="32" x2="32" y2="13" className="hand" />
            <circle cx="32" cy="32" r="2.6" className="pin" />
          </svg>
          <LazyScene
            className="classroom-room"
            camera={{ position: [0, 0, 20], fov: 30 }}
            shadowSize={14}
            fallback={
              <>
                <Teacher />
                <Desks />
              </>
            }
          >
            <ClassroomScene />
          </LazyScene>
        </div>

        <div data-board className="classroom-board">
          <div className="classroom-slate">
            {domains.map((d, i) => (
              <Lesson key={d.id} domain={d} index={i} total={total} />
            ))}
            <div data-eraser className="classroom-eraser" aria-hidden>
              <span />
            </div>
          </div>
          <div className="classroom-tray" aria-hidden>
            <i style={{ background: "#fdfbf3" }} />
            <i style={{ background: "var(--c-sun)" }} />
            <i style={{ background: "var(--c-sky)" }} />
            <b />
          </div>
        </div>
      </div>
    </div>
  );
}

function Lesson({ domain, index, total }: { domain: SkillDomain; index: number; total: number }) {
  const applied = domain.skills.filter((s) => s.level === "applied");
  const learning = domain.skills.filter((s) => s.level === "learning");
  const titleId = `lesson-${domain.id}`;
  return (
    <article data-lesson className="lesson" aria-labelledby={titleId}>
      <p className="lesson-meta">
        Lesson {pad(index + 1)} <span aria-hidden>/</span>
        <span className="sr-only"> of </span> {pad(total)}
      </p>
      <h3 id={titleId} className="lesson-title">
        <span data-chalk-title className="inline-block">
          {domain.title}
        </span>
        <svg
          className="lesson-underline"
          viewBox="0 0 300 12"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path data-chalk-line pathLength={1} d="M3 8 C 80 2, 160 11, 297 4" />
        </svg>
      </h3>
      <p data-chalk-summary className="lesson-summary">
        {domain.summary}
      </p>
      <div className="lesson-body">
        <div>
          <h4 className="lesson-label">Applied</h4>
          <ul className="lesson-applied">
            {applied.map((s) => (
              <li key={s.name} data-chalk-item>
                <svg viewBox="0 0 20 20" aria-hidden>
                  <path d="M3 11 L8 16 L17 4" />
                </svg>
                {s.name}
              </li>
            ))}
          </ul>
        </div>
        {learning.length > 0 ? (
          <div>
            <h4 className="lesson-label">Learning</h4>
            <ul className="lesson-notes">
              {learning.map((s, k) => (
                <li
                  key={s.name}
                  data-note
                  style={
                    {
                      "--fill": fillAt(index + k + 1),
                      "--tilt": `${k % 2 === 0 ? -3 : 2.5}deg`,
                    } as CSSProperties
                  }
                >
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}

/** A friendly cube robot with a pointer stick (matches the 3D modules). */
function Teacher() {
  return (
    <svg data-teacher className="classroom-teacher" viewBox="0 0 220 260">
      <g className="ink">
        {/* legs */}
        <rect x="52" y="214" width="16" height="34" rx="6" fill="var(--c-lilac)" />
        <rect x="92" y="214" width="16" height="34" rx="6" fill="var(--c-lilac)" />
        {/* body */}
        <rect x="34" y="130" width="92" height="92" rx="18" fill="var(--c-sky)" />
        <rect x="60" y="154" width="40" height="26" rx="8" fill="#fdfbf3" />
        <circle cx="70" cy="167" r="4" fill="var(--c-coral)" />
        <circle cx="90" cy="167" r="4" fill="var(--c-mint)" />
        {/* head */}
        <line x1="80" y1="30" x2="80" y2="12" />
        <circle cx="80" cy="10" r="7" fill="var(--c-coral)" />
        <rect x="22" y="30" width="116" height="92" rx="24" fill="var(--c-sun)" />
        <circle cx="58" cy="72" r="13" fill="#fdfbf3" />
        <circle cx="102" cy="72" r="13" fill="#fdfbf3" />
        <circle cx="61" cy="74" r="6" fill="#1c1a33" stroke="none" />
        <circle cx="105" cy="74" r="6" fill="#1c1a33" stroke="none" />
        <line x1="71" y1="72" x2="89" y2="72" />
        <path d="M64 100 Q80 110 96 100" fill="none" />
        {/* arm + pointer, rotates from the shoulder */}
        <g data-teacher-arm style={{ transformOrigin: "122px 150px" }}>
          <path d="M122 150 L160 128" fill="none" strokeWidth="12" stroke="var(--c-sky)" />
          <path d="M122 150 L160 128" fill="none" strokeWidth="4" />
          <line x1="158" y1="129" x2="214" y2="70" stroke="#8a5a3b" strokeWidth="6" />
          <circle cx="214" cy="70" r="5" fill="#fdfbf3" />
          <circle cx="160" cy="128" r="9" fill="var(--c-sky)" />
        </g>
      </g>
    </svg>
  );
}

function Desks() {
  const students = ["var(--c-mint)", "var(--c-coral)", "var(--c-lilac)", "var(--c-sun)"];
  return (
    <div data-desks className="classroom-desks">
      {students.map((c, i) => (
        <svg key={i} viewBox="0 0 160 110">
          <g className="ink">
            <rect x="44" y="10" width="72" height="62" rx="18" fill={c} />
            <path d="M64 18 q8 -10 16 0 q8 -10 16 0" fill="none" />
            <rect x="8" y="64" width="144" height="18" rx="6" fill="#c98e5a" />
            <rect x="22" y="82" width="10" height="28" fill="#8a5a3b" />
            <rect x="128" y="82" width="10" height="28" fill="#8a5a3b" />
          </g>
        </svg>
      ))}
    </div>
  );
}
