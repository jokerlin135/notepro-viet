# Phase 7: Testing & Ship - Context

**Gathered:** 2026-03-27
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the v1 release-readiness pass: consolidate cross-phase verification, close only blocking test or behavior gaps, execute the widget compatibility spike, and prepare Android-first ship artifacts. New product capabilities remain out of scope unless a blocker fix is strictly required to ship what already exists.

</domain>

<decisions>
## Implementation Decisions

### Verification and bug-fix scope
- **D-01:** Phase 7 is a verification-and-ship phase, not a feature-expansion phase. It may fix blocking regressions or missing verification only when those issues directly block v1 release confidence.
- **D-02:** Existing automated suites from Phases 1-6 are the baseline. New tests added in Phase 7 should close concrete gaps discovered during audit, not trigger broad refactors or speculative hardening.

### Manual validation and release readiness
- **D-03:** Manual-only checks accumulated in Phases 3-6 are first-class input for this phase. Phase 7 should consolidate them into one execution checklist instead of leaving them scattered across prior validation files.
- **D-04:** Release prep remains Android-first for v1 and should center on device validation, blocker triage, PR/ship readiness, and Play Store preparation artifacts rather than introducing new UX work.

### Widget spike decision gate
- **D-05:** The home screen widget stays spike-only in Phase 7. The required outcome is an explicit accept-into-v1 or defer-to-v2 decision, not full widget delivery by default.
- **D-06:** If the widget spike reveals native complexity, release risk, or verification instability, default to defer and document the rationale instead of forcing implementation into the milestone.

### the agent's Discretion
- Exact split between audit, widget spike, blocker-fix, and ship-prep execution plans
- Whether widget spike runs before or after broader manual validation, as long as the decision is recorded explicitly
- Exact format of the consolidated UAT and release-readiness artifacts

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and goals
- `.planning/ROADMAP.md` — Phase 7 goal, success criteria, and dependency on all prior work
- `.planning/REQUIREMENTS.md` — cross-phase requirement inventory to audit against
- `.planning/PROJECT.md` — Android-first v1 scope, offline-first product stance, and release constraints
- `.planning/STATE.md` — current milestone status and recent phase outcomes

### Product and spike intent
- `plans/plan-ceo.md` — widget is accepted pending spike; release-quality behaviors for reminders, share, and backup are already locked

### Existing verification sources
- `.planning/phases/03-lunar-calendar-engine/03-VALIDATION.md` — lunar picker and leap-month manual checks still outstanding
- `.planning/phases/04-reminders-notifications/04-VALIDATION.md` — notification permission, exact alarm, battery optimization, and tap-routing checks
- `.planning/phases/05-home-screen-polish/05-VALIDATION.md` — share-card fidelity, animation feel, and snackbar stacking checks
- `.planning/phases/06-data-safety/06-VALIDATION.md` — Drive OAuth, local JSON, offline retry, and overwrite-copy checks

### Current implementation seams
- `app/_layout.tsx` — foreground reschedule and queued backup retry hooks already exist
- `app/settings.tsx` — backup/restore orchestration surface introduced in Phase 6
- `src/services/notifications/notificationService.ts` — reminder scheduling and re-schedule boundary
- `src/services/backup/googleDriveBackupService.ts` — Drive adapter boundary and retry semantics
- `src/services/share/shareCardService.ts` — share-card generation and fallback path

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- The repo already has strong route-level and service-level Jest coverage for lunar math, notifications, backup, share, and settings.
- Manual validation seams are explicit from prior phases instead of being implicit tribal knowledge; Phase 7 can consolidate them without rediscovering scope.
- The app shell already handles deep-link return, app-foreground refresh, and queued backup retry, which reduces Phase 7 focus to validation and blocker closure rather than new architecture.

### Established Patterns
- Thin route orchestration plus pure services are already the dominant pattern, so Phase 7 fixes should stay localized and test-first.
- Each completed phase leaves a validation contract; Phase 7 should treat those as executable audit input, not as stale notes.
- Summary and validation artifacts are part of the ship signal, so Phase 7 should produce explicit go/no-go docs rather than relying on terminal output alone.

### Integration Points
- Widget feasibility depends on how well the current home/feed/reminder model can be projected into a native widget boundary without destabilizing the Expo-managed app.
- The release-critical E2E path crosses note creation, lunar reminder configuration, notification delivery, share, and backup flows, so Phase 7 must verify seams across multiple prior phases rather than within one subsystem.
- Google Drive OAuth still requires device/runtime validation because the adapter is present but credentials and browser return flow are environment-sensitive.

</code_context>

<specifics>
## Specific Ideas

- Start Phase 7 by turning prior manual checks into one consolidated UAT checklist and blocker matrix.
- Treat widget work as an explicit go/no-go spike with a written defer path ready if the native surface is too risky for v1.
- Keep release prep actionable: versioning, validation evidence, PR/ship steps, and unresolved blockers should all end up in explicit artifacts.

</specifics>

<deferred>
## Deferred Ideas

- Full widget implementation if the spike shows meaningful native complexity or release risk
- CI/CD, EAS automation, or broader release engineering improvements beyond what is needed to ship this milestone safely
- Non-blocking polish issues discovered during UAT that do not threaten v1 acceptance

</deferred>

---
*Phase: 07-testing-ship*
*Context gathered: 2026-03-27*
