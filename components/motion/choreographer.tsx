"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { buildChoreography } from "@/lib/animation/choreography";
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
    mm.add({ isDesktop: "(min-width: 1024px)", isMobile: "(max-width: 1023.98px)" }, (context) => {
      const { isDesktop } = context.conditions as { isDesktop: boolean };
      const cleanup = buildChoreography(Boolean(isDesktop));
      return cleanup;
    });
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
    return () => mm.revert();
  }, [motion, pathname]);

  return null;
}
