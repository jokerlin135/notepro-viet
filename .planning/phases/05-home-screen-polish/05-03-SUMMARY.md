---
phase: 05-home-screen-polish
plan: "03"
subsystem: return-path
tags: [snackbar, feedback-store, reanimated, reminders]
requires:
  - phase: 05-01
    provides: "Home route and note cards already expose the reminder presentation seams needed for one-shot highlight wiring"
  - phase: 05-02
    provides: "Note editor route now owns the off-screen share surface and can host transient snackbar state cleanly"
provides:
  - "Ephemeral UI feedback store for reminder-save snackbar and home highlight"
  - "Reusable snackbar surface plus editor/home route wiring"
  - "One-shot card highlight seam and reminder return-path test coverage"
affects: [home, editor, reminders]
tech-stack:
  added: []
  patterns: ["Ephemeral UI-only state", "Focus-bound consumption of transient signals", "One-shot motion without note persistence"]
key-files:
  created: [src/store/uiFeedbackStore.ts, src/components/ui/Snackbar.tsx]
  modified: [app/index.tsx, app/note/[id].tsx, app/note/[id]/reminder.tsx, src/components/home/HomeScreen.tsx, src/components/note/NoteCard.tsx, src/components/reminder/__tests__/ReminderRoute.test.tsx, src/components/home/__tests__/HomeScreen.test.tsx]
key-decisions:
  - "Keep snackbar/highlight signals in a tiny ephemeral store instead of route params or note-level flags."
  - "Consume home highlight on focus so the animation runs on return to home instead of while the route is hidden in the stack."
patterns-established:
  - "Return-path delight should be driven by transient UI state and cleared after use."
  - "Focus-aware route hooks can coordinate one-shot polish without changing the persisted note model."
requirements-completed: [UI-06, UI-07]
duration: 6min
completed: 2026-03-27
---

# Phase 5: Home Screen Polish Summary

**Reminder save now pays off with one-shot snackbar feedback in the editor and restrained highlight motion on home**

## Performance

- **Duration:** 6 min
- **Started:** 2026-03-27T01:33:44+07:00
- **Completed:** 2026-03-27T01:39:41+07:00
- **Tasks:** 3
- **Files modified:** 7

## Accomplishments

- Added a small `uiFeedbackStore` for transient reminder-save snackbar and home highlight signals.
- Added a reusable `Snackbar` and wired reminder save to publish the locked `"✓ Nhắc nhở đã đặt — [DD/MM Âm] mỗi năm"` copy.
- Wired home focus to consume the pending highlight once and drive a restrained note-card scale-in seam without persisting any new note state.

## Task Commits

Plan implementation landed in the shared Phase 5 feature commit because the editor and home routes overlap with earlier Phase 5 work:

1. **Task 1: Add the ephemeral UI feedback store and snackbar primitive** - `d4e7381` (feat)
2. **Task 2: Wire reminder-save feedback through the editor and home return path** - `d4e7381` (feat)
3. **Task 3: Extend tests for snackbar feedback and one-shot home animation seams** - `d4e7381` (test)

**Plan metadata:** recorded in this summary commit

## Files Created/Modified

- `src/store/uiFeedbackStore.ts` - transient reminder-save snackbar and home highlight signals
- `src/components/ui/Snackbar.tsx` - lightweight snackbar presentation surface
- `app/note/[id]/reminder.tsx` - publishes feedback after successful reminder persistence
- `app/note/[id].tsx` - consumes snackbar feedback on focus and displays it for 2.5s
- `app/index.tsx` - consumes home highlight on focus and clears it after one cycle
- `src/components/note/NoteCard.tsx` - highlight/scale-in animation seam
- `src/components/reminder/__tests__/ReminderRoute.test.tsx` - snackbar feedback regression coverage

## Decisions Made

- Kept all return-path polish ephemeral so reminder save remains a pure note update plus transient UI feedback.
- Used focus-bound consumption on both the editor and home routes to avoid replaying snackbar/highlight states on unrelated visits.

## Deviations from Plan

None. The reminder-save delight loop shipped on the intended store-backed path.

## Issues Encountered

- Because `useFocusEffect` now participates in both the editor and home routes, older route-level tests needed light router-hook mocks to run without a navigation container.

## User Setup Required

Manual device checks are still needed for motion feel and snackbar/banner stacking.

## Next Phase Readiness

Phase 5 now closes the reminder flow cleanly. Phase 6 can focus on backup/settings work without revisiting reminder return-path polish.

---
*Phase: 05-home-screen-polish*
*Completed: 2026-03-27*
