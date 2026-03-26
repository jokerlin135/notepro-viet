# Architecture Research — ColorNote Pro Việt

## System Overview

```
┌─────────────────────────────────────────────────────┐
│                    Presentation                      │
│  Home Screen  │  Note Editor  │  Reminder  │ Settings│
├─────────────────────────────────────────────────────┤
│                    Service Layer                     │
│  NoteService  │ LunarService │ NotifService│ Backup  │
├─────────────────────────────────────────────────────┤
│                    Storage Layer                     │
│              react-native-mmkv                       │
│            (Note[] JSON serialized)                  │
└─────────────────────────────────────────────────────┘
         │                          │
    expo-notifications        Google Drive API
    (local scheduling)        (appdata scope)
```

## Component Boundaries

### 1. Presentation Layer (Screens)
| Screen | Responsibility | Talks to |
|--------|---------------|----------|
| HomeScreen | Note grid, âm lịch header bar, FAB, sorting | NoteService, LunarService |
| NoteEditorScreen | Create/edit note, auto-save, toolbar | NoteService |
| ReminderScreen | Lunar date picker, alert config, prep config | LunarService, NotifService |
| SettingsScreen | Backup/restore, prep defaults, app version | BackupService |
| ColorPickerSheet | Bottom sheet, 10 color palette | NoteService |
| DeleteDialog | Confirmation dialog | NoteService |

### 2. Service Layer (Business Logic)
| Service | Responsibility | Key Methods |
|---------|---------------|-------------|
| `NoteService` | CRUD, auto-save debounce, sorting | `create()`, `update()`, `delete()`, `getAll()`, `getSorted()` |
| `LunarService` | Lunar↔solar conversion, leap month handling, next occurrence | `lunarToSolar(month, day, isLeap, year)`, `getNextOccurrence(reminder)`, `getTodayLunar()` |
| `NotificationService` | Schedule/cancel notifications, permission flow | `scheduleAll()`, `cancelForNote(id)`, `requestPermission()` |
| `BackupService` | Drive OAuth, export/import, local fallback | `backup()`, `restore()`, `exportLocal()` |
| `ShareService` | Share card generation, text fallback | `generateCard(note)`, `shareText(note)` |

### 3. Storage Layer
| Store | Key | Value |
|-------|-----|-------|
| MMKV | `notes` | `JSON.stringify(Note[])` |
| MMKV | `settings` | `JSON.stringify(Settings)` |
| MMKV | `batteryPromptShown` | `boolean` |
| MMKV | `lastRescheduleTime` | `number` (unix ms) |

### 4. State Management (Zustand)

```typescript
// Single store with selectors
interface NoteStore {
  notes: Note[];
  // Actions
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  // Derived
  getSortedNotes: () => Note[];    // giỗ first by days-until, then plain by updatedAt
  getNextGio: () => { note: Note; daysUntil: number } | null;
}
```

## Data Flow

### Creating a Note with Reminder
```
User taps FAB
  → NoteEditor opens (empty Note created with UUID)
  → User types title/body (auto-save debounced 500ms → MMKV)
  → User taps 🔔 → ReminderScreen
  → User scrolls WheelPicker (lunarMonth, lunarDay)
  → LunarService.getNextOccurrence() → live preview "Năm nay: DD/MM/YYYY"
  → User taps "Lưu nhắc nhở"
  → NoteService.update(note, { reminder, autoColor: true, color: '#E53935' })
  → NotificationService.scheduleForNote(note) → expo-notifications
  → Navigate back → Snackbar "✓ Nhắc nhở đã đặt"
  → HomeScreen re-renders (sorted, âm lịch bar updates)
```

### Notification Re-scheduling (on app foreground)
```
AppState → 'active'
  → Check: lastRescheduleTime > 1 hour ago?
  → If yes:
    → Cancel ALL scheduled notifications
    → For each note with reminder:
      → LunarService.getNextOccurrence(reminder, currentYear)
      → Schedule main notification (reminder_${note.id})
      → If prepDaysBefore: schedule prep notification (prep_${note.id})
    → Update lastRescheduleTime
```

### Google Drive Backup
```
User taps "Sao lưu" in Settings
  → Check network connectivity
  → If offline: toast "Không có mạng..."
  → If online:
    → GoogleSignIn.signIn() (if not signed in)
    → drive.appdata scope
    → Export: { schemaVersion, exportedAt, notes }
    → Upload to colornote-backup.json
    → Snackbar "✓ Sao lưu thành công"
```

## Suggested Build Order

Based on dependency analysis:

```
Phase 1: Foundation
  └─ Project setup (Expo, TypeScript, MMKV, Zustand)
  └─ Note data model + NoteService
  └─ Basic NoteEditor (text + auto-save)

Phase 2: Core Note Features
  └─ HomeScreen grid (2-column)
  └─ Checklist type
  └─ Color picker
  └─ Delete flow
  └─ Empty state

Phase 3: Lunar Calendar (THE WEDGE)
  └─ LunarService (@dqcai/vn-lunar integration)
  └─ 20+ validation test cases
  └─ Date picker (WheelPicker)
  └─ ReminderScreen UI

Phase 4: Notifications
  └─ NotificationService
  └─ Permission flow (Android 13+)
  └─ Battery optimization prompt
  └─ Re-schedule on foreground
  └─ Prep reminder

Phase 5: Delight Features
  └─ Auto-color
  └─ Âm lịch header bar
  └─ Home sorting (giỗ first)
  └─ Share card
  └─ Animation (scale-in note card)

Phase 6: Data Safety
  └─ Google Drive backup/restore
  └─ Local JSON fallback
  └─ Settings screen

Phase 7: Polish & Ship
  └─ Widget spike (accept/defer)
  └─ E2E testing
  └─ Play Store preparation
```

## File Structure (Recommended)

```
src/
├── app/                    # Expo Router screens
│   ├── index.tsx           # HomeScreen
│   ├── note/[id].tsx       # NoteEditor
│   ├── reminder/[id].tsx   # ReminderScreen
│   └── settings.tsx        # SettingsScreen
├── components/
│   ├── NoteCard.tsx
│   ├── LunarHeaderBar.tsx
│   ├── ColorPicker.tsx
│   ├── WheelPicker.tsx
│   └── ShareCardCanvas.tsx
├── services/
│   ├── lunarService.ts
│   ├── notificationService.ts
│   ├── backupService.ts
│   └── shareService.ts
├── store/
│   └── noteStore.ts        # Zustand store
├── constants/
│   ├── colors.ts
│   └── typography.ts
├── types/
│   └── note.ts
└── __tests__/
    ├── lunarService.test.ts
    ├── notificationService.test.ts
    ├── noteStore.test.ts
    ├── backupService.test.ts
    └── shareCardService.test.ts
```
