---
status: partial
phase: 07-testing-ship
source:
  - .planning/phases/07-testing-ship/07-01-SUMMARY.md
  - .planning/phases/07-testing-ship/07-02-SUMMARY.md
  - .planning/phases/07-testing-ship/07-03-SUMMARY.md
started: 2026-03-27T05:36:13Z
updated: 2026-03-27T11:28:00Z
---

## Current Test

number: 1
name: Android reminder permission and notification delivery
expected: |
  Saving a lunar reminder on Android should surface permission or exact-alarm recovery when needed, deliver a real notification, and tapping that notification should open the correct note.
awaiting: follow-up on blocked Android notification delivery path

## Tests

### 1. Android reminder permission and notification delivery
expected: Saving a lunar reminder on Android should surface permission or exact-alarm recovery when needed, deliver a real notification, and tapping that notification should open the correct note.
result: blocked
blocked_by: other
reason: "On the Samsung A53 (`SM-A536E`, Android 16 / SDK 36), reminder save now reliably surfaces the Android notification permission prompt, returns to the editor with a visible reminder summary, and the reminder note survives a cold relaunch after the reminder-only draft fix. Real delivery and tap-to-open are still unverified because the scheduled occurrence remains in the future and this build has no immediate-fire test seam."

### 2. Android exact alarm recovery and deep-link return
expected: Triggering the exact-alarm recovery path on Android 12+ should open a usable settings surface, allow the user to return to the app, and preserve the saved reminder state.
result: blocked
blocked_by: other
reason: "The exact-alarm recovery prompt surfaced on-device during reminder save, and the recovery action created a `com.android.settings` task, but this ADB-driven session did not capture a stable visible settings screen plus confirmed return loop back into the note. One manual pass on-device is still required to close this path confidently."

### 3. Lunar picker readability on a narrow Android device
expected: On a 360dp-wide Android device, the lunar picker should scroll cleanly, month labels from `Thang Gieng` through `Thang Chap` should remain readable, and the leap-month checkbox should appear only when valid.
result: pass

### 4. Google Drive backup and restore browser return
expected: Running Drive backup and restore from `Cai dat & Sao luu` should hand off to the browser, return to the app cleanly, and preserve the expected settings and overwrite state.
result: blocked
blocked_by: third-party
reason: "The live A53 session is available again, but Google Drive OAuth client IDs are still unset for the final Android package/SHA-1, so the browser return path cannot yet be validated end-to-end."

### 5. Local JSON export and import on Android
expected: Exporting a local JSON backup should open Android-native save/share surfaces, and importing that file should restore notes through the overwrite flow successfully.
result: pass

### 6. Offline backup queue and foreground retry
expected: Starting a backup while offline should queue a retry, and bringing the app back to foreground after connectivity returns should flush that pending backup successfully.
result: blocked
blocked_by: third-party
reason: "The live A53 session could verify the Settings backup entrypoints, but this path still stops at the Google Drive configuration gate because release OAuth client IDs are unset for the final Android package/SHA-1. A private-DNS connectivity disruption attempt also failed to drive the app into a reliable offline queue state before that config gate, so the retry path remains blocked by external Drive setup."

### 7. Share card fidelity and transient UI stacking
expected: Generating a share card should produce a crisp landscape image, the Android share sheet should receive the expected payload, and reminder snackbar plus status banners should remain readable together.
result: pass

### 8. Widget decision is explicit and non-blocking for v1
expected: Phase 7 should end with a written widget accept/defer decision tied to actual repo and release constraints, not with an implied future task.
result: pass

### 9. Release checklist captures the true ship blockers
expected: The release checklist should separate automated passes from remaining Android-only gates and external release setup prerequisites so ship readiness is not overstated.
result: pass

## Summary

total: 9
passed: 5
issues: 0
pending: 0
skipped: 0
blocked: 4

## Gaps

none
