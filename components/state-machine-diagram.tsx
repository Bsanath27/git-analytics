"use client";

import { motion } from "framer-motion";

const states = ["ready", "claimed", "needs_review", "done"] as const;
type TicketState = (typeof states)[number];

const transitions: Record<TicketState, TicketState[]> = {
  ready: ["claimed"],
  claimed: ["needs_review", "ready"],
  needs_review: ["done", "claimed"],
  done: [],
};

export default function StateMachineDiagram({
  currentState = "claimed",
}: {
  currentState?: TicketState;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-zinc-900/60 p-5">
      <h3 className="mb-4 text-lg font-semibold text-zinc-100">
        MuonTickets State Machine
      </h3>
      <div className="grid gap-3 md:grid-cols-4">
        {states.map((state) => {
          const isActive = state === currentState;
          return (
            <motion.div
              key={state}
              animate={{
                scale: isActive ? 1.05 : 1,
                borderColor: isActive
                  ? "rgba(59,130,246,0.9)"
                  : "rgba(255,255,255,0.12)",
              }}
              className="rounded-lg border bg-black/40 p-3"
            >
              <p className="text-sm font-medium text-zinc-100">{state}</p>
              <p className="mt-1 text-xs text-zinc-400">
                Next: {transitions[state].join(", ") || "none"}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
