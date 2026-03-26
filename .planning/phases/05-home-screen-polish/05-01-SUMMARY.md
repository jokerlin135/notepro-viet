---
phase: 05-home-screen-polish
plan: "01"
subsystem: home-feed
tags: [home, lunar-header, sorting, jest]
requires:
  - phase: 04-01
    provides: "Reminder notes already carry real lunar reminder data and current-year scheduling semantics"
provides:
  - "Pure reminder-first home feed projection helpers"
  - "Lunar header bar with locked fallback and nearest-giỗ copy"
  - "Countdown chip presentation for reminder cards plus regression coverage"
affects: [phase-05-03, home, note-cards]
tech-stack:
  added: []
  patterns: ["Pure home projections", "Reminder-first ordering", "Countdown-driven home presentation"]
key-files:
  created: [src/services/home/homeFeed.ts, src/components/home/LunarHeaderBar.tsx, src/services/__tests__/homeFeed.test.ts]
  modified: [app/index.tsx, src/components/home/HomeScreen.tsx, src/components/note/NoteCard.tsx, src/components/home/__tests__/HomeScreen.test.tsx, src/components/note/__tests__/NoteActions.test.tsx, __tests__/app-shell-test.tsx]
key-decisions:
  - "Keep reminder ordering and nearest-header copy in a pure service so home rendering stays deterministic and testable."
  - "Expose reminder urgency as a compact countdown chip instead of introducing new sections or heavier home chrome."
patterns-established:
  - "Home route composition should project note data before rendering rather than sorting inline in the screen."
  - "Reminder-specific card treatment should be opt-in via projection metadata, not inferred inside the card from raw note shape alone."
requirements-completed: [HOME-02, HOME-03, HOME-04]
duration: 7min
completed: 2026-03-27
---

# Phase 5: Home Screen Polish Summary

**Reminder-first home ordering, lunar status copy, and countdown presentation are now visible on the home surface**

## Performance

- **Duration:** 7 min
- **Started:** 2026-03-27T01:20:44+07:00
- **Completed:** 2026-03-27T01:27:44+07:00
- **Tasks:** 3
- **Files modified:** 9

## Accomplishments

- Added a pure `homeFeed` projection layer that resolves next upcoming occurrences, `daysUntilNext`, and reminder-first sorting without pushing that logic into the route or screen.
- Added a dedicated lunar header bar with the locked `"Hôm nay: ..."` copy and the `"Không có ngày giỗ sắp tới"` fallback.
- Updated home cards so reminder notes surface a compact countdown chip while plain notes keep the lighter metadata treatment, then locked that contract with service and component tests.

## Task Commits

Plan implementation landed in a single feature commit because the home route, note card, and return-path files overlap with later Phase 5 polish:

1. **Task 1: Add the pure home-feed projection layer for ordering, countdowns, and header copy** - `d4e7381` (feat)
2. **Task 2: Integrate the lunar header bar and reminder countdown presentation into the home screen** - `d4e7381` (feat)
3. **Task 3: Add tests for home ordering, header copy, and no-reminder fallback** - `d4e7381` (test)

**Plan metadata:** recorded in this summary commit

## Files Created/Modified

- `src/services/home/homeFeed.ts` - pure next-occurrence, countdown, ordering, and header projection helpers
- `src/components/home/LunarHeaderBar.tsx` - dedicated home lunar status presentation
- `app/index.tsx` - home route now consumes projected reminder-first data
- `src/components/home/HomeScreen.tsx` - header bar and projected note rendering
- `src/components/note/NoteCard.tsx` - reminder countdown chip support
- `src/services/__tests__/homeFeed.test.ts` - ordering and header-copy regression coverage
- `src/components/home/__tests__/HomeScreen.test.tsx` - header, fallback, and highlight seam coverage

## Decisions Made

- Kept the sort/header logic on a pure service boundary so the home screen stays easy to evolve and test.
- Used a countdown chip instead of section headers or heavier home-shell restructuring to keep the Phase 2 layout intact.

## Deviations from Plan

None. The home feed, header, and reminder presentation shipped as planned.

## Issues Encountered

- Existing home-related tests that rendered the route directly had to be updated because `useFocusEffect` now exists on the home route as part of the Phase 5 return-path polish.

## User Setup Required

Manual device validation is still useful for the final animation feel and the exact visual density of the new header/counter treatment.

## Next Phase Readiness

Phase 5 now has a stable reminder-first home projection seam that later features can reuse without duplicating lunar math.

---
*Phase: 05-home-screen-polish*
*Completed: 2026-03-27*
