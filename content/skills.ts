import type { Skill, SkillDomain, SkillLevel } from "./types";

const s = (name: string, level: SkillLevel, source: string, review = false): Skill => ({
  name,
  level,
  evidence: { source, review },
});

const BRIEF = "Owner-provided brief";

/**
 * "applied" = used in professional work or in finished public projects.
 * "learning" = hands-on experiments and study projects.
 * No percentages: they cannot be measured honestly.
 */
export const skillDomains: SkillDomain[] = [
  {
    id: "frontend",
    title: "Frontend",
    summary: "Interfaces that stay clear under real data and real permissions.",
    skills: [
      s("HTML & CSS", "applied", "All public web repos"),
      s("JavaScript", "applied", "my-shop, quiz-class-ui, ThreeJS"),
      s("TypeScript", "applied", "Assory, TODO-LIST-AI, previous portfolio"),
      s("React", "applied", "All public web repos"),
      s("Next.js (App Router)", "applied", "Assory, quiz-class-ui, my-shop, previous portfolio"),
      s("Tailwind CSS", "applied", "Assory, quiz-class-ui, TODO-LIST-AI"),
      s("Responsive & accessible UI", "applied", BRIEF),
      s("Three.js", "learning", "ThreeJS repo (GLB viewer)"),
    ],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "Services with explicit validation, authorization and error handling.",
    skills: [
      s("Java", "applied", "Staff-Management, Cinema, Spring repos"),
      s("Spring Boot", "applied", "Springboot-Mini-Project1, Spring-Cloud-Gateway"),
      s(
        "Spring Security & JWT",
        "applied",
        "Springboot-Mini-Project1 (SecurityConfig, JWT filter)",
      ),
      s("REST API design", "applied", "Springboot-Mini-Project1, Assory route handlers, " + BRIEF),
      s("Bean Validation & global error handling", "applied", "Springboot-Mini-Project1"),
      s("Next.js route handlers + service layer", "applied", "Assory"),
      s("Spring WebFlux", "learning", "Spring-Circuit-Breaker"),
      s("Go", "learning", "Only a fork of go-openai exists publicly", true),
    ],
  },
  {
    id: "data",
    title: "Data & persistence",
    summary: "Schemas first, then the code that respects them.",
    skills: [
      s("PostgreSQL", "applied", "Springboot-Mini-Project1, Assory (Supabase)"),
      s("SQL", "applied", "Assory schema.sql"),
      s("JPA & Hibernate", "applied", "Springboot-Mini-Project1"),
      s("Prisma", "applied", "Assory, my-shop"),
      s("MyBatis", "applied", "Previous portfolio skill list; " + BRIEF),
      s("Data modelling", "applied", "Assory schema.sql (variants, orders, soft deletes)"),
    ],
  },
  {
    id: "distributed",
    title: "Distributed systems",
    summary: "What happens between services, especially when something fails.",
    skills: [
      s("Spring Cloud", "learning", "Spring-Cloud-Gateway, Spring-Circuit-Breaker"),
      s("API Gateway", "learning", "Spring-Cloud-Gateway (route predicates, StripPrefix)"),
      s(
        "Service discovery (Eureka)",
        "learning",
        "Spring-Cloud-Gateway eureka-server, Spring-Circuit-Breaker client",
      ),
      s(
        "Client-side load balancing",
        "learning",
        "Spring-Cloud-Gateway (lb:// with two instances)",
      ),
      s(
        "Circuit breaker, retry, time limiter",
        "learning",
        "Spring-Circuit-Breaker (Resilience4j)",
      ),
      s("Service integration", "applied", BRIEF),
      s("Message queues (RabbitMQ)", "learning", "Previous portfolio only; no public code", true),
      s("Kafka", "learning", "Previous portfolio icon only; no public code", true),
    ],
  },
  {
    id: "engineering",
    title: "Engineering & delivery",
    summary: "The habits that make a team faster than any single tool.",
    skills: [
      s(
        "Git & GitHub flow",
        "applied",
        "Feature branches and PRs in Springboot-Mini-Project1; " + BRIEF,
      ),
      s("Code review", "applied", BRIEF),
      s("Automated testing", "applied", BRIEF),
      s("API contracts", "applied", BRIEF),
      s("Docker", "applied", "Springboot-Mini-Project1 Dockerfile and docker-compose"),
      s("CI/CD", "learning", "GitHub profile README: 'currently diving deeper into CI/CD'"),
    ],
  },
  {
    id: "ai",
    title: "AI-assisted engineering",
    summary: "Agents as collaborators inside rules that a human writes and enforces.",
    skills: [
      s("Claude Code", "applied", BRIEF),
      s("ChatGPT", "applied", BRIEF),
      s("Cursor rules & conventions", "applied", "Assory .cursor/rules"),
      s("AI-assisted code review", "applied", BRIEF),
      s("Repository analysis", "applied", BRIEF),
      s("Development planning", "applied", BRIEF),
      s("Test generation assistance", "applied", BRIEF),
      s("Multi-agent workflows", "learning", BRIEF),
    ],
  },
];

/** Skills safe to render: everything not flagged for review. */
export const publishedSkillDomains: SkillDomain[] = skillDomains.map((d) => ({
  ...d,
  skills: d.skills.filter((sk) => !sk.evidence.review),
}));
