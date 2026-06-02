"use client";

import { useEffect, useState } from "react";

interface MuonStats {
  repo: string;
  commitCount: number;
  contributorCount: number;
  ticketStatuses: {
    ready: number;
    claimed: number;
    blocked: number;
    needs_review: number;
    done: number;
  };
}

export default function MuonticketsStatsStrip() {
  const [stats, setStats] = useState<MuonStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/api/muontickets/stats");
        if (!response.ok) {
          throw new Error(`Stats request failed: ${response.status}`);
        }
        const data = (await response.json()) as MuonStats;
        setStats(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load stats");
      }
    };

    load();
  }, []);

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-orange-500/40 bg-orange-500/10 p-4 text-sm text-orange-100">
          Could not load muontickets stats: {error}
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-orange-500/10 bg-white/5 p-4 text-sm text-zinc-300">
          Loading muontickets stats...
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-3 rounded-xl border border-orange-500/15 bg-zinc-900/70 p-4 md:grid-cols-6">
        <StatCard label="Repo" value={stats.repo} />
        <StatCard label="Commits" value={stats.commitCount.toLocaleString()} />
        <StatCard label="Contributors" value={stats.contributorCount.toString()} />
        <StatCard
          label="Active Tickets"
          value={(
            stats.ticketStatuses.ready +
            stats.ticketStatuses.claimed +
            stats.ticketStatuses.blocked +
            stats.ticketStatuses.needs_review
          ).toString()}
        />
        <StatCard label="Done" value={stats.ticketStatuses.done.toString()} />
        <StatCard label="Claimed" value={stats.ticketStatuses.claimed.toString()} />
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-orange-500/10 bg-black/40 p-3">
      <p className="text-xs uppercase tracking-wide text-orange-200/70">{label}</p>
      <p className="mt-1 text-sm font-semibold text-orange-50">{value}</p>
    </div>
  );
}
