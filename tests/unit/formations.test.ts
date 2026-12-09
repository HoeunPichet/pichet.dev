import { describe, expect, it } from "vitest";
import {
  chapterFormations,
  getFormation,
  prng,
  transitionWeight,
} from "@/lib/rendering/formations";
import { chapters } from "@/content/chapters";

describe("formations", () => {
  it("defines exactly one formation per chapter", () => {
    expect(chapterFormations).toHaveLength(chapters.length);
  });

  it.each([150, 260, 420])("produces finite positions and scales for %i modules", (n) => {
    for (const name of chapterFormations) {
      const f = getFormation(name, n);
      expect(f.positions).toHaveLength(n * 3);
      expect(f.scales).toHaveLength(n);
      expect(f.positions.every(Number.isFinite)).toBe(true);
      expect(f.scales.every((s) => Number.isFinite(s) && s >= 0)).toBe(true);
    }
  });

  it("is deterministic", () => {
    const a = getFormation("field", 200).positions;
    const b = getFormation("field", 200).positions.slice();
    expect(Array.from(a)).toEqual(Array.from(b));
    const r1 = prng(42);
    const r2 = prng(42);
    expect([r1(), r1(), r1()]).toEqual([r2(), r2(), r2()]);
  });

  it("holds a formation, then blends monotonically to the next", () => {
    expect(transitionWeight(0)).toBe(0);
    expect(transitionWeight(0.4)).toBe(0);
    expect(transitionWeight(1)).toBe(1);
    let prev = 0;
    for (let t = 0; t <= 1; t += 0.01) {
      const w = transitionWeight(t);
      expect(w).toBeGreaterThanOrEqual(prev - 1e-9);
      prev = w;
    }
  });
});
