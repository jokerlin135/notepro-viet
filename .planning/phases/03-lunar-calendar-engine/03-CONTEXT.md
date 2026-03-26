# Phase 3: Lunar Calendar Engine - Context

**Gathered:** 2026-03-26
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the Vietnamese lunar conversion engine and the reminder-date selection UI contract: conversion helpers, fixture-backed accuracy validation, a WheelPicker-based lunar date picker, live Gregorian preview, and leap-month/day-clamp handling. Notification scheduling, permission flows, prep reminders, and home-screen reminder presentation remain outside this phase.

</domain>

<decisions>
## Implementation Decisions

### Conversion engine contract
- **D-01:** Phase 3 uses `@dqcai/vn-lunar` as the primary conversion adapter, wrapped behind a thin service boundary. If fixture validation proves it inaccurate or incompatible, the fallback is Hồ Ngọc Đức's algorithm behind the same interface within this phase.
- **D-02:** Accuracy is gated by a repo-local fixture suite of 20+ known Vietnamese lunar dates, including leap-month cases, year boundaries, and 29-day months. Phase 3 does not pass without that fixture suite going green.

### Reminder date surface
- **D-03:** Phase 3 introduces a dedicated lunar-date reminder screen reached from the existing note editor reminder entry point. This phase edits only the lunar date tuple (`lunarMonth`, `lunarDay`, `isLeapMonth`) plus the live Gregorian preview; notification timing and permission flows stay in Phase 4.
- **D-04:** The picker stays a 2-column WheelPicker with 5 visible rows: day on the left (`1–30`) and month on the right (`Tháng Giêng` through `Tháng Chạp`). No dương lịch tab is shown in v1.
- **D-05:** The preview string is exactly `Năm nay: DD/MM/YYYY` and updates immediately on every picker or leap-month change.

### Leap-month and invalid-day behavior
- **D-06:** The leap-month checkbox appears only when the current year has a leap version of the selected month. If checked and a future evaluated year lacks that leap month, conversion falls back to the regular month for that year.
- **D-07:** If the selected lunar day exceeds the valid day count for the evaluated month/year, both the picker state and conversion helpers clamp to the last valid day instead of throwing or skipping.

### the agent's Discretion
- Exact WheelPicker implementation path, as long as it works in the current Expo/Android environment and preserves the locked UX contract.
- Helper/module naming inside the lunar service boundary.
- Exact fixture case selection, as long as it covers leap months, year boundaries, and 29-day months.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and requirements
- `.planning/ROADMAP.md` — Phase 3 goal, requirement mapping, and gate into notifications.
- `.planning/REQUIREMENTS.md` — `LUNAR-01` through `LUNAR-07`.
- `.planning/PROJECT.md` — core value, Android-first constraint, and accuracy bar.

### Prior phase context
- `.planning/phases/01-project-setup-foundation/01-CONTEXT.md` — spike expectations and full note schema posture.
- `.planning/phases/01-project-setup-foundation/01-SPIKE-NOTES.md` — prior verdicts for `@dqcai/vn-lunar` and WheelPicker feasibility.
- `.planning/phases/02-core-note-features/02-CONTEXT.md` — existing editor flow and the decision to keep reminder-specific affordances out of Phase 2.
- `.planning/phases/02-core-note-features/02-01-SUMMARY.md` — home shell now in place.
- `.planning/phases/02-core-note-features/02-02-SUMMARY.md` — current editor route, note transforms, and route cleanup behavior.
- `.planning/phases/02-core-note-features/02-03-SUMMARY.md` — current color/delete action layer.

### Product and UX specification
- `plans/design.md` — lunar edge cases, conversion expectations, and broader v1 wedge.
- `plans/plan-ceo.md` — canonical picker interaction details, leap-month UI, and preview behavior.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/types/note.ts` already includes the `LunarReminder` shape needed for persistence.
- `src/store/noteStore.ts` and `updateDraft()` already provide the write path for reminder-field updates.
- `src/components/editor/NoteEditorScreen.tsx` and `app/note/[id].tsx` already define the note-editing entry point that should link into the reminder-date flow.
- `src/components/ui/AppScreen.tsx`, `src/components/ui/AppText.tsx`, and token modules can style the new reminder picker screen without a new design system layer.

### Established Patterns
- Thin route shells in `app/` compose store data/navigation while reusable screen logic lives in `src/components/*`.
- Domain-specific transformations belong in `src/services/*`, not inside UI components.
- Tests run through `jest-expo` with focused quick suites plus a full `npm run test:ci` pass before phase closeout.

### Integration Points
- Phase 3 should add lunar logic behind a service boundary rather than importing the calendar package directly in screens.
- The existing note editor action row is the natural place to open the reminder-date flow in later execution.
- Reminder persistence should reuse the existing note schema and autosave path instead of introducing a separate reminder store.

</code_context>

<specifics>
## Specific Ideas

- Treat the reminder-date screen as the reusable contract that Phase 4 will later enrich with timing and notification controls.
- Keep the lunar picker visually dense and tactile, closer to a native Android drum picker than a generic dropdown form.
- Make fixture coverage prominent in the phase so conversion trust is visible in both tests and summaries.

</specifics>

<deferred>
## Deferred Ideas

- Notification scheduling, permission flows, and prep reminders
- Home-screen reminder sorting, âm lịch header bar, and reminder badges
- Share-card date generation and notification tap routing
- Battery-optimization prompts and Android exact-alarm UX

</deferred>

---

*Phase: 03-lunar-calendar-engine*
*Context gathered: 2026-03-26*
