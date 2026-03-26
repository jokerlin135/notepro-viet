---
phase: 1
slug: project-setup-foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-26
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | jest-expo + Jest |
| **Config file** | `package.json` (`jest.preset = "jest-expo"`) |
| **Quick run command** | `npm run test -- --runInBand src/store/__tests__/noteStore.test.ts src/services/__tests__/noteStorage.test.ts` |
| **Full suite command** | `npm run test -- --runInBand` |
| **Estimated runtime** | ~20 seconds once Phase 1 tests exist |

---

## Sampling Rate

- **After every task commit:** Run the quick Jest command scoped to the touched area.
- **After every plan wave:** Run `npm run test -- --runInBand`
- **Before `$gsd-verify-work`:** Full suite must be green.
- **Max feedback latency:** 20 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 1-01-01 | 01 | 1 | UI-01 | config/smoke | `npm run test -- --runInBand __tests__/app-shell-test.tsx` | ❌ W0 | ⬜ pending |
| 1-01-02 | 01 | 1 | UI-03 | config/smoke | `npm run test -- --runInBand __tests__/app-shell-test.tsx` | ❌ W0 | ⬜ pending |
| 1-01-03 | 01 | 1 | UI-05 | spike/assertion | `npm run test -- --runInBand __tests__/app-shell-test.tsx` | ❌ W0 | ⬜ pending |
| 1-02-01 | 02 | 2 | UI-01 | component/unit | `npm run test -- --runInBand src/constants/__tests__/designTokens.test.ts` | ❌ W0 | ⬜ pending |
| 1-02-02 | 02 | 2 | UI-02 | component/unit | `npm run test -- --runInBand src/constants/__tests__/designTokens.test.ts` | ❌ W0 | ⬜ pending |
| 1-02-03 | 02 | 2 | UI-03 | component/smoke | `npm run test -- --runInBand __tests__/app-shell-test.tsx` | ❌ W0 | ⬜ pending |
| 1-02-04 | 02 | 2 | UI-04 | component/unit | `npm run test -- --runInBand src/constants/__tests__/designTokens.test.ts` | ❌ W0 | ⬜ pending |
| 1-02-05 | 02 | 2 | UI-05 | component/smoke | `npm run test -- --runInBand __tests__/app-shell-test.tsx` | ❌ W0 | ⬜ pending |
| 1-03-01 | 03 | 2 | NOTE-05 | unit | `npm run test -- --runInBand src/store/__tests__/noteStore.test.ts src/services/__tests__/noteStorage.test.ts` | ❌ W0 | ⬜ pending |
| 1-03-02 | 03 | 2 | NOTE-06 | unit | `npm run test -- --runInBand src/store/__tests__/noteStore.test.ts src/services/__tests__/noteStorage.test.ts` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `package.json` — add `test` script and `jest` preset configuration for `jest-expo`
- [ ] `__tests__/app-shell-test.tsx` — smoke test for app shell/font bootstrap
- [ ] `src/constants/__tests__/designTokens.test.ts` — token exports verification
- [ ] `src/store/__tests__/noteStore.test.ts` — draft lifecycle and schemaVersion behavior
- [ ] `src/services/__tests__/noteStorage.test.ts` — MMKV adapter read/write verification
- [ ] `.planning/phases/01-project-setup-foundation/01-SPIKE-NOTES.md` — documented spike findings and verdict slots

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| App boots on Android dev environment | NOTE-05 | Native/bootstrap validation cannot be fully trusted from unit tests alone | Run the Expo/dev build on Android emulator or device and confirm app reaches the root shell without red screen. |
| NotoSans renders Vietnamese diacritics without clipping | UI-01, UI-04 | Font rendering is device/runtime specific | Render sample text containing `ệ`, `ổ`, `ượ`, `ẳ`, `ữ` and visually confirm no clipping at default and enlarged font scale. |
| WheelPicker feasibility | UI-05 | Requires runtime interaction and device feel | Run the spike screen/build and confirm the chosen picker mounts, scrolls, and respects touch targets on Android. |
| `react-native-view-shot` feasibility | UI-05 | Native capture needs real runtime validation | Execute the spike flow and confirm a captured image URI is returned successfully. |
| Android widget feasibility verdict | UI-05 | No official Expo Android path exists to rely on | Build or document the chosen Android widget spike and record whether the path is viable or deferred. |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all missing references
- [ ] No watch-mode flags
- [ ] Feedback latency < 20s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
