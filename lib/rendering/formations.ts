/**
 * Formations: where every module of the engineering core sits in each chapter.
 *
 * Pure, deterministic functions (same input → same output) so they can be
 * unit-tested and precomputed once. The scene blends between neighbouring
 * formations using the scroll position, which makes every transition reversible.
 */

export type Formation = {
  positions: Float32Array; // xyz per module
  scales: Float32Array; // uniform scale per module
};

export type FormationName =
  | "core"
  | "field"
  | "path"
  | "clusters"
  | "panels"
  | "layers"
  | "line"
  | "workflow"
  | "helix"
  | "horizon"
  | "void";

/** Chapter index → formation. Order matches content/chapters.ts. */
export const chapterFormations: FormationName[] = [
  "core",
  "field",
  "path",
  "clusters",
  "panels",
  "layers",
  "line",
  "workflow",
  "helix",
  "horizon",
  "void",
];

export const SKILL_CLUSTERS = 6;
export const WORKFLOW_NODES = 7;
export const PROJECT_PANELS = 4;
/** Modules in the opening shell: few enough to read as clean, separate blocks. */
export const HERO_MODULES = 110;
export const HERO_RADIUS = 1.6;

/** Small fast seeded PRNG (mulberry32). */
export function prng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** Centre of a skill cluster on a ring; exported so the camera can aim at it. */
export function clusterCenter(index: number): [number, number, number] {
  const a = (index / SKILL_CLUSTERS) * Math.PI * 2 + Math.PI / 6;
  return [Math.cos(a) * 4.2, Math.sin(index * 1.7) * 0.6, Math.sin(a) * 4.2];
}

export function workflowNode(index: number): [number, number, number] {
  const t = index / (WORKFLOW_NODES - 1);
  return [(t - 0.5) * 11, Math.sin(t * Math.PI) * 1.4 - 0.4, -Math.cos(t * Math.PI) * 1.2];
}

