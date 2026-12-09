"use client";

import { useEffect } from "react";

const TARGETS = ".btn, .sticker, .sticker-fill";
const MAX = 7; // degrees

/**
 * Pointer tilt for the 3D style. One delegated listener: the hovered card or
 * button turns toward the mouse in perspective (CSS in globals.css), and its
 * children lift onto their own layer. Mouse only, full motion and 3D style
 * only; elements already transformed by scroll choreography are left alone.
 */
export function Tilt() {
  useEffect(() => {
    const root = document.documentElement;
    let active: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const enabled = () => root.dataset.style === "3d" && root.dataset.motion === "full";

    const reset = (el: HTMLElement) => {
      el.classList.remove("is-tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--tz", "0px");
      el.style.setProperty("--sheen", "0");
    };

    const apply = () => {
      frame = 0;
      if (!active || !last) return;
      const r = active.getBoundingClientRect();
      const x = (last.clientX - r.left) / r.width - 0.5;
      const y = (last.clientY - r.top) / r.height - 0.5;
      // Large cards tilt less than small buttons.
      const scale = Math.min(1, 260 / Math.max(r.width, r.height)) * 0.6 + 0.4;
      active.style.setProperty("--rx", `${(-y * MAX * scale).toFixed(2)}deg`);
      active.style.setProperty("--ry", `${(x * MAX * scale).toFixed(2)}deg`);
      active.style.setProperty("--tz", "10px");
      active.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
      active.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
      active.style.setProperty("--sheen", "1");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = enabled()
        ? ((e.target as Element | null)?.closest<HTMLElement>(TARGETS) ?? null)
        : null;
      const usable =
        target &&
        !target.style.transform &&
        ["static", "relative"].includes(getComputedStyle(target).position)
          ? target
          : null;
      if (usable !== active) {
        if (active) reset(active);
        active = usable;
        if (active) {
          active.dataset.tilt = "";
          active.classList.add("is-tilting");
        }
      }
      last = e;
      if (active && !frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (active) reset(active);
      active = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
