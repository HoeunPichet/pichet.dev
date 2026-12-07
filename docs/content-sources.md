# Content inventory and sources

Every professional claim on the site is traced to evidence here. Research was done on 7 Dec 2026 by cloning the public repositories and reading their code, READMEs and git history (not just names or descriptions).

## Sources reviewed

| Source                                           | What it showed                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GitHub profile `HoeunPichet`                     | Name, Phnom Penh location, organisation `KSHRD-13th-gen-Spring-Advance-Group2`, LinkedIn link, personal social links (not used). 55 public repos (count only; not shown on site).                                                                                                                                                                                                                                                        |
| `HoeunPichet/HoeunPichet` (profile README)       | Public email `hoeunpichet@gmail.com`; "currently diving deeper into CI/CD". Uses third-party stats widgets (deliberately not reused).                                                                                                                                                                                                                                                                                                    |
| `portfolio-pichet-dev` (previous portfolio)      | Next.js 15 + Framer Motion, tsparticles, NextAuth, react-hook-form, ogl — mostly unused. Placeholder projects with `demoUrl: "#"` and generic GitHub links. JSON-LD claimed `alumniOf: "Software Development"` (unsupported). Twitter creator handle guessed. Canonical defaulted to localhost. Skill list (Java, Spring, MyBatis, JPA, Spring Cloud, PostgreSQL, Docker, Laravel, Figma) used as a _claim to confirm_, not as evidence. |
| `cambodia-portfolio.vercel.app`                  | Hunesion Cambodia team site: Phnom Penh team building enterprise cybersecurity software including Filtered WAF, working with Hunesion Co., Ltd. (Seoul). No individual people listed. Repo `cambodia-portfolio` is not public.                                                                                                                                                                                                           |
| `Assory`                                         | Solo Next.js 16 POS (Aug 2026), layered architecture, transactional checkout, soft deletes, Supabase storage, PWA, `.cursor/rules`. **Featured.**                                                                                                                                                                                                                                                                                        |
| `Springboot-Mini-Project1`                       | Team project (6 contributors) from the "13th PP Springboot Advanced Course". Pichet authored the Bookmark feature (controller, service, repository, entity, DTO). **Featured.**                                                                                                                                                                                                                                                          |
| `Spring-Cloud-Gateway`, `Spring-Circuit-Breaker` | Learning builds (Sep 2025): gateway + Eureka + load balancer; Resilience4j reactive circuit breaker with retry/time limiter. **Featured together.**                                                                                                                                                                                                                                                                                      |
| `quiz-class-ui`                                  | Next.js 15 client for a classroom quiz platform, package name `one-day-challenge` (Apr 2025). **Featured, needs confirmation.**                                                                                                                                                                                                                                                                                                          |
| `quiz-clash-api`                                 | Empty repository. Not used.                                                                                                                                                                                                                                                                                                                                                                                                              |
| `ThreeJS`, `TODO-LIST-AI`, `my-shop`             | Small experiments. Listed under "Also in the lab". `TODO-LIST-AI` has no AI code; described for what it is.                                                                                                                                                                                                                                                                                                                              |
| `Cinema`, `Staff-Management`                     | Java OOP console homework (file names reference a BTB assignment). Used only as "fundamentals" artefacts.                                                                                                                                                                                                                                                                                                                                |
| `go-openai`                                      | Unmodified fork of an upstream library. Not presented as Pichet's work.                                                                                                                                                                                                                                                                                                                                                                  |

## Where each claim lives

All content is typed in `content/`. Each skill, project and journey stage carries an `evidence.source` string; items with `evidence.review: true` are filtered out of the rendered site.

| Claim                                              | File                           | Evidence                              |
| -------------------------------------------------- | ------------------------------ | ------------------------------------- |
| Name, role, location                               | `content/profile.ts`           | Brief + GitHub profile                |
| HUNESION / Filtered WAF, Manager Web + Manager API | `content/experience.ts`        | Brief; team site (public)             |
| Projects                                           | `content/projects.ts`          | Repos above                           |
| Skills (applied vs learning)                       | `content/skills.ts`            | Per-skill `source`                    |
| Journey stages                                     | `content/journey.ts`           | Repo commit dates                     |
| Career direction                                   | `content/career.ts`            | Brief (aspirations, labelled as such) |
| GitHub snapshot                                    | `content/github-snapshot.json` | git history, 7 Dec 2026               |

## Hidden until confirmed (`review: true`)

- Go (only a fork exists publicly)
- RabbitMQ / message queues (previous portfolio only)
- Kafka (previous portfolio icon only)

## Needs the owner's confirmation

1. **LinkedIn** `in/hoeun-pichet-141096373` — linked from the GitHub profile, so it is shown; confirm it is the profile to publish.
2. **Canonical domain** — defaults to `https://pichet.dev` (repo name). Set `NEXT_PUBLIC_SITE_URL` if different.
3. **HUNESION start date** — not published; shown as "Current".
4. **Quiz Clash** — was it a team challenge? Who built the API? Role is stated as "frontend developer for the web client".
5. **MyBatis** — shown as applied based on the previous portfolio and the brief; no public code uses it.
6. **KSHRD** — the GitHub org and the mini-project README point to the Korea Software HRD Center 13th generation Spring Advanced course. The site says "an advanced Spring Boot course" without naming the institution or claiming a qualification. Confirm before naming it.
7. **Profile photo** — none used; no verified public portrait was found.
8. **Resume** — no approved resume exists in the repos; no download link is shown.

## Deliberately not published

Commit e-mail addresses, personal social accounts (X, Instagram, Facebook), any internal Filtered WAF detail (architecture, endpoints, specs, customers, findings), GitHub stars/followers/contribution counts, years of experience.

## Hygiene notes for the owner (not on the site)

- `Springboot-Mini-Project1/docker-compose.yml` commits a local database password.
- `Assory/middleware.ts` falls back to a hard-coded JWT secret when `AUTH_SECRET` is missing.
- `quiz-class-ui` hard-codes a LAN API address.
