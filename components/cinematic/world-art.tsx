/**
 * Cartoon scenery for the background world. Each piece is a small inline SVG
 * drawn with theme variables (see the "world" block in globals.css). The
 * `.w3` paths are highlight and shade overlays shown only in the 3D style,
 * which turns the flat drawings into glossy toy shapes; 2D keeps them flat.
 */

const ink = {
  stroke: "var(--w-line)",
  strokeWidth: 2,
  vectorEffect: "non-scaling-stroke" as const,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};
const hi = { className: "w3", fill: "#fff", opacity: 0.55 };
const lo = { className: "w3", fill: "var(--w-shade)" };

export function Cloud({ variant = 0 }: { variant?: number }) {
  const d =
    variant === 1
      ? "M14 46c-8 0-12-6-10-12s9-9 15-7c2-9 11-15 21-13 6-8 20-9 27 0 9-3 19 3 19 12 8 0 12 6 11 12-1 5-5 8-10 8z"
      : "M10 44c-7 0-10-6-8-11 2-6 8-8 13-6 1-10 11-17 22-14 5-9 19-11 27-2 10-3 21 4 21 14 8 1 12 7 10 13-1 4-5 6-9 6z";
  return (
    <svg viewBox="0 0 100 50" className="block h-auto w-full overflow-visible">
      <path d={d} fill="var(--w-cloud)" {...ink} />
      <path {...lo} d="M8 44c20 4 70 4 86 0-1-5-5-7-10-7-20 3-56 3-76 7z" />
      <ellipse {...hi} cx="36" cy="22" rx="14" ry="5" />
    </svg>
  );
}

export function Hills() {
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="block h-full w-full">
      <path
        d="M0 120c160-70 300-80 460-30s300 40 460-10 340-60 520 0v140H0z"
        fill="var(--w-hill-far)"
        {...ink}
      />
      <path
        d="M0 170c120-50 260-60 400-20s260 30 420-10 380-50 620 10v70H0z"
        fill="var(--w-hill)"
        {...ink}
      />
      <path {...hi} opacity={0.25} d="M60 160c120-40 220-46 330-18-110-10-210 0-330 18z" />
      <path {...hi} opacity={0.25} d="M900 140c140-30 280-26 420 4-140-14-280-16-420-4z" />
    </svg>
  );
}

export function RoundTree() {
  return (
    <svg viewBox="0 0 60 90" className="block h-auto w-full overflow-visible">
      <path d="M26 58h8l2 30h-12z" fill="var(--w-trunk)" {...ink} />
      <path
        d="M30 4c12 0 20 8 20 18 7 3 9 12 5 19-3 7-11 10-18 8-4 6-14 6-18 0-8 2-15-2-17-9s1-14 8-17C10 12 18 4 30 4z"
        fill="var(--w-leaf)"
        {...ink}
      />
      <path {...lo} d="M6 40c8 8 20 8 26 2 8 6 18 4 22-4-4 10-14 14-22 10-6 6-18 4-26-8z" />
      <ellipse {...hi} cx="22" cy="18" rx="8" ry="5" />
    </svg>
  );
}

export function PineTree() {
  return (
    <svg viewBox="0 0 50 90" className="block h-auto w-full overflow-visible">
      <path d="M21 70h8v18h-8z" fill="var(--w-trunk)" {...ink} />
      <path d="M25 2l14 24h-6l12 20h-7l11 24H6l11-24h-7l12-20h-6z" fill="var(--w-pine)" {...ink} />
      <path {...lo} d="M25 2l14 24h-6l12 20h-7l11 24H25z" opacity={0.6} />
      <path {...hi} opacity={0.4} d="M24 8l-8 14h5z" />
    </svg>
  );
}

export function Bush() {
  return (
    <svg viewBox="0 0 70 34" className="block h-auto w-full overflow-visible">
      <path
        d="M4 32c-3-8 3-15 11-13 2-9 13-13 20-7 6-7 19-5 21 5 8-1 13 8 10 15z"
        fill="var(--w-leaf)"
        {...ink}
      />
      <ellipse {...hi} cx="28" cy="15" rx="7" ry="3" />
    </svg>
  );
}

