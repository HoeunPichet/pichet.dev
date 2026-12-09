#!/usr/bin/env node
/**
 * Build-time GitHub snapshot. Run manually: `pnpm github:snapshot`.
 *
 * - Reads only public data from the GitHub REST API.
 * - GITHUB_TOKEN is optional and read from the build environment only; it is
 *   never written to the output file or exposed to client code.
 * - Keeps the curated `summary` text from the existing snapshot and only
 *   refreshes language and last-push dates. The site never calls GitHub at runtime.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const OWNER = "HoeunPichet";
const file = fileURLToPath(new URL("../content/github-snapshot.json", import.meta.url));
const current = JSON.parse(await readFile(file, "utf8"));

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-snapshot-script",
};
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const repositories = [];
for (const repo of current.repositories) {
  const res = await fetch(
    `https://api.github.com/repos/${OWNER}/${encodeURIComponent(repo.name)}`,
    { headers },
  );
  if (!res.ok) {
    console.warn(`Skipping refresh for ${repo.name}: HTTP ${res.status}. Keeping previous values.`);
    repositories.push(repo);
    continue;
  }
  const data = await res.json();
  repositories.push({
    ...repo,
    language: typeof data.language === "string" ? data.language : repo.language,
    lastCommit: typeof data.pushed_at === "string" ? data.pushed_at.slice(0, 10) : repo.lastCommit,
  });
}

const next = {
  ...current,
  generatedAt: new Date().toISOString().slice(0, 10),
  method: "GitHub REST API (public repository metadata). Regenerate with `pnpm github:snapshot`.",
  repositories,
};
await writeFile(file, JSON.stringify(next, null, 2) + "\n");
console.log(`Snapshot written: ${repositories.length} repositories.`);
