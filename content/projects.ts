import type { ExternalLink, Project } from "./types";

const gh = (repo: string) => `https://github.com/HoeunPichet/${repo}`;

/**
 * Featured work, chosen after reading each repository's code and history.
 * No live demos are listed: none were verified as publicly running.
 */
export const projects: Project[] = [
  {
    slug: "assory-pos",
    name: "Assory POS",
    tagline: "A point-of-sale system with a strict, layered architecture.",
    kind: "personal",
    status: "prototype",
    year: "2026",
    role: "Sole developer: architecture, database schema, API, UI and deployment setup.",
    problem:
      "Small shops need to sell fast at the counter, track stock per product variant and see what sold — without running a separate backend server.",
    summary:
      "A full-stack POS built with Next.js 16. Products with variants and short codes, a cart-based POS screen with cash, QR and card payments, order history, a sales dashboard and an installable PWA shell.",
    stack: [
      "Next.js 16",
      "TypeScript (strict)",
      "Tailwind CSS 4",
      "shadcn/ui",
      "Prisma 6",
      "PostgreSQL (Supabase)",
      "Zod",
      "React Hook Form",
      "TanStack Table",
      "Recharts",
      "JWT (jose)",
    ],
    features: [
      "Product catalogue with categories, brands, variants, images and short codes",
      "POS screen with cart and cash, QR or card payment methods",
      "Order history with order detail view",
      "Dashboard with sales charts",
      "Settings for theme colour, dark mode and credentials",
      "Installable PWA with an offline shell",
    ],
    decisions: [
      {
        title: "One request path, enforced",
        body: [
          "Every feature follows the same flow: UI → API client → route handler → service → repository → Prisma. The UI never imports the database client.",
          "Route handlers stay thin: validate with Zod, check the session, call a service, return a consistent response or a handled error.",
        ],
      },
      {
        title: "Stock lives on variants, and checkout is transactional",
        body: [
          "Inventory is tracked only at variant level. Creating an order runs inside a single database transaction that checks available stock and decrements it, so two checkouts cannot oversell the same item.",
        ],
      },
      {
        title: "SQL as the source of truth",
        body: [
          "schema.sql defines tables, foreign keys, indexes and soft-delete columns; the Prisma schema mirrors it. Deletes are soft (deletedAt) so order history stays intact.",
        ],
      },
      {
        title: "Storage that works on serverless",
        body: [
          "A storage service switches between local disk in development and Supabase Storage on Vercel, where the filesystem is read-only. External image URLs are also accepted.",
        ],
      },
      {
        title: "Conventions written for AI agents",
        body: [
          "The repository ships Cursor rules that restate the architecture: allowed layers, where logic goes, how to add a module. AI-generated changes are kept inside the same boundaries a human contributor would follow.",
        ],
      },
    ],
    lessons: [
      "Writing the architecture down once made every later feature faster, for me and for the AI tools I used.",
      "Serverless constraints, like a read-only filesystem, are cheaper to design for early than to discover at deploy time.",
    ],
    repository: gh("Assory"),
    poster: { hue: 195, motif: "grid" },
    evidence: {
      source:
        "Assory repository: README, docs/MAINTENANCE.md, services/order.service.ts, .cursor/rules (Aug 2026)",
    },
  },
  {
    slug: "article-management-api",
    name: "Article Management API",
    tagline: "A team-built Spring Boot REST API with JWT security.",
    kind: "collaborative",
    status: "complete",
    year: "2025",
    role: "Backend developer in a team of six. Owned the bookmark feature end to end.",
    problem:
      "A content platform where authors publish articles in categories and readers comment and bookmark, with role-based access between the two.",
    summary:
      "A Spring Boot REST API built during an advanced Spring Boot course. Authentication with JWT, role-based access for authors and readers, articles, categories, comments and bookmarks on PostgreSQL, documented with OpenAPI.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT (jjwt)",
      "Spring Data JPA / Hibernate",
      "PostgreSQL",
      "Bean Validation",
      "springdoc OpenAPI",
      "Docker Compose",
    ],
    features: [
      "Register and log in with JWT; author and reader roles",
      "Articles, categories and comments",
      "Bookmarks: list, add and remove, scoped to the signed-in user",
      "Paginated, sortable listing with validated page and size parameters",
      "Global exception handling with typed errors (not found, conflict, forbidden)",
    ],
    decisions: [
      {
        title: "My part: the bookmark feature",
        body: [
          "I designed and built the bookmark endpoints: GET /api/v1/bookmarks, POST and DELETE /api/v1/bookmarks/{articleId}, plus the entity, repository, service and response DTO.",
          "Bookmarks are always resolved for the authenticated principal from the security context, never from a user id in the request, so one user cannot read or change another user's bookmarks.",
        ],
      },
      {
        title: "Guard rails in the service layer",
        body: [
          "Adding a bookmark twice returns a clear 400; removing a missing one returns a 404. Writes run in transactions, and listing uses a Slice with a stable multi-field sort for predictable paging.",
        ],
      },
      {
        title: "Working as a team",
        body: [
          "Feature branches merged into a shared dev branch through pull requests. My history shows the usual loop: scaffold, implement, merge dev in, refine validation, simplify.",
        ],
      },
    ],
    lessons: [
      "Ownership checks belong where the data is read, not only at the controller.",
      "Merging the shared branch often keeps a feature branch from drifting into painful conflicts.",
    ],
    repository: gh("Springboot-Mini-Project1"),
    poster: { hue: 150, motif: "layers" },
    evidence: {
      source:
        "Springboot-Mini-Project1: README, git history (author 'pichet' on Bookmark* files, Aug 2025), build.gradle",
    },
  },
  {
    slug: "spring-cloud-resilience",
    name: "Spring Cloud Resilience Lab",
    tagline: "Gateway routing, discovery and circuit breakers, built to understand failure.",
    kind: "learning",
    status: "complete",
    year: "2025",
    role: "Sole developer. Two focused experiments in microservice patterns.",
    problem:
      "In a distributed system the interesting behaviour is at the edges: how requests are routed, how instances are found and what happens when a dependency is slow or down.",
    summary:
      "Two small Spring Cloud projects. The first puts a Spring Cloud Gateway in front of a user service with Eureka discovery and client-side load balancing across two instances. The second wraps a remote call in a reactive Resilience4j circuit breaker with retry and time-limit policies and a fallback.",
    stack: [
      "Java 21",
      "Spring Boot 3.5",
      "Spring Cloud 2025",
      "Spring Cloud Gateway",
      "Netflix Eureka",
      "Spring Cloud LoadBalancer",
      "Resilience4j",
      "Spring WebFlux",
      "Gradle multi-project",
    ],
    features: [
      "Gateway route /api/users/** → lb://user-service with StripPrefix",
      "Two static user-service instances behind the load balancer",
      "Eureka server for service registration",
      "Circuit breaker: 10-call sliding window, 50% failure threshold, 10 s open state",
      "Retry (3 attempts) and 1 s time limiter with fallback response",
      "A load script firing concurrent requests to watch the breaker trip",
    ],
    decisions: [
      {
        title: "Reactive breaker around WebClient",
        body: [
          "The remote call is a WebClient Mono passed to ReactiveCircuitBreakerFactory, so failure handling composes with the reactive pipeline instead of blocking threads.",
        ],
      },
      {
        title: "Make failure observable",
        body: [
          "A small shell script sends parallel requests so the transition from closed to open to half-open can be seen, not just configured.",
        ],
      },
    ],
    lessons: [
      "A fallback is a product decision: what should a user see when a dependency is gone?",
      "Timeouts, retries and breakers interact. Configuring them in isolation can multiply load instead of shedding it.",
    ],
    repository: gh("Spring-Circuit-Breaker"),
    poster: { hue: 260, motif: "orbit" },
    evidence: {
      source:
        "Spring-Cloud-Gateway and Spring-Circuit-Breaker repos: application.yml, build.gradle, ProductServiceImp.java, test.sh (Sep 2025)",
    },
  },
  {
    slug: "quiz-clash",
    name: "Quiz Clash",
    tagline: "A classroom quiz client: create, join by code, race the clock.",
    kind: "learning",
    status: "prototype",
    year: "2025",
    role: "Frontend developer for the web client, integrating a separate Spring Boot API.",
    problem:
      "Teachers want to run a quick quiz in class; students should join with a short code and start together.",
    summary:
      "A Next.js client for a quiz platform built as a one-day challenge. Teachers create timed or real-time quizzes by subject; students join a class with a code, wait in a lobby with a countdown, take the quiz and review their history.",
    stack: [
      "Next.js 15",
      "React 19",
      "Auth.js (credentials)",
      "Server Actions",
      "Tailwind CSS 4",
      "Radix UI",
    ],
    features: [
      "Register and log in against the backend with Auth.js credentials and JWT",
      "Create quizzes with subject, time limit, start time and real-time mode",
      "Join a class by code; lobby with waiting students and countdown",
      "Quiz-taking screen and personal quiz history",
    ],
    decisions: [
      {
        title: "Auth at the edge of the client",
        body: [
          "The backend issues the token; Auth.js stores it in the session and server-side service functions attach it to API calls, so the token is not handled in client components.",
        ],
      },
    ],
    lessons: [
      "A one-day build makes the cost of hard-coded configuration very visible: API base URLs belong in environment configuration from the first commit.",
    ],
    repository: gh("quiz-class-ui"),
    poster: { hue: 25, motif: "branches" },
    evidence: {
      source:
        "quiz-class-ui repo: auth.js, services/*, app/* routes; package name 'one-day-challenge' (Apr 2025)",
      review: false,
    },
  },
];

/** Smaller public experiments, listed without case studies. */
export const labProjects: (ExternalLink & { note: string; year: string })[] = [
  {
    label: "ThreeJS",
    href: gh("ThreeJS"),
    note: "GLB model viewer with Three.js, plus web push via OneSignal and validated forms.",
    year: "2025",
  },
  {
    label: "TODO-LIST-AI",
    href: gh("TODO-LIST-AI"),
    note: "Task board with drag-and-drop ordering, history log and local persistence (Zustand).",
    year: "2025",
  },
  {
    label: "my-shop",
    href: gh("my-shop"),
    note: "Next.js storefront with Prisma product API and a ticket feed from a Spring backend.",
    year: "2025",
  },
  {
    label: "Staff-Management",
    href: gh("Staff-Management"),
    note: "Console payroll in Java: abstract classes, interfaces, polymorphism.",
    year: "2025",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
