---
status: partial
phase: 07-testing-ship
source:
  - .planning/phases/07-testing-ship/07-01-SUMMARY.md
  - .planning/phases/07-testing-ship/07-02-SUMMARY.md
  - .planning/phases/07-testing-ship/07-03-SUMMARY.md
started: 2026-03-27T05:36:13Z
updated: 2026-03-27T06:13:46Z
---

## Current Test

[testing paused - 7 items outstanding]

## Tests

### 1. Android reminder permission and notification delivery
expected: Saving a lunar reminder on Android should surface permission or exact-alarm recovery when needed, deliver a real notification, and tapping that notification should open the correct note.
result: blocked
blocked_by: physical-device
reason: "A Samsung A53 (`SM-A536E`, Android 16 / SDK 36) was reachable earlier and the debug APK was built, but the wireless-debug endpoint `192.168.1.25:35009` is no longer reachable from this host (`adb connect` and `nc` now return `No route to host`), so notification delivery could not be re-tested in this session."

### 2. Android exact alarm recovery and deep-link return
expected: Triggering the exact-alarm recovery path on Android 12+ should open a usable settings surface, allow the user to return to the app, and preserve the saved reminder state.
result: blocked
blocked_by: physical-device
reason: "This flow still requires a live Android runtime. The target Samsung A53 is no longer reachable over wireless ADB from this host, so the settings handoff and return path could not be exercised."

### 3. Lunar picker readability on a narrow Android device
expected: On a 360dp-wide Android device, the lunar picker should scroll cleanly, month labels from `Thang Gieng` through `Thang Chap` should remain readable, and the leap-month checkbox should appear only when valid.
result: blocked
blocked_by: physical-device
reason: "The intended narrow-device target is the Samsung A53, but its wireless-debug session dropped before runtime testing could begin, so the wheel feel and 360dp layout checks remain blocked."

### 4. Google Drive backup and restore browser return
expected: Running Drive backup and restore from `Cai dat & Sao luu` should hand off to the browser, return to the app cleanly, and preserve the expected settings and overwrite state.
result: blocked
blocked_by: third-party
reason: "Local Android/dev-build config is now prepared (`android.package`, app scheme, `eas.json`, and a debug APK all exist), but Google Drive OAuth client IDs are still unset and there is no active Android runtime session, so the browser return path cannot be validated end-to-end."

### 5. Local JSON export and import on Android
expected: Exporting a local JSON backup should open Android-native save/share surfaces, and importing that file should restore notes through the overwrite flow successfully.
result: blocked
blocked_by: physical-device
reason: "Android file picker and share-sheet validation requires a live device session. The Samsung A53 wireless-debug endpoint is currently unreachable from this host, so this test could not be completed."

### 6. Offline backup queue and foreground retry
expected: Starting a backup while offline should queue a retry, and bringing the app back to foreground after connectivity returns should flush that pending backup successfully.
result: blocked
blocked_by: physical-device
reason: "This lifecycle path needs a running Android app session that can be backgrounded and foregrounded. The target A53 is not reachable over wireless ADB at the moment, so the retry flow could not be observed."

### 7. Share card fidelity and transient UI stacking
expected: Generating a share card should produce a crisp landscape image, the Android share sheet should receive the expected payload, and reminder snackbar plus status banners should remain readable together.
result: blocked
blocked_by: physical-device
reason: "Image capture fidelity, native share-sheet payloads, and transient-surface stacking still need a real Android runtime. The Samsung A53 wireless-debug session is unavailable, so these checks remain blocked."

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
