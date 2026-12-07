"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { buildChoreography, buildHeroIntro } from "@/lib/animation/choreography";
import { getLenis } from "@/lib/animation/lenis-instance";

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies section choreography in full-motion mode, with separate desktop and
 * mobile configurations. Everything is reverted when the preference, the
 * route or the breakpoint changes, so no trigger or inline style leaks.
 */
export function Choreographer() {
  const [motion] = useMotionPreference();
  const pathname = usePathname();
  const settledHash = useRef<string | null>(null);

  useEffect(() => {
    if (motion !== "full") return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 0px)", () => buildHeroIntro());
    // Below-the-fold choreography is built when the main thread is idle, so it
    // never competes with hydration and first input.
    const hasIdle = "requestIdleCallback" in window;
    const build = () => {
      mm.add(
        { isDesktop: "(min-width: 1024px)", isMobile: "(max-width: 1023.98px)" },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };
          return buildChoreography(Boolean(isDesktop));
        },
      );
      // Choreography can change section heights (e.g. the pinned Work track), so a
      // deep link like /#experience is re-aligned once after layout settles.
      const hash = window.location.hash;
      if (hash && settledHash.current !== pathname + hash) {
        settledHash.current = pathname + hash;
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          requestAnimationFrame(() => {
            const lenis = getLenis();
            if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
            else target.scrollIntoView();
            ScrollTrigger.update();
          });
        }
      }
    };
    const idleId = hasIdle
      ? window.requestIdleCallback(build, { timeout: 700 })
      : window.setTimeout(build, 120);
    return () => {
      if (hasIdle) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      mm.revert();
    };
  }, [motion, pathname]);

  return null;
}
