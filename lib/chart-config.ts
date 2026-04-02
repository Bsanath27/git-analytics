/**
 * Chart Configuration
 * Default themes and configurations for Recharts and React Flow
 * Optimized for dark mode visualization
 */

export const chartColors = {
  primary: '#3b82f6',      // blue-500
  secondary: '#8b5cf6',    // violet-500
  success: '#10b981',      // emerald-500
  warning: '#f59e0b',      // amber-500
  danger: '#ef4444',       // red-500
  info: '#06b6d4',         // cyan-500
  
  // Gradient colors for multi-series charts
  series: [
    '#3b82f6', // blue-500
    '#8b5cf6', // violet-500
    '#10b981', // emerald-500
    '#f59e0b', // amber-500
    '#ef4444', // red-500
    '#06b6d4', // cyan-500
    '#ec4899', // pink-500
    '#14b8a6', // teal-500
  ],
  
  // Dark mode specific colors
  dark: {
    background: '#0a0a0a',
    cardBackground: '#18181b',
    border: '#27272a',
    text: {
      primary: '#fafafa',
      secondary: '#a1a1aa',
      muted: '#71717a',
    },
    grid: '#27272a',
  },
};

// Recharts default configuration
export const rechartsConfig = {
  cartesianGrid: {
    strokeDasharray: '3 3',
    stroke: chartColors.dark.grid,
  },
  xAxis: {
    stroke: chartColors.dark.text.secondary,
    tick: { fill: chartColors.dark.text.secondary },
  },
  yAxis: {
    stroke: chartColors.dark.text.secondary,
    tick: { fill: chartColors.dark.text.secondary },
  },
  tooltip: {
    contentStyle: {
      backgroundColor: chartColors.dark.cardBackground,
      border: `1px solid ${chartColors.dark.border}`,
      borderRadius: '6px',
      color: chartColors.dark.text.primary,
    },
  },
  legend: {
    wrapperStyle: {
      color: chartColors.dark.text.secondary,
    },
  },
};

// React Flow default configuration
export const reactFlowConfig = {
  defaultEdgeOptions: {
    type: 'smoothstep',
    animated: true,
    style: { stroke: chartColors.dark.border },
  },
  style: {
    background: chartColors.dark.background,
  },
  nodeTypes: {
    // Custom node types can be added here
  },
  edgeTypes: {
    // Custom edge types can be added here
  },
};

// D3 color scales for advanced visualizations
export const d3ColorScales = {
  sequential: chartColors.series,
  diverging: [
    chartColors.danger,
    chartColors.warning,
    chartColors.success,
  ],
};

export default {
  chartColors,
  rechartsConfig,
  reactFlowConfig,
  d3ColorScales,
};
