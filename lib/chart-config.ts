/**
 * Chart Configuration
 * Default themes and configurations for Recharts and React Flow
 * Optimized for dark mode visualization
 */

export const chartColors = {
  primary: '#f97316',      // orange-500
  secondary: '#fb923c',    // orange-400
  success: '#f59e0b',      // amber-500
  warning: '#fdba74',      // orange-300
  danger: '#ea580c',       // orange-600
  info: '#fb7185',         // rose-400
  
  // Gradient colors for multi-series charts
  series: [
    '#f97316', // orange-500
    '#fb923c', // orange-400
    '#fdba74', // orange-300
    '#f59e0b', // amber-500
    '#ea580c', // orange-600
    '#fb7185', // rose-400
    '#fed7aa', // orange-200
    '#b45309', // amber-700
  ],
  
  // Dark mode specific colors
  dark: {
    background: '#09090b',
    cardBackground: '#18181b',
    border: '#3f2a1d',
    text: {
      primary: '#fafafa',
      secondary: '#d6d3d1',
      muted: '#a8a29e',
    },
    grid: '#3f2a1d',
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

const chartConfig = {
  chartColors,
  rechartsConfig,
  reactFlowConfig,
  d3ColorScales,
};

export default chartConfig;
