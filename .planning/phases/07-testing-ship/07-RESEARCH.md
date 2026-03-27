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

---
*Phase: 07-testing-ship*
*Research completed: 2026-03-27*
