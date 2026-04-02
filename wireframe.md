# Wireframe - One Page Scrollable Dashboard

**Style:** ccunpacked.dev-inspired (dark mode, Framer Motion animations, visual-first)
**Layout:** Single page, vertical scroll, full-viewport sections
**Theme:** Dark background (#0a0a0a), accent gradients (purple→blue→teal)

---

## Scroll Sequence (Top → Bottom)

```
┌─────────────────────────────────────────────────────────────┐
│ [SECTION 0] STICKY NAV BAR (frosted glass, z-50)           │
│  Logo ·  Overview · Architecture · Agent Flow · Metrics     │
│                                          [GitHub] [Theme]   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│ [SECTION 1] HERO — Full viewport (100vh)                    │
│                                                             │
│  ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐     │
│  │  tsParticles grid/connection animation (bg)       │     │
│  │                                                    │     │
│  │       ╔═══════════════════════════════╗            │     │
│  │       ║   muontickets                 ║            │     │
│  │       ║   Git-Native Agent Ticketing  ║            │     │
│  │       ╚═══════════════════════════════╝            │     │
│  │                                                    │     │
│  │   ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐         │     │
│  │   │ 1.2K │  │  47  │  │  4   │  │ 150  │         │     │
│  │   │Commits│  │Contri│  │Ports │  │Rules │         │     │
│  │   └──────┘  └──────┘  └──────┘  └──────┘         │     │
│  │        (animated count-up on view)                 │     │
│  │                                                    │     │
│  │         [ Explore Architecture ↓ ]                 │     │
│  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘     │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│ [SECTION 2] ARCHITECTURE MAP — Interactive node graph       │
│                                                             │
│  ┌──────────────────────────────────────────────────┐       │
│  │                                                   │       │
│  │   ┌─────────┐        ┌──────────────┐            │       │
│  │   │ mt.py   │───────▶│ Ticket Store │            │       │
│  │   │  CLI    │        │  tickets/    │            │       │
│  │   └─────────┘        └──────┬───────┘            │       │
│  │        │                     │                    │       │
│  │        ▼                     ▼                    │       │
│  │   ┌─────────┐        ┌──────────────┐            │       │
│  │   │ Queue   │        │ State Machine│            │       │
│  │   │Allocator│        │ ready→claimed│            │       │
│  │   └─────────┘        │ →review→done │            │       │
│  │        │              └──────────────┘            │       │
│  │        ▼                     │                    │       │
│  │   ┌─────────┐        ┌──────┴───────┐            │       │
│  │   │Validator│        │ Dependency   │            │       │
│  │   │mt valid │        │ DAG (graph)  │            │       │
│  │   └─────────┘        └──────────────┘            │       │
│  │                                                   │       │
│  │   Click any node to expand details + source refs  │       │
│  │   [React Flow + Dagre layout + Framer Motion]     │       │
│  └──────────────────────────────────────────────────┘       │
│                                                             │
│  Multi-Port Parity:                                         │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐               │
│  │Python ✓│ │Rust  ✓ │ │Zig   ✓ │ │C     ✓ │               │
│  │  ref   │ │ native │ │ native │ │ native │               │
│  └────────┘ └────────┘ └────────┘ └────────┘               │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│ [SECTION 3] AGENT FLOW ANIMATION — Runnable sequence        │
│                                                             │
│  ┌──────────────────────────────────────────────────┐       │
│  │ Controls: [▶ Play] [⏸ Pause] [⏭ Step] [🔁 Loop] │       │
│  │ Speed:    ─────●───────────── (1x)                │       │
│  └──────────────────────────────────────────────────┘       │
│                                                             │
│  ┌──────────────────────────────────────────────────┐       │
│  │                                                   │       │
│  │  STEP 1: Agent-1 picks work                       │       │
│  │  ┌──────────┐    mt pick     ┌──────────────┐    │       │
│  │  │ Agent-1  │ ─────────────▶ │ T-000001     │    │       │
│  │  │ (robot)  │    --owner     │ ● ready      │    │       │
│  │  └──────────┘    agent-1     │   → claimed  │    │       │
│  │                               └──────────────┘    │       │
│  │                                                   │       │
│  │  STEP 2: Agent-2 gets allocated                   │       │
│  │  ┌──────────┐  allocate-task ┌──────────────┐    │       │
│  │  │ Agent-2  │ ─────────────▶ │ T-000002     │    │       │
│  │  │ (robot)  │    lease: 5m   │ ● ready      │    │       │
│  │  └──────────┘    ⏱ counting  │   → claimed  │    │       │
│  │                               └──────────────┘    │       │
│  │                                                   │       │
│  │  STEP 3: Agent-1 comments progress                │       │
│  │  ┌──────────┐    comment     ┌──────────────┐    │       │
│  │  │ Agent-1  │ ─────────────▶ │ T-000001     │    │       │
│  │  │          │  "impl done"   │ 💬 +1 comment│    │       │
│  │  └──────────┘                └──────────────┘    │       │
│  │                                                   │       │
│  │  STEP 4: Agent-2 fails → retry                    │       │
│  │  ┌──────────┐   fail-task   ┌──────────────┐    │       │
│  │  │ Agent-2  │ ─────────────▶ │ T-000002     │    │       │
│  │  │   ✗ err  │  --error "…"  │ retry: 1/3   │    │       │
│  │  └──────────┘   re-queued   │   → ready     │    │       │
│  │                               └──────────────┘    │       │
│  │                                                   │       │
│  │  STEP 5: Agent-1 → needs_review                   │       │
│  │  ┌──────────┐  set-status   ┌──────────────┐    │       │
│  │  │ Agent-1  │ ─────────────▶ │ T-000001     │    │       │
│  │  │          │  needs_review  │ ● review     │    │       │
│  │  └──────────┘                └──────────────┘    │       │
│  │                                                   │       │
│  │  STEP 6: Agent-1 completes → done                 │       │
│  │  ┌──────────┐     done      ┌──────────────┐    │       │
│  │  │ Agent-1  │ ─────────────▶ │ T-000001     │    │       │
│  │  │   ✓      │               │ ✓ done       │    │       │
│  │  └──────────┘  ✨ confetti   └──────────────┘    │       │
│  │                                                   │       │
│  │  STEP 7: Board validation                         │       │
│  │  ┌──────────────────────────────────────────┐    │       │
│  │  │  mt validate                              │    │       │
│  │  │  ✓ No orphan deps  ✓ No WIP overflow     │    │       │
│  │  │  ✓ Valid statuses  ✓ Schema OK            │    │       │
│  │  └──────────────────────────────────────────┘    │       │
│  │                                                   │       │
│  └──────────────────────────────────────────────────┘       │
│                                                             │
│  ┌─ Step indicator: ● ● ● ● ● ● ● ─────────────────┐      │
│  │  [1] [2] [3] [4] [5] [6] [7]   current: step 3   │      │
│  └──────────────────────────────────────────────────-┘      │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│ [SECTION 4] STATE MACHINE — Interactive diagram             │
│                                                             │
│  ┌──────────────────────────────────────────────────┐       │
│  │                                                   │       │
│  │        ┌─────────┐                                │       │
│  │   ┌───▶│  ready  │◀──────────────────┐            │       │
│  │   │    └────┬────┘                   │            │       │
│  │   │         │ claim                  │ unclaim    │       │
│  │   │         ▼                        │            │       │
│  │   │    ┌─────────┐                   │            │       │
│  │   │    │ claimed  │──────────────────┘            │       │
│  │   │    └────┬────┘                                │       │
│  │   │         │ set-status                          │       │
│  │   │         ▼                                     │       │
│  │   │    ┌───────────────┐                          │       │
│  │   │    │ needs_review  │                          │       │
│  │   │    └────┬──────────┘                          │       │
│  │   │         │ done                                │       │
│  │   │         ▼                                     │       │
│  │   │    ┌─────────┐                                │       │
│  │   │    │  done    │                               │       │
│  │   │    └─────────┘                                │       │
│  │   │                                               │       │
│  │   │    ┌─────────┐                                │       │
│  │   └────│ blocked  │◀── (any non-done state)       │       │
│  │        └─────────┘                                │       │
│  │                                                   │       │
│  │   ● Active state pulses during animation playback │       │
│  │   ─ Valid transitions = solid animated arrows     │       │
│  │   ╌ Invalid transitions = dashed dimmed           │       │
│  └──────────────────────────────────────────────────┘       │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│ [SECTION 5] METRICS DASHBOARD — Charts grid                 │
│                                                             │
│  ┌────────────────┐  ┌────────────────┐                     │
│  │ Commit Heatmap  │  │ Lines +/-      │                     │
│  │ ░░▓▓█░░▓░░░░█  │  │ ╱╲  ╱╲  area  │                     │
│  │ ░▓░░▓█░░▓░░░░  │  │╱  ╲╱  ╲ chart │                     │
│  │ (GitHub-style)  │  │ green/red      │                     │
│  └────────────────┘  └────────────────┘                     │
│                                                             │
│  ┌────────────────┐  ┌────────────────┐                     │
│  │ Ticket Status   │  │ Agent Workload │                     │
│  │   ╭───╮         │  │ agent-1 ████░  │                     │
│  │  ╱ready╲        │  │ agent-2 ██░░░  │                     │
│  │ │claimed │       │  │ agent-3 ███░░  │                     │
│  │  ╲done  ╱        │  │ (stacked bar)  │                     │
│  │   ╰───╯ donut   │  └────────────────┘                     │
│  └────────────────┘                                         │
│                                                             │
│  ┌────────────────┐  ┌────────────────┐                     │
│  │ File Hotspots   │  │ Time to Close  │                     │
│  │ ┌──┬─────┬──┐  │  │      ╱──       │                     │
│  │ │  │ mt  │  │  │  │    ╱──          │                     │
│  │ │  │.py  │  │  │  │ ╱──   line     │                     │
│  │ │  └─────┘  │  │  │ (trend down)   │                     │
│  │ │  treemap  │  │  └────────────────┘                     │
│  │ └──────────┘  │                                          │
│  └────────────────┘                                         │
│                                                             │
│  ┌──────────────────────────────────────────────────┐       │
│  │ Top Contributors                                  │       │
│  │ 🔵 contributor-1  ████████████████  342 commits   │       │
│  │ 🟣 contributor-2  ████████████      248 commits   │       │
│  │ 🔵 contributor-3  ████████          186 commits   │       │
│  │ 🟣 contributor-4  ██████            112 commits   │       │
│  └──────────────────────────────────────────────────┘       │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│ [SECTION 6] TIMELINE — Commit & Ticket history              │
│                                                             │
│  ┌──── Filter: [All Authors ▼] [Date Range] [Files] ────┐  │
│  │                                                        │  │
│  │  ●─── 2026-03-17 ──────────────────────────────────   │  │
│  │  │    feat: Full 4-port parity (Py/Rust/Zig/C)        │  │
│  │  │    +2,847 / -312  ·  @contributor-1                │  │
│  │  │                                                     │  │
│  │  ●─── 2026-03-04 ──────────────────────────────────   │  │
│  │  │    feat: Queue allocation + fail-task               │  │
│  │  │    +1,203 / -89   ·  @contributor-2                │  │
│  │  │                                                     │  │
│  │  ●─── 2026-03-03 ──────────────────────────────────   │  │
│  │  │    feat: Zig + Rust port scaffold                   │  │
│  │  │    +4,512 / -0    ·  @contributor-1                │  │
│  │  │                                                     │  │
│  │  ●─── 2026-02-23 ──────────────────────────────────   │  │
│  │  │    fix: Archive deps guard                         │  │
│  │  │    +87 / -12      ·  @contributor-3                │  │
│  │  │                                                     │  │
│  │  ... (virtualized scroll, loads more on demand)        │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│ [SECTION 7] FOOTER                                          │
│                                                             │
│  Built with Next.js · Framer Motion · MuonTickets           │
│  View on GitHub · Star ⭐                                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Color Tokens (Dark Theme)

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#0a0a0a` | Page background |
| `--bg-card` | `#141414` | Card/panel background |
| `--bg-card-hover` | `#1a1a1a` | Card hover state |
| `--border` | `#262626` | Card borders, dividers |
| `--text-primary` | `#fafafa` | Headings, primary text |
| `--text-secondary` | `#a1a1aa` | Body text, labels |
| `--accent-purple` | `#a855f7` | Primary accent, links |
| `--accent-blue` | `#3b82f6` | Secondary accent |
| `--accent-teal` | `#14b8a6` | Tertiary accent |
| `--status-ready` | `#3b82f6` | Blue badge |
| `--status-claimed` | `#f59e0b` | Amber badge |
| `--status-review` | `#a855f7` | Purple badge |
| `--status-done` | `#22c55e` | Green badge |
| `--status-blocked` | `#ef4444` | Red badge |
| `--gradient-hero` | `purple→blue→teal` | Hero background gradient |

## Animation Timing

| Animation | Duration | Easing |
|-----------|----------|--------|
| Section reveal | 600ms | `easeOut` |
| Counter count-up | 2000ms | `easeInOut` |
| Status badge morph | 400ms | `spring(1, 80, 10)` |
| Node expand | 300ms | `spring(0.6, 90, 12)` |
| Agent flow step | 1200ms | `easeInOut` |
| Hover scale | 200ms | `spring(0.5, 100, 10)` |
| Particle drift | continuous | `linear` |