/** A small flock: wings flap via CSS on each `.w-wing`. */
export function Birds({ count = 3 }: { count?: number }) {
  const pos = [
    [10, 20, 1],
    [40, 8, 0.8],
    [62, 26, 0.9],
    [86, 14, 0.7],
    [28, 34, 0.75],
  ].slice(0, count);
  return (
    <svg viewBox="0 0 100 44" className="block h-auto w-full overflow-visible">
      {pos.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path
            className="w-wing"
            style={{ animationDelay: `${-i * 0.23}s` }}
            d="M-10 0q5-7 10 0q5-7 10 0"
            fill="none"
            stroke="var(--w-bird)"
            strokeWidth={3}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

export function Airplane() {
  return (
    <svg viewBox="0 0 160 60" className="block h-auto w-full overflow-visible">
      {/* contrail */}
      <path
        className="w-trail"
        d="M-120 31h112"
        stroke="var(--w-trail)"
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray="14 10"
      />
      <path d="M40 28l-6-22h12l22 22z" fill="var(--w-plane-2)" {...ink} />
      <path
        d="M8 26c0-5 6-8 14-8h96c14 0 28 7 32 14-4 6-16 10-30 10H24C14 42 8 34 8 26z"
        fill="var(--w-plane)"
        {...ink}
      />
      <path d="M72 34l-18 22h14l28-22z" fill="var(--w-plane-2)" {...ink} />
      <path {...lo} d="M10 32c20 8 110 10 140 0-4 6-16 10-30 10H24c-8 0-13-4-14-10z" />
      <ellipse {...hi} cx="80" cy="22" rx="40" ry="2.5" />
      {[60, 74, 88, 102, 116].map((x) => (
        <circle key={x} cx={x} cy="27" r="3" fill="var(--w-window)" {...ink} />
      ))}
      <path d="M134 22c6 0 11 3 13 7h-15z" fill="var(--w-window)" {...ink} />
    </svg>
  );
}

export function Balloon() {
  return (
    <svg viewBox="0 0 70 100" className="block h-auto w-full overflow-visible">
      <path d="M24 66l4 16M46 66l-4 16" {...ink} fill="none" />
      <path
        d="M35 2C17 2 4 15 4 32c0 18 16 28 22 36h18c6-8 22-18 22-36C66 15 53 2 35 2z"
        fill="var(--c-coral)"
        {...ink}
      />
      <path
        d="M35 2c-8 0-14 14-14 30s5 28 7 36h14c2-8 7-20 7-36S43 2 35 2z"
        fill="var(--c-sun)"
        {...ink}
      />
      <path
        {...lo}
        d="M48 8c12 6 18 16 18 24 0 18-16 28-22 36h-2c8-10 16-22 16-36 0-10-4-18-10-24z"
      />
      <ellipse {...hi} cx="20" cy="22" rx="5" ry="9" />
      <rect x="27" y="82" width="16" height="14" rx="3" fill="var(--w-trunk)" {...ink} />
    </svg>
  );
}

export function Rocket() {
  return (
    <svg viewBox="0 0 60 120" className="block h-auto w-full overflow-visible">
      <path
        className="w-flame"
        d="M22 92c0 12 4 20 8 26 4-6 8-14 8-26z"
        fill="var(--c-sun)"
        {...ink}
      />
      <path d="M18 70L4 92l14-4zM42 70l14 22-14-4z" fill="var(--c-coral)" {...ink} />
      <path d="M30 2C16 16 14 40 16 90h28c2-50 0-74-14-88z" fill="var(--w-rocket)" {...ink} />
      <path d="M30 2c-6 6-10 14-12 24h24C40 16 36 8 30 2z" fill="var(--c-coral)" {...ink} />
      <path {...lo} d="M36 14c6 18 8 40 8 76h-6c1-30 0-56-2-76z" />
      <path {...hi} opacity={0.45} d="M21 34c-2 18-2 38-1 52h3c-1-14-1-34 1-52z" />
      <circle cx="30" cy="46" r="7" fill="var(--c-sky)" {...ink} />
      <circle cx="28" cy="44" r="2.2" fill="#fff" opacity={0.8} />
    </svg>
  );
}

export function Ufo() {
  return (
    <svg viewBox="0 0 100 60" className="block h-auto w-full overflow-visible">
      <path className="w-beam" d="M38 38L22 60h56L62 38z" fill="var(--c-mint)" opacity={0.25} />
      <path d="M30 26c0-12 9-20 20-20s20 8 20 20z" fill="var(--c-sky)" {...ink} />
      <ellipse cx="50" cy="32" rx="44" ry="11" fill="var(--c-lilac)" {...ink} />
      <path {...lo} d="M8 34c16 10 68 10 84 0-4 6-20 9-42 9S12 40 8 34z" />
      <ellipse {...hi} cx="42" cy="14" rx="7" ry="3.5" />
      {[22, 38, 54, 70].map((x, i) => (
        <circle
          key={x}
          className="w-blink"
          style={{ animationDelay: `${i * 0.35}s` }}
          cx={x + 4}
          cy="33"
          r="2.6"
          fill="var(--c-sun)"
          {...ink}
        />
      ))}
    </svg>
  );
}

export function Satellite() {
  return (
    <svg viewBox="0 0 120 50" className="block h-auto w-full overflow-visible">
      <path d="M38 25h-8M82 25h8" {...ink} />
      <rect x="2" y="12" width="28" height="26" rx="3" fill="var(--c-sky)" {...ink} />
      <rect x="90" y="12" width="28" height="26" rx="3" fill="var(--c-sky)" {...ink} />
      <path d="M16 12v26M2 25h28M104 12v26M90 25h28" {...ink} />
      <rect x="40" y="10" width="40" height="30" rx="8" fill="var(--w-rocket)" {...ink} />
      <path {...lo} d="M40 30h40v2c0 5-3 8-8 8H48c-5 0-8-3-8-8z" />
      <rect {...hi} x="46" y="14" width="18" height="4" rx="2" />
      <path d="M60 10V2" {...ink} />
      <circle cx="60" cy="2" r="2.5" fill="var(--c-coral)" {...ink} />
    </svg>
  );
}

export function Planet({
  ring = false,
  color = "var(--c-lilac)",
}: {
  ring?: boolean;
  color?: string;
}) {
  return (
    <svg viewBox="-60 -60 120 120" className="block h-auto w-full overflow-visible">
      {ring ? (
        <path
          d="M-56 6c0-10 50-26 80-24s38 12 30 20"
          fill="none"
          stroke="var(--c-sun)"
          strokeWidth={7}
          strokeLinecap="round"
        />
      ) : null}
      <circle r="38" fill={color} {...ink} />
      <path {...lo} d="M30 -22a38 38 0 0 1-56 54a38 38 0 0 0 56-54z" />
      <circle cx="-10" cy="10" r="7" fill="var(--w-shade)" />
      <circle cx="14" cy="-8" r="4.5" fill="var(--w-shade)" />
      <circle cx="8" cy="20" r="3.5" fill="var(--w-shade)" />
      <ellipse {...hi} cx="-16" cy="-18" rx="11" ry="6" transform="rotate(-30 -16 -18)" />
      {ring ? (
        <path
          d="M-56 6c4 12 60 6 90-6s28-22 20-20"
          fill="none"
          stroke="var(--c-sun)"
          strokeWidth={7}
          strokeLinecap="round"
        />
      ) : null}
    </svg>
  );
}

export function Sun() {
  return (
    <svg viewBox="-60 -60 120 120" className="block h-auto w-full overflow-visible">
      <g className="w-spin">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M0-58l6 14h-12z"
            fill="var(--c-sun)"
            transform={`rotate(${i * 30})`}
            {...ink}
          />
        ))}
      </g>
      <circle r="38" fill="var(--c-sun)" {...ink} />
      <path {...lo} d="M30 -22a38 38 0 0 1-56 54a38 38 0 0 0 56-54z" opacity={0.5} />
      <ellipse {...hi} cx="-14" cy="-16" rx="12" ry="7" transform="rotate(-30 -14 -16)" />
    </svg>
  );
}

