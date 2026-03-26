# Phase 5: Home Screen Polish - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-27
**Phase:** 5-home-screen-polish
**Areas discussed:** Home feed presentation, Share card delivery, Return-path feedback and motion

---

## Home feed presentation

| Option | Description | Selected |
|--------|-------------|----------|
| Pure home-feed projection service with lunar header plus reminder countdown chips | Keeps sorting/header math deterministic and makes the new order legible in the card UI. | ✓ |
| Keep `updatedAt` sorting in `app/index.tsx` and add only a header bar | Faster to patch, but the roadmap’s reminder-first sort and “aha” moment stay visually weak. | |
| Split home into separate reminder/plain sections with section headers | Clearer grouping, but heavier than the existing ColorNote-style grid and not required by the roadmap. | |

**User's choice:** `[auto] Pure home-feed projection service with lunar header plus reminder countdown chips`
**Notes:** Auto mode followed the roadmap requirements plus the CEO spec’s “3 ngày nữa” aha moment.

---

## Share card delivery

| Option | Description | Selected |
|--------|-------------|----------|
| Dedicated 1080x540 React Native canvas captured with `react-native-view-shot`, shared from the note editor, with text fallback | Matches the locked visual spec and keeps share entry close to the reminder detail it represents. | ✓ |
| Text-only share from the editor | Lower implementation cost, but fails the explicit image-card requirement. | |
| Home-screen share entry on note cards | Faster access, but adds clutter to the grid and weakens the note-detail ownership of the share flow. | |

**User's choice:** `[auto] Dedicated 1080x540 React Native canvas captured with react-native-view-shot, shared from the note editor, with text fallback`
**Notes:** Auto mode used the Phase 1 spike acceptance and the detailed share-card visual spec in `plan-ceo.md`.

---

## Return-path feedback and motion

| Option | Description | Selected |
|--------|-------------|----------|
| Small ephemeral UI feedback path for snackbar plus one-shot home-note animation | Solves cross-route polish without persisting temporary state on notes or overloading navigation params. | ✓ |
| Encode snackbar/highlight state into route params | Lightweight initially, but brittle with nested back navigation and repeated visits. | |
| Persist “recently saved” flags on notes | Easy to read from anywhere, but pollutes user data with temporary presentation state. | |

**User's choice:** `[auto] Small ephemeral UI feedback path for snackbar plus one-shot home-note animation`
**Notes:** Auto mode chose the least-coupled approach because the repo has no existing toast/store pattern and the signals are intentionally one-shot.

---

## the agent's Discretion

- Exact module boundaries for home projections, share generation, and ephemeral feedback state
- Exact share action label/icon treatment on the note editor action row
- Exact implementation of the subtle header transition

## Deferred Ideas

- Settings-screen routing beyond current placeholders
- Widget work
- Hoàng Đạo content
- Backup and restore flows
