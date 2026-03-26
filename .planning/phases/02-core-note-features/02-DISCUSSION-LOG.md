# Phase 2: Core Note Features - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-26
**Phase:** 2-core-note-features
**Areas discussed:** Home shell and creation flow, Grid and card behavior, Editor model and type switching, Color and destructive actions

---

## Home shell and creation flow

| Option | Description | Selected |
|--------|-------------|----------|
| NotePro top bar + fixed FAB | Matches requirements and wireframe, keeps creation flow direct from home. | ✓ |
| Minimal shell only | Strips overflow menu and empty-state CTA; lower scope but conflicts with HOME-05/06/07/08. | |
| New navigation container | Introduces tabs or drawer patterns not present in roadmap scope. | |

**User's choice:** `[auto] NotePro top bar + fixed FAB`
**Notes:** Auto mode kept the existing Phase 1 shell direction and matched the roadmap requirement set.

---

## Grid and card behavior

| Option | Description | Selected |
|--------|-------------|----------|
| 2-column colored cards with compact previews | Matches ColorNote familiarity, wireframe direction, and HOME-01. | ✓ |
| Single-column list | Simpler to build but misses the intended visual model. | |
| Variable masonry cards | More visually dynamic but adds complexity and inconsistency for older Android devices. | |

**User's choice:** `[auto] 2-column colored cards with compact previews`
**Notes:** Auto mode chose the densest familiar layout because the product wedge is "ColorNote-style notes with lunar depth," not a new feed pattern.

---

## Editor model and type switching

| Option | Description | Selected |
|--------|-------------|----------|
| Single editor with non-destructive type conversion | Keeps one route, one note id, and preserves content as much as possible during switching. | ✓ |
| Separate text and checklist editors | Simpler per-screen logic but duplicates flows and raises switching friction. | |
| Type locked at creation | Reduces complexity but conflicts with NOTE-07. | |

**User's choice:** `[auto] Single editor with non-destructive type conversion`
**Notes:** Auto mode chose line-to-checklist conversion and checklist-to-text flattening so type switching remains user-friendly without adding extra screens.

---

## Color and destructive actions

| Option | Description | Selected |
|--------|-------------|----------|
| Editor bottom-sheet color picker + direct long-press delete confirm | Satisfies color and delete requirements with the least interaction sprawl. | ✓ |
| Home quick-actions sheet | Adds an extra layer before delete and complicates Phase 2 gestures. | |
| Separate color screen/settings flow | Too much ceremony for a frequent note action. | |

**User's choice:** `[auto] Editor bottom-sheet color picker + direct long-press delete confirm`
**Notes:** Auto mode kept destructive actions simple and localized color selection to the editor, where note editing context already exists.

---

## the agent's Discretion

- Empty-state illustration style
- Final card preview truncation mechanics
- Toolbar icon choices and bottom-sheet motion details

## Deferred Ideas

- Reminder-aware sorting and âm lịch header bar
- Share-card entry points on home cards
- Bulk actions or undo flows
