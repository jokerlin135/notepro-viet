---
phase: 04-reminders-notifications
plan: "01"
subsystem: services
tags: [expo-notifications, scheduling, mmkv, jest]
requires:
  - phase: 03-01
    provides: "Current-year lunar occurrence math stays on the shared lunar service boundary"
provides:
  - "Expo-backed notification scheduling service with deterministic identifiers"
  - "Persisted runtime metadata for foreground debounce and one-time prompt state"
  - "Unit coverage for yearly-only scheduling, prep suppression, and debounce behavior"
affects: [phase-04-02, phase-04-03, reminders, app-shell]
tech-stack:
  added: ["expo-notifications"]
  patterns: ["Pure schedule derivation", "Deterministic notification IDs", "Persisted runtime metadata outside note records"]
key-files:
  created: [src/services/settingsStorage.ts, src/services/notifications/notificationScheduler.ts, src/services/notifications/notificationService.ts, src/services/__tests__/notificationService.test.ts]
  modified: [package.json, package-lock.json, app.json, jest.setup.ts]
key-decisions:
  - "Use one managed notification channel and deterministic IDs so re-schedule stays idempotent across app foregrounds."
  - "Keep reminder schedule computation pure and push Expo API calls to a thin service boundary."
patterns-established:
  - "Reminder notification logic should derive descriptors from note data first, then schedule them through the Expo wrapper."
  - "Runtime-only reminder metadata belongs in a dedicated storage key rather than the note or app settings schema."
requirements-completed: [NOTIF-02, NOTIF-04, NOTIF-05, NOTIF-06, NOTIF-12]
duration: 12min
completed: 2026-03-27
---

# Phase 4: Reminders & Notifications Summary

**Notification engine, deterministic identifiers, and persisted reliability metadata**

## Performance

- **Duration:** 12 min
- **Started:** 2026-03-27T00:27:00+07:00
- **Completed:** 2026-03-27T00:39:00+07:00
- **Tasks:** 3
- **Files modified:** 8

## Accomplishments

- Added `expo-notifications` plus Android exact-alarm manifest config and a default reminder notification channel.
- Built a pure scheduler that resolves current-year-only trigger dates, deterministic `reminder_*/prep_*` identifiers, and prep suppression rules.
- Added MMKV-backed notification runtime storage and a unit suite that covers identifiers, yearly-only scheduling, suppression, and debounce behavior.

## Task Commits

Each task was committed atomically:

1. **Task 1: Add notification dependency/config support and persisted reliability metadata** - `284e41a` (feat)
2. **Task 2: Build the notification scheduler and service boundary** - `284e41a` (feat)
3. **Task 3: Add notification engine tests for deterministic IDs, suppression, and debounce behavior** - `284e41a` (test)

**Plan metadata:** recorded in this summary commit

## Files Created/Modified

- `src/services/settingsStorage.ts` - runtime reminder metadata persistence for debounce and one-time prompts
- `src/services/notifications/notificationScheduler.ts` - pure schedule derivation and identifier helpers
- `src/services/notifications/notificationService.ts` - Expo notifications wrapper and re-schedule orchestration
- `src/services/__tests__/notificationService.test.ts` - scheduling and debounce regression coverage
- `package.json` - added `expo-notifications`
- `package-lock.json` - locked the notification dependency
- `app.json` - added default reminder channel and exact-alarm permission
- `jest.setup.ts` - added `expo-notifications` Jest shim

## Decisions Made

- Kept scheduling current-year-only and relied on foreground rebuilds instead of long-lived yearly repeating triggers.
- Stored prompt/debounce metadata outside notes so reminder documents remain user data, not runtime bookkeeping.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

- `expo-notifications` was declared by the phase plan but not present in the local install, so the dependency had to be installed before the service work could compile and test cleanly.

## User Setup Required

None during development. Device validation is still needed for Android permission and delivery behavior.

## Next Phase Readiness

Phase 4 now has a deterministic scheduling boundary that the reminder route and app shell can call without duplicating lunar or notification logic.

---
*Phase: 04-reminders-notifications*
*Completed: 2026-03-27*
