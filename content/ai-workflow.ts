import type { WorkflowStage } from "./types";

export const aiWorkflow: WorkflowStage[] = [
  {
    id: "direction",
    title: "Human direction",
    owner: "human",
    body: "Decide what matters and why. The goal is set by a person.",
  },
  {
    id: "context",
    title: "Context and requirements",
    owner: "shared",
    body: "Specs, contracts and the existing code become the agent's context.",
  },
  {
    id: "architecture",
    title: "Architecture",
    owner: "human",
    body: "Boundaries and trade-offs are chosen deliberately, then written down as rules.",
  },
  {
    id: "implementation",
    title: "Implementation",
    owner: "shared",
    body: "Agents draft within those rules; I steer, correct and simplify.",
  },
  {
    id: "review",
    title: "Review",
    owner: "human",
    body: "Every diff is read. Security, correctness and fit are checked by a person.",
  },
  {
    id: "testing",
    title: "Testing",
    owner: "shared",
    body: "Tests are run and results observed, never assumed.",
  },
  {
    id: "delivery",
    title: "Delivery",
    owner: "human",
    body: "Shipping is a human decision, with a human name on it.",
  },
];

export const aiTools = ["Claude Code", "ChatGPT", "Cursor"] as const;
