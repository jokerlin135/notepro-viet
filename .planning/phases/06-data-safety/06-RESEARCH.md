# Phase 6 Research — Data Safety

**Date:** 2026-03-27
**Status:** Complete

## Summary

Phase 6 should stay lightweight if it separates the problem into three bounded systems instead of one large settings refactor:

1. a real settings route and preferences surface
2. a shared backup contract with restore validation plus local JSON fallback
3. a Google Drive adapter with queued offline retry and progress wiring

That split keeps the settings UI and backup domain moving in parallel while preserving one canonical export/import contract for both Drive and local file paths.

## Recommended Plan Shape

**Plan count:** 3 plans

**Wave structure:**
- **Wave 1:** settings route foundation and backup domain/local fallback
- **Wave 2:** Google Drive adapter, queued retry, and settings progress integration

## Key Recommendations

- Add a dedicated settings route now and wire the home overflow item there instead of stretching the home menu into a backup surface.
- Keep backup payload creation, schema validation, overwrite confirmation metadata, and local JSON fallback behind one backup service boundary.
- Treat Google Drive and local JSON as adapters over the same export/import contract so backup and restore semantics do not drift.
- Reuse the existing runtime-metadata pattern from notification reliability state for queued offline backup retry instead of introducing a heavier queue or background worker.
- Keep Phase 6 on an Expo-safe path: browser OAuth/deep-link return plus file-system/share adapters are preferable to native-only Google APIs.

## Relevant Dependencies and Constraints

| Concern | Likely dependency or seam | Why it matters |
|--------|----------------------------|----------------|
| Browser OAuth for Drive | `expo-auth-session` / existing browser handoff pattern | Fits Expo managed workflow and the locked browser-based Drive auth flow. |
| Writing local JSON for export | `expo-file-system` | Required to materialize the canonical backup payload before sharing/exporting. |
| Local JSON export fallback | `expo-sharing` | Explicitly required when Drive is unavailable. |
| Local JSON import | file picker or equivalent adapter | Restore needs a file input path separate from Drive. |
| Queued retry state | dedicated runtime storage key | Keeps operational retry metadata out of notes and user-authored settings. |

## Option Comparison

| Decision | Rejected option | Chosen option | Why |
|---------|------------------|---------------|-----|
| Settings surface | keep using placeholder menu items | standalone settings route | Backup/restore and progress states need more room than the menu can provide. |
| Backup architecture | separate Drive and local restore validators | shared backup contract with adapters | Prevents schema and overwrite rules from diverging. |
| Offline retry | background worker or multi-item queue | single pending retry intent in runtime metadata | Matches the requirement with lower Expo/runtime complexity. |

## Risks to Plan Around

- Drive OAuth setup has real configuration friction, so the plan should isolate auth/adapter work from payload and settings UI work.
- Local JSON fallback needs both export and import seams; if import is not planned explicitly, restore completeness will slip.
- Progress and retry states can easily leak into the note/settings documents if runtime metadata boundaries are not made explicit.

## Open Questions Left to Execution

- Exact auth helper and file-picker package choices once implementation starts
- Exact visual layout for the settings sections and restore conflict modal
- Whether backup retry flush is triggered only on foreground or also by an explicit retry CTA

## Planning Recommendation

Proceed directly to planning. No separate `UI-SPEC.md` is necessary for this phase because the settings surface can reuse the existing app language and the canonical product docs already lock the required content and states.

---
*Phase: 06-data-safety*
*Research completed: 2026-03-27*
