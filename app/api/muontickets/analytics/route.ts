import { execSync } from "child_process";
import { readdirSync, readFileSync } from "fs";
import { join } from "path";
import { NextResponse } from "next/server";

type TicketStatus = "ready" | "claimed" | "blocked" | "needs_review" | "done";

const ROOT = process.cwd();
const MUON_REPO = join(ROOT, "tickets/mt/muontickets");
const TICKETS_DIR = join(ROOT, "tickets");

function run(command: string) {
  try {
    return execSync(command, { encoding: "utf-8" }).trim();
  } catch (error) {
    throw new Error(`Command failed: ${command}\n${error}`);
  }
}

function getCommitActivity(days: number) {
  const raw = run(
    `git -C "${MUON_REPO}" log --date=short --pretty=format:'%ad' --since='${days} days ago'`
  );
  const map = new Map<string, number>();
  raw
    .split("\n")
    .filter(Boolean)
    .forEach((date) => map.set(date, (map.get(date) ?? 0) + 1));
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, commits]) => ({ date, commits }));
}

function getLineDelta(days: number) {
  const raw = run(
    `git -C "${MUON_REPO}" log --since='${days} days ago' --numstat --pretty=format:'COMMIT'`
  );
  const byDate = new Map<string, { additions: number; deletions: number }>();
  const dated = run(
    `git -C "${MUON_REPO}" log --since='${days} days ago' --date=short --pretty=format:'%ad'`
  )
    .split("\n")
    .filter(Boolean);

  let commitIndex = -1;
  raw.split("\n").forEach((line) => {
    if (line === "COMMIT") {
      commitIndex += 1;
      return;
    }
    const m = line.match(/^(\d+|-)\s+(\d+|-)\s+(.+)$/);
    if (!m) return;
    const date = dated[commitIndex];
    if (!date) return;
    const add = m[1] === "-" ? 0 : Number(m[1]);
    const del = m[2] === "-" ? 0 : Number(m[2]);
    const current = byDate.get(date) ?? { additions: 0, deletions: 0 };
    current.additions += add;
    current.deletions += del;
    byDate.set(date, current);
  });

  return Array.from(byDate.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, values]) => ({ date, ...values }));
}

function parseFrontmatter(content: string) {
  const get = (key: string) => {
    const m = content.match(new RegExp(`^${key}:\\s*(.+)$`, "m"));
    return m?.[1]?.replace(/^['"]|['"]$/g, "").trim() ?? null;
  };
  return {
    id: get("id"),
    status: get("status") as TicketStatus | null,
    owner: get("owner"),
    created: get("created"),
    updated: get("updated"),
  };
}

function getTickets() {
  let files: string[] = [];
  try {
    files = readdirSync(TICKETS_DIR);
  } catch (err) {
    throw new Error(`Failed to read tickets directory: ${TICKETS_DIR}\n${err}`);
  }
  return files
    .filter((f) => /^T-\d{6}\.md$/.test(f))
    .map((file) => {
      try {
        const content = readFileSync(join(TICKETS_DIR, file), "utf-8");
        return parseFrontmatter(content);
      } catch (err) {
        // Skip unreadable files, but log error
        return null;
      }
    })
    .filter((t) => t && t.id && t.status) as Array<{
    id: string;
    status: TicketStatus;
    owner: string | null;
    created: string | null;
    updated: string | null;
  }>;
}

function getTicketStatusDistribution(tickets: ReturnType<typeof getTickets>) {
  const dist: Record<TicketStatus, number> = {
    ready: 0,
    claimed: 0,
    blocked: 0,
    needs_review: 0,
    done: 0,
  };
  tickets.forEach((t) => {
    dist[t.status] += 1;
  });
  return Object.entries(dist).map(([status, count]) => ({ status, count }));
}

function getAgentWorkload(tickets: ReturnType<typeof getTickets>) {
  const workload = new Map<string, number>();
  tickets.forEach((t) => {
    if (!t.owner || t.owner === "null") return;
    workload.set(t.owner, (workload.get(t.owner) ?? 0) + 1);
  });
  return Array.from(workload.entries())
    .map(([owner, tickets]) => ({ owner, tickets }))
    .sort((a, b) => b.tickets - a.tickets);
}

function getTimeToCloseTrend(tickets: ReturnType<typeof getTickets>) {
  return tickets
    .filter((t) => t.status === "done" && t.created && t.updated)
    .map((t) => {
      const created = new Date(t.created!);
      const updated = new Date(t.updated!);
      const hours = Math.max(
        0,
        Math.round(((updated.getTime() - created.getTime()) / (1000 * 60 * 60)) * 10) /
          10
      );
      return { id: t.id, hours };
    })
    .slice(0, 20);
}

function getFileHotspots() {
  const raw = run(
    `git -C "${MUON_REPO}" log --name-only --pretty=format: | sed '/^$/d' | sort | uniq -c | sort -nr | head -n 15`
  );
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [count, ...rest] = line.split(/\s+/);
      return { file: rest.join(" "), changes: Number(count) };
    });
}

function getTopContributors() {
  const raw = run(`git -C "${MUON_REPO}" shortlog -sne HEAD | head -n 10`);
  return raw
    .split("\n")
    .filter(Boolean)
    .map((line) => line.trim())
    .map((line) => {
      const m = line.match(/^(\d+)\s+(.+)\s+<(.+)>$/);
      if (!m) return null;
      const commits = Number(m[1]);
      const name = m[2];
      const email = m[3];
      const avatar = `https://www.gravatar.com/avatar/${Buffer.from(email).toString("hex").slice(0, 32)}?d=identicon`;
      return { name, email, commits, avatar };
    })
    .filter(Boolean);
}

export async function GET() {
  try {
    const tickets = getTickets();
    return NextResponse.json({
      repo: "muonium-ai/muontickets",
      commitActivity: getCommitActivity(90),
      lineDelta: getLineDelta(90),
      ticketStatusDistribution: getTicketStatusDistribution(tickets),
      agentWorkload: getAgentWorkload(tickets),
      timeToCloseTrend: getTimeToCloseTrend(tickets),
      fileHotspots: getFileHotspots(),
      topContributors: getTopContributors(),
      commitTimeline: run(
        `git -C "${MUON_REPO}" log --date=short --pretty=format:'%h%x09%ad%x09%an%x09%s' -n 30`
      )
        .split("\n")
        .filter(Boolean)
        .map((line) => {
          const [hash, date, author, message] = line.split("\t");
          return { hash, date, author, message };
        }),
      ticketTimeline: tickets
        .map((t) => ({
          id: t.id,
          owner: t.owner ?? "unassigned",
          status: t.status,
          updated: t.updated,
        }))
        .sort((a, b) => (a.updated ?? "").localeCompare(b.updated ?? "")),
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load analytics", detail: String(error) },
      { status: 500 }
    );
  }
}
