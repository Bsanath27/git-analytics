"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Treemap,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";

type AnalyticsResponse = {
  commitActivity: { date: string; commits: number }[];
  lineDelta: { date: string; additions: number; deletions: number }[];
  ticketStatusDistribution: { status: string; count: number }[];
  agentWorkload: { owner: string; tickets: number }[];
  timeToCloseTrend: { id: string; hours: number }[];
  fileHotspots: { file: string; changes: number }[];
  topContributors: { name: string; email: string; commits: number; avatar: string }[];
  commitTimeline: { hash: string; date: string; author: string; message: string }[];
  ticketTimeline: { id: string; owner: string; status: string; updated: string | null }[];
};

const pieColors = ["#fb923c", "#f97316", "#ea580c", "#fdba74", "#c2410c"];

export default function PhaseThreeFourDashboard() {
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [selectedCommit, setSelectedCommit] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const response = await fetch("/api/muontickets/analytics");
      if (!response.ok) return;
      const json = (await response.json()) as AnalyticsResponse;
      setData(json);
    };
    load();
  }, []);

  const timelineItems = useMemo(
    () => data?.commitTimeline.slice(0, 15) ?? [],
    [data]
  );

  if (!data) {
    return (
      <div className="rounded-xl border border-white/10 bg-zinc-900/50 p-4 text-sm text-zinc-300">
        Loading Phase 3 & 4 analytics...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
        <ChartCard title="Commit Frequency (90d)">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.commitActivity}>
              <XAxis dataKey="date" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="commits" fill="#fb923c" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Lines Added / Removed">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={data.lineDelta}>
              <XAxis dataKey="date" hide />
              <YAxis />
              <Tooltip />
              <Area dataKey="additions" stroke="#f97316" fill="#f9731633" />
              <Area dataKey="deletions" stroke="#ea580c" fill="#ea580c33" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
        <ChartCard title="Ticket Status Distribution">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={data.ticketStatusDistribution}
                dataKey="count"
                nameKey="status"
                outerRadius={90}
              >
                {data.ticketStatusDistribution.map((_, index) => (
                  <Cell key={index} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Agent Workload">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.agentWorkload}>
              <XAxis dataKey="owner" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tickets" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
        <ChartCard title="File Change Hotspots">
          <ResponsiveContainer width="100%" height={280}>
            <Treemap
              data={data.fileHotspots}
              dataKey="changes"
              nameKey="file"
              stroke="#2a1b12"
              fill="#f97316"
            />
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Time to Close Trend (hours)">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data.timeToCloseTrend}>
              <XAxis dataKey="id" />
              <YAxis />
              <Tooltip />
              <Line dataKey="hours" stroke="#fb923c" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
        <div className="rounded-xl border border-orange-500/15 bg-zinc-900/50 p-4">
          <h3 className="mb-3 text-lg font-semibold text-orange-50">
            Top Contributors
          </h3>
          <div className="space-y-2">
            {data.topContributors.map((person) => (
              <div
                key={person.email}
                className="flex items-center justify-between rounded-md border border-white/10 bg-black/40 p-2"
              >
                <div className="flex items-center gap-2">
                  <Image
                    src={person.avatar}
                    alt={person.name}
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-full"
                  />
                  <span className="text-sm text-zinc-200">{person.name}</span>
                </div>
                <span className="text-xs text-zinc-400">{person.commits} commits</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-orange-500/15 bg-zinc-900/50 p-4">
          <h3 className="mb-3 text-lg font-semibold text-orange-50">
            Ticket Lifecycle Swimlane
          </h3>
          <div className="space-y-2">
            {data.ticketTimeline.slice(-12).map((ticket) => (
              <div
                key={ticket.id}
                className="grid grid-cols-1 items-center gap-2 rounded-md border border-white/10 bg-black/40 p-2 text-xs md:grid-cols-[110px_1fr_120px]"
              >
                <span className="font-medium text-zinc-200">{ticket.id}</span>
                <span className="text-zinc-400">{ticket.owner}</span>
                <span className="text-right text-orange-300">{ticket.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-orange-500/15 bg-zinc-900/50 p-4">
        <h3 className="mb-3 text-lg font-semibold text-orange-50">
          Commit Timeline
        </h3>
        <div className="space-y-2">
          {timelineItems.map((commit) => {
            const expanded = selectedCommit === commit.hash;
            return (
              <div
                key={commit.hash}
                className="rounded-md border border-white/10 bg-black/40 p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{commit.message}</p>
                    <p className="text-xs text-zinc-500">
                      {commit.hash} · {commit.author} · {commit.date}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedCommit(expanded ? null : commit.hash)}
                  >
                    {expanded ? "Collapse" : "Expand"}
                  </Button>
                </div>
                {expanded ? (
                  <div className="mt-2 rounded border border-white/10 bg-zinc-950 p-2 text-xs text-zinc-400">
                    Simulated diff preview for {commit.hash}. (Detailed file-level diff panel can be
                    wired in next iteration.)
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-orange-500/15 bg-zinc-900/50 p-4">
      <h3 className="mb-3 text-lg font-semibold text-orange-50">{title}</h3>
      {children}
    </div>
  );
}
