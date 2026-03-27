# Phase 7 Release Checklist

## Current release posture

- Automated regression baseline: PASS
- Static verification: PASS
- Expo config resolution: PASS
- Device-only Android UAT: BLOCKED while the Samsung A53 wireless-debug session is unreachable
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

- [ ] Verify reminder save -> permission prompt -> exact alarm recovery -> deep-link open on Android
- [ ] Verify real scheduled notification delivery and tap-to-open into the correct note
- [ ] Verify 360dp lunar picker readability and leap-month affordance on device
- [ ] Verify Drive browser OAuth backup and restore return path
- [ ] Verify local JSON export/import on Android file surfaces
- [ ] Verify offline backup queue retries after connectivity restore and app foreground
- [ ] Verify share-card capture fidelity, Android share sheet payload, and fallback text path
- [ ] Verify snackbar/banner stacking and one-shot home highlight feel

## Release blockers

- [x] Set the final Android application identifier in Expo config
- [x] Add release build pipeline config (`eas.json` or equivalent)
- [ ] Restore a working Android device session (USB, emulator, or refreshed wireless debugging on the A53)
- [ ] Provision Google Drive OAuth client IDs for the final Android package and SHA-1
- [ ] Record physical-device results back into `07-UAT.md`

## Explicit non-blocking defer

- [x] Home screen widget deferred to v2
  Reason: feasible path exists, but it requires a custom native/dev-build seam and adds release risk beyond Phase 7's bounded scope

## Versioning and store prep

- [ ] Confirm `version` and Android build number strategy for the first public build
- [ ] Prepare Play Store listing assets, privacy copy, and app description
- [ ] Confirm reminder, backup, and notification permission copy against the final store listing

## Ship handoff path

1. Close the remaining manual Android checks in `07-UAT.md`.
2. Run `$gsd-verify-work` to capture final UAT sign-off.
3. Run `$gsd-ship` only after the device blockers and external config prerequisites are closed.
4. Run milestone close-out after PR/ship workflows are complete.

## Owner and outcome

- Current owner: repository + release operator
- Current decision: Phase 7 is complete as an execution phase, but v1 ship is still gated on manual Android evidence plus external Google Drive OAuth setup
