"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { sceneState } from "@/lib/animation/scene-state";
import { smoothstep } from "@/lib/animation/easing";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { cn } from "@/lib/utilities/cn";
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

  // Writes transforms straight onto each piece (no inherited CSS variable, so
  // no style recalculation of the whole tree per frame), and hides pieces that
  // are off screen so they cost nothing and their idle animations stop.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const q = <T extends HTMLElement>(sel: string) => el.querySelector<T>(sel);
    const sky = q(".world-sky");
    const stars = q(".world-stars-near");
    const starsFar = q(".world-stars-far");
    const ground = q(".world-ground");
    const pieces = ITEMS.map((it) => ({
      it,
      node: q(`.world-${it.key}`),
      shown: false,
    }));
    const full = motion === "full";
    let lastKey = "";
    let vh = window.innerHeight;
    const onResize = () => {
      vh = window.innerHeight;
      lastKey = "";
    };
    window.addEventListener("resize", onResize);

    const setShown = (node: HTMLElement | null, on: boolean) => {
      if (node) node.dataset.off = on ? "" : "1";
    };

    const update = () => {
      const p = full ? sceneState.progress : 0;
      const dark = root.dataset.theme === "dark";
      const key = `${p.toFixed(4)}|${dark}|${vh}`;
      if (key === lastKey) return;
      lastKey = key;

      for (const piece of pieces) {
        const { it, node } = piece;
        if (!node) continue;
        const dy = (p - it.at) * it.s * vh;
        const top = (it.y / 100) * vh + dy;
        const on = top < vh + 40 && top > -(it.w * 1.1 + 60);
        if (on !== piece.shown) {
          piece.shown = on;
          setShown(node, on);
        }
        if (on)
          node.style.transform = `translate3d(0,${dy.toFixed(1)}px,0) rotate(${it.rot ?? 0}deg)`;
      }
      if (ground) {
        const gy = p * 5 * vh;
        setShown(ground, gy < vh * 0.4);
        ground.style.transform = `translate3d(0,${gy.toFixed(1)}px,0)`;
      }
      const starO = dark
        ? Math.max(0.45, Math.min(0.95, (p - 0.4) * 3))
        : Math.min(0.9, Math.max(0, (p - 0.5) * 4));
      for (const [layer, k] of [
        [stars, 0.12],
        [starsFar, 0.05],
      ] as const) {
        if (!layer) continue;
        layer.style.opacity = starO.toFixed(3);
        layer.style.transform = `translate3d(0,${(p * k * vh).toFixed(1)}px,0)`;
        setShown(layer, starO > 0.01);
      }
      if (sky) sky.style.opacity = dark ? "1" : (1 - p * 0.6).toFixed(3);
      // After the opening, fade the scenery behind the reading column.
      el.classList.toggle("is-reading", p > 0.04);
      // Calm behind the reading-heavy middle chapters, like the main stage.
      const pos = full ? sceneState.position : 0;
      el.style.opacity = (
        1 -
        0.35 * smoothstep(0.4, 1.2, pos) +
        0.2 * smoothstep(8.5, 9.2, pos)
      ).toFixed(3);
    };
    update();
    gsap.ticker.add(update);
    return () => {
      gsap.ticker.remove(update);
      window.removeEventListener("resize", onResize);
    };
  }, [motion]);

  return (
    <div ref={ref} aria-hidden className="world" data-testid="world">
      <div className="world-sky" />
      <div className="world-stars world-stars-near">
        <Stars count={70} seed={3} />
      </div>
      <div className="world-stars world-stars-far">
        <Stars count={50} seed={7} />
      </div>
      {ITEMS.map((it) => (
        <div
          key={it.key}
          className={cn("world-item", `world-${it.key}`, it.phone === false && "world-wide")}
          data-off="1"
          style={
            {
              left: `${it.x}%`,
              top: `${it.y}%`,
              width: `${it.w}px`,
              "--o": it.o ?? 0.92,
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
