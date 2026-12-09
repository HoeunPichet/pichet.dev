# PICHET — Beyond the Code

Cinematic, frontend-only portfolio of **Hoeun Pichet**, Software Engineer in Phnom Penh.
Scrolling drives one continuous film: a persistent WebGL "engineering core" re-forms for each of eleven acts, and every move reverses when you scroll back up. All content is plain, accessible HTML; the 3D layer is decoration on top.

![Desktop](docs/screenshots/desktop-1440-top.jpg)

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 · GSAP 3 + ScrollTrigger · Lenis · Three.js + React Three Fiber + drei · Lucide · Vitest · Playwright + axe-core.

## Getting started

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm build          # static export to out/
pnpm start          # serve out/ on http://localhost:3000
```

Requires Node 20+ and pnpm 10.

## Quality checks

```bash
pnpm typecheck
pnpm lint
pnpm test           # unit tests (Vitest)
pnpm build && pnpm test:e2e   # e2e against the static export (Playwright)
PW_ALL_BROWSERS=1 pnpm test:e2e   # also Firefox and WebKit (install them first)
```

## Updating content

All content lives in `content/` as typed data — components never hard-code your name, email or project text.

| To change…                            | Edit                                                                                 |
| ------------------------------------- | ------------------------------------------------------------------------------------ |
| Name, role, intro, values             | `content/profile.ts`                                                                 |
| Email and links                       | `content/socials.ts`                                                                 |
| HUNESION experience (public-safe)     | `content/experience.ts`                                                              |
| Featured projects and case studies    | `content/projects.ts` (a new entry gets a page at `/projects/<slug>/` automatically) |
| Skills                                | `content/skills.ts` (`evidence.review: true` hides an item)                          |
| Journey, mindset, AI workflow, career | `content/journey.ts`, `mindset.ts`, `ai-workflow.ts`, `career.ts`                    |
| GitHub list                           | `content/github-snapshot.json`, refreshed by `pnpm github:snapshot`                  |
| Social image / icon                   | `node scripts/generate-brand-assets.mjs`                                             |

Every claim carries an `evidence.source`. See [docs/content-sources.md](docs/content-sources.md) for the inventory and the items awaiting confirmation.

## Deployment (Vercel)

Import the repository in Vercel with the Next.js framework preset. `vercel.json` sets `pnpm build` and pins the output directory to `.next`, which overrides the dashboard: Vercel's Next.js builder handles the static export itself and needs `.next/routes-manifest.json`, so an Output Directory of `out/` fails with `NEXT_NO_ROUTES_MANIFEST`.

A Husky `pre-push` hook runs `pnpm typecheck`, `pnpm lint` and `pnpm build` before every push. It is installed by `pnpm install` (the `prepare` script); bypass it once with `git push --no-verify`. Set `NEXT_PUBLIC_SITE_URL` to the production origin (default `https://pichet.dev`) so canonical URLs, the sitemap and Open Graph tags are correct. No server runtime or environment secrets are needed.

## Accessibility and motion

- The motion button in the header switches between cinematic and reduced motion (default follows `prefers-reduced-motion`). Reduced mode removes smooth scrolling and all scroll-linked movement; every piece of content stays visible.
- Works without WebGL (`?webgl=0` forces the static fallback) and without JavaScript.
- Skip link, visible focus, keyboard-operable tabs and menu, WCAG AA contrast in both themes.

## Documentation

- [Architecture](docs/architecture.md)
- [Cinematic storyboard](docs/cinematic-storyboard.md)
- [Design system](docs/design-system.md)
- [Content sources and confirmations](docs/content-sources.md)
- [Performance report](docs/performance-report.md)
- [Screenshots](docs/screenshots)

## Licences

Fredoka and Nunito (SIL OFL, `app/fonts/*-OFL.txt`), Geist Mono (SIL OFL). All visuals are generated in code; no third-party images or models.
