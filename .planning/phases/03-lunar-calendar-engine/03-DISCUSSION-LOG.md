# Phase 3: Lunar Calendar Engine - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-26
**Phase:** 3-lunar-calendar-engine
**Areas discussed:** Conversion engine contract, Reminder date surface, Leap-month and invalid-day behavior

---

## Conversion engine contract

| Option | Description | Selected |
|--------|-------------|----------|
| `@dqcai/vn-lunar` behind a service boundary, fixture-gated fallback if needed | Matches the earlier research direction while keeping the implementation swappable if accuracy fails. | ✓ |
| Direct `lunar-calendar` import in UI code | Faster to start, but conflicts with the Phase 1 research direction and makes replacement costly. | |
| Delay library choice until execution | Pushes a key risk too late for a zero-friction planning flow. | |

**User's choice:** `[auto] @dqcai/vn-lunar behind a service boundary, fixture-gated fallback if needed`
**Notes:** Auto mode followed the Phase 1 research/state signal and locked the fallback path only as a contingency.

---

## Reminder date surface

| Option | Description | Selected |
|--------|-------------|----------|
| Dedicated lunar-date screen reached from the note editor | Keeps the current editor intact while creating the reusable reminder surface Phase 4 can extend. | ✓ |
| Inline picker inside the current editor screen | Reduces routing, but crowds the editor and blurs the phase boundary between editing and reminder setup. | |
| Hidden builder-only screen with no editor entry point | Simplifies Phase 3 in isolation but leaves no real user-facing path for the picker. | |

**User's choice:** `[auto] Dedicated lunar-date screen reached from the note editor`
**Notes:** Auto mode kept the Phase 3 UI real and reusable without absorbing Phase 4 notification settings.

---

## Leap-month and invalid-day behavior

| Option | Description | Selected |
|--------|-------------|----------|
| Conditional leap-month checkbox + clamp invalid days + regular-month fallback | Matches the product docs and prevents silent failure on tricky lunar cases. | ✓ |
| Always-visible leap toggle | Simpler to render, but misleading in years where the selected month has no leap form. | |
| Reject invalid dates with hard errors | Technically strict, but worse UX for the target audience and contrary to the design docs. | |

**User's choice:** `[auto] Conditional leap-month checkbox + clamp invalid days + regular-month fallback`
**Notes:** Auto mode followed the CEO/design specs and kept the picker resilient instead of brittle.

---

## the agent's Discretion

- Exact WheelPicker implementation
- Fixture case selection and organization
- Helper and file naming inside the lunar service layer

## Deferred Ideas

- Reminder scheduling and permission UX
- Home-screen reminder presentation
- Share-card and notification-deep-link behavior
