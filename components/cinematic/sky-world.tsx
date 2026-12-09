"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { sceneState } from "@/lib/animation/scene-state";
import { smoothstep } from "@/lib/animation/easing";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import {
  Airplane,
  Balloon,
  Birds,
  Bush,
  Cloud,
  Hills,
  Moon,
  PineTree,
  Planet,
  Rocket,
  RoundTree,
  Satellite,
  Stars,
  Sun,
  Ufo,
} from "./world-art";

/**
 * Background world behind the home page: a "rising flight" from the ground,
 * through clouds, birds and planes, up into space. Every piece sits at a page
 * progress `at` and moves past at its own parallax speed `s` (near things fast,
 * far things slow), all from one CSS variable (--p) updated per frame, so the
 * browser only composites transforms. Drawn decoration only (aria-hidden);
 * reduced motion shows the opening view, still.
 */

type Item = {
  key: string;
  node: ReactNode;
  /** Left edge and top, in % of the viewport, when page progress equals `at`. */
  x: number;
  y: number;
  /** Width in px (scaled down on phones). */
  w: number;
  at: number;
  /** Parallax speed: viewport heights travelled per unit of page progress. */
  s: number;
  /** Idle animation on the inner wrapper. */
  anim?: "drift" | "bob" | "fly" | "fly-back" | "orbit" | "cruise";
  dur?: number;
  /** Depth: far things are fainter. 1 = near. */
  o?: number;
  rot?: number;
  phone?: false;
};

const ITEMS: Item[] = [
  { key: "sun", node: <Sun />, x: 65, y: 1, w: 96, at: 0, s: 3.6, anim: "bob", dur: 9, o: 0.95 },
  { key: "moon", node: <Moon />, x: 65, y: 1, w: 90, at: 0, s: 3.6, anim: "bob", dur: 9, o: 0.95 },
  // Low clouds and birds around the opening.
  { key: "c1", node: <Cloud />, x: 3, y: 16, w: 190, at: 0.02, s: 3, anim: "drift", dur: 22 },
  {
    key: "c2",
    node: <Cloud variant={1} />,
    x: 40,
    y: 6,
    w: 130,
    at: 0.06,
    s: 2.2,
    anim: "drift",
    dur: 28,
    o: 0.7,
  },
  {
    key: "b1",
    node: <Birds count={5} />,
    x: 22,
    y: 30,
    w: 150,
    at: 0.09,
    s: 3.6,
    anim: "fly",
    dur: 46,
  },
  {
    key: "c3",
    node: <Cloud variant={1} />,
    x: 80,
    y: 64,
    w: 230,
    at: 0.1,
    s: 4.6,
    anim: "drift",
    dur: 20,
  },
  {
    key: "c4",
    node: <Cloud />,
    x: 6,
    y: 58,
    w: 210,
    at: 0.16,
    s: 4,
    anim: "drift",
    dur: 24,
    phone: false,
  },
  { key: "balloon", node: <Balloon />, x: 86, y: 34, w: 84, at: 0.2, s: 3.4, anim: "bob", dur: 7 },
  {
    key: "c5",
    node: <Cloud />,
    x: 56,
    y: 38,
    w: 150,
    at: 0.25,
    s: 2.6,
    anim: "drift",
    dur: 30,
    o: 0.7,
  },
  {
    key: "b2",
    node: <Birds count={3} />,
    x: 64,
    y: 52,
    w: 110,
    at: 0.29,
    s: 4,
    anim: "fly-back",
    dur: 52,
    phone: false,
  },
  // Mid sky: planes cross.
  { key: "plane", node: <Airplane />, x: 0, y: 26, w: 230, at: 0.36, s: 3, anim: "fly", dur: 34 },
  {
    key: "c6",
    node: <Cloud variant={1} />,
    x: 84,
    y: 16,
    w: 260,
    at: 0.34,
    s: 5,
    anim: "drift",
    dur: 21,
  },
  { key: "c7", node: <Cloud />, x: 4, y: 72, w: 200, at: 0.42, s: 4.4, anim: "drift", dur: 26 },
  {
    key: "plane2",
    node: <Airplane />,
    x: 0,
    y: 62,
    w: 120,
    at: 0.49,
    s: 2.2,
    anim: "fly-back",
    dur: 48,
    o: 0.6,
    phone: false,
  },
  {
    key: "c8",
    node: <Cloud variant={1} />,
    x: 48,
    y: 12,
    w: 150,
    at: 0.52,
    s: 3,
    anim: "drift",
    dur: 28,
    o: 0.7,
  },
  {
    key: "c9",
    node: <Cloud />,
    x: 76,
    y: 70,
    w: 220,
    at: 0.57,
    s: 4.2,
    anim: "drift",
    dur: 23,
    phone: false,
  },
  // Space.
  {
    key: "saturn",
    node: <Planet ring />,
    x: 78,
    y: 16,
    w: 170,
    at: 0.66,
    s: 2.8,
    anim: "bob",
    dur: 12,
  },
  {
    key: "rocket",
    node: <Rocket />,
    x: 10,
    y: 46,
    w: 66,
    at: 0.72,
    s: 4,
    anim: "cruise",
    dur: 16,
    rot: 32,
  },
  {
    key: "mint",
    node: <Planet color="var(--c-mint)" />,
    x: 0,
    y: 12,
    w: 100,
    at: 0.78,
    s: 2.4,
    anim: "bob",
    dur: 10,
    o: 0.75,
    phone: false,
  },
  {
    key: "sat",
    node: <Satellite />,
    x: 66,
    y: 58,
    w: 130,
    at: 0.83,
    s: 3.6,
    anim: "orbit",
    dur: 18,
  },
  {
    key: "coral",
    node: <Planet color="var(--c-coral)" />,
    x: 30,
    y: 8,
    w: 80,
    at: 0.9,
    s: 2.2,
    anim: "bob",
    dur: 11,
    o: 0.7,
  },
  { key: "ufo", node: <Ufo />, x: 80, y: 34, w: 130, at: 0.95, s: 3, anim: "bob", dur: 6 },
];

