# Roadmap — ColorNote Pro Việt v1

## Overview

**7 phases** | **47 requirements mapped** | Standard granularity

| # | Phase | Goal | Requirements | Success Criteria |
|---|-------|------|--------------|------------------|
| 1 | Project Setup & Foundation | Expo project, data model, storage, design tokens | NOTE-05, NOTE-06, UI-01–07 | 4 |
| 2 | Core Note Features | Full note CRUD with color picker and grid display | NOTE-01–04, NOTE-07, COLOR-01–04, HOME-01, HOME-05–08 | 5 |
| 3 | Lunar Calendar Engine | Accurate lunar↔solar conversion with date picker UI | LUNAR-01–07 | 4 |
| 4 | Reminders & Notifications | Notification scheduling, permissions, battery optimization | NOTIF-01–12 | 5 |
| 5 | Home Screen Polish | Sorting, âm lịch header bar, animations, share card | HOME-02–04, SHARE-01–05, UI-06, UI-07 | 4 |
| 6 | Data Safety | Google Drive backup/restore with local fallback | BACKUP-01–08, SETTINGS-01–02 | 4 |
| 7 | Testing & Ship | E2E verification, Play Store preparation | Cross-cutting | 3 |

---

## Phase Details

### Phase 1: Project Setup & Foundation
**Goal:** Initialize Expo project with TypeScript, set up storage (MMKV), state management (Zustand), design system (colors, typography, spacing), and core data model with auto-save.

**UI hint**: yes

**Requirements:** NOTE-05, NOTE-06, UI-01, UI-02, UI-03, UI-04, UI-05, UI-06, UI-07

**Success criteria:**
1. Expo app runs on Android device/emulator
2. NotoSans font loaded and renders Vietnamese diacriticals without clipping
3. Design tokens (colors, spacing, typography) defined as constants
4. MMKV storage reads/writes Note objects with schemaVersion

**Day 1 spikes:**
- Verify `@dqcai/vn-lunar` works in Expo JS runtime
- Verify `react-native-view-shot` compatibility with Expo managed workflow
- Verify WheelPicker component availability

---

### Phase 2: Core Note Features
**Goal:** Users can create, edit, delete text/checklist notes with color picker. Home screen shows 2-column grid with FAB, empty state, and overflow menu.

**UI hint**: yes

**Requirements:** NOTE-01, NOTE-02, NOTE-03, NOTE-04, NOTE-07, COLOR-01, COLOR-02, COLOR-03, COLOR-04, HOME-01, HOME-05, HOME-06, HOME-07, HOME-08

**Success criteria:**
1. User can create text note, edit it, and see it in grid
2. User can create checklist note with toggleable items
3. Color picker bottom sheet shows 10 colors; selection applies immediately
4. Delete flow: long-press → confirmation dialog → note removed
5. Empty state shows illustration + CTA on first launch

**Dependencies:** Phase 1

---

### Phase 3: Lunar Calendar Engine
**Goal:** Vietnamese lunar↔solar conversion works perfectly. Date picker UI lets user select lunar date with live Gregorian preview. All 20+ test cases pass.

**UI hint**: yes

**Requirements:** LUNAR-01, LUNAR-02, LUNAR-03, LUNAR-04, LUNAR-05, LUNAR-06, LUNAR-07

**Success criteria:**
1. 20+ lunar date test cases pass (including leap months, year boundaries, 29-day months)
2. WheelPicker displays correct date options with dynamic day constraint
3. Live preview updates as user scrolls: "Năm nay: DD/MM/YYYY"
4. Leap month checkbox appears only when relevant

**Dependencies:** Phase 1
**GATE:** All 20 lunar test cases must pass before proceeding to Phase 4.

---

### Phase 4: Reminders & Notifications
**Goal:** Users can set yearly lunar reminders with notifications. Permission flows handle Android 12+/13+. Battery optimization prompt ensures reliability.

**UI hint**: yes

**Requirements:** NOTIF-01, NOTIF-02, NOTIF-03, NOTIF-04, NOTIF-05, NOTIF-06, NOTIF-07, NOTIF-08, NOTIF-09, NOTIF-10, NOTIF-11, NOTIF-12

**Success criteria:**
1. Creating a reminder schedules a notification for the correct Gregorian date
2. Prep reminder fires separately from main reminder
3. Re-scheduling on app foreground updates all notifications for current year
4. Permission denied → inline banner with "Bật ngay" button
5. Notification tap opens the correct note

