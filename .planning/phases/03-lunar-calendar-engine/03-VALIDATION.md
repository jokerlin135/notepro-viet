---
phase: 3
slug: lunar-calendar-engine
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-03-26
---

# Phase 3 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | jest-expo + Jest |
| **Config file** | `package.json` (`jest.preset = "jest-expo"`) |
| **Quick run command** | `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts src/components/reminder/__tests__/ReminderDateScreen.test.tsx src/components/reminder/__tests__/ReminderRoute.test.tsx` |
| **Full suite command** | `npm run test:ci` |
| **Estimated runtime** | ~20 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts src/components/reminder/__tests__/ReminderDateScreen.test.tsx src/components/reminder/__tests__/ReminderRoute.test.tsx`
- **After every plan wave:** Run `npm run test:ci`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 20 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 3-01-01 | 01 | 1 | LUNAR-01 | unit | `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts` | ❌ W0 | ⬜ pending |
| 3-01-02 | 01 | 1 | LUNAR-02 | unit | `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts` | ❌ W0 | ⬜ pending |
| 3-01-03 | 01 | 1 | LUNAR-07 | unit | `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts` | ❌ W0 | ⬜ pending |
| 3-02-01 | 02 | 1 | LUNAR-03 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderDateScreen.test.tsx` | ❌ W0 | ⬜ pending |
| 3-02-02 | 02 | 1 | LUNAR-04 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderDateScreen.test.tsx` | ❌ W0 | ⬜ pending |
| 3-02-03 | 02 | 1 | LUNAR-05 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderDateScreen.test.tsx` | ❌ W0 | ⬜ pending |
| 3-02-04 | 02 | 1 | LUNAR-06 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderDateScreen.test.tsx` | ❌ W0 | ⬜ pending |
| 3-03-01 | 03 | 2 | LUNAR-03 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderRoute.test.tsx` | ❌ W0 | ⬜ pending |
| 3-03-02 | 03 | 2 | LUNAR-05 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderRoute.test.tsx` | ❌ W0 | ⬜ pending |
| 3-03-03 | 03 | 2 | LUNAR-06 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderRoute.test.tsx` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/services/__tests__/lunarCalendar.test.ts` — fixture-backed lunar conversion and clamp verification
- [ ] `src/components/reminder/__tests__/ReminderDateScreen.test.tsx` — picker constraints, leap checkbox, and live preview verification
- [ ] `src/components/reminder/__tests__/ReminderRoute.test.tsx` — route integration and reminder persistence verification

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| WheelPicker scroll feel on Android | LUNAR-03 | Tactile wheel behavior is difficult to trust from component tests alone | Run the reminder-date screen on Android and confirm both columns scroll smoothly and snap to readable rows. |
| Month labels and preview fit at 360dp width | LUNAR-03, LUNAR-06 | Layout density depends on actual device rendering | Open the picker on a narrow phone/emulator and confirm `Tháng Giêng` through `Tháng Chạp` stay readable without clipping. |
| Leap-month checkbox only appears in relevant current-year states | LUNAR-05 | Real date-context verification is easier on device than in abstract | Change months on device and confirm the checkbox appears only for months with a leap counterpart in the current year. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all missing references
- [x] No watch-mode flags
- [x] Feedback latency < 20s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
