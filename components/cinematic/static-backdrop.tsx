/**
 * Static composition used before WebGL loads, when it is unavailable, and if
 * the GPU context is lost. Pure SVG/CSS: light, theme-aware and motionless.
 */
export function StaticBackdrop() {
  const cells = Array.from({ length: 7 * 7 }, (_, i) => i);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_42%,var(--glow),transparent_70%)]" />
      <svg
        viewBox="-60 -60 120 120"
        className="absolute top-[42%] left-1/2 h-[min(70vh,80vw)] w-[min(70vh,80vw)] -translate-x-1/2 -translate-y-1/2 opacity-60"
      >
        <g
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="0.5"
          strokeDasharray="1 2.5"
          strokeLinecap="round"
        >
          <circle r="44" />
          <circle r="30" />
          <ellipse rx="44" ry="14" />
          <ellipse rx="14" ry="44" />
        </g>
        <g>
          {cells.map((i) => {
            const x = (i % 7) - 3;
            const y = Math.floor(i / 7) - 3;
            const d = Math.hypot(x, y);
            if (d > 3.3) return null;
            return (
              <rect
                key={i}
                x={x * 7 - 2.4}
                y={y * 7 - 2.4}
                width="4.8"
                height="4.8"
                rx="1.4"
                fill={
                  i % 5 === 0
                    ? [
                        "var(--c-sun)",
                        "var(--c-sky)",
                        "var(--c-coral)",
                        "var(--c-mint)",
                        "var(--c-lilac)",
                      ][i % 4]
                    : "var(--surface)"
                }
                stroke="var(--ink)"
                strokeWidth="0.5"
                opacity={1 - d / 6}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