**Dependencies:** Phase 3 (lunar conversion needed for date calculation)

---

### Phase 5: Home Screen Polish
**Goal:** Home screen feels alive with smart sorting (giỗ first), lunar header bar, note card animations, and share card generation.

**UI hint**: yes

**Requirements:** HOME-02, HOME-03, HOME-04, SHARE-01, SHARE-02, SHARE-03, SHARE-04, SHARE-05, UI-06, UI-07

**Success criteria:**
1. Notes with reminders sorted by days-until ascending above plain notes
2. Âm lịch header bar shows next giỗ info (or "Không có ngày giỗ sắp tới")
3. New note card appears with scale-in animation (200ms spring)
4. Share card generates correct PNG with red gradient and next occurrence date

**Dependencies:** Phase 4 (needs reminders to exist for sorting/header/share)

---

### Phase 6: Data Safety
**Goal:** Users can backup/restore notes via Google Drive or local JSON. Settings screen provides access to all backup and preferences.

**UI hint**: yes

**Requirements:** BACKUP-01, BACKUP-02, BACKUP-03, BACKUP-04, BACKUP-05, BACKUP-06, BACKUP-07, BACKUP-08, SETTINGS-01, SETTINGS-02

**Success criteria:**
1. Backup exports all notes to Google Drive (`drive.appdata`)
2. Restore imports and overwrites with confirmation dialog
3. Local JSON fallback works when no Google Play Services
4. Offline backup shows toast and queues retry

**Dependencies:** Phase 2 (notes must exist to backup)

---

### Phase 7: Testing & Ship
**Goal:** Full E2E testing, fix remaining issues, prepare for Google Play Store release.

**UI hint**: no

**Requirements:** Cross-cutting verification

**Success criteria:**
1. All unit tests pass (lunar, notifications, note store, backup, share)
2. E2E flow: create note → set reminder → receive notification
3. Home screen widget spike completed (accept into v1 or defer to v2)

**Dependencies:** All previous phases

---

## Requirement Traceability

| REQ-ID | Phase |
|--------|-------|
| NOTE-01 | 2 |
| NOTE-02 | 2 |
| NOTE-03 | 2 |
| NOTE-04 | 2 |
| NOTE-05 | 1 |
| NOTE-06 | 1 |
| NOTE-07 | 2 |
| COLOR-01 | 2 |
| COLOR-02 | 2 |
| COLOR-03 | 2 |
| COLOR-04 | 2 |
| LUNAR-01 | 3 |
| LUNAR-02 | 3 |
| LUNAR-03 | 3 |
| LUNAR-04 | 3 |
| LUNAR-05 | 3 |
| LUNAR-06 | 3 |
| LUNAR-07 | 3 |
| NOTIF-01 | 4 |
| NOTIF-02 | 4 |
| NOTIF-03 | 4 |
| NOTIF-04 | 4 |
| NOTIF-05 | 4 |
| NOTIF-06 | 4 |
| NOTIF-07 | 4 |
| NOTIF-08 | 4 |
| NOTIF-09 | 4 |
| NOTIF-10 | 4 |
| NOTIF-11 | 4 |
| NOTIF-12 | 4 |
| HOME-01 | 2 |
| HOME-02 | 5 |
| HOME-03 | 5 |
| HOME-04 | 5 |
| HOME-05 | 2 |
| HOME-06 | 2 |
| HOME-07 | 2 |
| HOME-08 | 2 |
| BACKUP-01 | 6 |
| BACKUP-02 | 6 |
| BACKUP-03 | 6 |
| BACKUP-04 | 6 |
| BACKUP-05 | 6 |
| BACKUP-06 | 6 |
| BACKUP-07 | 6 |
| BACKUP-08 | 6 |
| SHARE-01 | 5 |
| SHARE-02 | 5 |
| SHARE-03 | 5 |
| SHARE-04 | 5 |
| SHARE-05 | 5 |
| SETTINGS-01 | 6 |
| SETTINGS-02 | 6 |
| UI-01 | 1 |
| UI-02 | 1 |
| UI-03 | 1 |
| UI-04 | 1 |
| UI-05 | 1 |
| UI-06 | 5 |
| UI-07 | 5 |
