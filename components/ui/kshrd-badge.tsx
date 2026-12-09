/**
 * The Korea Software HRD Center (KSHRD) emblem, redrawn in the site's cartoon
 * style: a blue banner shield with a red and blue taegeuk in a white ring.
 * Simplified (the ring lettering is left out); used only to label education.
 */
export function KshrdBadge({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 120 136"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <g stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round">
        {/* banner shield */}
        <path d="M8 18 Q 60 4 112 18 L 112 118 Q 86 106 60 118 Q 34 106 8 118 Z" fill="#3a6fd1" />
        <path d="M8 18 Q 60 4 112 18 L 112 30 Q 60 18 8 30 Z" fill="#2a56ad" strokeWidth="0" />
        {/* ring */}
        <circle cx="60" cy="66" r="36" fill="#fdfbf3" />
        <circle cx="60" cy="66" r="29" fill="#cfe6ff" strokeWidth="2.5" />
        {/* taegeuk, tilted like the original */}
        <g transform="translate(60 66) rotate(-28)">
          <circle r="21" fill="#2f5fc4" />
          <path
            d="M-21 0 A 21 21 0 0 1 21 0 A 10.5 10.5 0 0 1 0 0 A 10.5 10.5 0 0 0 -21 0 Z"
            fill="#ff5a4e"
            strokeWidth="0"
          />
          <circle r="21" fill="none" />
        </g>
      </g>
      {/* ring dots stand in for the lettering */}
      <g fill="#7fa6e6">
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return (
            <circle key={i} cx={60 + Math.cos(a) * 32.5} cy={66 + Math.sin(a) * 32.5} r="1.6" />
          );
        })}
      </g>
      {/* little shine */}
      <path
        d="M20 36 L 20 96"
        stroke="#ffffff"
        strokeOpacity="0.35"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
