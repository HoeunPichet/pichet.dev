import { cinematic, clamp, lerp } from "@/lib/animation/easing";

export type Vec3 = [number, number, number];

export type CameraKey = {
  position: Vec3;
  target: Vec3;
  fov: number;
  /** Key light: direction and colour (hex) — directional light transitions. */
  light: { position: Vec3; color: string; intensity: number };
  /** 0..1 strength of the accent rim light. */
  rim: number;
};

/**
 * Two keys per chapter: where the camera is when the chapter starts (`in`) and
 * where it has travelled when the chapter ends (`out`). Moving between `in` and
 * `out` gives the dolly / orbit / truck of each act; `out` of one chapter
 * leads into `in` of the next, so cuts feel like one continuous shot.
 */
export const cameraKeys: { in: CameraKey; out: CameraKey }[] = [
  // 01 Identity: frontal hero, then a dolly-in through the core.
  {
    in: {
      position: [0, 0.2, 9.5],
      target: [0, 0, 0],
      fov: 35,
      light: { position: [5, 6, 6], color: "#dfe9ff", intensity: 2.4 },
      rim: 0.6,
    },
    out: {
      position: [0.2, 0.05, 1.2],
      target: [0, 0, -4],
      fov: 42,
      light: { position: [3, 4, 2], color: "#cfe3ff", intensity: 2.0 },
      rim: 0.8,
    },
  },
  // 02 About: drifting through separated layers.
  {
    in: {
      position: [0, 0, 3.5],
      target: [0, 0, -6],
      fov: 45,
      light: { position: [-4, 3, 4], color: "#f4e7d6", intensity: 1.7 },
      rim: 0.4,
    },
    out: {
      position: [-1.5, 0.6, 1],
      target: [1, 0, -8],
      fov: 45,
      light: { position: [-4, 4, 2], color: "#f4e7d6", intensity: 1.6 },
      rim: 0.4,
    },
  },
  // 03 Journey: low camera travelling forward along the path.
  {
    in: {
      position: [0.5, 0.4, 8],
      target: [0, -0.6, -6],
      fov: 50,
      light: { position: [-2, 6, -10], color: "#ffe2bf", intensity: 2.2 },
      rim: 0.5,
    },
    out: {
      position: [1.2, 1.4, -22],
      target: [-1, 0.6, -36],
      fov: 50,
      light: { position: [2, 6, -30], color: "#d7e8ff", intensity: 2.2 },
      rim: 0.7,
    },
  },
  // 04 Skills: orbit around the ecosystem.
  {
    in: {
      position: [0, 3.2, 11],
      target: [0, 0, 0],
      fov: 40,
      light: { position: [6, 8, 4], color: "#d6ecff", intensity: 2.3 },
      rim: 0.9,
    },
    out: {
      position: [8.5, 2.2, 7.5],
      target: [0, 0, 0],
      fov: 40,
      light: { position: [-6, 8, 4], color: "#d6ecff", intensity: 2.3 },
      rim: 0.9,
    },
  },
  // 05 Work: truck sideways across the display surfaces.
  {
    in: {
      position: [-1.2, 0.3, 7],
      target: [-1.2, 0, -1],
      fov: 38,
      light: { position: [0, 5, 8], color: "#ffffff", intensity: 2.0 },
      rim: 0.5,
    },
    out: {
      position: [17.4, 0.3, 7],
      target: [17.4, 0, -1],
      fov: 38,
      light: { position: [16, 5, 8], color: "#ffffff", intensity: 2.0 },
      rim: 0.5,
    },
  },
  // 06 Experience: a three-quarter view of the layered architecture.
  {
    in: {
      position: [6, 4.5, 8],
      target: [0, 0, 0],
      fov: 38,
      light: { position: [-5, 9, 6], color: "#cfe0ff", intensity: 2.4 },
      rim: 0.9,
    },
    out: {
      position: [-5, 2.5, 8.5],
      target: [0, -0.3, 0],
      fov: 38,
      light: { position: [5, 9, 6], color: "#cfe0ff", intensity: 2.4 },
      rim: 0.9,
    },
  },
  // 07 Mindset: stillness, almost flat.
  {
    in: {
      position: [0, 0.4, 9],
      target: [0, -0.2, -2],
      fov: 34,
      light: { position: [0, 4, 6], color: "#f1ede6", intensity: 1.4 },
      rim: 0.2,
    },
    out: {
      position: [0, 0.1, 8],
      target: [0, -0.2, -2],
      fov: 34,
      light: { position: [0, 4, 6], color: "#f1ede6", intensity: 1.4 },
      rim: 0.2,
    },
  },
  // 08 Human + AI: the chain of stages, panning left to right.
  {
    in: {
      position: [-4, 1.2, 9],
      target: [-2.5, 0, 0],
      fov: 40,
      light: { position: [-6, 6, 6], color: "#dbe3ff", intensity: 2.1 },
      rim: 1,
    },
    out: {
      position: [4, 1.0, 9],
      target: [2.5, 0, 0],
      fov: 40,
      light: { position: [6, 6, 6], color: "#dbe3ff", intensity: 2.1 },
      rim: 1,
    },
  },
  // 09 In the open: rising along the helix.
  {
    in: {
      position: [0, -3.5, 8],
      target: [0, -2.5, -1],
      fov: 42,
      light: { position: [4, 2, 6], color: "#d9ecff", intensity: 2.0 },
      rim: 0.7,
    },
    out: {
      position: [0, 3.5, 7],
      target: [0, 2.5, -1],
      fov: 42,
      light: { position: [-4, 8, 6], color: "#d9ecff", intensity: 2.0 },
      rim: 0.7,
    },
  },
  // 10 Next: toward the horizon, light rising ahead.
  {
    in: {
      position: [0, 0.2, 9],
      target: [0, -0.4, -20],
      fov: 48,
      light: { position: [0, 3, -60], color: "#ffd9b0", intensity: 2.6 },
      rim: 0.6,
    },
    out: {
      position: [0, 0.6, -14],
      target: [0, 0.2, -60],
      fov: 48,
      light: { position: [0, 6, -80], color: "#ffe9d0", intensity: 3.0 },
      rim: 0.6,
    },
  },
  // 11 Contact: return to darkness.
  {
    in: {
      position: [0, 0, 4],
      target: [0, 0, -6],
      fov: 40,
      light: { position: [0, 2, 2], color: "#bcd7ff", intensity: 0.8 },
      rim: 0.3,
    },
    out: {
      position: [0, 0, 2.5],
      target: [0, 0, -6],
      fov: 40,
      light: { position: [0, 2, 2], color: "#bcd7ff", intensity: 0.2 },
      rim: 0.1,
    },
  },
];

