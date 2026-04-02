/**
 * Example React Flow Component
 * Demonstrates React Flow setup for git commit graphs
 */

'use client';

import React, { useCallback } from 'react';
import {
  ReactFlow,
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { chartColors, reactFlowConfig } from '@/lib/chart-config';

// Sample git commit graph nodes
const initialNodes: Node[] = [
  {
    id: '1',
    type: 'default',
    data: { label: 'Initial Commit' },
    position: { x: 250, y: 0 },
    style: {
      background: chartColors.dark.cardBackground,
      color: chartColors.dark.text.primary,
      border: `1px solid ${chartColors.primary}`,
    },
  },
  {
    id: '2',
    data: { label: 'Feature Branch' },
    position: { x: 100, y: 100 },
    style: {
      background: chartColors.dark.cardBackground,
      color: chartColors.dark.text.primary,
      border: `1px solid ${chartColors.secondary}`,
    },
  },
  {
    id: '3',
    data: { label: 'Bug Fix' },
    position: { x: 400, y: 100 },
    style: {
      background: chartColors.dark.cardBackground,
      color: chartColors.dark.text.primary,
      border: `1px solid ${chartColors.danger}`,
    },
  },
  {
    id: '4',
    data: { label: 'Merge to Main' },
    position: { x: 250, y: 200 },
    style: {
      background: chartColors.dark.cardBackground,
      color: chartColors.dark.text.primary,
      border: `1px solid ${chartColors.success}`,
    },
  },
];

// Sample edges connecting commits
const initialEdges: Edge[] = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    animated: true,
    style: { stroke: chartColors.secondary },
  },
  {
    id: 'e1-3',
    source: '1',
    target: '3',
    animated: true,
    style: { stroke: chartColors.danger },
  },
  {
    id: 'e2-4',
    source: '2',
    target: '4',
    animated: true,
    style: { stroke: chartColors.secondary },
  },
  {
    id: 'e3-4',
    source: '3',
    target: '4',
    animated: true,
    style: { stroke: chartColors.danger },
  },
];

export default function ExampleFlowChart() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="w-full h-96 bg-zinc-900 rounded-lg border border-zinc-800">
      <h3 className="text-lg font-semibold text-zinc-100 p-4 pb-0">
        Git Commit Graph - React Flow Example
      </h3>
      <div className="w-full h-full p-4">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          {...reactFlowConfig}
          fitView
        >
          <Controls
            style={{
              button: {
                backgroundColor: chartColors.dark.cardBackground,
                color: chartColors.dark.text.primary,
                borderColor: chartColors.dark.border,
              },
            }}
          />
          <Background
            variant={BackgroundVariant.Dots}
            gap={12}
            size={1}
            color={chartColors.dark.grid}
          />
        </ReactFlow>
      </div>
    </div>
  );
}
