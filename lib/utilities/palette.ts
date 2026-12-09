/** Sticker fills used across chapters; always paired with ink text. */
export const stickerFills = [
  "var(--c-sun)",
  "var(--c-sky)",
  "var(--c-coral)",
  "var(--c-mint)",
  "var(--c-lilac)",
] as const;

export function fillAt(i: number) {
  return stickerFills[((i % stickerFills.length) + stickerFills.length) % stickerFills.length]!;
}

/** CSS custom property object for inline `style`. */
export function cssVar(name: string, value: string) {
  return { [name]: value } as React.CSSProperties;
}
