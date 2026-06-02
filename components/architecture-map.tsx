"use client";

import { useMemo } from "react";
import { Background, Controls, Edge, Node, ReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const nodes: Node[] = [
  { id: "cli", position: { x: 240, y: 20 }, data: { label: "mt.py CLI Entrypoint" } },
  { id: "store", position: { x: 40, y: 160 }, data: { label: "Ticket Store (tickets/)" } },
  { id: "queue", position: { x: 240, y: 160 }, data: { label: "Queue Allocator" } },
  { id: "state", position: { x: 440, y: 160 }, data: { label: "State Machine" } },
  { id: "deps", position: { x: 140, y: 300 }, data: { label: "Dependency DAG" } },
  { id: "validate", position: { x: 360, y: 300 }, data: { label: "mt validate" } },
];

const edges: Edge[] = [
  { id: "e1", source: "cli", target: "store", animated: true },
  { id: "e2", source: "cli", target: "queue", animated: true },
  { id: "e3", source: "cli", target: "state", animated: true },
  { id: "e4", source: "store", target: "deps" },
  { id: "e5", source: "queue", target: "state" },
  { id: "e6", source: "state", target: "validate", animated: true },
  { id: "e7", source: "deps", target: "validate" },
];

export default function ArchitectureMap() {
  const styledNodes = useMemo(
    () =>
      nodes.map((node) => ({
        ...node,
        style: {
          border: "1px solid rgba(249,115,22,0.45)",
          borderRadius: 12,
          padding: 8,
          background: "rgba(12,12,18,0.95)",
          color: "#e4e4e7",
          width: 180,
          fontSize: 12,
        },
      })),
    []
  );

  return (
    <div className="h-[460px] w-full rounded-xl border border-white/10 bg-black/50">
      <ReactFlow
        nodes={styledNodes}
        edges={edges.map((edge) => ({ ...edge, style: { stroke: "#f97316" } }))}
        fitView
      >
        <Background color="#3f2a1d" gap={20} />
        <Controls className="!bg-zinc-900 !border !border-orange-900/50" />
      </ReactFlow>
    </div>
  );
}
