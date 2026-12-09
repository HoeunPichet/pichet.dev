"use client";

import { useEffect, useState } from "react";

/**
 * ACT 00. A short title sequence (≈2.2 s), once per session, full-motion only.
 *
 * It is fail-open: the overlay is hidden by CSS unless <html data-intro="play">
 * is set by the boot script, and its exit is a CSS animation, so it disappears
 * even if JavaScript never runs. JS only adds "skip" (button, key, wheel, touch).
 */
export function OpeningSequence() {
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") return;
    const skip = () => {
      root.dataset.intro = "done";
      setSkipped(true);
    };
    const timer = window.setTimeout(skip, 2600);
    const opts = { once: true, passive: true } as const;
    window.addEventListener("wheel", skip, opts);
    window.addEventListener("touchstart", skip, opts);
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (skipped) return null;

  return (
    <div className="opening" aria-hidden="true" data-testid="opening">
      <div className="opening__light" />
      <svg
        viewBox="0 0 48 48"
        className="opening__mark"
        fill="none"
        stroke="currentColor"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path pathLength={1} d="M10 9v30" />
        <path pathLength={1} d="M10 25h16" />
        <path pathLength={1} d="M26 9v30" />
        <path pathLength={1} d="M26 9h5.5a8 8 0 0 1 0 16H26" />
      </svg>
      <p className="opening__word">PICHET</p>
      <p className="opening__sub">Beyond the code</p>
      <button
        type="button"
        className="opening__skip meta"
        tabIndex={-1}
        onClick={() => {
          document.documentElement.dataset.intro = "done";
          setSkipped(true);
        }}
      >
        Skip intro
      </button>
    </div>
  );
}
