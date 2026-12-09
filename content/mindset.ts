import type { Principle } from "./types";

export const principles: Principle[] = [
  {
    title: "Understand the problem first",
    body: "Most rework comes from solving the wrong problem well. I ask what the user needs and what the system already does before I write code.",
  },
  {
    title: "Design for the next engineer",
    body: "Clear boundaries, boring names and small modules. The person who maintains this code next might be me, six months from now, with no context.",
  },
  {
    title: "Reliable and secure by default",
    body: "Validate input, check permissions, fail safely. Security is part of the feature, not a ticket that comes after it.",
  },
  {
    title: "Communicate in writing",
    body: "Contracts, pull-request descriptions and handoffs let a distributed team move without waiting for meetings.",
  },
  {
    title: "Evidence over assumptions",
    body: "A test that ran, a log line, a reproduced bug. I try to make decisions I can show, not only explain.",
  },
  {
    title: "Use AI, keep ownership",
    body: "AI makes me faster at the parts I already understand. Judgement, review and accountability stay with the engineer.",
  },
  {
    title: "Keep learning in public",
    body: "Small experiments, finished and pushed. Each one is a step: OOP, web, Spring, distributed systems, and what comes next.",
  },
];
