# Phase 7 Blocker Closure Checklist

## Goal

Close the last 4 release blockers in the fastest safe order, using the current Samsung A53 device session and the existing Expo/Android seams already in the repo.

## Execution Order

### 1. Provision Google Drive credentials and rebuild

Type: release ops prerequisite

- [ ] Create/confirm Google OAuth Android client IDs for package `com.notepro.viet`
- [ ] Add the real values to local env used by the installed build:
  - `EXPO_PUBLIC_GOOGLE_DRIVE_CLIENT_ID`
  - `EXPO_PUBLIC_GOOGLE_DRIVE_ANDROID_CLIENT_ID`
- [ ] Rebuild or reinstall the Android debug/dev build with the new env
- [ ] Confirm Settings no longer shows `Thiếu cấu hình Google Drive cho bản build hiện tại.`

Evidence to record:
- screenshot of Drive auth handoff starting from Settings
- env/build source used for the installed APK/dev client

### 2. Close exact-alarm settings handoff and return

Type: device/manual workflow

- [ ] Open a note with reminder flow on the A53
- [ ] Trigger the exact-alarm recovery modal on save
- [ ] Tap the settings CTA and confirm the app lands on a usable Android settings screen
- [ ] Return to the app and confirm the same note still shows the saved reminder summary
- [ ] Record result in `07-UAT.md` test 2

Evidence to record:
- screenshot of the exact-alarm modal
- screenshot of Android settings surface
- screenshot after returning to the note

### 3. Close notification delivery and tap-to-open

Type: device/manual workflow

Preferred path:
- [ ] Use a near-term reminder occurrence if one can fire within minutes
- [ ] Let the notification deliver for real
- [ ] Tap the notification from the shade
- [ ] Confirm the app opens `/note/[id]` for the correct note
- [ ] Record result in `07-UAT.md` test 1

Fast fallback if timing is too slow:
- [ ] Add a temporary `__DEV__` fast-fire trigger in [notificationService.ts](/Users/mini4/Documents/ktr/src/services/notifications/notificationService.ts)
- [ ] Schedule the same notification payload for `+60s`
- [ ] Verify delivery and tap-open on-device
- [ ] Remove or hide the seam after the check

Evidence to record:
- screenshot of delivered notification in Android shade
- screenshot of the opened note after tap

### 4. Close Drive backup/restore browser return

Type: release ops + device/manual workflow

- [ ] Open Settings on the installed build with real OAuth config
- [ ] Run Drive backup and confirm browser handoff starts
- [ ] Complete auth and confirm return to the app
- [ ] Confirm success banner/state after backup
- [ ] Run Drive restore and confirm browser handoff returns cleanly
- [ ] Confirm overwrite flow and restore result are correct
- [ ] Record result in `07-UAT.md` test 4

Evidence to record:
- screenshot of browser auth
- screenshot after app return
- screenshot of backup/restore success state

### 5. Close offline queue and foreground retry

Type: release ops + workflow verification

Prerequisite: Drive online backup path already passes in the same build

- [ ] Prefer USB for this pass; avoid breaking the Wi-Fi debug session mid-test
- [ ] Put the device into a true offline state
- [ ] Start Drive backup and confirm the queued/offline state is shown
- [ ] Restore connectivity
- [ ] Background then foreground the app
- [ ] Confirm the foreground hook in [app/_layout.tsx](/Users/mini4/Documents/ktr/app/_layout.tsx) flushes the queued backup
- [ ] Record result in `07-UAT.md` test 6

Fast fallback if network isolation is too disruptive:
- [ ] Add a temporary dev-only force-offline seam around `ensureNetworkAsync()` in [googleDriveBackupService.ts](/Users/mini4/Documents/ktr/src/services/backup/googleDriveBackupService.ts)
- [ ] Verify queue on first attempt and success on later foreground after disabling the seam

Evidence to record:
- screenshot of queued/offline banner
- screenshot of success state after foreground retry

## Stop Conditions

- Stop and fix code only if a blocker fails for a reproducible product reason.
- Stop and switch to release-ops if the blocker is caused by missing credentials, wrong SHA-1, or wrong installed build.
- Defer any non-blocking polish observations; do not expand scope during this loop.

## Definition of Done

- [ ] `07-UAT.md` updated so the remaining blocked tests are replaced with pass or a sharply scoped external blocker
- [ ] `07-RELEASE-CHECKLIST.md` updated to reflect the new evidence
- [ ] `$gsd-verify-work 7` rerun against the updated artifact state
- [ ] Repo is ready to move from final verify-work into `$gsd-ship`
