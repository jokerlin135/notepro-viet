---
phase: 4
slug: reminders-notifications
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-03-27
---

# Phase 4 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | jest-expo + Jest |
| **Config file** | `package.json` (`jest.preset = "jest-expo"`) |
| **Quick run command** | `npm run test:ci -- src/services/__tests__/notificationService.test.ts src/components/reminder/__tests__/ReminderDateScreen.test.tsx src/components/reminder/__tests__/ReminderRoute.test.tsx` |
| **Full suite command** | `npm run test:ci` |
| **Estimated runtime** | ~20 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run test:ci -- src/services/__tests__/notificationService.test.ts src/components/reminder/__tests__/ReminderDateScreen.test.tsx src/components/reminder/__tests__/ReminderRoute.test.tsx`
- **After every plan wave:** Run `npm run test:ci`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 20 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 4-01-01 | 01 | 1 | NOTIF-06 | unit | `npm run test:ci -- src/services/__tests__/notificationService.test.ts` | ⬜ | ⬜ pending |
| 4-01-02 | 01 | 1 | NOTIF-05 | unit | `npm run test:ci -- src/services/__tests__/notificationService.test.ts` | ⬜ | ⬜ pending |
| 4-01-03 | 01 | 1 | NOTIF-02, NOTIF-04, NOTIF-12 | unit | `npm run test:ci -- src/services/__tests__/notificationService.test.ts` | ⬜ | ⬜ pending |
| 4-02-01 | 02 | 1 | NOTIF-01 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderDateScreen.test.tsx` | ✅ | ⬜ pending |
| 4-02-02 | 02 | 1 | NOTIF-02, NOTIF-03 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderDateScreen.test.tsx` | ✅ | ⬜ pending |
| 4-02-03 | 02 | 1 | NOTIF-04, NOTIF-12 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderDateScreen.test.tsx` | ✅ | ⬜ pending |
| 4-03-01 | 03 | 2 | NOTIF-07, NOTIF-08, NOTIF-09 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderRoute.test.tsx` | ✅ | ⬜ pending |
| 4-03-02 | 03 | 2 | NOTIF-10, NOTIF-11 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderRoute.test.tsx` | ✅ | ⬜ pending |
| 4-03-03 | 03 | 2 | NOTIF-05 | integration | `npm run test:ci -- src/components/reminder/__tests__/ReminderRoute.test.tsx src/services/__tests__/notificationService.test.ts` | ⬜ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/services/__tests__/notificationService.test.ts` — schedule computation, deterministic IDs, suppression, and debounce verification
- [x] `src/components/reminder/__tests__/ReminderDateScreen.test.tsx` — existing reminder screen coverage extended for timing controls
- [x] `src/components/reminder/__tests__/ReminderRoute.test.tsx` — existing route coverage extended for permission UX, save behavior, and deep-link state

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Android 13+ permission dialog appears on first reminder save | NOTIF-07 | System permission timing cannot be trusted from Jest alone | Save a reminder on Android 13+ with notifications not yet granted and confirm the OS prompt appears after the save action. |
| Exact alarm settings handoff works | NOTIF-09 | Depends on Android settings integration | Trigger the exact-alarm modal on Android 12+ and confirm `Mở Cài đặt` lands on a usable settings surface, then return to the app. |
| Battery optimization prompt only appears once | NOTIF-10 | Requires runtime persistence across app sessions | Create the first reminder, dismiss/accept the prompt, restart the app, and confirm it does not reappear on later saves. |
| Scheduled notification opens the target note | NOTIF-11 | Requires real notification delivery and response payload handling | Deliver a test reminder, tap it from the shade, and confirm the app opens the associated note detail route. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all missing references
- [x] No watch-mode flags
- [x] Feedback latency < 20s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
