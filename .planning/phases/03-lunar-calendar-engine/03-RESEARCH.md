# Phase 3: Lunar Calendar Engine - Research

**Researched:** 2026-03-26
**Domain:** Vietnamese lunar conversion, date-picker UX, fixture-backed accuracy validation, and reminder-date integration on top of the existing editor/store foundation
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Use `@dqcai/vn-lunar` as the primary adapter behind a service boundary, with Hồ Ngọc Đức fallback only if validation fails.
- Treat fixture-backed accuracy as the phase gate before notifications can proceed.
- Build a dedicated lunar-date reminder screen from the note editor instead of crowding the current editor surface.
- Use a 2-column WheelPicker with 5 visible rows and no dương lịch tab in v1.
- Show `Năm nay: DD/MM/YYYY` as the live preview on every picker change.
- Show the leap-month checkbox only when the current year has a leap version of the selected month.
- Clamp invalid lunar days to the last valid day instead of erroring.

### the agent's Discretion
- Exact WheelPicker implementation path
- Internal lunar service module names
- Exact fixture list as long as it covers leap months, year boundaries, and 29-day months

### Deferred Ideas (OUT OF SCOPE)
- Notification scheduling, permission flows, and prep reminders
- Home-screen reminder sorting and âm lịch header bar
- Share-card date generation and deep-link notification tap handling

</user_constraints>

<research_summary>
## Summary

Phase 3 can stay on the current stack without introducing a second store or a new routing paradigm. The main technical requirement is to isolate lunar conversion behind a service boundary so the phase can start with `@dqcai/vn-lunar` but swap in a fallback algorithm if the 20+ fixture gate exposes issues. On the UI side, the most stable path is to build a dedicated reminder-date screen that the existing note editor opens, rather than trying to embed a wheel picker directly into the current editor body.

The highest-leverage split is:

1. lunar conversion service + fixture validation
2. picker state/UI contract + preview behavior
3. note-editor route integration and reminder persistence

The main nuance is that Phase 3 must stay strict about its boundary: it should persist the lunar date tuple and preview contract, but not absorb notification timing, permissions, or battery-optimization UX from Phase 4.

**Primary recommendation:** Plan Phase 3 as 3 executable plans across 2 waves: conversion service and picker contract first, then reminder-route integration after both are in place.
</research_summary>

<standard_stack>
## Standard Stack

### Core
| Library / API | Purpose | Why it fits this phase |
|---------------|---------|------------------------|
| `@dqcai/vn-lunar` (primary) | Vietnamese lunar conversion adapter | Already favored by Phase 1 research/state; Phase 3 should validate it behind a service boundary instead of baking the package into UI code. |
| Expo Router | Reminder-date route structure | Existing route model already supports note/editor flows and can add a reminder sub-route without new navigation architecture. |
| Zustand store (`src/store/noteStore.ts`) | Reminder tuple persistence | The store already owns note draft writes, so reminder date edits should flow through `updateDraft()` rather than a new form store. |
| React Native core inputs/views | Picker shell, checkbox, preview layout | Adequate for a custom or wrapped wheel-picker experience and avoids premature UI dependency churn. |

### Supporting
| Utility | Purpose | Recommendation |
|---------|---------|----------------|
| `src/services/lunar/lunarCalendar.ts` | Conversion API boundary | Add now so all date math and leap rules live behind one interface. |
| `src/services/lunar/lunarPicker.ts` | Month labels, day constraints, preview formatting | Keep picker state logic pure so UI tests stay deterministic. |

### Alternatives Considered
| Instead of | Could use | Tradeoff |
|------------|-----------|----------|
| Service boundary around `@dqcai/vn-lunar` | Direct package imports in screen components | Slightly faster at first, but makes fallback work and fixture-driven fixes expensive. |
| Dedicated reminder-date screen | Inline wheel picker inside the current note editor | Fewer routes, but clutters the editor and mixes Phase 3 and Phase 4 concerns. |
| Minimal Expo-compatible wheel UI | Deep native picker dependency | Potentially more “native,” but riskier before compatibility is proven with the current Expo setup. |

</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Lunar math stays behind a replaceable adapter
UI code should never call calendar packages directly. All lunar↔Gregorian conversion, leap checks, and day clamps should live in `src/services/lunar/*`.

### Pattern 2: Picker state helpers stay pure
Month labels, day-range constraints, leap-month visibility, and preview-string generation should be testable without rendering the screen.

### Pattern 3: Route shells stay thin
Keep `app/note/[id]/reminder.tsx` focused on params/navigation wiring while reusable picker UI lives in `src/components/reminder/*`.

