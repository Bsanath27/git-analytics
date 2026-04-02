export interface GitCommit {
  hash: string;
  author: string;
  email: string;
  date: Date;
  message: string;
  files: GitFileChange[];
  stats: {
    additions: number;
    deletions: number;
    total: number;
  };
}

export interface GitFileChange {
  path: string;
  additions: number;
  deletions: number;
  status: "A" | "M" | "D" | "R" | "C";
}

export interface GitAuthor {
  name: string;
  email: string;
  commits: number;
  additions: number;
  deletions: number;
  firstCommitDate: Date;
  lastCommitDate: Date;
}

export interface GitStats {
  totalCommits: number;
  totalAuthors: number;
  totalAdditions: number;
  totalDeletions: number;
  dateRange: {
    first: Date;
    last: Date;
  };
  authors: GitAuthor[];
  commits: GitCommit[];
}
