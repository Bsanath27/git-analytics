import { execSync } from "child_process";
import { readdirSync, readFileSync } from "fs";
import { join } from "path";
import { NextResponse } from "next/server";

type StatusKey = "ready" | "claimed" | "blocked" | "needs_review" | "done";

const REPO_ROOT = process.cwd();
const MUONTICKETS_PATH = join(REPO_ROOT, "tickets/mt/muontickets");
const TICKETS_PATH = join(REPO_ROOT, "tickets");

function parseStatusFromFrontmatter(fileContent: string): StatusKey | null {
  const match = fileContent.match(/^---[\s\S]*?\nstatus:\s*(\w+)[\s\S]*?---/m);
  if (!match) return null;
  const status = match[1] as StatusKey;
  const allowed: StatusKey[] = ["ready", "claimed", "blocked", "needs_review", "done"];
  return allowed.includes(status) ? status : null;
}

function getTicketStatusCounts() {
  const counts: Record<StatusKey, number> = {
    ready: 0,
    claimed: 0,
    blocked: 0,
    needs_review: 0,
    done: 0,
  };

  let files: string[] = [];
  try {
    files = readdirSync(TICKETS_PATH).filter(
      (file) => /^T-\d{6}\.md$/.test(file)
    );
  } catch (err) {
    throw new Error(`Failed to read tickets directory: ${TICKETS_PATH}\n${err}`);
  }

  for (const file of files) {
    try {
      const content = readFileSync(join(TICKETS_PATH, file), "utf-8");
      const status = parseStatusFromFrontmatter(content);
      if (status) counts[status] += 1;
    } catch (err) {
      // Skip unreadable files, but could log error
      continue;
    }
  }

  return counts;
}

function getGitSummary() {
  let commitCount = 0;
  let contributorCount = 0;
  let fileHotspots: { path: string; changes: number }[] = [];
  try {
    commitCount = Number(
      execSync(`cd "${MUONTICKETS_PATH}" && git rev-list --count HEAD`, {
        encoding: "utf-8",
        shell: "/bin/bash",
      }).trim()
    );
  } catch (err) {
    throw new Error(`Failed to get commit count: ${err}`);
  }

  try {
    // Count unique commit authors
    const logOutput = execSync(
      `cd "${MUONTICKETS_PATH}" && git log --pretty=format:'%an'`,
      { encoding: "utf-8", shell: "/bin/bash" }
    );
    const contributors = new Set(
      logOutput
        .trim()
        .split('\n')
        .filter(author => author.trim().length > 0)
    );
    contributorCount = contributors.size;
  } catch (err) {
    throw new Error(`Failed to get contributors: ${err}`);
  }

  try {
    const fileHotspotsRaw = execSync(
      `cd "${MUONTICKETS_PATH}" && git log --name-only --pretty=format: | sed '/^$/d' | sort | uniq -c | sort -nr | head -n 5`,
      { encoding: "utf-8", shell: "/bin/bash" }
    );
    fileHotspots = fileHotspotsRaw
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [count, ...pathParts] = line.split(/\s+/);
        return { path: pathParts.join(" "), changes: Number(count) };
      });
  } catch (err) {
    // If this fails, just return empty hotspots
    fileHotspots = [];
  }

  return { commitCount, contributorCount, fileHotspots };
}

export async function GET() {
  try {
    const ticketStatuses = getTicketStatusCounts();
    const gitSummary = getGitSummary();

    return NextResponse.json({
      repo: "muonium-ai/muontickets",
      ticketStatuses,
      ...gitSummary,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load muontickets stats", detail: String(error) },
      { status: 500 }
    );
  }
}
