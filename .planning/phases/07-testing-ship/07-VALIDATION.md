---
phase: 7
slug: testing-ship
status: complete
nyquist_compliant: true
wave_0_complete: true
created: 2026-03-27
---

# Phase 7 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | jest-expo + Jest |
| **Config file** | `package.json` (`jest.preset = "jest-expo"`) |
| **Quick run command** | `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts src/services/__tests__/notificationService.test.ts src/services/__tests__/backupService.test.ts src/services/__tests__/shareCardService.test.ts src/components/reminder/__tests__/ReminderRoute.test.tsx src/components/settings/__tests__/SettingsRoute.test.tsx` |
| **Full suite command** | `npm run test:ci` |
| **Estimated runtime** | ~2 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts src/services/__tests__/notificationService.test.ts src/services/__tests__/backupService.test.ts src/services/__tests__/shareCardService.test.ts src/components/reminder/__tests__/ReminderRoute.test.tsx src/components/settings/__tests__/SettingsRoute.test.tsx`
- **After every plan wave:** Run `npm run test:ci`
- **Before `$gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 7-01-01 | 01 | 1 | Cross-cutting verification | audit | `npm run test:ci -- src/services/__tests__/lunarCalendar.test.ts src/services/__tests__/notificationService.test.ts src/services/__tests__/backupService.test.ts src/services/__tests__/shareCardService.test.ts` | ✅ | ✅ green |
| 7-01-02 | 01 | 1 | Cross-cutting verification | integration | `npm run test:ci -- src/components/reminder/__tests__/ReminderRoute.test.tsx src/components/settings/__tests__/SettingsRoute.test.tsx` | ✅ | ✅ green |
| 7-01-03 | 01 | 1 | Cross-cutting verification | full | `npm run test:ci` | ✅ | ✅ green |
| 7-02-01 | 02 | 1 | Widget spike | spike | `npx expo config --type public` | ✅ | ✅ green |
| 7-02-02 | 02 | 1 | E2E verification | manual | `npm run test:ci -- src/components/reminder/__tests__/ReminderRoute.test.tsx src/components/settings/__tests__/SettingsRoute.test.tsx` | ✅ | ⚠️ blocked on device |
| 7-02-03 | 02 | 1 | Widget spike / device validation | documentation | `test -f .planning/phases/07-testing-ship/07-WIDGET-SPIKE.md && test -f .planning/phases/07-testing-ship/07-UAT.md` | ✅ | ✅ green |
| 7-03-01 | 03 | 2 | Ship readiness | full | `npm run test:ci` | ✅ | ✅ green |
| 7-03-02 | 03 | 2 | Ship readiness | static | `npx tsc --noEmit && npx expo config --type public` | ✅ | ✅ green |
| 7-03-03 | 03 | 2 | Ship readiness | documentation | `test -f .planning/phases/07-testing-ship/07-RELEASE-CHECKLIST.md` | ✅ | ✅ green |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ blocked/manual follow-up*

---

## Wave 0 Requirements

- [x] `.planning/phases/07-testing-ship/07-UAT.md` — consolidated manual validation checklist and blocker log
- [x] `.planning/phases/07-testing-ship/07-WIDGET-SPIKE.md` — explicit widget accept/defer recommendation with evidence
- [x] `.planning/phases/07-testing-ship/07-RELEASE-CHECKLIST.md` — release-readiness and ship handoff checklist

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions | Outcome |
|----------|-------------|------------|-------------------|---------|
| End-to-end flow works on device | Cross-cutting verification | Reminder scheduling, system permissions, and notification delivery are runtime-dependent | Create a note, set a lunar reminder, background the app, confirm notification delivery, and verify tap-to-open reaches the correct note. | BLOCKED - no Android device/AVD in current environment |
| Google Drive backup/restore returns to the app cleanly | Cross-cutting verification | Browser OAuth and redirect behavior cannot be trusted from Jest | Trigger backup and restore from settings on device, confirm browser handoff succeeds, and verify data remains intact. | BLOCKED - requires device plus final OAuth config |
| Local JSON export/import is usable on Android | Cross-cutting verification | Share sheet and file picker are native surfaces | Export a JSON backup, save/share it, then import it back and confirm overwrite flow plus restored notes. | BLOCKED - requires Android native file surfaces |
| Share-card fidelity and snackbar/banner stacking feel right | Cross-cutting verification | Visual quality and stacked transient surfaces need real-device judgement | Generate a share card, verify image output, then save a reminder while backup/status banners are present and confirm layout remains readable. | BLOCKED - manual polish checks pending |
| Widget spike outcome is evidence-based | Widget spike | Feasibility depends on actual platform and dependency constraints | Record what package/runtime path was tested, what blocked or succeeded, and whether v1 acceptance is justified. | PASS - explicit defer captured in `07-WIDGET-SPIKE.md` |

---

## Final Outcomes

- Quick release-critical baseline: PASS (`6` suites, `25` tests)
- Full automated suite: PASS (`17` suites, `67` tests)
- Type check: PASS
- Expo config resolution: PASS
- Device-only Android UAT: BLOCKED outside a headless shell and now consolidated into `07-UAT.md`
- Widget decision: DEFER to v2 with written rationale and references

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or explicit manual verification
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 defines the missing audit artifacts Phase 7 must produce
- [x] No watch-mode flags
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** conditional - automated verification complete; Android device UAT and external release configuration still pending