function build(name: FormationName, n: number): Formation {
  const positions = new Float32Array(n * 3);
  const scales = new Float32Array(n);
  const rand = prng(0x9e3779b1 ^ (name.length * 7919) ^ (name.charCodeAt(0) * 131));
  const set = (i: number, x: number, y: number, z: number, s: number) => {
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    scales[i] = s;
  };

  for (let i = 0; i < n; i++) {
    const r = rand();
    const r2 = rand();
    const r3 = rand();
    switch (name) {
      case "core": {
        // A calm, airy Fibonacci shell around the glowing heart. Only a fixed
        // number of modules form the shell, spaced so none of them (or their
        // ink outlines) overlap; the rest wait, hidden, inside the heart and
        // join in from the next chapter onwards.
        const shellCount = Math.min(n, HERO_MODULES);
        if (i < shellCount) {
          const y = 1 - (2 * (i + 0.5)) / shellCount;
          const rad = Math.sqrt(1 - y * y);
          const th = GOLDEN * i;
          const R = HERO_RADIUS;
          set(i, Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R, 0.2 + r * 0.08);
        } else {
          set(i, 0, 0, 0, 0);
        }
        break;
      }
      case "field": {
        // The shell has split: layers drift apart in depth around the camera.
        const layer = i % 4;
        set(i, (r - 0.5) * 16, (r2 - 0.5) * 9, -layer * 3.2 + (r3 - 0.5) * 2 - 1, 0.08 + r3 * 0.18);
        break;
      }
      case "path": {
        // A rising pathway of stepping stones receding into the distance.
        const t = i / n;
        const lane = (i % 3) - 1;
        const z = 4 - t * 42;
        const x = Math.sin(t * Math.PI * 2.2) * 3 + lane * 0.55;
        const y = -1.6 + t * 2.4 + (lane === 0 ? 0 : -0.05);
        set(i, x, y, z, 0.22 + (lane === 0 ? 0.08 : 0));
        break;
      }
      case "clusters": {
        const c = i % SKILL_CLUSTERS;
        const [cx, cy, cz] = clusterCenter(c);
        const u = r * Math.PI * 2;
        const v = Math.acos(2 * r2 - 1);
        const rad = 0.35 + Math.cbrt(r3) * 1.05;
        set(
          i,
          cx + Math.sin(v) * Math.cos(u) * rad,
          cy + Math.cos(v) * rad,
          cz + Math.sin(v) * Math.sin(u) * rad,
          0.12 + r * 0.12,
        );
        break;
      }
      case "panels": {
        // Modules settle into large display surfaces, side by side.
        const p = i % PROJECT_PANELS;
        const k = Math.floor(i / PROJECT_PANELS);
        const per = Math.ceil(n / PROJECT_PANELS);
        const cols = Math.ceil(Math.sqrt(per * 1.6));
        const col = k % cols;
        const row = Math.floor(k / cols);
        const rows = Math.ceil(per / cols);
        const w = 4.6;
        const h = w / 1.6;
        set(
          i,
          p * 6.2 - 1.2 + (col / (cols - 1) - 0.5) * w,
          (row / Math.max(1, rows - 1) - 0.5) * h,
          -1 - p * 0.4,
          (w / cols) * 0.46,
        );
        break;
      }
      case "layers": {
        // Conceptual architecture: five tiers stacked in space.
        const tiers = 5;
        const t = i % tiers;
        const k = Math.floor(i / tiers);
        const per = Math.ceil(n / tiers);
        const side = Math.ceil(Math.sqrt(per));
        const gx = (k % side) / Math.max(1, side - 1) - 0.5;
        const gz = Math.floor(k / side) / Math.max(1, side - 1) - 0.5;
        const width = 5.2 - t * 0.55;
        set(i, gx * width, (t - 2) * 1.25, gz * width * 0.7, 0.2);
        break;
      }
      case "line": {
        // Complexity resolves into one quiet horizon line.
        const t = i / (n - 1);
        set(i, (t - 0.5) * 18, -0.2 + (r - 0.5) * 0.02, -2, 0.05 + (i % 9 === 0 ? 0.05 : 0));
        break;
      }
      case "workflow": {
        const node = i % WORKFLOW_NODES;
        const [cx, cy, cz] = workflowNode(node);
        const inNode = i < n * 0.7;
        if (inNode) {
          const g = 3;
          const j = Math.floor(i / WORKFLOW_NODES) % (g * g * g);
          set(
            i,
            cx + ((j % g) - 1) * 0.24,
            cy + ((Math.floor(j / g) % g) - 1) * 0.24,
            cz + (Math.floor(j / (g * g)) - 1) * 0.24,
            0.1,
          );
        } else {
          // Remaining modules travel the links between stages.
          const a = workflowNode(node);
          const b = workflowNode(Math.min(WORKFLOW_NODES - 1, node + 1));
          const t = r;
          set(
            i,
            a[0] + (b[0] - a[0]) * t,
            a[1] + (b[1] - a[1]) * t,
            a[2] + (b[2] - a[2]) * t,
            0.035,
          );
        }
        break;
      }
      case "helix": {
        // Public history as a slow double helix: an archive, not a statistic.
        const t = i / n;
        const strand = i % 2;
        const a = t * Math.PI * 9 + strand * Math.PI;
        set(i, Math.cos(a) * 1.5, (t - 0.5) * 11, Math.sin(a) * 1.5 - 1, 0.13);
        break;
      }
      case "horizon": {
        // A wide floor reaching a horizon, with structures rising in the distance.
        const cols = Math.ceil(Math.sqrt(n * 2.4));
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = (col / (cols - 1) - 0.5) * 30;
        const z = 2 - row * 3.4;
        const rising = r < 0.12 && row > 2;
        set(i, x, rising ? -1.4 + r2 * 3.5 : -1.8, z, rising ? 0.32 : 0.12);
        break;
      }
      case "void": {
        // Darkness: everything gathers into a single point of light.
        set(i, (r - 0.5) * 0.05, (r2 - 0.5) * 0.05, -6, i === 0 ? 0.25 : 0);
        break;
      }
    }
  }
  return { positions, scales };
}

const cache = new Map<string, Formation>();

export function getFormation(name: FormationName, n: number): Formation {
  const key = `${name}:${n}`;
  let f = cache.get(key);
  if (!f) {
    f = build(name, n);
    cache.set(key, f);
  }
  return f;
}

/**
 * Blend weight from chapter i's formation to chapter i+1's, for a fractional
 * position inside chapter i. The hold-then-move curve keeps each scene readable
 * and puts the transformation where one chapter hands over to the next.
 */
export function transitionWeight(frac: number, holdUntil = 0.45) {
  const t = Math.min(1, Math.max(0, (frac - holdUntil) / (1 - holdUntil)));
  return t * t * (3 - 2 * t);
}
