# ColorNote Pro Việt — App Ghi Chú Âm Lịch Việt Nam

## What This Is

A note-taking app for Vietnamese users (targeting homemakers and middle-aged adults, 35-60) that combines ColorNote-style colored notes/checklists with built-in lunar calendar reminders. The core wedge: users set a death anniversary (giỗ) date once in the lunar calendar, and the app automatically converts it to the correct Gregorian date every year and sends notifications — eliminating the painful annual manual conversion.

## Core Value

**Automatic yearly lunar-to-Gregorian reminder conversion** — if everything else fails, this must work. Users must never miss a family death anniversary because the app got the date wrong.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Note-taking with colored cards (text & checklist types) in a 2-column grid
- [ ] Lunar calendar date picker (WheelPicker) for setting reminders by âm lịch date
- [ ] Automatic yearly lunar→Gregorian conversion with correct leap month handling
- [ ] Notification scheduling (main reminder N days before: 1/3/7, default 3)
- [ ] Prep reminder ("Nhắc chuẩn bị") — independent second notification N days before
- [ ] Auto-color: notes with lunar reminders default to red (#E53935)
- [ ] Color picker with 10-color Vietnamese-culturally-appropriate palette
- [ ] Google Drive backup/restore (drive.appdata scope) with local JSON fallback
- [ ] Share card generation (1080x540 PNG with red gradient) for sharing via Zalo/Messenger
- [ ] Âm lịch header bar on home screen showing today's lunar date + next upcoming giỗ
- [ ] Auto-save (debounced 500ms, no explicit Save button)
- [ ] Home screen sorting: giỗ notes by days-until ascending, then plain notes by updatedAt
- [ ] Empty state with illustration + CTA for first-time users
- [ ] Settings screen (backup/restore, prep reminder defaults, app version)
- [ ] Android 13+ notification permission flow with inline banner on denial
- [ ] Battery optimization whitelist prompt on first reminder creation
- [ ] Home screen widget showing today's lunar date + nearest giỗ (PENDING spike)

### Out of Scope

- iOS App Store — validate Android first, defer to v2
- Ngày tốt/xấu (auspicious days) — needs separate data source, v2
- Family shared calendar — needs backend, v2-v3
- Overseas timezone support — v2
- CI/CD pipeline — manual build for MVP, automate after validation
- Note locking, tags, search, pin — v2
- Dương lịch reminder mode — v1 only implements Âm lịch
- "Hoàng Đạo" display — v2 feature

## Context

- **Market gap confirmed:** ColorNote has 500M+ downloads (notes market is real), Lịch Vạn Niên has millions (lunar calendar demand is real), but no one deeply integrates them
- **Competitors:** `com.ngaygioamlich` (pure reminder, no notes), `Lịch Nhắc` (calendar-first, no notes) — neither combines note-first + lunar reminder
- **Platform:** React Native + Expo SDK — Android first, codebase written cross-platform for iOS v2
- **Monetization:** Freemium — free basic, $1-2 premium features
- **Budget:** Bootstrap/self-funded, no VC
- **Target:** Vietnamese homemakers/middle-aged adults on Android cheaper phones
- **Design reviews completed:** CEO review (score 7.5/10), Design review (score 9/10), Eng review (cleared)
- **Detailed wireframes and design specs exist** in `plans/` directory

## Constraints

- **Tech Stack**: React Native + Expo SDK, `lunar-calendar` npm (or Hồ Ngọc Đức algorithm fallback), `react-native-mmkv` for storage, `expo-notifications`, `react-native-reanimated`
- **Platform**: Android-only v1 (phones 360dp–480dp width)
- **Budget**: Bootstrap — no paid services, fully offline architecture
- **Lunar accuracy**: Must pass 20 known lunar date test cases before shipping (trust killer if wrong)
- **No backend**: Fully offline v1 — accepted trade-off that reminders may fail if app not opened >1 year
- **Typography**: NotoSans (Google Fonts) — excellent Vietnamese Unicode/diacritical support
- **Cultural**: No celebration animations (inappropriate for giỗ context), red = giỗ meaning not decoration

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Approach A: ColorNote clone + lunar reminder | Ship fastest, familiar UX, validate market early | — Pending |
| `lunar-calendar` npm + Hồ Ngọc Đức fallback | Best accuracy for Vietnamese lunar dates | — Pending |
| Fully offline (no backend) | Bootstrap budget, simpler architecture, faster to ship | — Pending |
| Android-first | Target audience primarily uses cheaper Android phones | — Pending |
| `drive.appdata` scope for backup | Hidden from user's Drive, simpler permission model | — Pending |
| Auto-save with debounce | Matches modern note app UX, no "save anxiety" | — Pending |
| WheelPicker for date selection | Tactile, satisfying, culturally familiar (lottery number pickers) | — Pending |
| Re-schedule notifications on every app foreground | Workaround for Expo notification persistence issues | — Pending |
| Home screen widget as spike-gated | `react-native-android-widget` compatibility uncertain with Expo SDK | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-26 after initialization*
