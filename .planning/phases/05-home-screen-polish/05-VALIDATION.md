---
phase: 5
slug: home-screen-polish
status: complete
nyquist_compliant: true
wave_0_complete: true
created: 2026-03-27
---

# Phase 5 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | jest-expo + Jest |
| **Config file** | `package.json` (`jest.preset = "jest-expo"`) |
| **Quick run command** | `npm run test:ci -- src/services/__tests__/homeFeed.test.ts src/services/__tests__/shareCardService.test.ts src/components/home/__tests__/HomeScreen.test.tsx src/components/editor/__tests__/NoteEditor.test.tsx src/components/reminder/__tests__/ReminderRoute.test.tsx` |
| **Full suite command** | `npm run test:ci` |
| **Estimated runtime** | ~2 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run test:ci -- src/services/__tests__/homeFeed.test.ts src/services/__tests__/shareCardService.test.ts src/components/home/__tests__/HomeScreen.test.tsx src/components/editor/__tests__/NoteEditor.test.tsx src/components/reminder/__tests__/ReminderRoute.test.tsx`
- **After every plan wave:** Run `npm run test:ci`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 2 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 5-01-01 | 01 | 1 | HOME-02 | unit | `npm run test:ci -- src/services/__tests__/homeFeed.test.ts` | ✅ | ✅ green |
| 5-01-02 | 01 | 1 | HOME-03 | unit | `npm run test:ci -- src/services/__tests__/homeFeed.test.ts` | ✅ | ✅ green |
| 5-01-03 | 01 | 1 | HOME-04 | component | `npm run test:ci -- src/components/home/__tests__/HomeScreen.test.tsx` | ✅ | ✅ green |
| 5-02-01 | 02 | 1 | SHARE-01, SHARE-02 | unit | `npm run test:ci -- src/services/__tests__/shareCardService.test.ts` | ✅ | ✅ green |
| 5-02-02 | 02 | 1 | SHARE-03 | unit | `npm run test:ci -- src/services/__tests__/shareCardService.test.ts` | ✅ | ✅ green |
| 5-02-03 | 02 | 1 | SHARE-04, SHARE-05 | component | `npm run test:ci -- src/components/editor/__tests__/NoteEditor.test.tsx` | ✅ | ✅ green |
| 5-03-01 | 03 | 2 | UI-07 | component | `npm run test:ci -- src/components/reminder/__tests__/ReminderRoute.test.tsx` | ✅ | ✅ green |
| 5-03-02 | 03 | 2 | UI-06 | component | `npm run test:ci -- src/components/home/__tests__/HomeScreen.test.tsx` | ✅ | ✅ green |
| 5-03-03 | 03 | 2 | UI-06, UI-07 | integration | `npm run test:ci -- src/components/home/__tests__/HomeScreen.test.tsx src/components/reminder/__tests__/ReminderRoute.test.tsx` | ✅ | ✅ green |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [x] `src/services/__tests__/homeFeed.test.ts` — reminder-first ordering, nearest reminder, and header copy verification
- [x] `src/services/__tests__/shareCardService.test.ts` — share card payload and fallback verification
- [x] `src/components/home/__tests__/HomeScreen.test.tsx` — home presentation coverage extended for header and reminder-note states
- [x] `src/components/editor/__tests__/NoteEditor.test.tsx` — share-action gating coverage on the editor surface
- [x] `src/components/reminder/__tests__/ReminderRoute.test.tsx` — reminder return-path coverage extended for snackbar feedback

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Share card renders crisply at 1080x540 | SHARE-01, SHARE-02 | Image fidelity and text scaling cannot be trusted from Jest alone | Generate a share card on device and confirm the gradient, title scaling, and lunar/Gregorian lines render clearly. |
| Android share sheet opens with the generated image | SHARE-04 | Native share surfaces are platform-controlled | Trigger share from a reminder-enabled note and confirm the Android share sheet opens with image payload, then test fallback text path by forcing capture failure. |
| Note-card scale-in animation feels subtle and respectful | UI-06 | Timing/easing quality needs real-device evaluation | Create or newly remind a note, return home, and confirm the card scales in once with a restrained 200ms spring. |
| Reminder-save snackbar does not fight existing editor banners | UI-07 | Visual stacking and timing need manual confirmation | Save a reminder on a note that also has the permission-denied banner state and confirm both surfaces remain readable and non-overlapping. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all missing references
- [x] No watch-mode flags
- [x] Feedback latency < 20s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** complete
