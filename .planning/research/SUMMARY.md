# Research Summary — ColorNote Pro Việt

## Key Findings

### Stack
- **React Native + Expo SDK 52+** with TypeScript — optimal for cross-platform, managed workflow
- **`@dqcai/vn-lunar`** — Vietnamese-specific lunar library (BETTER than `lunar-calendar` npm in design doc). Zero deps, RN/Expo compatible, 1200-2199 CE
- **MMKV** for storage, **Zustand** for state, **expo-notifications** for scheduling
- **NotoSans** font for Vietnamese diacritical support

### Table Stakes
- Note CRUD with auto-save (500ms debounce)
- Checklist support
- Color-coded notes
- Accurate lunar↔solar conversion (incl. leap months)
- Yearly recurring lunar reminders with notifications
- Backup/restore (data loss = trust destroyer)

### Differentiators
- **Note + lunar reminder combo** — NO competitor does this (gap confirmed across 6+ apps)
- Share card for viral growth via Zalo
- Auto-color (red = giỗ, culturally meaningful)
- Prep reminder ("Nhắc chuẩn bị")

### Watch Out For
1. **Lunar accuracy** — Must validate 20+ dates including leap months. Use `@dqcai/vn-lunar` not `lunar-calendar`
2. **Android notification reliability** — Battery optimization kills notifications on Xiaomi/Samsung. Must prompt whitelist + re-schedule on foreground
3. **Expo compatibility** — Day 1 spikes needed for WheelPicker, `react-native-view-shot`, widget
4. **Google Drive OAuth** — Setup friction (GCP Console, SHA-1). Build local fallback first
5. **Vietnamese text clipping** — lineHeight ≥ 1.4 required for diacriticals

### Architecture
- 3-layer: Presentation → Service → Storage
- 7-phase build order: Foundation → Notes → Lunar Calendar → Notifications → Delight → Data Safety → Polish
- Lunar Calendar is Phase 3 — the core value, gated by 20 test cases

### Competitors (Gap Confirmed)
| Category | Apps | Missing |
|----------|------|---------|
| Giỗ reminder only | MyLunar, Nhắc Ngày Giỗ, Nhắc nhở ngày giỗ lịch âm | No note-taking |
| Calendar with lunar | Lịch Việt, Lịch Vạn Niên, Lịch Như Ý | No note-taking |
| Note-taking | ColorNote (500M+) | No lunar features |
| **ColorNote Pro Việt** | — | **Fills the gap** |

## Research Files
- `.planning/research/STACK.md` — Technology recommendations
- `.planning/research/FEATURES.md` — Competitor analysis + feature categories
- `.planning/research/ARCHITECTURE.md` — System design + build order
- `.planning/research/PITFALLS.md` — 8 pitfalls with prevention strategies