/** Ground plants: [left %, width px, kind, desktop only]. Kept to the edges and
 * the open right side so they never sit behind the hero copy. */
const FLORA: [number, number, "pine" | "tree" | "bush", boolean][] = [
  [0.5, 34, "pine", true],
  [44, 46, "bush", true],
  [66, 40, "pine", true],
  [71, 58, "tree", false],
  [77, 64, "bush", true],
  [83, 66, "tree", false],
  [88, 46, "pine", false],
  [93, 58, "tree", true],
];

export function SkyWorld() {
  const [motion] = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (motion !== "full") {
      el.style.setProperty("--p", "0");
      el.style.opacity = "";
      return;
    }
    let lastP = -1;
    let lastO = "";
    const update = () => {
      const p = sceneState.progress;
      if (Math.abs(p - lastP) > 0.00005) {
        lastP = p;
        el.style.setProperty("--p", p.toFixed(5));
      }
      // Calm behind the reading-heavy middle chapters, like the main stage.
      const pos = sceneState.position;
      const o = (1 - 0.35 * smoothstep(0.4, 1.2, pos) + 0.2 * smoothstep(8.5, 9.2, pos)).toFixed(3);
      if (o !== lastO) {
        lastO = o;
        el.style.opacity = o;
      }
    };
    update();
    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, [motion]);

  return (
    <div ref={ref} aria-hidden className="world" data-testid="world">
      <div className="world-sky" />
      <div className="world-stars">
        <Stars count={70} seed={3} />
      </div>
      <div className="world-stars world-stars-far">
        <Stars count={50} seed={7} />
      </div>
      {ITEMS.map((it) => (
        <div
          key={it.key}
          className={`world-item world-${it.key}${it.phone === false ? "world-wide" : ""}`}
          style={
            {
              left: `${it.x}%`,
              top: `${it.y}%`,
              width: `${it.w}px`,
              "--at": it.at,
              "--s": it.s,
              "--o": it.o ?? 0.92,
              "--rot": `${it.rot ?? 0}deg`,
              "--dur": `${it.dur ?? 20}s`,
            } as CSSProperties
          }
        >
          <div className={it.anim ? `world-anim world-${it.anim}` : undefined}>
            <div className="world-art">{it.node}</div>
          </div>
        </div>
      ))}
      <div className="world-ground">
        <Hills />
        <div className="world-flora">
          {FLORA.map(([left, width, kind, wide], i) => (
            <span
              key={i}
              style={{ left: `${left}%`, width }}
              className={wide ? "world-wide" : undefined}
            >
              {kind === "pine" ? <PineTree /> : kind === "tree" ? <RoundTree /> : <Bush />}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
