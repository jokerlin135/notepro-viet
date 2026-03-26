# Phase 4: Reminders & Notifications - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-27
**Phase:** 4-reminders-notifications
**Areas discussed:** Scheduling engine, Reminder timing surface, Permission and Android reliability UX

---

## Scheduling engine

| Option | Description | Selected |
|--------|-------------|----------|
| `expo-notifications` with current-year scheduling + foreground re-schedule debounce | Matches the accepted offline trade-off and the existing architecture notes while keeping scheduling local and deterministic. | ✓ |
| Attempt year-spanning one-shot schedules without foreground rebuilds | Simpler app lifecycle wiring, but weaker reliability with the accepted Expo persistence caveat. | |
| Background-task based yearly refresh | More ambitious, but adds complexity and platform risk the roadmap does not require for v1. | |

**User's choice:** `[auto] expo-notifications with current-year scheduling + foreground re-schedule debounce`
**Notes:** Auto mode followed the architecture research and the product docs’ accepted offline workaround.

---

## Reminder timing surface

| Option | Description | Selected |
|--------|-------------|----------|
| Extend the existing reminder route with main/prep timing controls | Keeps reminder editing in one place and builds directly on the Phase 3 route. | ✓ |
| Add a second “notification settings” screen after lunar date save | Splits concerns cleanly, but adds navigation friction and duplicates reminder context. | |
| Put timing controls in the note editor action row | Faster to reach, but would overcrowd the editor and break the dedicated reminder flow established in Phase 3. | |

**User's choice:** `[auto] Extend the existing reminder route with main/prep timing controls`
**Notes:** Auto mode kept the route architecture coherent and avoided fragmenting reminder editing across screens.

---

## Permission and Android reliability UX

| Option | Description | Selected |
|--------|-------------|----------|
| Save reminder first, then surface POST permission, exact alarm modal, denial banner, and one-time battery sheet | Matches the product docs and avoids blocking note/reminder creation when permissions are denied. | ✓ |
| Block reminder save until all permissions are granted | Easier to reason about technically, but contradicts the accepted UX and would be punitive for the target audience. | |
| Defer all prompts to Settings | Cleaner UI in the reminder flow, but hides the reliability contract too late. | |

**User's choice:** `[auto] Save reminder first, then surface POST permission, exact alarm modal, denial banner, and one-time battery sheet`
**Notes:** Auto mode followed the CEO/design specs and kept the reminder flow resilient rather than permission-gated.

---

## the agent's Discretion

- Exact service boundaries between scheduling, permission helpers, and prompt persistence
- Exact selector UI for `daysBeforeAlert` and `prepDaysBefore`
- Exact test split between service, route, and root-layout coverage

## Deferred Ideas

- Home-screen reminder presentation and sorting
- Reminder-save snackbar
- Settings-screen prep reminder defaults UI
- Share-card and backup flows
