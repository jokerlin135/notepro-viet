---
status: partial
phase: 07-testing-ship
source:
  - .planning/phases/07-testing-ship/07-01-SUMMARY.md
  - .planning/phases/07-testing-ship/07-02-SUMMARY.md
  - .planning/phases/07-testing-ship/07-03-SUMMARY.md
started: 2026-03-27T05:36:13Z
updated: 2026-03-27T05:36:13Z
---

## Current Test

[testing complete]

## Tests

### 1. Android reminder permission and notification delivery
expected: Saving a lunar reminder on Android should surface permission or exact-alarm recovery when needed, deliver a real notification, and tapping that notification should open the correct note.
result: blocked
blocked_by: physical-device
reason: "No Android device or emulator is available in this environment (`adb devices` returned none and `emulator -list-avds` returned no AVDs)."

### 2. Android exact alarm recovery and deep-link return
expected: Triggering the exact-alarm recovery path on Android 12+ should open a usable settings surface, allow the user to return to the app, and preserve the saved reminder state.
result: blocked
blocked_by: physical-device
reason: "This check requires a real Android runtime with system settings surfaces; none is available in the current shell."

### 3. Lunar picker readability on a narrow Android device
expected: On a 360dp-wide Android device, the lunar picker should scroll cleanly, month labels from `Thang Gieng` through `Thang Chap` should remain readable, and the leap-month checkbox should appear only when valid.
result: blocked
blocked_by: physical-device
reason: "No Android handset or emulator is attached, so the wheel feel and narrow-layout checks cannot be exercised here."

### 4. Google Drive backup and restore browser return
expected: Running Drive backup and restore from `Cai dat & Sao luu` should hand off to the browser, return to the app cleanly, and preserve the expected settings and overwrite state.
result: blocked
blocked_by: release-build
reason: "The repo still lacks final Android release identifiers and Drive OAuth client configuration for the production package/SHA-1, and there is no device/browser runtime available for verification."

### 5. Local JSON export and import on Android
expected: Exporting a local JSON backup should open Android-native save/share surfaces, and importing that file should restore notes through the overwrite flow successfully.
result: blocked
blocked_by: physical-device
reason: "Android file picker and share-sheet validation requires a real device or emulator, which is not available in this environment."

### 6. Offline backup queue and foreground retry
expected: Starting a backup while offline should queue a retry, and bringing the app back to foreground after connectivity returns should flush that pending backup successfully.
result: blocked
blocked_by: physical-device
reason: "This lifecycle and connectivity path needs a running Android app session; there is no attached device or emulator."

### 7. Share card fidelity and transient UI stacking
expected: Generating a share card should produce a crisp landscape image, the Android share sheet should receive the expected payload, and reminder snackbar plus status banners should remain readable together.
result: blocked
blocked_by: physical-device
reason: "Image capture fidelity, native share-sheet payloads, and transient-surface stacking need a real Android runtime and could not be exercised here."

### 8. Widget decision is explicit and non-blocking for v1
expected: Phase 7 should end with a written widget accept/defer decision tied to actual repo and release constraints, not with an implied future task.
result: pass

### 9. Release checklist captures the true ship blockers
expected: The release checklist should separate automated passes from remaining Android-only gates and external release setup prerequisites so ship readiness is not overstated.
result: pass

## Summary

total: 9
passed: 2
issues: 0
pending: 0
skipped: 0
blocked: 7

## Gaps

none
