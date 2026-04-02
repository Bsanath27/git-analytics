# Agent Workflow Definitions

**Project:** Git Analytics Dashboard
**Ticketing:** MuonTickets (submodule at `tickets/mt/muontickets`)
**Date:** 2026-04-02

---

## Agent Roles

### agent-architect
**Scope:** Project scaffold, routing, data layer, build pipeline
**Skills:** Next.js, TypeScript, API integration, SSG/ISR
**Ticket types:** `spec`, `code`, `refactor`
**Labels:** `architecture`, `data-layer`, `build`

### agent-ui
**Scope:** Components, layout, styling, responsive design
**Skills:** React, Tailwind CSS, shadcn/ui, Syncfusion
**Ticket types:** `code`, `docs`
**Labels:** `ui`, `responsive`, `a11y`

### agent-animation
**Scope:** Framer Motion animations, agent-flow sequence, state machine diagram
**Skills:** Framer Motion, React Flow, D3.js, animation choreography
**Ticket types:** `code`
**Labels:** `animation`, `visualization`

### agent-charts
**Scope:** Data visualization, metrics cards, charts, graphs
**Skills:** Recharts/Syncfusion Charts, D3.js, data transformation
**Ticket types:** `code`
**Labels:** `charts`, `metrics`, `data-viz`

### agent-test
**Scope:** Testing, CI, quality assurance
**Skills:** Vitest, Playwright, a11y testing
**Ticket types:** `tests`, `chore`
**Labels:** `testing`, `ci`

---

## Agent Workflow

### Standard Ticket Lifecycle

```
1. Pull latest:     git pull
2. Pick work:       mt pick --owner <agent-name> --label <specialty>
3. Create branch:   git checkout -b <agent-name>/<ticket-id>
4. Implement:       (code changes)
5. Comment:         mt comment <ticket-id> "progress update"
6. Review:          mt set-status <ticket-id> needs_review
7. Validate:        mt validate
8. Commit & PR:     git commit + gh pr create
9. Done:            mt done <ticket-id>
10. Archive:        mt archive <ticket-id>
```

### Queue Allocation (Parallel Agents)

```
1. Allocate:        mt allocate-task --owner <agent-name> --label <specialty>
2. Work:            (implement within lease window)
3a. Success:        mt set-status <id> needs_review → mt done <id>
3b. Failure:        mt fail-task <id> --error "reason"
4. Next:            mt allocate-task --owner <agent-name>
```

### Dependency Rules

- Agents MUST respect `depends_on` — do not start work until dependencies are `done`
- Use `mt pick` (not manual selection) to ensure dependency-aware task selection
- If blocked, call `mt set-status <id> blocked` and pick another ticket

### Parallel Execution Rules

- Agents work in **separate git worktrees** to avoid index conflicts
- One branch per agent: `agent-ui/T-000005`, `agent-animation/T-000008`
- Independent tickets can be worked in parallel
- Tickets sharing files must be sequential (enforce via `depends_on`)

### Isolation Setup

```bash
# Create worktree per agent
git worktree add ../git-analytics-agent-ui agent-ui/workspace
git worktree add ../git-analytics-agent-animation agent-animation/workspace

# Each agent operates in its own worktree
cd ../git-analytics-agent-ui
mt pick --owner agent-ui --label ui
```

---

## MuonTickets CLI Quick Reference

```bash
# Path (submodule mode)
MT="uv run python3 tickets/mt/muontickets/muontickets/mt.py"

# Board operations
$MT init                          # Initialize board
$MT validate                      # Check board integrity
$MT ls                            # List all tickets
$MT ls --status ready             # Filter by status
$MT ls --owner agent-ui           # Filter by owner
$MT stats                         # Board statistics
$MT graph --mermaid               # Dependency graph

# Ticket operations
$MT new "Title" --priority p0 --type code --label ui
$MT show T-000001                 # View ticket details
$MT pick --owner agent-ui         # Auto-pick best ticket
$MT claim T-000001 --owner agent-ui
$MT comment T-000001 "update"
$MT set-status T-000001 needs_review
$MT done T-000001
$MT archive T-000001

# Queue mode
$MT allocate-task --owner agent-ui --label ui
$MT fail-task T-000001 --error "build failed"
```

---

## Commit Convention

```
<type>(<scope>): <description>

Types: feat, fix, refactor, test, docs, chore, style, perf
Scopes: hero, nav, arch-map, agent-flow, metrics, timeline, charts, data, ci
```

Examples:
```
feat(agent-flow): add step-by-step animation sequence with play controls
fix(charts): correct commit frequency heatmap date alignment
refactor(data): extract GitHub API client into shared module
```
