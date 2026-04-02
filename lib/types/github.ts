export interface GitHubRepository {
  name: string;
  owner: {
    login: string;
  };
  description: string | null;
  stargazerCount: number;
  forkCount: number;
  issues: {
    totalCount: number;
  };
  pullRequests: {
    totalCount: number;
  };
  defaultBranchRef: {
    name: string;
    target: {
      history: {
        totalCount: number;
      };
    };
  };
  createdAt: string;
  updatedAt: string;
  primaryLanguage: {
    name: string;
    color: string;
  } | null;
}

export interface GitHubCommit {
  oid: string;
  message: string;
  committedDate: string;
  author: {
    name: string;
    email: string;
    user: {
      login: string;
      avatarUrl: string;
    } | null;
  };
  additions: number;
  deletions: number;
  changedFilesIfAvailable: number;
}

export interface GitHubContributor {
  login: string;
  name: string | null;
  avatarUrl: string;
  contributions: number;
  url: string;
}

export interface RepositoryStats {
  repository: GitHubRepository;
  commits: GitHubCommit[];
  contributors: GitHubContributor[];
}

export interface CommitActivity {
  date: string;
  count: number;
  additions: number;
  deletions: number;
}
