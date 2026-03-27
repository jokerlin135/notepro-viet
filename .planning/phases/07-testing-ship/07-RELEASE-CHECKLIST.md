# Phase 7 Release Checklist

## Current release posture

- Automated regression baseline: PASS
- Static verification: PASS
- Expo config resolution: PASS
- Device-only Android UAT: PARTIAL on the live Samsung A53 session
- Widget scope: DEFERRED to v2
- Ship readiness: CONDITIONAL

## Automated evidence

- [x] `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts src/services/__tests__/notificationService.test.ts src/services/__tests__/backupService.test.ts src/services/__tests__/shareCardService.test.ts src/components/reminder/__tests__/ReminderRoute.test.tsx src/components/settings/__tests__/SettingsRoute.test.tsx`
- [x] `npm run test:ci`
- [x] `npx tsc --noEmit`
- [x] `npx expo config --type public`
- [x] Local debug APK built at `android/app/build/outputs/apk/debug/app-debug.apk`
- [x] `07-UAT.md` exists as the single Phase 7 manual validation surface
- [x] `07-WIDGET-SPIKE.md` records an explicit accept/defer decision

## Manual Android gates

- [x] Verify reminder save surfaces the Android notification permission prompt
- [x] Verify 360dp lunar picker readability and save CTA accessibility on device
- [x] Verify reminder-only reminder notes survive a cold relaunch
- [x] Verify local JSON export/import on Android file surfaces
- [x] Verify share-card capture fidelity and Android share sheet image payload
- [x] Verify reminder snackbar plus notification-status banner stacking on editor return
- [ ] Verify exact alarm recovery -> settings handoff -> return path on Android
- [ ] Verify real scheduled notification delivery and tap-to-open into the correct note
- [ ] Verify Drive browser OAuth backup and restore return path
- [ ] Verify offline backup queue retries after connectivity restore and app foreground
- [ ] Verify share fallback text path on a forced image-capture failure
- [ ] Verify one-shot home highlight feel

## Release blockers

- [x] Set the final Android application identifier in Expo config
- [x] Add release build pipeline config (`eas.json` or equivalent)
- [x] Restore a working Android device session (Samsung A53 wireless debugging reconnected on 2026-03-27)
- [ ] Provision Google Drive OAuth client IDs for the final Android package and SHA-1
- [x] Record physical-device results back into `07-UAT.md`

## Explicit non-blocking defer

- [x] Home screen widget deferred to v2
  Reason: feasible path exists, but it requires a custom native/dev-build seam and adds release risk beyond Phase 7's bounded scope

## Versioning and store prep

- [ ] Confirm `version` and Android build number strategy for the first public build
- [ ] Prepare Play Store listing assets, privacy copy, and app description
- [ ] Confirm reminder, backup, and notification permission copy against the final store listing

## Ship handoff path

1. Close the remaining manual Android checks in `07-UAT.md`.
2. Re-run `$gsd-verify-work 7` after closing the remaining notification, exact-alarm, and backup gates.
3. Run `$gsd-ship` only after the device blockers and external config prerequisites are closed.
4. Run milestone close-out after PR/ship workflows are complete.

## Owner and outcome

- Current owner: repository + release operator
- Current decision: Phase 7 is complete as an execution phase, and live A53 verification has now closed the local JSON and share-sheet/manual editor-feedback gates, but v1 ship is still gated on notification delivery, exact-alarm return-path confidence, and external Google Drive OAuth setup
