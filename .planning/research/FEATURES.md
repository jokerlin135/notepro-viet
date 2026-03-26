# Features Research — ColorNote Pro Việt

## Competitor Landscape

| App | Downloads | Core | Giỗ Reminder | Notes | Weakness |
|-----|-----------|------|-------------|-------|----------|
| MyLunar - Nhắc Lễ | 100K+ | Lịch Vạn Niên + giỗ reminders | ✅ Yes | ❌ No | Calendar-first, no note-taking |
| Nhắc Ngày Giỗ | 50K+ | Giỗ + birthday reminders | ✅ Yes (100yr) | ❌ No | Pure reminder, no context/notes |
| Nhắc nhở ngày giỗ lịch âm | 10K+ | Lunar giỗ reminders | ✅ Yes | ❌ No | Niche, minimal features |
| Lịch Việt | 1M+ | Calendar with lunar dates | ⚠️ General | ❌ No | General calendar, not giỗ-focused |
| Lịch Vạn Niên | 5M+ | Full Vietnamese calendar | ⚠️ General | ❌ No | Too broad, not note-focused |
| Lịch Như Ý | 500K+ | Lunar + solar calendar | ⚠️ Basic | ❌ No | Calendar-first |
| ColorNote | 500M+ | Colored notes + checklists | ❌ No | ✅ Yes | No lunar calendar at all |

**GAP CONFIRMED:** No competitor combines note-taking + lunar giỗ reminders. All giỗ apps are reminder-only. All note apps lack lunar features.

## Feature Categories

### 🔴 Table Stakes (Must have or users leave)
Users expect these from ANY note app:
- Create/edit/delete text notes
- Checklist (todo list) support
- Color-coded notes
- Auto-save (no data loss anxiety)
- Search notes (⚠️ deferred to v2 in plan — acceptable for small note counts)
- Backup/restore (trust killer if data lost)

### 🟡 Table Stakes for Vietnamese Lunar App
Users expect these from a lunar reminder app:
- Accurate lunar↔solar date conversion (includes leap months)
- Set reminder by lunar date
- Yearly recurring reminders (automatic)
- Show today's lunar date
- Vietnamese language UI
- Notification reminders

### 🟢 Differentiators (Competitive advantage)
Features that make this app unique:
- **Note + Lunar reminder combo** — the core innovation, nobody does this
- **Auto-color by type** — red for giỗ, culturally meaningful
- **Share card** — viral growth via Zalo/Messenger
- **Prep reminder** — "Nhắc chuẩn bị" for meal prep before giỗ
- **Âm lịch header bar** — instant visibility of next giỗ on home screen

### 🔵 Nice-to-Have (v2+)
- Home screen widget
- iOS support
- Ngày tốt/xấu
- Family sharing
- Note templates ("mâm giỗ ông nội")
- Photo/video attachments
- Tags, search, pin, lock

### ❌ Anti-Features (Deliberately NOT built)
- Social features in v1 — adds backend complexity, delays validation
- Analytics/tracking in v1 — focus on product, not metrics
- AI features — not needed for this use case
- Multi-language — Vietnamese only, English UI adds confusion for target users
- Web version — mobile-first for target audience

## Feature Dependencies

```
Note CRUD (base) ──→ Color picker
                 ──→ Checklist toggle
                 ──→ Auto-save
                 ──→ Lunar Reminder ──→ Notification scheduling
                                   ──→ Auto-color (#E53935)
                                   ──→ Share card
                                   ──→ Prep reminder
                                   ──→ Âm lịch header bar
Google Drive backup (independent)
Empty state / onboarding (independent)
Settings screen (depends on backup)
```

## Complexity Assessment

| Feature | Complexity | Risk | Notes |
|---------|-----------|------|-------|
| Note CRUD + auto-save | Low | Low | Standard pattern |
| Lunar date picker | Medium | Medium | WheelPicker compatibility spike needed |
| Lunar→solar conversion | Low | **HIGH** | Accuracy is trust-killer. Must validate 20+ dates |
| Notification scheduling | Medium | **HIGH** | Android battery optimization is notorious |
| Google Drive backup | Medium-High | Medium | OAuth setup friction, GCP Console config |
| Share card | Medium | Medium | `react-native-view-shot` Expo compatibility spike |
| Home screen widget | Medium | **HIGH** | `react-native-android-widget` Expo compatibility unknown |
