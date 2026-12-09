"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { activeChapterStore, resetSceneState, sceneState } from "@/lib/animation/scene-state";
import { setLenis } from "@/lib/animation/lenis-instance";

gsap.registerPlugin(ScrollTrigger);

/**
 * One loop for everything: gsap.ticker drives Lenis, ScrollTrigger and (via
 * its own ticker callback) the WebGL canvas. No other requestAnimationFrame
 * loop touches scrolling.
 *
 * Also maintains the shared scene-progress model from chapter sections.
 */
export function ScrollOrchestrator() {
  const [motion] = useMotionPreference();
  const pathname = usePathname();

  // Smooth scrolling only in full-motion mode.
  useEffect(() => {
    if (motion !== "full") return;
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false, // native touch scrolling on phones and tablets
      anchors: true,
    });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf, false, true);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [motion]);

  // Scene position + active chapter. Runs in both motion modes (no animation,
  // just bookkeeping), so the rail and the canvas always reflect the page.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter-index]"));
    if (sections.length === 0) return;
    resetSceneState();
    const last = sections.length - 1;
    const ctx = gsap.context(() => {
      sections.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: i === 0 ? "top top" : "top center",
          end: i === last ? "bottom bottom" : "bottom center",
          onUpdate: (self) => {
            sceneState.position = i + self.progress * (i === last ? 0.999 : 1);
          },
          onToggle: (self) => {
            if (self.isActive) activeChapterStore.set(i);
          },
        });
      });
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          sceneState.progress = self.progress;
          sceneState.velocity = self.getVelocity() / 1000;
        },
      });
    });

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      sceneState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    // ScrollTrigger only reports velocity while scrolling; clear it when the
    // scroll settles so the scene never holds a stale "moving" state.
    const onScrollEnd = () => {
      sceneState.velocity = 0;
    };
    ScrollTrigger.addEventListener("scrollEnd", onScrollEnd);

    // Layout can change after fonts load; recompute trigger positions once.
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => undefined);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      ScrollTrigger.removeEventListener("scrollEnd", onScrollEnd);
      ctx.revert();
    };
  }, [motion, pathname]);

  return null;
}