export type CameraSample = {
  position: Vec3;
  target: Vec3;
  fov: number;
  keyFrom: CameraKey;
  keyTo: CameraKey;
  t: number;
};

const mix = (a: Vec3, b: Vec3, t: number): Vec3 => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

/**
 * Camera at a continuous chapter position. Inside a chapter the camera glides
 * from `in` to `out`; across the boundary it cuts smoothly from this chapter's
 * `out` to the next chapter's `in` over the final stretch of the chapter.
 */
export function sampleCamera(position: number): CameraSample {
  const last = cameraKeys.length - 1;
  const p = clamp(position, 0, last + 0.999);
  const i = Math.min(last, Math.floor(p));
  const frac = p - i;
  const here = cameraKeys[i]!;
  const next = cameraKeys[Math.min(last, i + 1)]!;
  const BRIDGE = 0.72; // final 28% of a chapter bridges to the next.
  if (frac < BRIDGE || i === last) {
    const t = cinematic(frac / (i === last ? 1 : BRIDGE));
    return {
      position: mix(here.in.position, here.out.position, t),
      target: mix(here.in.target, here.out.target, t),
      fov: lerp(here.in.fov, here.out.fov, t),
      keyFrom: here.in,
      keyTo: here.out,
      t,
    };
  }
  const t = cinematic((frac - BRIDGE) / (1 - BRIDGE));
  return {
    position: mix(here.out.position, next.in.position, t),
    target: mix(here.out.target, next.in.target, t),
    fov: lerp(here.out.fov, next.in.fov, t),
    keyFrom: here.out,
    keyTo: next.in,
    t,
  };
}
