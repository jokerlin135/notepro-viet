# Phase 7 UAT and Blocker Matrix

## Scope

This artifact consolidates all remaining manual validation debt from Phases 3-6 into one release-facing checklist for v1.

- Phase owner: Phase 7 - Testing & Ship
- Date: 2026-03-27
- Baseline commit before Phase 7 execution docs: `cb2dbd8`
- Release stance: automated confidence is green; device-only validation is still required before shipping

## Environment Snapshot

| Check | Result | Notes |
|------|--------|-------|
| `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts src/services/__tests__/notificationService.test.ts src/services/__tests__/backupService.test.ts src/services/__tests__/shareCardService.test.ts src/components/reminder/__tests__/ReminderRoute.test.tsx src/components/settings/__tests__/SettingsRoute.test.tsx` | PASS | 6 suites, 25 tests passed |
| `npm run test:ci` | PASS | 17 suites, 67 tests passed |
| `npx tsc --noEmit` | PASS | No type errors |
| `npx expo config --type public` | PASS | Expo config resolves cleanly |
| `adb devices` | BLOCKED | No Android device attached in this environment |
| `emulator -list-avds` | BLOCKED | No local Android AVD available |

## Release-Critical Flow Matrix

| Flow | Automated evidence | Manual runtime evidence | Current status | Release blocker | Notes |
|------|--------------------|-------------------------|----------------|-----------------|-------|
| Lunar reminder core flow | `lunarCalendar.test.ts`, `ReminderDateScreen.test.tsx`, `ReminderRoute.test.tsx` | Android wheel feel, 360dp month label fit, leap-month checkbox visibility | BLOCKED | Yes | Core reminder creation still needs real-device confirmation |
| Notification scheduling and tap-to-open | `notificationService.test.ts`, `ReminderRoute.test.tsx` | Android 13+ prompt timing, exact alarm settings handoff, battery optimization prompt, real notification delivery, tap deep-link | BLOCKED | Yes | Core promise of the app depends on this path |
| Google Drive backup and restore | `backupService.test.ts`, `SettingsRoute.test.tsx`, `SettingsScreen.test.tsx` | Browser OAuth return, real Drive upload/download, overwrite flow | BLOCKED | Yes | OAuth depends on final package id, client IDs, and device/browser runtime |
| Local JSON export and import | `backupService.test.ts`, `SettingsRoute.test.tsx`, `SettingsScreen.test.tsx` | Android share sheet/file picker export/import loop | BLOCKED | Yes | Data-safety fallback must be exercised on a real Android device |
| Offline backup queue and foreground retry | `backupService.test.ts`, `SettingsRoute.test.tsx` | Go offline, queue backup, restore network, foreground app, observe retry | BLOCKED | Yes | Runtime lifecycle behavior remains unverified on device |
| Share-card capture and share sheet | `shareCardService.test.ts`, `NoteEditor.test.tsx` | 1080x540 capture fidelity, Android share sheet payload, fallback text when capture fails | BLOCKED | No | Important v1 feature, but not a launch blocker if fallback remains intact |
| Snackbar/banner stacking and home return animation | `ReminderRoute.test.tsx`, `HomeScreen.test.tsx` | Readability with stacked transient surfaces, one-shot scale-in feel | BLOCKED | No | Polish-only verification can remain post-launch if needed |
| Home screen widget feasibility | Widget spike doc plus config audit | Evidence-based accept/defer recommendation | PASS | No | Explicitly deferred to v2; does not block v1 ship |

## Manual Execution Script

### 1. Reminder and notification path

1. Create a note with a lunar reminder.
2. Save the reminder on Android 13+ with notifications not yet granted.
3. Confirm the OS permission prompt appears after save.
4. Trigger the exact alarm recovery path on Android 12+.
5. Return to the app and confirm the reminder summary still reflects the saved lunar tuple and timing.
6. Deliver a real scheduled notification.
7. Tap the notification from the shade and confirm the app opens the correct note.

Expected result:
- Permission and exact-alarm recovery are usable.
- A delivered reminder opens the intended note.
- No duplicate or stale reminder state appears after returning to the app.

### 2. Lunar picker and narrow-device layout

1. Open the lunar date picker on a 360dp-wide Android device.
2. Scroll day and month columns aggressively.
3. Confirm labels from `Tháng Giêng` through `Tháng Chạp` remain readable.
4. Validate the leap-month checkbox only appears in current-year states that truly expose a leap month.

Expected result:
- Wheel rows remain readable and snap cleanly.
- Vietnamese labels do not clip.
- Leap-month affordance appears only when valid.

### 3. Backup and restore flows

1. Open `Cài đặt & Sao lưu`.
2. Run Drive backup and confirm browser OAuth returns to the app cleanly.
3. Run Drive restore and confirm overwrite dialog copy is accurate.
4. Export a local JSON backup and save/share it.
5. Import that JSON backup back into the app and confirm notes restore correctly.
6. Repeat a backup while offline, then restore connectivity and foreground the app.

Expected result:
- Drive browser handoff returns to the expected settings state.
- JSON export/import works on Android file surfaces.
- Offline retry flushes successfully when the app foregrounds again.

### 4. Share and transient UI checks

1. Open a reminder-enabled note and generate a share card.
2. Confirm the generated image is crisp at the intended landscape ratio.
3. Open the Android share sheet and confirm image payload presence.
4. Force capture failure if possible and confirm the text fallback path works.
5. Save a reminder while permission/status banners are visible and confirm snackbar readability.
6. Return home and verify the one-shot card highlight feels subtle.

Expected result:
- Share image and fallback text are both usable.
- Snackbar and banners do not overlap unreadably.
- Home animation remains restrained.

## Blocker Triage

## Fix now

- None in repository code. The release-critical automated baseline is green and the remaining gaps are runtime/setup related.

## Release blockers before ship

- Run the reminder + notification flow on a physical Android device and record outcomes in this file.
- Run the Drive OAuth and local JSON backup/restore flows on a physical Android device.
- Set the final Android application identifier in app config before release builds.
- Add build/distribution config (`eas.json` or equivalent release pipeline) for signed Android artifacts.
- Provide valid Google Drive OAuth client IDs for the final package name and SHA-1 fingerprint.

## Defer

- Home screen widget -> defer to v2. See `07-WIDGET-SPIKE.md` for rationale.

## Manual follow-up

- Share-card fidelity and Android share sheet quality.
- Snackbar/banner stacking and home-card motion feel.
- Lunar picker readability on a narrow Android handset.

## Current Decision

Phase 7 execution can close with honest evidence: code-level verification is green, ship prep artifacts exist, and the remaining work is an explicit device-and-release checklist rather than hidden uncertainty.