### Pattern 4: Reminder persistence reuses the existing note draft path
Phase 3 should write into the existing `LunarReminder` fields through `updateDraft()` and avoid adding a parallel reminder-specific store.

### Anti-Patterns to Avoid
- Importing the lunar package directly inside picker or editor components
- Letting Phase 3 absorb notification timing fields or permission prompts
- Leaving leap-month or clamp behavior implicit instead of codifying it in helpers/tests
- Rebuilding a second note editor just for reminder-date setup

</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

| Problem | Don't build | Use instead | Why |
|---------|-------------|-------------|-----|
| Reminder data persistence | New reminder store or local-only form cache | Existing `useNoteStore` draft writes | The note schema already contains the reminder shape. |
| Screen shell | New design framework | Existing `AppScreen`, `AppText`, and token modules | The current UI foundation already matches the app’s Android-first constraints. |
| Accuracy validation | Ad hoc console checks | Repo-local fixture suite + Jest | Phase 3 is a trust-critical engine phase and needs deterministic regression coverage. |
| Leap/day edge handling | UI-only patches | Shared service/helper rules | Notifications and sorting phases will rely on the same semantics later. |

</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Fixture coverage is too shallow
If the phase only tests happy-path lunar dates, leap-month bugs will survive until notification work, where they become much harder to diagnose.

### Pitfall 2: The picker can select states the engine cannot represent
Day clamping and leap-month visibility must use the same helper layer as conversion, or the UI and engine will drift.

### Pitfall 3: Reminder UI scope bleeds into notifications
If Phase 3 starts exposing “nhắc trước,” permission prompts, or save banners, it will absorb Phase 4 work and blur the roadmap boundary.

### Pitfall 4: The editor integration bypasses existing autosave patterns
Reminder date edits should go through `updateDraft()` and the current route lifecycle, not through a new save button or local staging model.

</common_pitfalls>

## Validation Architecture

Phase 3 should lean on pure lunar-service tests and targeted picker/route component tests. Accuracy failures should surface in unit tests before UI tests run.

### Recommended validation stack
- **Framework:** `jest-expo`
- **Component test library:** `@testing-library/react-native`
- **Focus for this phase:** conversion fixtures, leap/day clamp helpers, picker preview behavior, and reminder-route persistence

### Validation goals for Phase 3
- Verify 20+ known lunar date fixtures, including leap-month handling
- Verify the picker constrains day choices dynamically by selected month/year
- Verify the leap-month checkbox only appears when current-year context allows it
- Verify the preview string updates live and the selected lunar tuple persists back to the note

### Sampling strategy
- After each task commit, run only the tests touched by that task
- After each wave, run the full Phase 3 quick suite
- Keep the quick loop under 20 seconds

### Manual-only checks that still matter
- Real Android wheel feel and readable month labels at 360dp width
- Large-font rendering of picker rows and preview text
- Current-year leap-month checkbox visibility on device

</research_summary>

<open_questions>
## Open Questions

1. **WheelPicker implementation path**
   - What we know: Phase 1 left WheelPicker package choice open.
   - Recommendation: Let execution choose the smallest Expo-compatible path that satisfies the locked UX contract; if package compatibility is weak, hand-roll scroll-snap columns with current primitives.

2. **Fixture source organization**
   - What we know: The phase needs 20+ known dates and must preserve them for later reminder phases.
   - Recommendation: Store fixtures alongside the lunar service as a small typed dataset the tests can reuse directly.

3. **Reminder-route entry label**
   - What we know: The note editor already has an action row and Phase 3 needs a clear path into the reminder-date screen.
   - Recommendation: Use a direct “Ngày giỗ”/reminder entry in the existing editor actions rather than inventing a broader settings surface.

</open_questions>

<sources>
## Sources

### Project-local
- `.planning/ROADMAP.md`
- `.planning/REQUIREMENTS.md`
- `.planning/PROJECT.md`
- `.planning/STATE.md`
- `.planning/phases/03-lunar-calendar-engine/03-CONTEXT.md`
- `.planning/phases/01-project-setup-foundation/01-SPIKE-NOTES.md`
- `.planning/phases/02-core-note-features/02-01-SUMMARY.md`
- `.planning/phases/02-core-note-features/02-02-SUMMARY.md`
- `.planning/phases/02-core-note-features/02-03-SUMMARY.md`
- `plans/design.md`
- `plans/plan-ceo.md`

### Codebase
- `src/types/note.ts`
- `src/store/noteStore.ts`
- `src/components/editor/NoteEditorScreen.tsx`
- `app/note/[id].tsx`
- `src/components/ui/AppScreen.tsx`
- `src/components/ui/AppText.tsx`

</sources>