export function Moon() {
  return (
    <svg viewBox="-60 -60 120 120" className="block h-auto w-full overflow-visible">
      <path d="M10-40a40 40 0 1 0 30 60A34 34 0 1 1 10-40z" fill="var(--c-sun)" {...ink} />
      <circle cx="-14" cy="6" r="5" fill="var(--w-shade)" />
      <circle cx="-4" cy="26" r="3" fill="var(--w-shade)" />
      <ellipse {...hi} cx="-18" cy="-16" rx="8" ry="5" transform="rotate(-40 -18 -16)" />
    </svg>
  );
}

/** One field of twinkling sparkles; positions are fixed so it is stable on the server. */
function makeStars(count: number, seed: number) {
  let s = seed * 9301 + 49297;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, () => ({
    x: rnd() * 100,
    y: rnd() * 100,
    r: 0.18 + rnd() * 0.35,
    big: rnd() > 0.85,
    d: rnd() * 4,
  }));
}

export function Stars({ count = 40, seed = 1 }: { count?: number; seed?: number }) {
  const stars = makeStars(count, seed);
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      {stars.map((st, i) =>
        st.big ? (
          <path
            key={i}
            className="w-twinkle"
            style={{ animationDelay: `${-st.d}s`, transformOrigin: `${st.x}px ${st.y}px` }}
            d={`M${st.x} ${st.y - 1.2}l.3.9.9.3-.9.3-.3.9-.3-.9-.9-.3.9-.3z`}
            fill="var(--w-star)"
          />
        ) : (
          <circle
            key={i}
            className="w-twinkle"
            style={{ animationDelay: `${-st.d}s` }}
            cx={st.x}
            cy={st.y}
            r={st.r * 0.5}
            fill="var(--w-star)"
          />
        ),
      )}
    </svg>
  );
}
