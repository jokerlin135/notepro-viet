# Phase 6: Data Safety - Context

**Gathered:** 2026-03-27
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the v1 data-safety surface: a real Settings screen reachable from the home overflow menu, Google Drive backup/restore through `drive.appdata`, schema-validated restore with overwrite confirmation, local JSON fallback, offline backup retry handling, and prep-reminder default editing. Cloud sync, multi-device merge, and broader account management stay out of scope.

</domain>

<decisions>
## Implementation Decisions

### Settings surface and navigation
- **D-01:** Phase 6 introduces a standalone settings route reached from the existing home overflow item `Cài đặt & Sao lưu`. The screen owns backup, restore, prep-reminder defaults, and app version in one place instead of splitting those into separate modals.
- **D-02:** Prep reminder defaults remain part of the existing `settings` MMKV document and are edited directly inside the settings screen; no new reminder schema is introduced.

### Backup and restore boundary
- **D-03:** Backup export format is locked to `{ schemaVersion: 1, exportedAt: unix_ms, notes: Note[] }`, and the same validator/restore-conflict path must be shared by both Google Drive and local JSON inputs.
- **D-04:** Google Drive integration lives behind a dedicated backup service boundary using `drive.appdata` plus browser-based OAuth/deep-link return flow. Screen components must not embed Drive REST or token logic directly.
- **D-05:** Local JSON export/import is part of Phase 6, not a later polish item. It is the fallback path when the Drive flow is unavailable or unsuitable on device.

### Runtime and retry behavior
- **D-06:** Offline backup retry stays lightweight: Phase 6 stores a single pending retry intent in runtime metadata and flushes it on app foreground or explicit retry, rather than introducing background jobs or persistent queues.
- **D-07:** Backup/restore progress and result states should attach to the new settings surface. Phase 6 may reuse lightweight feedback patterns, but it must not add note-level persistence for backup UI state.

### the agent's Discretion
- Exact split between the settings route, backup service, and Drive adapter files
- Whether settings uses cards, list rows, or stacked sections, as long as it preserves the established visual language
- Exact runtime metadata shape for queued backup retry

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and requirements
- `.planning/ROADMAP.md` — Phase 6 goal, requirement mapping, and dependency from earlier note/reminder work
- `.planning/REQUIREMENTS.md` — `BACKUP-01` through `BACKUP-08`, `SETTINGS-01`, `SETTINGS-02`
- `.planning/PROJECT.md` — product positioning, Android-first scope, and offline-first constraint

### Product and UX specification
- `plans/plan-ceo.md` — Drive scope, export schema, fallback expectations, conflict copy, and settings content
- `.planning/research/ARCHITECTURE.md` — backup/settings service boundaries and suggested build order

### Existing implementation context
- `.planning/phases/05-home-screen-polish/05-03-SUMMARY.md` — current overflow menu and snackbar/feedback primitives now in place
- `.planning/phases/04-reminders-notifications/04-03-SUMMARY.md` — app shell already handles foreground lifecycle and deep-link return patterns
- `src/services/noteStorage.ts` — current note/settings MMKV persistence surface
- `src/services/settingsStorage.ts` — runtime metadata storage pattern already used for notification reliability state

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `app/index.tsx` and `src/components/home/HomeScreen.tsx` already own the overflow shell that Phase 6 will turn into real settings navigation.
- `src/services/noteStorage.ts` already reads and writes the canonical `settings` document, so prep-reminder defaults should stay on that boundary.
- `src/services/settingsStorage.ts` already demonstrates how runtime-only metadata can live outside notes/settings when persistence is operational rather than user-authored.
- `app/_layout.tsx` already responds to app foreground, which is the natural trigger for any queued backup retry flush.

### Established Patterns
- Thin routes in `app/` compose navigation and store/service boundaries while reusable UI lives in `src/components/*`.
- Phase 5 introduced lightweight feedback primitives instead of global stateful UI frameworks; Phase 6 should stay similarly small.
- Tests are centered on pure services and screen-level contracts, then backed by a small number of route integration checks.

### Integration Points
- The home overflow menu currently shows placeholder settings items only; Phase 6 must convert `Cài đặt & Sao lưu` into real navigation without disturbing `Giới thiệu`.
- The current settings schema only stores `prepReminderDefaultDays`, so Phase 6 must preserve backward compatibility while adding data-safety workflows around it.
- Backup/restore will operate on the same persisted `Note[]` shape used by MMKV today, which keeps export/import and local state aligned.

</code_context>

<specifics>
## Specific Ideas

- Keep the backup payload/validation layer pure and test-first before wiring any Drive or file-system calls.
- Treat Google Drive and local JSON as adapters over one shared backup contract so restore validation and overwrite rules cannot drift.
- Let the settings screen own progress and conflict UI while the backup service owns OAuth, payload generation, import validation, and retry intent semantics.

</specifics>

<deferred>
## Deferred Ideas

- Multi-device sync or merge resolution beyond overwrite confirmation
- Account/profile surfaces or Drive account switching UI
- Backup history lists, timestamps per device, or scheduled automatic backups
- Broader settings polish beyond backup/restore, prep defaults, and app version

</deferred>

---
*Phase: 06-data-safety*
*Context gathered: 2026-03-27*
