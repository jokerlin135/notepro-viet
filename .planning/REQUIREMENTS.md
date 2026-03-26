# Requirements — ColorNote Pro Việt v1

## v1 Requirements

### Note Management
- [ ] **NOTE-01**: User can create a new text note with title and body
- [ ] **NOTE-02**: User can create a checklist note with toggleable items
- [ ] **NOTE-03**: User can edit existing notes (title, body, checklist items)
- [ ] **NOTE-04**: User can delete a note with confirmation dialog
- [ ] **NOTE-05**: Notes auto-save on every text change (debounced 500ms, no Save button)
- [ ] **NOTE-06**: Empty notes (0 characters) are silently deleted on back press
- [ ] **NOTE-07**: User can switch note type between text and checklist

### Color System
- [ ] **COLOR-01**: User can assign a color to any note from a 10-color palette (bottom sheet)
- [ ] **COLOR-02**: Notes with lunar reminders auto-default to red (#E53935)
- [ ] **COLOR-03**: User can override auto-color; overriding sets `autoColor = false`
- [ ] **COLOR-04**: Removing a reminder from an auto-colored note resets to white (#FAFAFA)

### Lunar Calendar
- [ ] **LUNAR-01**: App accurately converts Vietnamese lunar dates ↔ Gregorian dates (including leap months)
- [ ] **LUNAR-02**: Lunar conversion passes 20+ known-date test cases before shipping
- [ ] **LUNAR-03**: User can select a lunar date via WheelPicker (2-column: Ngày 1-30, Tháng Giêng-Chạp)
- [ ] **LUNAR-04**: WheelPicker dynamically constrains max day based on selected month (29 vs 30 days)
- [ ] **LUNAR-05**: When a leap month exists for selected month in current year, checkbox appears for `isLeapMonth`
- [ ] **LUNAR-06**: Live preview shows "Năm nay: DD/MM/YYYY" (next Gregorian occurrence) as user scrolls picker
- [ ] **LUNAR-07**: Edge case: if lunar day > max days in that month for a given year, clamp to last day

### Reminders & Notifications
- [ ] **NOTIF-01**: User can set a yearly lunar reminder on any note
- [ ] **NOTIF-02**: Main reminder fires N days before the lunar date (1, 3, or 7 days; default 3)
- [ ] **NOTIF-03**: User can set a prep reminder ("Nhắc chuẩn bị") firing separately (default 3 days before, options: 1/2/3/5/7/Tắt)
- [ ] **NOTIF-04**: Prep reminder suppressed if `prepDaysBefore >= daysBeforeAlert`
- [ ] **NOTIF-05**: All notifications re-scheduled on every app foreground (debounced to 1hr max)
- [ ] **NOTIF-06**: Reminder notification IDs: `reminder_${note.id}` (main), `prep_${note.id}` (prep)
- [ ] **NOTIF-07**: Android 13+ POST_NOTIFICATIONS permission requested on first reminder save
- [ ] **NOTIF-08**: If notification permission denied → inline orange banner with "Bật ngay" → system settings
- [ ] **NOTIF-09**: Android 12+ SCHEDULE_EXACT_ALARM permission requested with modal explanation
- [ ] **NOTIF-10**: Battery optimization whitelist prompt (bottom sheet) on first reminder creation
- [ ] **NOTIF-11**: Tapping any notification opens the associated note detail screen
- [ ] **NOTIF-12**: Repeat mode: yearly only (no monthly/no-repeat options shown in v1)

### Home Screen
- [ ] **HOME-01**: Notes displayed in 2-column grid with colored cards
- [ ] **HOME-02**: Sort order: lunar reminder notes by `daysUntilNext` ascending, then plain notes by `updatedAt` descending
- [ ] **HOME-03**: Âm lịch header bar shows "Hôm nay: [DD tháng MM Âm] · [nearest giỗ] còn [N] ngày"
- [ ] **HOME-04**: If no lunar reminders: header shows "Không có ngày giỗ sắp tới"
- [ ] **HOME-05**: FAB (floating action button) fixed bottom-right, creates new note
- [ ] **HOME-06**: App bar title shows product name (not generic "Ghi Chú")
- [ ] **HOME-07**: ⋮ overflow menu with "Cài đặt & Sao lưu" and "Giới thiệu"
- [ ] **HOME-08**: Empty state: illustration + "Chưa có ghi chú nào" + CTA "Tạo ghi chú giỗ"

### Backup & Restore
- [ ] **BACKUP-01**: User can backup all notes to Google Drive (`drive.appdata` scope)
- [ ] **BACKUP-02**: User can restore notes from Google Drive backup
- [ ] **BACKUP-03**: Backup format: `{ schemaVersion: 1, exportedAt: unix_ms, notes: Note[] }`
- [ ] **BACKUP-04**: Restore validates `schemaVersion` before overwriting
- [ ] **BACKUP-05**: Restore conflict: shows modal "Ghi đè [N] ghi chú?" with [Huỷ] [Ghi đè]
- [ ] **BACKUP-06**: If no Google Play Services → local JSON export via `expo-sharing` as fallback
- [ ] **BACKUP-07**: Offline backup attempt → toast "Không có mạng" + queue retry
- [ ] **BACKUP-08**: Backup/restore progress indicator in Settings screen

### Share Card
- [ ] **SHARE-01**: User can generate a 1080x540 PNG share card for notes with lunar reminders
- [ ] **SHARE-02**: Card design: red gradient (#B71C1C→#E53935), white text, note title centered, lunar + Gregorian dates
- [ ] **SHARE-03**: Gregorian date on card = next upcoming occurrence (not past)
- [ ] **SHARE-04**: Share via native Android share sheet
- [ ] **SHARE-05**: If image generation fails → fallback to text share

### Settings
- [ ] **SETTINGS-01**: Settings screen accessible from ⋮ overflow menu
- [ ] **SETTINGS-02**: Settings contains: Backup, Restore, Prep reminder defaults, App version

### UI & Design
- [ ] **UI-01**: Typography: NotoSans font family with Vietnamese diacritical support
- [ ] **UI-02**: Design system: brand orange (#E65100), giỗ red (#E53935), spacing 4dp base
- [ ] **UI-03**: Touch targets ≥ 44dp (WCAG 2.5.5)
- [ ] **UI-04**: Vietnamese text line height ≥ 1.4 (prevent diacritical clipping)
- [ ] **UI-05**: Respect system font scaling (`allowFontScaling={true}`)
- [ ] **UI-06**: Note card scale-in animation on creation (200ms spring)
- [ ] **UI-07**: Snackbar feedback after reminder save: "✓ Nhắc nhở đã đặt — [DD/MM Âm] mỗi năm"

---

## v2 Requirements (Deferred)
- Home screen widget (pending v1 spike result)
- iOS App Store release
- Ngày tốt/xấu display
- Family shared calendar (requires backend)
- Overseas timezone support
- CI/CD with GitHub Actions + Expo EAS
- Note search, tags, pin, lock
- Photo/video attachments
- Dương lịch reminder mode
- Note templates

## Out of Scope
- Social features — adds backend complexity, v2-v3
- AI/ML features — not needed for this use case
- Multi-language UI — Vietnamese only, target audience clarity
- Web version — mobile-first for target audience
- Backend/cloud sync — fully offline v1
- Monetization (paywall) — validate first, monetize after

## Traceability

| REQ-ID | Phase | Status |
|--------|-------|--------|
| (To be filled by roadmapper) | | |
