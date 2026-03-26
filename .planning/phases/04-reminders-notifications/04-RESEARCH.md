# Phase 4: Reminders & Notifications - Research

**Researched:** 2026-03-27
**Domain:** Local lunar reminder scheduling, reminder timing UX, Android notification permissions, exact-alarm/battery reliability flows, and notification deep links on top of the existing reminder route
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Use `expo-notifications` as the only local notification backend in v1.
- Rebuild current-year reminder schedules on app foreground, debounced to at most once per hour with persisted metadata.
- Use deterministic notification IDs: `reminder_${note.id}` and `prep_${note.id}`.
- Extend the existing reminder route instead of creating a second reminder screen.
- Main reminder options stay `1 | 3 | 7`, default `3`, with `alertHour = 7` fixed and hidden.
- Prep reminder uses `prepDaysBefore: number | null`, default `3`, options `1/2/3/5/7/Tắt`, and is suppressed when `prepDaysBefore >= daysBeforeAlert`.
- Request `POST_NOTIFICATIONS` on first reminder save; if denied, reminders still persist and the note editor shows an inline orange `Bật ngay` banner.
- Phase 4 includes exact-alarm and one-time battery optimization prompts on Android.
- Reminder-save snackbar stays deferred to Phase 5 (`UI-07`).

### the agent's Discretion
- Exact service/module boundaries between scheduling, permissions, and prompt persistence
- Exact control shape for reminder timing selection
- Exact internal handling of Android exact-alarm and battery prompt surfaces

### Deferred Ideas (OUT OF SCOPE)
- Reminder-save snackbar
- Home reminder sorting/header/badges
- Settings UI for changing prep defaults
- Share-card generation and widget work

</user_constraints>

<research_summary>
## Summary

Phase 4 fits cleanly on the current stack if the notification work stays behind a service boundary and the reminder route remains the single editing surface. The core engineering challenge is not the UI itself, but making notification behavior deterministic: compute the current-year lunar occurrence, derive the main/prep trigger times, cancel stale IDs, and re-schedule from app foreground without duplicating calendar math or over-requesting Android prompts.

The most stable split is:

1. notification engine, deterministic IDs, and persisted reliability metadata
2. reminder route timing controls and timing-aware summary state
3. permission UX, app-lifecycle re-schedule hook, and deep-link handling

This split lines up with the roadmap and avoids mixing storeless UI work with app-level notification side effects too early.

**Primary recommendation:** Plan Phase 4 as 3 executable plans across 2 waves: schedule engine and reminder timing route in Wave 1, then permission/lifecycle/deep-link integration in Wave 2.
</research_summary>

<standard_stack>
## Standard Stack

### Core
| Library / API | Purpose | Why it fits this phase |
|---------------|---------|------------------------|
| `expo-notifications` | Local reminder scheduling, notification taps, permission checks | Matches the locked Phase 4 backend decision and integrates with Expo-managed app config. |
| Expo Router | Notification deep links back into notes | `app/_layout.tsx` already centralizes route setup and is the right place for response listeners. |
| Existing lunar service (`src/services/lunar/*`) | Current-year occurrence computation | Avoids duplicating lunar conversion rules inside notification code. |
| Existing note draft store | Reminder timing persistence | The reminder route already writes through `updateDraft()`, so timing fields should stay in the existing note flow. |

### Supporting
| Utility | Purpose | Recommendation |
|---------|---------|----------------|
| `src/services/notifications/notificationScheduler.ts` | Pure schedule derivation | Keep all date math, suppression rules, and deterministic identifiers pure and testable. |
| `src/services/notifications/notificationService.ts` | Expo API boundary | Isolate native/API calls from business rules and keep tests fast. |
| `src/services/notifications/notificationPermissions.ts` | Android permission/settings helpers | Centralize POST permission, exact alarm, and system-settings jumps. |
| `src/services/settingsStorage.ts` | Reliability prompt persistence | Store `lastRescheduleTime` and one-time prompt flags outside note documents. |

### Alternatives Considered
| Instead of | Could use | Tradeoff |
|------------|-----------|----------|
| `expo-notifications` service boundary | Inline scheduling calls from screens | Slightly faster to wire, but makes tests brittle and duplicates app-level logic. |
| Single reminder route with timing controls | Separate timing screen or modal stack | More navigation churn and breaks the Phase 3 route shape without clear benefit. |
| Persisted re-schedule debounce metadata | Re-schedule on every foreground unconditionally | Simpler code, but creates avoidable churn and weakens battery/perf behavior. |

</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Schedule descriptors stay pure until the last moment
Compute next-occurrence reminders, suppression, notification IDs, and payloads before calling Expo APIs. That keeps `NOTIF-02/04/06/12` easy to validate in unit tests.

### Pattern 2: App-level side effects stay in app-level code
Foreground re-schedule hooks and notification response listeners belong in `app/_layout.tsx`, not inside editor or reminder components.

