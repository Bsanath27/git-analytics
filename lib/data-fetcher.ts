import { getGitStats, parseGitLog, getAuthorStats } from "./git-parser";
import { getFullRepositoryData } from "./github-client";

export async function fetchGitHubData(owner: string, repo: string) {
  if (!process.env.GITHUB_TOKEN) {
    throw new Error("GITHUB_TOKEN environment variable is required");
  }

  return await getFullRepositoryData(owner, repo);
}

export function fetchLocalGitData(repoPath: string, limit?: number) {
  return getGitStats(repoPath, limit);
}

export async function getBuildTimeData(
  githubOwner?: string,
  githubRepo?: string,
  localRepoPath?: string
) {
  const data: {
    github?: Awaited<ReturnType<typeof getFullRepositoryData>>;
    local?: ReturnType<typeof getGitStats>;
  } = {};

  if (githubOwner && githubRepo && process.env.GITHUB_TOKEN) {
    try {
      data.github = await fetchGitHubData(githubOwner, githubRepo);
    } catch (error) {
      console.error("Failed to fetch GitHub data:", error);
    }
  }

  if (localRepoPath) {
    try {
      data.local = fetchLocalGitData(localRepoPath);
    } catch (error) {
      console.error("Failed to fetch local Git data:", error);
    }
  }

  return data;
}

export { parseGitLog, getAuthorStats, getFullRepositoryData };
