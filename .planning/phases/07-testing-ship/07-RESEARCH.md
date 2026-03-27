# Phase 7 Research — Testing & Ship

**Date:** 2026-03-27
**Status:** Complete

## Summary

Phase 7 should behave like a bounded release-readiness pass rather than one more feature phase. The safest shape is to separate final work into three concerns:

1. cross-phase verification audit and blocker triage
2. widget feasibility spike plus device-only validation
3. release-readiness packaging and ship handoff

That split keeps widget exploration from swallowing the full release pass and gives the final ship decision explicit evidence instead of informal session memory.

## Recommended Plan Shape

**Plan count:** 3 plans

**Wave structure:**
- **Wave 1:** verification audit/gap closure and widget-plus-device spike in parallel
- **Wave 2:** blocker resolution, release checklist, and ship handoff prep

## Key Recommendations

- Start with a consolidated UAT and blocker matrix derived from the outstanding manual-only checks in Phases 3-6.
- Keep Phase 7 fixes tightly bounded to issues that block v1 confidence; document everything else for defer/backlog rather than letting the phase become a broad polish cycle.
- Treat the widget as a go/no-go spike with a written accept/defer recommendation. Defer is the safe default if native complexity or regression risk is non-trivial.
- Make release prep explicit: versioning, credentials, device validation evidence, PR/ship path, and unresolved blockers should all live in concrete artifacts.

## Relevant Dependencies and Constraints

| Concern | Likely dependency or seam | Why it matters |
|--------|----------------------------|----------------|
| Final automated confidence | Existing Jest suites across lunar, notifications, backup, share, settings, and store | Phase 7 should reuse strong existing coverage instead of inventing a new test harness. |
| Device-only behaviors | Android device/emulator with notifications, sharing, and browser auth | Critical flows like Drive OAuth, local JSON import/export, notification delivery, and share fidelity cannot be closed in Jest alone. |
| Widget spike | Expo/native compatibility and app data projection seams | Widget work can quickly expand into native complexity and must be explicitly risk-assessed. |
| Ship prep | Release checklist and branch/review flow | The final milestone needs auditable handoff artifacts, not just a green terminal. |

## Option Comparison

| Decision | Rejected option | Chosen option | Why |
|---------|------------------|---------------|-----|
| Phase 7 scope | broad polish pass across all surfaced issues | blocker-only fixes plus explicit deferrals | Protects schedule and keeps verification work focused on ship confidence. |
| Widget handling | assume widget ships in v1 | spike with explicit accept/defer gate | Preserves learning while keeping native risk bounded. |
| Release prep | informal session notes only | explicit UAT, spike, and release-readiness artifacts | Creates a durable handoff into final verify and ship commands. |

## Risks to Plan Around

- Phase 7 can balloon if every minor UAT observation becomes a fix candidate.
- Widget investigation can absorb disproportionate time unless the spike is bounded and decision-oriented.
- Manual validation evidence can disappear across sessions if it is not centralized into one checklist and release doc.

## Open Questions Left to Execution

- Whether widget feasibility is strong enough to justify even a minimal v1 implementation
- Which, if any, missing automated checks discovered during the audit are genuinely ship-blocking
- Whether release prep needs any small versioning or metadata adjustments beyond documentation and validation evidence

## Planning Recommendation

Proceed directly to planning. No separate `UI-SPEC.md` is needed because Phase 7 is operational and verification-focused rather than a new surface-design phase.

## Fastest Blocker Closure Order

Close the remaining blockers in this order:

1. **Provision Google Drive OAuth client IDs and rebuild the Android dev/debug build**
   - This is the only step that unblocks both Drive browser return and offline retry.
   - It is a release-ops prerequisite, not a product/code feature task.
   - Required inputs: final Android package `com.notepro.viet`, release/debug SHA-1, and Google OAuth Android client config.

2. **Verify exact-alarm settings handoff and return path**
   - This is the fastest remaining device-only notification check because it does not depend on waiting for a scheduled occurrence.
   - It exercises the same reminder save route already proven to show permission UX.
   - It reduces ambiguity before attempting slower end-to-end notification delivery.

3. **Verify real notification delivery and tap-to-open**
   - Run this after exact-alarm handoff so the notification stack is already in a known-good permission/settings state.
   - If the yearly lunar schedule cannot be forced to fire in a short window, add a temporary debug seam to schedule the same payload within 60 seconds instead of waiting on the real calendar.

4. **Verify Google Drive browser return for backup and restore**
   - Once OAuth credentials are live in the build, validate the browser handoff and return path before attempting offline retry.
   - This confirms the online happy path and removes ambiguity if retry later fails.

5. **Verify offline queue and foreground retry**
   - Run this last, immediately after a successful online Drive backup path, while credentials and app state are known-good.
   - Treat it as a mixed workflow/device check, not a pure networking check.

## Blocker Classification

| Blocker | Type | Primary dependency |
|---------|------|--------------------|
| Exact alarm settings handoff + return | Device/manual workflow | Android settings surface on A53 |
| Notification delivery + tap-to-open | Device/manual workflow | Notification scheduling runtime and a short verification window |
| Drive backup/restore browser return | Release ops + device/manual workflow | Valid Google OAuth client IDs in the installed build |
| Offline backup queue + foreground retry | Release ops + workflow verification | Valid Drive config plus a reproducible offline trigger |

## Recommended Debug and Verification Seams

- **Notification fast-fire seam:** If on-device timing is slow, add a temporary dev-only trigger that schedules the same `noteId` payload 60 seconds in the future through `src/services/notifications/notificationService.ts`. Remove the seam after verification or hide it behind `__DEV__`.
- **Offline retry seam:** If Wi-Fi debugging makes network loss unsafe to test, prefer USB for this pass. If USB is unavailable, add a temporary dev-only force-offline toggle around `ensureNetworkAsync()` in `src/services/backup/googleDriveBackupService.ts` so queue/flush can be tested without breaking the ADB session.
- **Foreground flush observation:** Use the existing foreground hook in `app/_layout.tsx` as the verification seam for queued backup retry. Do not create a second retry mechanism.

## Operator Notes

- Do not spend more device time on Drive verification before OAuth client IDs are provisioned in the installed build.
- Do not wait on real lunar calendar timing if an immediate notification seam can close the blocker faster and still prove `NOTIF-11`.
- Keep this as a blocker-closure loop. Any non-blocking UX observations should be documented and deferred.

---
*Phase: 07-testing-ship*
*Research completed: 2026-03-27*