### Pattern 3: Route editing remains single-surface
The existing reminder route should own lunar date and timing choices together so note reminder state is edited in one place.

### Pattern 4: Reliability prompts persist outside notes
Prompt bookkeeping such as `batteryPromptShown` and `lastRescheduleTime` is app/runtime state, not note content, so it should live in local settings storage.

### Anti-Patterns to Avoid
- Recomputing lunar dates separately inside notification code instead of reusing the lunar service
- Storing permission/prompt bookkeeping on the note itself
- Scheduling notifications directly from screen components without a service boundary
- Turning the note editor into the place where all permission/exact-alarm logic lives

</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

| Problem | Don't build | Use instead | Why |
|---------|-------------|-------------|-----|
| Notification backend | Custom native scheduler | `expo-notifications` behind a service boundary | Phase 4 already locked this backend and needs Expo-safe configuration. |
| Reminder timing persistence | New reminder-only store | Existing note draft/store path | The timing fields already belong to the note reminder model. |
| Re-schedule bookkeeping | Ad hoc globals in components | Small persisted settings metadata | Foreground rebuild rules must survive app restarts. |
| Deep-link routing | Manual URL parsing sprinkled across screens | Central notification response handler in `app/_layout.tsx` | Keeps notification-open behavior consistent and testable. |

</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Prep reminder logic drifts from suppression rules
If the prep reminder is displayed but still scheduled when `prepDaysBefore >= daysBeforeAlert`, the UI and scheduler will disagree.

### Pitfall 2: Permission-denied UX blocks reminder persistence
The roadmap is explicit that reminders still save even when notification permission is denied. Prompt failures must not prevent note reminder state from being stored.

### Pitfall 3: Foreground re-schedule logic becomes noisy
If every foreground event forces a full rebuild, the app will pay unnecessary work and the prompt logic becomes harder to reason about.

### Pitfall 4: Notification tap handling is bolted on after scheduling
Deep-link payloads should be designed with the schedule engine so scheduled notifications already carry the note identity needed for `NOTIF-11`.

</common_pitfalls>

## Validation Architecture

Phase 4 should split validation between pure notification engine tests and targeted reminder-route component tests. The scheduling service needs unit coverage first because the permission UX depends on reliable schedule descriptors.

### Recommended validation stack
- **Framework:** `jest-expo`
- **Component test library:** `@testing-library/react-native`
- **Focus for this phase:** schedule computation, prep suppression, route timing controls, permission-denied banner behavior, lifecycle re-schedule wiring, and notification tap routing

### Validation goals for Phase 4
- Verify deterministic IDs, yearly-only scheduling, and prep suppression rules
- Verify the reminder route can edit date + timing in one flow
- Verify denied notification permission still leaves a saved reminder and editor banner
- Verify app foreground rebuilds schedules with debounce and notification taps open the note route

### Sampling strategy
- After each task commit, run only the touched Phase 4 suite(s)
- After each wave, run the full Phase 4 quick suite
- Keep the quick loop under 20 seconds

### Manual-only checks that still matter
- Android 13+ permission prompt timing on first reminder save
- Android 12+ exact alarm settings jump and return path
- One-time battery optimization prompt behavior on device
- Real notification delivery and tap-to-open behavior on Android

</research_summary>

<open_questions>
## Open Questions

1. **Exact Android settings jump path**
   - What we know: Phase 4 needs `Bật ngay`, exact-alarm, and battery-related settings handoff.
   - Recommendation: Let execution choose the most reliable Expo/React Native accessible settings intents, then document any unavoidable platform limitation in the summary.

2. **Prompt persistence granularity**
   - What we know: `lastRescheduleTime` and battery prompt state must persist locally.
   - Recommendation: Keep a compact notification-settings record rather than scattering flags across unrelated storage keys.

3. **Timing selector form factor**
   - What we know: Options are fully locked, but the control shape is not.
   - Recommendation: Reuse the existing visual language with segmented/tile selectors rather than introducing a heavier modal control.

</open_questions>

<sources>
## Sources

### Project-local
- `.planning/ROADMAP.md`
- `.planning/REQUIREMENTS.md`
- `.planning/PROJECT.md`
- `.planning/STATE.md`
- `.planning/phases/04-reminders-notifications/04-CONTEXT.md`
- `.planning/phases/03-lunar-calendar-engine/03-CONTEXT.md`
- `.planning/research/ARCHITECTURE.md`
- `plans/design.md`
- `plans/plan-ceo.md`

### Codebase
- `app/_layout.tsx`
- `app/note/[id]/reminder.tsx`
- `src/components/editor/NoteEditorScreen.tsx`
- `src/components/reminder/ReminderDateScreen.tsx`
- `src/components/reminder/ReminderSummaryCard.tsx`
- `src/types/note.ts`
- `src/types/settings.ts`

</sources>
