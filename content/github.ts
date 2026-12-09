import snapshot from "./github-snapshot.json";

export type RepoSnapshot = {
  name: string;
  language: string;
  lastCommit: string;
  summary: string;
};

export type GithubSnapshot = {
  generatedAt: string;
  method: string;
  profile: string;
  repositories: RepoSnapshot[];
};

export const github: GithubSnapshot = snapshot;
