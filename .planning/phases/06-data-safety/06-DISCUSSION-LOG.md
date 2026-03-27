# Phase 6: Data Safety - Discussion Log

**Date:** 2026-03-27
**Mode:** Auto-selected defaults for zero-friction `gsd-next`

---

## Discussion 1: Settings Surface Shape

| Option | Why it could work | Pick |
|--------|-------------------|------|
| Standalone settings route from the existing overflow item, with backup/restore, prep defaults, and version in one screen | Matches the roadmap, keeps backup flows discoverable, and avoids modal sprawl from the home screen. | ✓ |
| Inline settings sheet from the home overflow menu | Faster initially, but cramped for backup progress, restore conflict flows, and Drive handoff states. | |
| Split backup and preferences into separate routes immediately | Flexible later, but heavier than Phase 6 needs and adds route overhead before the settings surface exists. | |

**User's choice:** `[auto] Standalone settings route from the existing overflow item, with backup/restore, prep defaults, and version in one screen`

---

## Discussion 2: Backup Transport Architecture

| Option | Why it could work | Pick |
|--------|-------------------|------|
| Shared backup contract with separate Google Drive adapter and local JSON adapter | Keeps payload validation and restore logic consistent across both paths while preserving fallback behavior. | ✓ |
| Drive-first implementation with local JSON added later | Reduces initial scope, but violates the locked fallback requirement for devices where Drive is unsuitable. | |
| Local JSON only in Phase 6, defer Drive to later | Lower integration cost, but misses the accepted v1 Google Drive backup wedge. | |

**User's choice:** `[auto] Shared backup contract with separate Google Drive adapter and local JSON adapter`

---

## Discussion 3: Offline Retry Behavior

| Option | Why it could work | Pick |
|--------|-------------------|------|
| Store one pending backup retry intent in runtime metadata and flush on app foreground or manual retry | Satisfies the queue requirement without background-job complexity and fits the existing app lifecycle model. | ✓ |
| Build a multi-item persistent retry queue with background execution | More robust eventually, but significantly heavier than the v1 requirement and hard to guarantee in Expo managed flow. | |
| Fail fast when offline and require manual retry only | Simpler, but does not meet the accepted queue-and-retry product expectation. | |

**User's choice:** `[auto] Store one pending backup retry intent in runtime metadata and flush on app foreground or manual retry`

---

## Locked Outcomes

- Phase 6 will add a real settings route from `Cài đặt & Sao lưu`.
- Backup/restore will share one schema-validation and overwrite-confirmation path across Drive and local JSON flows.
- Offline retry will use lightweight runtime metadata instead of background jobs.

---
*Phase: 06-data-safety*
*Discussion completed: 2026-03-27*
