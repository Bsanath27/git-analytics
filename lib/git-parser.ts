import { execSync } from "child_process";
import type { GitCommit, GitFileChange, GitAuthor, GitStats } from "./types/git";

export function parseGitLog(repoPath: string, limit?: number): GitCommit[] {
  const limitArg = limit ? `-n ${limit}` : "";
  
  const format = [
    "%H",
    "%an",
    "%ae",
    "%aI",
    "%s",
    "%b"
  ].join("%x1E");

  const command = `git -C "${repoPath}" log ${limitArg} --numstat --pretty=format:"COMMIT_START%x1E${format}%x1ECOMMIT_END"`;

  let output: string;
  try {
    output = execSync(command, { encoding: "utf-8", maxBuffer: 10 * 1024 * 1024 });
  } catch (error) {
    console.error("Error executing git log:", error);
    return [];
  }

  const commits: GitCommit[] = [];
  const commitBlocks = output.split("COMMIT_START").filter((block) => block.trim());

  for (const block of commitBlocks) {
    const [headerPart, ...statsPart] = block.split("COMMIT_END");
    if (!headerPart) continue;

    const fields = headerPart.split("\x1E").filter(Boolean);
    if (fields.length < 5) continue;

    const [hash, author, email, dateStr, subject, body] = fields;
    const message = body ? `${subject}\n\n${body.trim()}` : subject;

    const files: GitFileChange[] = [];
    let additions = 0;
    let deletions = 0;

    const statsText = statsPart.join("COMMIT_END").trim();
    const lines = statsText.split("\n").filter((line) => line.trim());

    for (const line of lines) {
      const match = line.match(/^(\d+|-)\s+(\d+|-)\s+(.+)$/);
      if (match) {
        const [, add, del, path] = match;
        const addNum = add === "-" ? 0 : parseInt(add, 10);
        const delNum = del === "-" ? 0 : parseInt(del, 10);

        additions += addNum;
        deletions += delNum;

        let status: "A" | "M" | "D" | "R" | "C" = "M";
        if (path.includes(" => ")) {
          status = "R";
        }

        files.push({
          path: path.replace(/\s*\{.*?\}\s*/g, ""),
          additions: addNum,
          deletions: delNum,
          status,
        });
      }
    }

    commits.push({
      hash,
      author,
      email,
      date: new Date(dateStr),
      message,
      files,
      stats: {
        additions,
        deletions,
        total: additions + deletions,
      },
    });
  }

  return commits;
}

export function getAuthorStats(commits: GitCommit[]): GitAuthor[] {
  const authorMap = new Map<string, GitAuthor>();

  for (const commit of commits) {
    const key = commit.email;
    
    if (!authorMap.has(key)) {
      authorMap.set(key, {
        name: commit.author,
        email: commit.email,
        commits: 0,
        additions: 0,
        deletions: 0,
        firstCommitDate: commit.date,
        lastCommitDate: commit.date,
      });
    }

    const author = authorMap.get(key)!;
    author.commits += 1;
    author.additions += commit.stats.additions;
    author.deletions += commit.stats.deletions;

    if (commit.date < author.firstCommitDate) {
      author.firstCommitDate = commit.date;
    }
    if (commit.date > author.lastCommitDate) {
      author.lastCommitDate = commit.date;
    }
  }

  return Array.from(authorMap.values()).sort((a, b) => b.commits - a.commits);
}

export function getGitStats(repoPath: string, limit?: number): GitStats {
  const commits = parseGitLog(repoPath, limit);
  const authors = getAuthorStats(commits);

  const totalAdditions = commits.reduce((sum, c) => sum + c.stats.additions, 0);
  const totalDeletions = commits.reduce((sum, c) => sum + c.stats.deletions, 0);

  const dates = commits.map((c) => c.date).filter((d) => d);
  const firstDate = dates.length > 0 ? new Date(Math.min(...dates.map((d) => d.getTime()))) : new Date();
  const lastDate = dates.length > 0 ? new Date(Math.max(...dates.map((d) => d.getTime()))) : new Date();

  return {
    totalCommits: commits.length,
    totalAuthors: authors.length,
    totalAdditions,
    totalDeletions,
    dateRange: {
      first: firstDate,
      last: lastDate,
    },
    authors,
    commits,
  };
}

export function getFileChangeFrequency(commits: GitCommit[]): Map<string, number> {
  const fileMap = new Map<string, number>();

  for (const commit of commits) {
    for (const file of commit.files) {
      const count = fileMap.get(file.path) || 0;
      fileMap.set(file.path, count + 1);
    }
  }

  return new Map(
    Array.from(fileMap.entries()).sort((a, b) => b[1] - a[1])
  );
}

export function getCommitsByDateRange(
  commits: GitCommit[],
  startDate: Date,
  endDate: Date
): GitCommit[] {
  return commits.filter(
    (commit) => commit.date >= startDate && commit.date <= endDate
  );
}

export function getCommitActivityByDay(commits: GitCommit[]): Map<string, number> {
  const activityMap = new Map<string, number>();

  for (const commit of commits) {
    const dateKey = commit.date.toISOString().split("T")[0];
    const count = activityMap.get(dateKey) || 0;
    activityMap.set(dateKey, count + 1);
  }

  return new Map(
    Array.from(activityMap.entries()).sort((a, b) => a[0].localeCompare(b[0]))
  );
}
