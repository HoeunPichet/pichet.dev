# Performance report

Measured on 7 Dec 2026 against the production static export (`pnpm build`, served by `scripts/serve-static.mjs`).

**Conditions:** Lighthouse 13.7.0, headless Chromium (Playwright build 1243) in a cloud container, software WebGL (SwiftShader, no GPU), localhost (no network latency). Mobile = Lighthouse default (simulated slow 4G, 4× CPU slowdown, 412 px). Desktop = `--preset=desktop`. Real-device numbers will differ; a GPU makes WebGL much cheaper than SwiftShader.

## Home page

| Run       | Perf | A11y | Best practices | SEO | FCP   | LCP   | TBT    | CLS | Speed Index |
| --------- | ---- | ---- | -------------- | --- | ----- | ----- | ------ | --- | ----------- |
| Mobile #1 | 83   | 97   | 100            | 100 | 2.0 s | 2.0 s | 460 ms | 0   | 4.5 s       |
| Mobile #2 | 82   | 97   | 100            | 100 | 2.0 s | 2.0 s | 520 ms | 0   | 4.5 s       |
| Desktop   | 99   | 97   | 100            | 100 | 0.4 s | 0.4 s | 90 ms  | 0   | 1.3 s       |

**After the cartoon redesign (9 Dec 2026, same conditions):** mobile 83 / 97 / 100 / 100 (FCP 2.0 s, LCP 2.0 s, TBT 470 ms, CLS 0); desktop 99 / 97 / 100 / 100 (LCP 0.4 s, TBT 40 ms, CLS 0). Removing bloom and post-processing offset the cost of the outline meshes and the two new fonts.

Targets: LCP ≤ 2.5 s ✅, CLS ≤ 0.1 ✅, desktop performance ≥ 90 ✅, SEO ≥ 95 ✅. Mobile performance is **below the ~90 target** (82–83). Accessibility shows 97 because Lighthouse samples below-the-fold elements mid-way through their scroll reveal; axe-core checks in reduced-motion mode report no serious or critical issues in either theme. INP was not measured (needs field data or a scripted interaction trace).

### What changed during tuning

| Change                                                                                        | Effect (mobile)            |
| --------------------------------------------------------------------------------------------- | -------------------------- |
| Baseline (WebGL at idle, all choreography at hydration)                                       | Perf 63, TBT 5.9 s         |
| Low-tier devices load WebGL on first interaction; grain overlay only on fine-pointer desktops | Perf 78, TBT 660 ms        |
| Below-the-fold choreography built at idle                                                     | Perf 82–83, TBT 460–520 ms |

### Remaining cost

The largest remaining long task is React hydration (~200 ms real time, ~800 ms at 4× throttling). Options if needed: fewer client islands, or splitting the home page into smaller hydration roots.

## Bundle

- First load: framework + GSAP/Lenis + page ≈ 0.5 MB of JS (uncompressed).
- Three.js + R3F + drei ≈ 1.0 MB uncompressed, loaded lazily and only when WebGL is used.
- Fonts: 3 self-hosted variable WOFF2 files. No images on the home page except SVG.

## Runtime checks (Playwright, Chromium)

- Slow scroll through all 11 acts and back, 30 rapid reversals, resize 1440→900→1440, theme switch and motion toggles mid-page: **0 console errors**, JS heap ~18 MB afterwards.
- `?webgl=0` renders the static fallback with no canvas and no errors.
- The ticker uses `requestAnimationFrame`, so rendering stops while the tab is hidden.

A screen recording of the down-and-up scroll is in the project files (`scroll-down-and-up.webm`), not in the repo.
