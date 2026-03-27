---
phase: 06-data-safety
plan: "02"
subsystem: backup-contract
tags: [backup, local-json, restore, jest]
requires:
  - phase: 01-03
    provides: "Canonical `Note` persistence and draft storage already exist on MMKV"
provides:
  - "Shared backup payload and restore validator for all import/export paths"
  - "Local JSON export/import adapter over the same contract as Drive"
  - "Restore conflict metadata plus overwrite dialog seam"
affects: [phase-06-03, settings, backup]
tech-stack:
  added: []
  patterns: ["Shared backup contract", "Restore-before-overwrite validation", "Local adapter over canonical payload"]
key-files:
  created: [src/services/backup/backupService.ts, src/services/backup/localBackupAdapter.ts, src/components/settings/RestoreConflictDialog.tsx, src/services/__tests__/backupService.test.ts]
  modified: [src/store/noteStore.ts, src/store/__tests__/noteStore.test.ts, jest.setup.ts]
key-decisions:
  - "Use one validator and one restore-preparation path for both Drive and local JSON to prevent schema drift."
  - "Add `replaceAllNotes` to the note store so restore replaces persisted state cleanly without bypassing the existing persistence boundary."
patterns-established:
  - "Backup adapters should return raw payloads or canonical documents, while overwrite decisions stay inside the shared backup domain."
  - "Restore confirmation copy should be driven from `exportedAt` and note counts supplied by the domain service, not recomputed in the modal."
requirements-completed: [BACKUP-03, BACKUP-04, BACKUP-05, BACKUP-06]
duration: 8min
completed: 2026-03-27
---

# Phase 6: Data Safety Summary

**Drive and local fallback now share one locked backup contract, including overwrite confirmation and restore validation**

## Performance

- **Duration:** 8 min
- **Started:** 2026-03-27T09:10:00+07:00
- **Completed:** 2026-03-27T09:18:00+07:00
- **Tasks:** 3
- **Files modified:** 6

## Accomplishments

- Added the canonical backup payload `{ schemaVersion, exportedAt, notes }` plus schema and note-shape validation before any restore occurs.
- Added the local JSON fallback adapter for export/import on top of the same contract used by Drive.
- Added restore conflict metadata and a `Ghi đè [N] ghi chú từ [DD/MM/YYYY]?` confirmation seam, then regression-protected the whole domain with dedicated backup tests.

## Task Commits

Plan implementation landed in the shared Phase 6 feature commit because the restore dialog, settings route, and store restore seam overlap with the later Drive integration:

1. **Task 1: Add the canonical backup payload and restore validation service** - `f161c1c` (feat)
2. **Task 2: Add the local JSON fallback adapter and restore conflict seam** - `f161c1c` (feat)
3. **Task 3: Add backup service tests for payload, validation, conflict metadata, and local fallback** - `f161c1c` (test)

**Plan metadata:** recorded in this summary commit

## Files Created/Modified

- `src/services/backup/backupService.ts` - canonical payload creation, parsing, validation, and restore conflict metadata
- `src/services/backup/localBackupAdapter.ts` - export/import seam for fallback JSON files
- `src/components/settings/RestoreConflictDialog.tsx` - overwrite confirmation surface driven by shared metadata
- `src/store/noteStore.ts` - `replaceAllNotes` restore seam
- `src/services/__tests__/backupService.test.ts` - payload, schema, fallback, and retry regression coverage
- `jest.setup.ts` - new Expo module mocks for file-system, sharing, network, and auth-session

## Decisions Made

- Kept restore validation pure and synchronous so route code can decide between immediate restore and overwrite confirmation without branching on adapter type.
- Treated local JSON as a first-class adapter rather than a one-off escape hatch, which keeps Drive and fallback semantics aligned.

## Deviations from Plan

None. The shared backup contract and local fallback shipped exactly on the intended boundary.

## Issues Encountered

- The new backup flow pulled in several Expo modules that needed deterministic Jest mocks before the route and service tests would stabilize.

## User Setup Required

Manual Android validation is still needed for real file pickers and the share sheet that saves/exports the JSON file.

## Next Phase Readiness

Phase 6 now has a single restore/overwrite contract that the Drive adapter can call without duplicating schema, parsing, or conflict logic.

---
*Phase: 06-data-safety*
*Completed: 2026-03-27*
