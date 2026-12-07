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
      strokeLinecap="square"
    >
      <path d="M10 9v30" />
      <path d="M10 25h16" />
      <path d="M26 9v30" />
      <path d="M26 9h5.5a8 8 0 0 1 0 16H26" />
      <rect x="35" y="33" width="5" height="5" fill="var(--accent)" stroke="none" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Monogram className="size-7" />
      <span className="font-display text-[0.95rem] font-medium tracking-[0.32em]">PICHET</span>
    </span>
  );
}
