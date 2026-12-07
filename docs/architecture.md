# Architecture

Static, frontend-only Next.js 16 (App Router) site, exported to plain files (`output: "export"`). No API routes, server actions, middleware, database or auth.

```
app/                    routes: /, /projects/[slug]/, 404, robots, sitemap, manifest
components/
  layout/chapter.tsx    <Chapter>: anchor + scene index + choreography hook per act
  sections/             one server component per act (+ two small client islands)
  navigation/           header, mobile menu, chapter rail, theme/motion toggles
  motion/               ScrollOrchestrator (Lenis + scene progress), Choreographer
  cinematic/            CinematicStage (lazy canvas + fallback), OpeningSequence
  three/                CinematicCanvas (R3F), EngineeringCore (mounts CoreRig)
  ui/                   monogram, project poster, safe external link
content/                typed content model with evidence (single source of truth)
hooks/                  motion preference, theme, device capabilities, active chapter
lib/animation/          scene state, choreography registry, easing, boot script
lib/rendering/          formations, camera path, CoreRig (plain Three.js), capabilities
lib/seo/                JSON-LD builders
lib/utilities/          URL allow-list, class helper
scripts/                GitHub snapshot, brand assets, static preview server
tests/unit, tests/e2e   Vitest and Playwright
```

## One loop

`gsap.ticker` (one `requestAnimationFrame`) drives, in order: Lenis → ScrollTrigger → the chapter rail → the stage dimmer → the WebGL frame (R3F `frameloop="never"` + `advance()`). There is no second rAF loop for scrolling or rendering. In reduced-motion mode the canvas only renders after a change.

## Scene-progress model

`lib/animation/scene-state.ts` is a plain mutable object (`position`, `progress`, `velocity`, `focus`, `pointer`). ScrollTriggers on each `[data-chapter-index]` section write `position = index + progress`. The WebGL rig reads it every frame; React never re-renders per frame. The only React subscription is the active chapter (for the rail), which changes 11 times per page.

## Rendering

`CoreRig` (framework-free) owns geometry, materials, two `InstancedMesh`es (base + lit), the core, the workflow curve and lights. `update()` blends precomputed formations (`getFormation`, cached per count) and samples the camera path. Everything is disposed on unmount. Context loss swaps to the static backdrop. A `PerformanceMonitor` lowers DPR and disables bloom when frames drop.

## Progressive enhancement

1. Server HTML is complete and readable, with `data-motion="reduced"` (plain layout).
2. Inline boot script sets theme, motion preference and intro state before first paint (no flash, CLS 0).
3. Section choreography is layered on at idle time inside `gsap.matchMedia` (desktop/mobile), reverted on preference, route or breakpoint change.
4. WebGL loads at idle (or on first interaction on low-tier devices).

## Security

- No secrets in client code; the GitHub snapshot script reads an optional `GITHUB_TOKEN` at build time only and never writes it out.
- Every outbound link goes through `safeExternalUrl` (https + host allow-list) and opens with `rel="noopener noreferrer"`.
- JSON-LD is escaped against `</script>` breakout; the only other inline script is a constant string.
- `vercel.json` adds `nosniff`, `DENY` framing, referrer and permissions policies.
- No analytics or third-party requests at runtime.
