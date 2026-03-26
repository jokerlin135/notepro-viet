---
phase: 2
slug: core-note-features
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-03-26
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | jest-expo + Jest |
| **Config file** | `package.json` (`jest.preset = "jest-expo"`) |
| **Quick run command** | `npm run test:ci -- src/components/home/__tests__/HomeScreen.test.tsx src/components/editor/__tests__/NoteEditor.test.tsx src/components/note/__tests__/NoteActions.test.tsx src/services/__tests__/noteTransforms.test.ts` |
| **Full suite command** | `npm run test:ci` |
| **Estimated runtime** | ~20 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run test:ci -- src/components/home/__tests__/HomeScreen.test.tsx src/components/editor/__tests__/NoteEditor.test.tsx src/components/note/__tests__/NoteActions.test.tsx src/services/__tests__/noteTransforms.test.ts`
- **After every plan wave:** Run `npm run test:ci`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 20 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 2-01-01 | 01 | 1 | HOME-01 | component | `npm run test:ci -- src/components/home/__tests__/HomeScreen.test.tsx` | ❌ W0 | ⬜ pending |
| 2-01-02 | 01 | 1 | HOME-05 | component | `npm run test:ci -- src/components/home/__tests__/HomeScreen.test.tsx` | ❌ W0 | ⬜ pending |
| 2-01-03 | 01 | 1 | HOME-08 | component | `npm run test:ci -- src/components/home/__tests__/HomeScreen.test.tsx` | ❌ W0 | ⬜ pending |
| 2-02-01 | 02 | 1 | NOTE-01 | component | `npm run test:ci -- src/components/editor/__tests__/NoteEditor.test.tsx src/services/__tests__/noteTransforms.test.ts` | ❌ W0 | ⬜ pending |
| 2-02-02 | 02 | 1 | NOTE-02 | component | `npm run test:ci -- src/components/editor/__tests__/NoteEditor.test.tsx src/services/__tests__/noteTransforms.test.ts` | ❌ W0 | ⬜ pending |
| 2-02-03 | 02 | 1 | NOTE-07 | unit | `npm run test:ci -- src/services/__tests__/noteTransforms.test.ts` | ❌ W0 | ⬜ pending |
| 2-03-01 | 03 | 2 | COLOR-01 | component | `npm run test:ci -- src/components/note/__tests__/NoteActions.test.tsx` | ❌ W0 | ⬜ pending |
| 2-03-02 | 03 | 2 | NOTE-04 | component | `npm run test:ci -- src/components/note/__tests__/NoteActions.test.tsx` | ❌ W0 | ⬜ pending |
| 2-03-03 | 03 | 2 | COLOR-03 | unit | `npm run test:ci -- src/components/note/__tests__/NoteActions.test.tsx` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/components/home/__tests__/HomeScreen.test.tsx` — home shell, empty state, and card rendering verification
- [ ] `src/components/editor/__tests__/NoteEditor.test.tsx` — note editing and type-switch behavior
- [ ] `src/components/note/__tests__/NoteActions.test.tsx` — color picker and delete flow verification
- [ ] `src/services/__tests__/noteTransforms.test.ts` — checklist/text conversion and color helper semantics

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Card grid feels readable on 360dp width | HOME-01 | Visual density and truncation are device-specific | Run the home screen on a narrow Android emulator/device and confirm two cards remain readable without overlap. |
| Long-press reliably triggers delete confirmation | NOTE-04 | Gesture feel is difficult to trust from unit tests alone | Long-press a card on Android, confirm the delete dialog appears consistently, then cancel and retry. |
| Editor keyboard behavior with large font scale | NOTE-01, NOTE-03, UI-05 | Keyboard and font scaling interactions are runtime-specific | Open a note at 150% system font size and verify title/body inputs remain usable without clipping. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all missing references
- [x] No watch-mode flags
- [x] Feedback latency < 20s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
