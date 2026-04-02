# Component Registry

**Project:** Git Analytics Dashboard
**Rule:** Use existing libraries. Never create custom components unless absolutely necessary.
**Date:** 2026-04-02

---

## Core UI Library: shadcn/ui

All base UI components come from [shadcn/ui](https://ui.shadcn.com). Install only what's needed.

| Component | shadcn/ui Name | Usage |
|-----------|---------------|-------|
| Navigation bar | `NavigationMenu` | Sticky top nav with section anchors |
| Section cards | `Card` + `CardHeader` + `CardContent` | Metric cards, info panels |
| Tabs | `Tabs` + `TabsList` + `TabsContent` | Switch between chart views |
| Badges | `Badge` | Ticket status, priority, labels |
| Tooltips | `Tooltip` + `TooltipContent` | Hover info on chart points, nodes |
| Buttons | `Button` | Play/pause, CTA, filters |
| Slider | `Slider` | Animation speed control |
| Dialog | `Dialog` | Expanded ticket/commit details |
| Separator | `Separator` | Section dividers |
| Scroll Area | `ScrollArea` | Scrollable timeline, ticket lists |
| Skeleton | `Skeleton` | Loading states |
| Avatar | `Avatar` | Contributor profile images |
| Progress | `Progress` | Build status, completion % |
| Collapsible | `Collapsible` | Expandable architecture nodes |
| Toggle | `Toggle` | Animation loop on/off |
| DropdownMenu | `DropdownMenu` | Filter dropdowns |

---

## Animation Library: Framer Motion 12

All animations use [Framer Motion](https://motion.dev). Do NOT write custom CSS animations.

| Animation | Framer Motion API | Usage |
|-----------|-------------------|-------|
| Section reveal | `motion.div` + `whileInView` | Fade/slide sections on scroll |
| Counter animation | `useMotionValue` + `useTransform` | Animated stat counters |
| Node transitions | `AnimatePresence` + `layout` | Architecture map node expand/collapse |
| State morphing | `animate` + `variants` | Ticket status badge transitions |
| Flow sequence | `useAnimationControls` + `stagger` | Agent flow step-by-step playback |
| Particle background | `motion.div` + custom physics | Hero section ambient animation |
| Page transitions | `AnimatePresence` + `exit` | Section transitions |
| Hover effects | `whileHover` + `scale` | Interactive card/node hover |
| Spring physics | `spring` transition | Bouncy, organic feel (matches ccunpacked.dev) |

---

## Charts Library: Syncfusion React Charts / Recharts

Primary: [Syncfusion React Charts](https://ej2.syncfusion.com/react/documentation/chart/getting-started) (enterprise-grade)
Fallback: [Recharts](https://recharts.org) (lighter, open-source)

| Chart | Type | Library Component | Data Source |
|-------|------|-------------------|-------------|
| Commit frequency | Heatmap | Syncfusion `HeatMapComponent` | Git log |
| Lines added/removed | Area chart | Syncfusion `AreaSeries` | Git diff stats |
| Ticket status dist | Donut chart | Syncfusion `AccumulationChartComponent` | MuonTickets `mt stats` |
| Contributor ranking | Horizontal bar | Syncfusion `BarSeries` | Git shortlog |
| Time-to-close | Line chart | Syncfusion `LineSeries` | Ticket timestamps |
| Agent workload | Stacked bar | Syncfusion `StackingBarSeries` | Ticket owner data |
| File change hotspots | Treemap | Syncfusion `TreeMapComponent` | Git log --name-only |
| Retry/failure rate | Stacked bar | Syncfusion `StackingBarSeries` | Ticket retry_count |

---

## Graph Visualization: React Flow

[React Flow](https://reactflow.dev) for architecture maps and dependency graphs.

| Graph | React Flow Feature | Usage |
|-------|-------------------|-------|
| Architecture map | Custom nodes + edges | System component visualization |
| Dependency DAG | Dagre layout + directed edges | Ticket depends_on graph |
| State machine | Custom nodes + animated edges | Status transition diagram |

**Custom node types (minimal wrappers around shadcn/ui):**
- `ArchitectureNode` — `Card` + icon + label + expand trigger
- `TicketNode` — `Badge` (status) + title + owner avatar
- `StateNode` — Rounded `Badge` with animated border

---

## Hero Background: tsParticles

[tsParticles](https://particles.js.org) for ambient particle/grid animation in hero section.

---

## Icons: Lucide React

[Lucide React](https://lucide.dev) — same icon set used by shadcn/ui.

| Icon | Usage |
|------|-------|
| `GitCommit` | Commit entries |
| `GitBranch` | Branch indicators |
| `GitPullRequest` | PR metrics |
| `Users` | Contributors |
| `Star` | Stars count |
| `Play`, `Pause`, `SkipForward` | Animation controls |
| `CheckCircle`, `Clock`, `AlertTriangle` | Ticket status |
| `BarChart3`, `PieChart`, `Activity` | Metric section headers |

---

## Responsive Breakpoints

Use Tailwind defaults — no custom breakpoints:

| Breakpoint | Tailwind | Layout |
|-----------|----------|--------|
| Mobile | `< sm` (640px) | Single column, stacked cards |
| Tablet | `md` (768px) | 2-column grid |
| Desktop | `lg` (1024px) | Full layout, side-by-side panels |
| Wide | `xl` (1280px) | Max-width container, extra padding |

---

## Component Update Workflow

When adding or modifying a component:

1. **Check this registry first** — does a library component already cover it?
2. **Install from library** — `npx shadcn@latest add <component>`
3. **If no library match** — document the gap here and get approval before creating custom
4. **Update this file** — add the new component entry to the relevant table
5. **Commit** — `docs(components): add <component> to registry`

### DO NOT:
- Write custom modal/dialog components (use shadcn `Dialog`)
- Write custom chart components (use Syncfusion/Recharts)
- Write custom animation wrappers (use Framer Motion directly)
- Write custom icon components (use Lucide React)
- Write custom graph layouts (use React Flow with Dagre)
