import { describe, expect, it } from "vitest";
import { cameraKeys, sampleCamera } from "@/lib/rendering/camera-path";
import { chapters } from "@/content/chapters";

describe("camera path", () => {
  it("has in/out keys for every chapter", () => {
    expect(cameraKeys).toHaveLength(chapters.length);
  });

  it("starts at the first key and is continuous across chapter boundaries", () => {
    expect(sampleCamera(0).position).toEqual(cameraKeys[0]!.in.position);
    for (let i = 1; i < chapters.length; i++) {
      const before = sampleCamera(i - 1e-6).position;
      const after = sampleCamera(i).position;
      for (let a = 0; a < 3; a++) expect(Math.abs(before[a]! - after[a]!)).toBeLessThan(1e-3);
    }
  });

  it("is a pure function of position (scrolling back reproduces the same shot)", () => {
    expect(sampleCamera(4.37)).toEqual(sampleCamera(4.37));
  });

  it("clamps out-of-range positions", () => {
    expect(() => sampleCamera(-5)).not.toThrow();
    expect(() => sampleCamera(999)).not.toThrow();
  });
});
