type Props = { className?: string; title?: string };

/**
 * HP monogram: the H's right stem is shared with the P, whose bowl closes the
 * upper right. The small square is a single "module" from the 3D core.
 */
export function Monogram({ className, title }: Props) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 9v30" />
      <path d="M10 25h16" />
      <path d="M26 9v30" />
      <path d="M26 9h5.5a8 8 0 0 1 0 16H26" />
      <circle cx="37.5" cy="35.5" r="3.5" fill="var(--sun)" stroke="none" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Monogram className="size-7" />
      <span className="font-display text-[1.05rem] font-semibold tracking-[0.2em]">PICHET</span>
    </span>
  );
}
