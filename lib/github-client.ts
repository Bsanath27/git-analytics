import { graphql } from "@octokit/graphql";
import type {
  GitHubRepository,
  GitHubCommit,
  GitHubContributor,
  RepositoryStats,
} from "./types/github";

const graphqlWithAuth = graphql.defaults({
  headers: {
    authorization: `token ${process.env.GITHUB_TOKEN}`,
  },
});

export async function getRepositoryStats(
  owner: string,
  repo: string
): Promise<GitHubRepository> {
  const query = `
    query($owner: String!, $repo: String!) {
      repository(owner: $owner, name: $repo) {
        name
        owner {
          login
        }
        description
        stargazerCount
        forkCount
        issues(states: OPEN) {
          totalCount
        }
        pullRequests(states: OPEN) {
          totalCount
        }
        defaultBranchRef {
          name
          target {
            ... on Commit {
              history {
                totalCount
              }
            }
          }
        }
        createdAt
        updatedAt
        primaryLanguage {
          name
          color
        }
      }
    }
  `;

  const result: any = await graphqlWithAuth(query, { owner, repo });
  return result.repository;
}

export async function getCommitHistory(
  owner: string,
  repo: string,
  limit: number = 100,
  branch: string = "main"
): Promise<GitHubCommit[]> {
  const query = `
    query($owner: String!, $repo: String!, $branch: String!, $limit: Int!) {
      repository(owner: $owner, name: $repo) {
        ref(qualifiedName: $branch) {
          target {
            ... on Commit {
              history(first: $limit) {
                nodes {
                  oid
                  message
                  committedDate
                  author {
                    name
                    email
                    user {
                      login
                      avatarUrl
                    }
                  }
                  additions
                  deletions
                  changedFilesIfAvailable
                }
              }
            }
          }
        }
      }
    }
  `;

  const result: any = await graphqlWithAuth(query, {
    owner,
    repo,
    branch,
    limit,
  });

  return result.repository.ref?.target?.history?.nodes || [];
}

export async function getContributors(
  owner: string,
  repo: string,
  limit: number = 50
): Promise<GitHubContributor[]> {
  const query = `
    query($owner: String!, $repo: String!, $limit: Int!) {
      repository(owner: $owner, name: $repo) {
        mentionableUsers(first: $limit) {
          nodes {
            login
            name
            avatarUrl
            url
          }
        }
        defaultBranchRef {
          target {
            ... on Commit {
              history(first: 100) {
                nodes {
                  author {
                    user {
                      login
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const result: any = await graphqlWithAuth(query, { owner, repo, limit });

  const commits = result.repository.defaultBranchRef?.target?.history?.nodes || [];
  const contributionMap = new Map<string, number>();

  commits.forEach((commit: any) => {
    const login = commit.author?.user?.login;
    if (login) {
      contributionMap.set(login, (contributionMap.get(login) || 0) + 1);
    }
  });

  const users = result.repository.mentionableUsers.nodes;
  return users
    .map((user: any) => ({
      login: user.login,
      name: user.name,
      avatarUrl: user.avatarUrl,
      contributions: contributionMap.get(user.login) || 0,
      url: user.url,
    }))
    .filter((user: GitHubContributor) => user.contributions > 0)
    .sort((a: GitHubContributor, b: GitHubContributor) => b.contributions - a.contributions);
}

export async function getFullRepositoryData(
  owner: string,
  repo: string
): Promise<RepositoryStats> {
  const [repository, commits, contributors] = await Promise.all([
    getRepositoryStats(owner, repo),
    getCommitHistory(owner, repo),
    getContributors(owner, repo),
  ]);

  return {
    repository,
    commits,
    contributors,
  };
}
