import type { Project } from "@/content/types";

/**
 * Abstract poster for a project: a generated composition, not a screenshot.
 * Each project has its own motif and hue so the posters read as one series.
 */
export function ProjectPoster({ project, className }: { project: Project; className?: string }) {
  const { hue, motif } = project.poster;
  const accent = `hsl(${hue} 85% 60%)`;
  const id = `p-${project.slug}`;
  return (
    <svg
      viewBox="0 0 800 600"
      className={className}
      role="img"
      aria-label={`Abstract poster for ${project.name}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`${id}-g`} cx="65%" cy="35%" r="75%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
          <stop offset="60%" stopColor={accent} stopOpacity="0.04" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-f`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--surface)" />
          <stop offset="100%" stopColor="var(--bg)" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${id}-f)`} />
      <rect width="800" height="600" fill={`url(#${id}-g)`} />
      <g data-poster-art fill="none" stroke="var(--line-strong)" strokeWidth="1">
        {motif === "grid" &&
          Array.from({ length: 9 * 6 }, (_, i) => {
            const x = 140 + (i % 9) * 64;
            const y = 110 + Math.floor(i / 9) * 64;
            const on = (i * 7) % 11 === 0;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="46"
                height="46"
                rx="6"
                fill={on ? accent : "transparent"}
                fillOpacity={on ? 0.85 : 0}
              />
            );
          })}
        {motif === "layers" &&
          Array.from({ length: 6 }, (_, i) => (
            <g key={i} transform={`translate(400 ${150 + i * 62}) skewX(-28)`}>
              <rect
                x={-230 + i * 12}
                y="-22"
                width={460 - i * 24}
                height="44"
                rx="4"
                fill={i === 2 ? accent : "transparent"}
                fillOpacity={i === 2 ? 0.75 : 0}
              />
            </g>
          ))}
        {motif === "orbit" && (
          <g transform="translate(430 300)">
            {[60, 110, 170, 240].map((r, i) => (
              <ellipse
                key={r}
                rx={r}
                ry={r * 0.42}
                transform={`rotate(${-18 + i * 9})`}
                strokeDasharray={i % 2 ? "3 7" : undefined}
              />
            ))}
            <circle r="26" fill={accent} fillOpacity="0.9" stroke="none" />
            <circle cx="170" cy="-40" r="7" fill={accent} stroke="none" />
            <circle cx="-226" cy="40" r="5" fill="var(--fg)" stroke="none" />
          </g>
        )}
        {motif === "branches" && (
          <g transform="translate(120 300)">
            {Array.from({ length: 7 }, (_, i) => {
              const y = (i - 3) * 62;
              return <path key={i} d={`M0 0 C 180 0, 220 ${y}, 420 ${y} L 560 ${y}`} />;
            })}
            {Array.from({ length: 7 }, (_, i) => (
              <rect
                key={i}
                x="560"
                y={(i - 3) * 62 - 10}
                width="20"
                height="20"
                rx="3"
                fill={i === 4 ? accent : "var(--surface)"}
              />
            ))}
            <circle r="14" fill={accent} stroke="none" />
          </g>
        )}
      </g>
      <text
        x="40"
        y="560"
        fill="var(--fg-muted)"
        fontFamily="var(--font-code)"
        fontSize="14"
        letterSpacing="3"
      >
        {project.slug.toUpperCase()} · {project.year}
      </text>
    </svg>
  );
}
