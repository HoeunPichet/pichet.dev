import type { JourneyStage } from "./types";

/**
 * Thematic milestones. Exact dates are only shown where public evidence exists
 * (commit dates of public repositories). No invented timeline.
 */
export const journey: JourneyStage[] = [
  {
    id: "fundamentals",
    marker: "I",
    title: "Fundamentals",
    body: "Object-oriented Java in console applications: inheritance, interfaces and polymorphism, modelling staff payroll and a cinema booking flow.",
    artefacts: [
      { label: "Staff-Management", href: "https://github.com/HoeunPichet/Staff-Management" },
      { label: "Cinema", href: "https://github.com/HoeunPichet/Cinema" },
    ],
    evidence: { source: "Public repos Staff-Management and Cinema (commits Mar 2025)" },
  },
  {
    id: "web",
    marker: "II",
    title: "The web",
    body: "HTML, CSS and JavaScript, then React and Next.js with the App Router. Building interfaces that talk to real APIs instead of static mock-ups.",
    artefacts: [
      { label: "my-shop", href: "https://github.com/HoeunPichet/my-shop" },
      { label: "quiz-class-ui", href: "https://github.com/HoeunPichet/quiz-class-ui" },
    ],
    evidence: { source: "Public repos my-shop and quiz-class-ui (Mar–Apr 2025)" },
  },
  {
    id: "spring",
    marker: "III",
    title: "Java and Spring Boot",
    body: "REST APIs with Spring Boot, Spring Security and JWT, JPA and Hibernate on PostgreSQL. Working inside a backend team, on feature branches, through pull requests.",
    artefacts: [
      {
        label: "Springboot-Mini-Project1",
        href: "https://github.com/HoeunPichet/Springboot-Mini-Project1",
      },
    ],
    evidence: {
      source:
        "Springboot-Mini-Project1 README ('13th PP Springboot Advanced Course') and commit history (Aug 2025)",
    },
  },
  {
    id: "distributed",
    marker: "IV",
    title: "Distributed systems",
    body: "Spring Cloud Gateway routing with client-side load balancing, service discovery with Eureka, and resilience patterns: circuit breakers, retries and time limits.",
    artefacts: [
      {
        label: "Spring-Cloud-Gateway",
        href: "https://github.com/HoeunPichet/Spring-Cloud-Gateway",
      },
      {
        label: "Spring-Circuit-Breaker",
        href: "https://github.com/HoeunPichet/Spring-Circuit-Breaker",
      },
    ],
    evidence: { source: "Public repos Spring-Cloud-Gateway and Spring-Circuit-Breaker (Sep 2025)" },
  },
  {
    id: "enterprise",
    marker: "V",
    title: "Enterprise and security",
    body: "Professional work on a cybersecurity product: management web and API, contracts between them, permissions, reviews and tests.",
    evidence: { source: "Owner-provided brief" },
  },
  {
    id: "ai",
    marker: "VI",
    title: "AI-assisted engineering",
    body: "Using AI agents for planning, repository analysis, implementation and review, with written conventions that keep generated code inside the architecture.",
    artefacts: [{ label: "Assory", href: "https://github.com/HoeunPichet/Assory" }],
    evidence: {
      source:
        "Owner-provided brief; Assory ships .cursor/rules architecture conventions (Aug 2026)",
    },
  },
  {
    id: "next",
    marker: "VII",
    title: "Architecture, next",
    body: "The direction from here: deeper ownership of system design and of the teams that build it.",
    evidence: { source: "Owner-provided career aspirations (not a current title)" },
  },
];
