import type { Project } from "@/content/types";

const INK = "#1c1a33";
const PAPER = "#fffaf0";

/**
 * Cartoon poster for a project: a flat, ink-outlined illustration generated
 * from the project's motif and hue, not a screenshot. Each project gets its
 * own colour so the posters read as one series.
 */
export function ProjectPoster({ project, className }: { project: Project; className?: string }) {
  const { hue, motif } = project.poster;
  const bg = `hsl(${hue} 90% 82%)`;
  const deep = `hsl(${hue} 70% 62%)`;
  // Second colour: a fixed pastel picked by hue, so no clashing neon mixes.
  const pastels = ["#ffd166", "#8fd8ff", "#ff9a8f", "#7be7b4", "#c9b6ff"];
  const pop = pastels[Math.floor(((hue + 150) % 360) / 72)] ?? "#ff9a8f";
  const sun = "#ffd166";
  const stroke = {
    stroke: INK,
    strokeWidth: 5,
    strokeLinejoin: "round",
    strokeLinecap: "round",
  } as const;
  return (
    <svg
      viewBox="0 0 800 600"
      className={className}
      role="img"
      aria-label={`Illustrated poster for ${project.name}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="800" height="600" fill={bg} />
      {/* Halftone-free backdrop: a few soft blobs and sparkles. */}
      <circle cx="660" cy="110" r="150" fill={PAPER} opacity="0.45" />
      <circle cx="90" cy="520" r="130" fill={PAPER} opacity="0.35" />
      <g fill={INK}>
        <path d="M120 120 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z" />
        <path d="M700 470 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4z" />
        <circle cx="210" cy="80" r="5" />
        <circle cx="620" cy="540" r="5" />
      </g>
      <g data-poster-art>
        {motif === "grid" && (
          <g transform="translate(400 300)">
            <rect x="-230" y="-170" width="460" height="320" rx="28" fill={PAPER} {...stroke} />
            <rect x="-230" y="-170" width="460" height="56" rx="28" fill={deep} {...stroke} />
            {Array.from({ length: 12 }, (_, i) => {
              const x = -196 + (i % 4) * 100;
              const y = -92 + Math.floor(i / 4) * 78;
              const on = i === 1 || i === 6 || i === 11;
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="78"
                  height="60"
                  rx="14"
                  fill={on ? pop : "#fff"}
                  {...stroke}
                />
              );
            })}
            <circle cx="200" cy="-142" r="10" fill={sun} {...stroke} strokeWidth={4} />
          </g>
        )}
        {motif === "layers" &&
          Array.from({ length: 4 }, (_, i) => (
            <g key={i} transform={`translate(400 ${170 + i * 84})`}>
              <rect
                x={-220 + i * 18}
                y="-34"
                width={440 - i * 36}
                height="68"
                rx="22"
                fill={[pop, PAPER, deep, sun][i]}
                {...stroke}
              />
              <circle cx={-180 + i * 18} cy="0" r="9" fill={INK} />
            </g>
          ))}
        {motif === "orbit" && (
          <g transform="translate(410 300)">
            <ellipse
              rx="250"
              ry="100"
              fill="none"
              {...stroke}
              strokeDasharray="2 18"
              transform="rotate(-12)"
            />
            <ellipse rx="160" ry="62" fill="none" {...stroke} transform="rotate(-12)" />
            <circle r="70" fill={sun} {...stroke} />
            <path d="M-26 -8 q 26 34 52 0" fill="none" {...stroke} />
            <circle cx="-22" cy="-22" r="7" fill={INK} />
            <circle cx="22" cy="-22" r="7" fill={INK} />
            <circle cx="150" cy="-70" r="24" fill={pop} {...stroke} />
            <circle cx="-236" cy="40" r="16" fill={PAPER} {...stroke} />
          </g>
        )}
        {motif === "branches" && (
          <g transform="translate(150 300)">
            {[-150, -50, 50, 150].map((y) => (
              <path key={y} d={`M40 0 C 200 0, 220 ${y}, 380 ${y}`} fill="none" {...stroke} />
            ))}
            <circle cx="20" cy="0" r="48" fill={sun} {...stroke} />
            {[-150, -50, 50, 150].map((y, i) => (
              <rect
                key={y}
                x="380"
                y={y - 32}
                width="120"
                height="64"
                rx="20"
                fill={i === 1 ? pop : i === 3 ? deep : PAPER}
                {...stroke}
              />
            ))}
          </g>
        )}
      </g>
      <g transform="translate(36 528)">
        <rect
          width={project.slug.length * 11 + 90}
          height="40"
          rx="20"
          fill={PAPER}
          {...stroke}
          strokeWidth={4}
        />
        <text
          x="20"
          y="26"
          fill={INK}
          fontFamily="var(--font-code)"
          fontSize="15"
          fontWeight="700"
          letterSpacing="1.5"
        >
          {project.slug.toUpperCase()} · {project.year}
        </text>
      </g>
    </svg>
  );
}
