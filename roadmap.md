# Git Analytics Dashboard - Roadmap

**Project:** Interactive Git Analytics Dashboard (ccunpacked.dev-style)
**Target:** Single-page scrollable web app with animated architecture visualizations
**Repo under analysis:** [muontickets](https://github.com/muonium-ai/muontickets)
**Date:** 2026-04-02

---

## Phase 0 - Foundation (Week 1)

### P0.1 - Project Scaffold
- Initialize Next.js 15 app with TypeScript
- Configure Tailwind CSS 4 + dark mode (Anthropic-style palette)
- Add Framer Motion (animation engine - same as ccunpacked.dev)
- Add shadcn/ui component library (cards, tabs, badges, tooltips)
- Add Recharts or Syncfusion Charts for data visualizations
- ESLint + Prettier + Husky pre-commit

### P0.2 - Submodule Integration
- [x] Import muontickets as git submodule under `tickets/mt/muontickets`
- [x] Initialize ticket board (`mt init`)
- Configure `pyproject.toml` / `uv` for local ticket CLI

### P0.3 - Data Layer
- GitHub REST/GraphQL API client (Octokit)
- Git log parser (commits, authors, file-change frequency)
- MuonTickets state reader (parse ticket markdown + YAML frontmatter)
- Static data generation at build time (ISR/SSG)

---

## Phase 1 - Hero & Navigation (Week 2)

### P1.1 - Hero Section
- Full-viewport dark hero with animated particle/grid background
- Repo name + description + star/fork/contributor counters
- Animated counters (count-up on scroll-into-view)
- CTA button: "Explore Architecture" with smooth scroll

### P1.2 - Sticky Navigation
- Transparent → frosted-glass navbar on scroll
- Section anchors: Overview | Architecture | Agent Flow | Metrics | Timeline
- Mobile hamburger menu

---

## Phase 2 - Architecture Visualization (Week 3)

### P2.1 - Interactive Architecture Map
- Animated node-graph of muontickets system components:
  - `mt.py` CLI entrypoint
  - Ticket Store (`tickets/`)
  - State Machine (ready → claimed → needs_review → done)
  - Queue Allocator (lease-based allocation)
  - Dependency DAG (depends_on graph)
  - Validator (`mt validate`)
  - Multi-port parity (Python / Rust / Zig / C)
- Click-to-expand nodes with source file references
- Framer Motion spring transitions between states

### P2.2 - Runnable Agent Flow Animation
- **Step-by-step animated sequence** showing:
  1. Agent-1 calls `mt pick --owner agent-1` → picks highest-priority ready ticket
  2. Ticket status animates: `ready` → `claimed` (green pulse)
  3. Agent-1 calls `mt comment T-000123 "progress..."` → comment bubble appears
  4. Agent-2 calls `mt allocate-task --owner agent-2` → lease timer starts
  5. Agent-1 calls `mt set-status T-000123 needs_review` → status badge morphs
  6. Agent-2 fails → `mt fail-task` → retry counter increments, ticket re-queues
  7. Agent-1 calls `mt done T-000123` → confetti/checkmark animation
  8. `mt validate` runs → board integrity check animation
- Play/Pause/Step controls
- Speed slider (0.5x - 3x)
- Looping mode for demos

### P2.3 - State Machine Diagram
- Interactive Mermaid-style state diagram
- Highlight current state during animation playback
- Allowed transitions shown as animated arrows
- Blocked transitions shown as dimmed/dashed

---

## Phase 3 - Metrics Dashboard (Week 4)

### P3.1 - Repository Analytics Cards
- Total commits / contributors / open PRs / branches
- Lines added vs removed (area chart, last 90 days)
- Commit frequency heatmap (GitHub-style contribution grid)
- Top contributors leaderboard with avatars

### P3.2 - Ticket Analytics
- Ticket status distribution (donut chart: ready/claimed/blocked/review/done)
- Average time-to-close (line chart over time)
- Agent workload distribution (bar chart per owner)
- Dependency graph (force-directed graph visualization)
- Retry/failure rates (stacked bar chart)

### P3.3 - Code Health Metrics
- File change frequency (treemap - hotspot analysis)
- Maintenance rule scan results (from `mt maintain scan`)
- Test coverage trend line
- Build status badges

---

## Phase 4 - Timeline & Activity (Week 5)

### P4.1 - Commit Timeline
- Vertical scrollable timeline with animated entries
- Each entry: commit hash, message, author avatar, changed files
- Filter by author, date range, file path
- Expandable diffs on click

### P4.2 - Ticket Lifecycle Timeline
- Horizontal swimlane view per agent
- Ticket cards flow left-to-right through status columns
- Animated transitions when ticket status changes
- Tooltip with full ticket details on hover

---

## Phase 5 - Polish & Deploy (Week 6)

### P5.1 - Responsive Design
- Mobile-first layout breakpoints
- Touch-friendly animation controls
- Reduced motion media query support

### P5.2 - Performance
- Lazy-load sections below the fold
- Virtualize long lists (tickets, commits)
- Optimize animation frame rates
- Bundle size audit

### P5.3 - Deployment
- Vercel deployment with edge functions
- GitHub Actions CI (lint, type-check, build)
- OG image generation for social sharing
- Analytics (Plausible/Umami)

---

## Tech Stack Summary

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | Next.js 15 (App Router) | SSG/ISR, React Server Components |
| Styling | Tailwind CSS 4 + shadcn/ui | Rapid UI, dark mode, accessible |
| Animation | Framer Motion 12 | Same engine as ccunpacked.dev |
| Charts | Syncfusion React Charts / Recharts | Rich chart types, enterprise-grade |
| Graphs | React Flow / D3.js | Architecture map, dependency DAG |
| Data | GitHub GraphQL API (Octokit) | Repo analytics |
| Tickets | MuonTickets (submodule) | Agent-native ticketing |
| Deploy | Vercel | Zero-config Next.js hosting |

---

## Success Criteria

- Single-page scroll with 5+ animated sections
- Runnable agent-flow animation with play/pause/step controls
- Real GitHub repo data (muontickets) displayed in charts
- < 3s LCP on mobile
- Accessible (WCAG 2.1 AA)
- Dark mode by default (Anthropic aesthetic)
