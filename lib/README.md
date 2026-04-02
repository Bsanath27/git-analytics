# Data Layer

This directory contains the data fetching layer for the Git Analytics Dashboard.

## Files

### `github-client.ts`
GitHub GraphQL API client using @octokit/graphql.

**Functions:**
- `getRepositoryStats(owner, repo)` - Fetch repository metadata and stats
- `getCommitHistory(owner, repo, limit, branch)` - Fetch commit history
- `getContributors(owner, repo, limit)` - Fetch repository contributors
- `getFullRepositoryData(owner, repo)` - Fetch all data in parallel

**Environment Variables:**
- `GITHUB_TOKEN` - GitHub Personal Access Token (required)

### `git-parser.ts`
Local git repository parser using git CLI.

**Functions:**
- `parseGitLog(repoPath, limit)` - Parse git log with detailed stats
- `getAuthorStats(commits)` - Calculate per-author statistics
- `getGitStats(repoPath, limit)` - Get comprehensive repository stats
- `getFileChangeFrequency(commits)` - Analyze file change patterns
- `getCommitsByDateRange(commits, startDate, endDate)` - Filter commits by date
- `getCommitActivityByDay(commits)` - Group commits by day

### `data-fetcher.ts`
High-level data fetching utilities that combine GitHub API and local git data.

**Functions:**
- `fetchGitHubData(owner, repo)` - Fetch GitHub data (requires GITHUB_TOKEN)
- `fetchLocalGitData(repoPath, limit)` - Fetch local git data
- `getBuildTimeData(githubOwner, githubRepo, localRepoPath)` - Fetch both sources at build time

### `types/github.ts`
TypeScript type definitions for GitHub API responses.

### `types/git.ts`
TypeScript type definitions for local git data structures.

## Usage

### GitHub API Example
\`\`\`typescript
import { getFullRepositoryData } from '@/lib/github-client';

// Set GITHUB_TOKEN in .env.local
const data = await getFullRepositoryData('owner', 'repo');
console.log(data.repository.stargazerCount);
console.log(data.commits.length);
console.log(data.contributors);
\`\`\`

### Local Git Example
\`\`\`typescript
import { getGitStats } from '@/lib/git-parser';

const stats = getGitStats('./tickets/mt/muontickets', 100);
console.log(\`Total commits: \${stats.totalCommits}\`);
console.log(\`Total authors: \${stats.totalAuthors}\`);
console.log(\`Top contributor: \${stats.authors[0].name}\`);
\`\`\`

### Build Time Data Fetching
\`\`\`typescript
import { getBuildTimeData } from '@/lib/data-fetcher';

export async function generateStaticParams() {
  const data = await getBuildTimeData(
    'muonium-ai',
    'muontickets',
    './tickets/mt/muontickets'
  );
  
  return {
    props: { data }
  };
}
\`\`\`

## Setup

1. Copy `.env.local.example` to `.env.local`
2. Create a GitHub Personal Access Token at https://github.com/settings/tokens
3. Add the token to `.env.local`:
   \`\`\`
   GITHUB_TOKEN=ghp_your_token_here
   \`\`\`
4. For public repositories, use the `public_repo` scope
5. For private repositories, use the full `repo` scope
