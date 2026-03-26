# Phase 4: Reminders & Notifications - Context

**Gathered:** 2026-03-27
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the notification layer on top of the Phase 3 lunar reminder flow: main/prep reminder timing controls, local scheduling through Expo notifications, Android permission handling, exact-alarm and battery-optimization prompts, app-foreground re-scheduling, and notification deep links back into the note editor. Home sorting/header updates, reminder save snackbars, and settings-screen polish remain outside this phase.

</domain>

<decisions>
## Implementation Decisions

### Scheduling engine and persistence
- **D-01:** Phase 4 uses `expo-notifications` as the sole local notification backend. Notifications are scheduled only for the current lunar year occurrence and are rebuilt on app foreground rather than relying on long-lived background persistence.
- **D-02:** Re-scheduling is debounced to at most once per hour using local persisted state (`lastRescheduleTime`). The service must cancel and rebuild all active reminder notifications when that debounce allows.
- **D-03:** Notification IDs are fixed and deterministic: `reminder_${note.id}` for the main reminder and `prep_${note.id}` for the prep reminder. Notification taps deep-link directly to `/note/[id]`.

### Reminder timing surface
- **D-04:** Phase 4 extends the existing Phase 3 reminder route instead of creating a second reminder screen. The route now owns both the lunar date tuple and timing options.
- **D-05:** Main reminder timing is limited to `1 | 3 | 7` days before the lunar date, defaulting to `3`; `alertHour` remains fixed at `7` in v1 and is not exposed as a separate control in this phase.
- **D-06:** Prep reminder uses the existing `prepDaysBefore: number | null` schema, defaults to `3`, offers `1/2/3/5/7/Tắt`, and is suppressed whenever `prepDaysBefore >= daysBeforeAlert`.

### Permission and Android reliability UX
- **D-07:** The first reminder save is the trigger point for Android notification permission handling. If `POST_NOTIFICATIONS` is denied, the reminder still saves and the note editor shows an inline orange banner with `Bật ngay` linking to system settings.
- **D-08:** Android 12+ exact-alarm handling uses a modal explanation with `Mở Cài đặt` / `Để sau`. Battery optimization uses a one-time bottom sheet prompt on first reminder creation, persisted locally so it does not reappear every save.
- **D-09:** Phase 4 owns permission/battery prompts and reminder scheduling, but explicitly defers the reminder-save snackbar to Phase 5 to stay aligned with roadmap item `UI-07`.

### the agent's Discretion
- Exact service/module split between scheduling, permissions, and prompt persistence.
- Exact UI control shape for timing selectors, as long as the locked options and save semantics hold.
- Whether exact-alarm and battery prompts share a common modal/sheet shell internally.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and requirements
- `.planning/ROADMAP.md` — Phase 4 goal, requirement mapping, and downstream dependency into home polish.
- `.planning/REQUIREMENTS.md` — `NOTIF-01` through `NOTIF-12`.
- `.planning/PROJECT.md` — core value, Android-first constraint, and offline trade-offs.

### Prior phase context
- `.planning/phases/03-lunar-calendar-engine/03-CONTEXT.md` — reminder route boundary and what Phase 3 intentionally deferred.
- `.planning/phases/03-lunar-calendar-engine/03-01-SUMMARY.md` — lunar conversion contract now in place.
- `.planning/phases/03-lunar-calendar-engine/03-02-SUMMARY.md` — reminder picker contract and live preview behavior.
- `.planning/phases/03-lunar-calendar-engine/03-03-SUMMARY.md` — editor integration and reminder tuple persistence already shipped.

### Product and UX specification
- `plans/design.md` — notification strategy, permission flow, and offline trade-offs.
- `plans/plan-ceo.md` — prep reminder rules, exact alarm UX, denial banner copy, and battery prompt language.
- `.planning/research/ARCHITECTURE.md` — service boundaries and app-foreground re-schedule architecture.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/types/note.ts` already contains the reminder timing fields (`daysBeforeAlert`, `alertHour`) and `prepDaysBefore` on the note.
- `src/types/settings.ts` already defines `prepReminderDefaultDays`, which can back the default prep timing without waiting for the settings screen phase.
- `src/components/reminder/ReminderDateScreen.tsx`, `app/note/[id]/reminder.tsx`, and `src/components/reminder/ReminderSummaryCard.tsx` already provide the save route and editor summary entry point that Phase 4 will extend.
- `app/_layout.tsx` already centralizes app-level Expo Router setup and is the natural place for notification response listeners and app-foreground re-scheduling hooks.
- `app.json` already contains the Expo config surface that will need notification plugin/permission additions.

### Established Patterns
- Thin route shells in `app/` compose store data/navigation while reusable logic stays in `src/components/*` and `src/services/*`.
- Store writes go through `useNoteStore.updateDraft()`; Phase 4 should preserve that path instead of introducing local reminder save stores.
- Phase verification uses focused quick suites plus a full `npm run test:ci`, `npx tsc --noEmit`, and `npx expo config --type public` before closeout.

### Integration Points
- The Phase 3 lunar engine already exposes current-year occurrence logic and leap-month fallback; Phase 4 should reuse it for scheduling instead of duplicating calendar math in notification code.
- The note editor already has a saved reminder summary location and the right route shape for notification-denied banners.
- No notification service, permission persistence, or prompt components exist yet; Phase 4 must add those from scratch without breaking the existing reminder route.

</code_context>

<specifics>
## Specific Ideas

- Keep notification scheduling pure and test-first: compute schedule descriptors before touching Expo APIs so edge cases are easy to validate.
- Let the reminder route remain the single editing surface for both lunar date and timing choices; do not fragment date/timing into separate screens.
- Treat prompt persistence (`batteryPromptShown`, `lastRescheduleTime`) as a small local settings concern instead of bolting it onto note storage.

</specifics>

<deferred>
## Deferred Ideas

- Home screen reminder sorting, âm lịch header bar, and reminder badges
- Reminder-save snackbar (`UI-07`)
- Settings screen for changing prep reminder defaults
- Share-card generation and share text
- Backup/restore surfaces and widget work

</deferred>

---
*Phase: 04-reminders-notifications*
*Context gathered: 2026-03-27*
