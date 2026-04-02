/**
 * Example Chart Component
 * Demonstrates Recharts setup with dark theme configuration
 */

'use client';

import React from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { chartColors, rechartsConfig } from '@/lib/chart-config';

// Sample data for demonstration
const sampleData = [
  { name: 'Mon', commits: 12, pullRequests: 3, issues: 5 },
  { name: 'Tue', commits: 19, pullRequests: 5, issues: 8 },
  { name: 'Wed', commits: 15, pullRequests: 4, issues: 6 },
  { name: 'Thu', commits: 22, pullRequests: 7, issues: 4 },
  { name: 'Fri', commits: 28, pullRequests: 6, issues: 9 },
  { name: 'Sat', commits: 8, pullRequests: 2, issues: 3 },
  { name: 'Sun', commits: 5, pullRequests: 1, issues: 2 },
];

export function ExampleLineChart() {
  return (
    <div className="w-full h-80 p-4 bg-zinc-900 rounded-lg border border-zinc-800">
      <h3 className="text-lg font-semibold text-zinc-100 mb-4">
        Weekly Activity - Line Chart
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={sampleData}>
          <CartesianGrid {...rechartsConfig.cartesianGrid} />
          <XAxis dataKey="name" {...rechartsConfig.xAxis} />
          <YAxis {...rechartsConfig.yAxis} />
          <Tooltip {...rechartsConfig.tooltip} />
          <Legend {...rechartsConfig.legend} />
          <Line
            type="monotone"
            dataKey="commits"
            stroke={chartColors.primary}
            strokeWidth={2}
            dot={{ fill: chartColors.primary }}
          />
          <Line
            type="monotone"
            dataKey="pullRequests"
            stroke={chartColors.secondary}
            strokeWidth={2}
            dot={{ fill: chartColors.secondary }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExampleAreaChart() {
  return (
    <div className="w-full h-80 p-4 bg-zinc-900 rounded-lg border border-zinc-800">
      <h3 className="text-lg font-semibold text-zinc-100 mb-4">
        Weekly Activity - Area Chart
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={sampleData}>
          <CartesianGrid {...rechartsConfig.cartesianGrid} />
          <XAxis dataKey="name" {...rechartsConfig.xAxis} />
          <YAxis {...rechartsConfig.yAxis} />
          <Tooltip {...rechartsConfig.tooltip} />
          <Legend {...rechartsConfig.legend} />
          <Area
            type="monotone"
            dataKey="commits"
            stroke={chartColors.primary}
            fill={chartColors.primary}
            fillOpacity={0.6}
          />
          <Area
            type="monotone"
            dataKey="pullRequests"
            stroke={chartColors.secondary}
            fill={chartColors.secondary}
            fillOpacity={0.6}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExampleBarChart() {
  return (
    <div className="w-full h-80 p-4 bg-zinc-900 rounded-lg border border-zinc-800">
      <h3 className="text-lg font-semibold text-zinc-100 mb-4">
        Weekly Activity - Bar Chart
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={sampleData}>
          <CartesianGrid {...rechartsConfig.cartesianGrid} />
          <XAxis dataKey="name" {...rechartsConfig.xAxis} />
          <YAxis {...rechartsConfig.yAxis} />
          <Tooltip {...rechartsConfig.tooltip} />
          <Legend {...rechartsConfig.legend} />
          <Bar dataKey="commits" fill={chartColors.primary} />
          <Bar dataKey="pullRequests" fill={chartColors.secondary} />
          <Bar dataKey="issues" fill={chartColors.success} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Combined example component
export default function ExampleChart() {
  return (
    <div className="space-y-6">
      <ExampleLineChart />
      <ExampleAreaChart />
      <ExampleBarChart />
    </div>
  );
}
