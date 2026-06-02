"use client";

import dynamic from "next/dynamic";
import HeroSection from "@/components/hero-section";
import MuonticketsStatsStrip from "@/components/muontickets-stats-strip";

const ArchitectureMap = dynamic(() => import("@/components/architecture-map"), {
  loading: () => <SectionLoading label="Loading architecture graph..." />,
});
const AgentFlowPlayer = dynamic(() => import("@/components/agent-flow-player"), {
  loading: () => <SectionLoading label="Loading agent flow..." />,
});
const PhaseThreeFourDashboard = dynamic(
  () => import("@/components/phase-3-4-dashboard"),
  {
    loading: () => <SectionLoading label="Loading analytics charts..." />,
  }
);

export default function Home() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <section className="bg-black pb-8">
        <MuonticketsStatsStrip />
      </section>

      <section
        id="architecture"
        className="scroll-mt-24 min-h-screen bg-gradient-to-b from-black to-zinc-950 px-8 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-center text-4xl font-bold text-orange-50 md:text-5xl">
            Architecture Explorer
          </h2>
          <p className="mb-8 text-center text-lg text-zinc-400">
            Interactive muontickets architecture graph and dependencies.
          </p>
          <ArchitectureMap />
        </div>
      </section>

      <section
        id="agent-flow"
        className="scroll-mt-24 min-h-[70vh] bg-zinc-950 px-8 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-3xl font-semibold text-orange-50 md:text-4xl">
            Agent Flow
          </h2>
          <p className="mb-6 max-w-2xl text-zinc-400">
            A cinematic ticket theater showing how agents scout, claim, read, and archive work.
          </p>
          <AgentFlowPlayer />
        </div>
      </section>

      <section
        id="metrics"
        className="scroll-mt-24 bg-black px-8 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-3xl font-semibold text-orange-50 md:text-4xl">
            Metrics
          </h2>
          <p className="mb-6 max-w-2xl text-zinc-400">
            Charts and leaderboards for commit activity, tickets, hotspots, and contributors.
          </p>
          <PhaseThreeFourDashboard />
        </div>
      </section>

      <section
        id="timeline"
        className="scroll-mt-24 bg-zinc-950 px-8 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-3xl font-semibold text-orange-50 md:text-4xl">
            Timeline
          </h2>
          <p className="max-w-2xl text-zinc-400">
            Commit and ticket timelines are included in the dashboard panel above.
          </p>
        </div>
      </section>
    </main>
  );
}

function SectionLoading({ label }: { label: string }) {
  return (
    <div className="rounded-xl border border-orange-500/15 bg-zinc-900/50 p-4 text-sm text-zinc-300">
      {label}
    </div>
  );
}
