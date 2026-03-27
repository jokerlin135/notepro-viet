---
phase: 6
slug: data-safety
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-03-27
---

# Phase 6 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | jest-expo + Jest |
| **Config file** | `package.json` (`jest.preset = "jest-expo"`) |
| **Quick run command** | `npm run test:ci -- src/services/__tests__/backupService.test.ts src/components/settings/__tests__/SettingsScreen.test.tsx src/components/settings/__tests__/SettingsRoute.test.tsx` |
| **Full suite command** | `npm run test:ci` |
| **Estimated runtime** | ~25 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run test:ci -- src/services/__tests__/backupService.test.ts src/components/settings/__tests__/SettingsScreen.test.tsx src/components/settings/__tests__/SettingsRoute.test.tsx`
- **After every plan wave:** Run `npm run test:ci`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 25 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 6-01-01 | 01 | 1 | SETTINGS-01 | component | `npm run test:ci -- src/components/settings/__tests__/SettingsRoute.test.tsx` | ⬜ | ⬜ pending |
| 6-01-02 | 01 | 1 | SETTINGS-02 | component | `npm run test:ci -- src/components/settings/__tests__/SettingsScreen.test.tsx` | ⬜ | ⬜ pending |
| 6-01-03 | 01 | 1 | SETTINGS-02 | component | `npm run test:ci -- src/components/settings/__tests__/SettingsScreen.test.tsx` | ⬜ | ⬜ pending |
| 6-02-01 | 02 | 1 | BACKUP-03, BACKUP-04 | unit | `npm run test:ci -- src/services/__tests__/backupService.test.ts` | ⬜ | ⬜ pending |
| 6-02-02 | 02 | 1 | BACKUP-05 | unit | `npm run test:ci -- src/services/__tests__/backupService.test.ts` | ⬜ | ⬜ pending |
| 6-02-03 | 02 | 1 | BACKUP-06 | unit | `npm run test:ci -- src/services/__tests__/backupService.test.ts` | ⬜ | ⬜ pending |
| 6-03-01 | 03 | 2 | BACKUP-01, BACKUP-02 | integration | `npm run test:ci -- src/components/settings/__tests__/SettingsRoute.test.tsx src/services/__tests__/backupService.test.ts` | ⬜ | ⬜ pending |
| 6-03-02 | 03 | 2 | BACKUP-07 | integration | `npm run test:ci -- src/components/settings/__tests__/SettingsRoute.test.tsx src/services/__tests__/backupService.test.ts` | ⬜ | ⬜ pending |
| 6-03-03 | 03 | 2 | BACKUP-08 | component | `npm run test:ci -- src/components/settings/__tests__/SettingsScreen.test.tsx src/components/settings/__tests__/SettingsRoute.test.tsx` | ⬜ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/services/__tests__/backupService.test.ts` — backup payload, schema validation, conflict metadata, Drive adapter, and retry semantics
- [ ] `src/components/settings/__tests__/SettingsScreen.test.tsx` — settings content, prep defaults, progress states, and conflict UI
- [ ] `src/components/settings/__tests__/SettingsRoute.test.tsx` — overflow navigation and route/service integration seams

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Google browser auth returns to the app cleanly | BACKUP-01, BACKUP-02 | OAuth redirect behavior depends on native browser/app-link runtime | Trigger backup or restore from settings and confirm the browser handoff returns to the correct in-app state. |
| Local JSON fallback works on a real Android device | BACKUP-06 | File export/import surfaces are native and device-specific | Export a local JSON backup, confirm share/save succeeds, then import it back through the restore flow. |
| Offline backup queues and retries on later foreground | BACKUP-07 | Requires lifecycle and connectivity behavior beyond Jest | Start a backup while offline, confirm the queued message/state appears, restore connectivity, foreground the app, and confirm retry executes. |
| Restore conflict copy and overwrite result feel correct | BACKUP-05 | Modal wording and destructive confirmation should be validated visually | Restore a backup over existing notes and confirm the overwrite prompt plus success feedback are clear and accurate. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all missing references
- [x] No watch-mode flags
- [x] Feedback latency < 25s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
