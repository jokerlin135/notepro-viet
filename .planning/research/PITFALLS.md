# Pitfalls Research — ColorNote Pro Việt

## Critical Pitfalls

### 1. 🔴 Lunar Date Conversion Accuracy
**Risk:** SHOW-STOPPER — wrong date = trust destroyer = 1-star reviews
**Warning signs:** Tests pass for common dates but fail for leap month edge cases
**Prevention:**
- Use `@dqcai/vn-lunar` (Vietnamese-specific, validated range 1200-2199 CE)
- Create 20+ test cases covering: normal months, leap months, year boundaries, 29-day months, 30th day edge
- Cross-validate against Hồ Ngọc Đức algorithm and known Vietnamese calendar sources
- Test tháng nhuận (leap month) specifically: ~7 leap months per 19-year cycle
**Phase:** Phase 3 (Lunar Calendar) — GATE: all 20 tests must pass before proceeding

### 2. 🔴 Android Notification Reliability
**Risk:** HIGH — notifications not firing = app is useless
**Warning signs:** Notifications work in dev but fail on real devices (especially Xiaomi, Huawei, Samsung)
**Prevention:**
- Re-schedule ALL notifications on every app foreground (documented workaround)
- Debounce re-scheduling (once per hour max)
- Prompt battery optimization whitelist on first reminder
- Use `SCHEDULE_EXACT_ALARM` permission for Android 12+
- Request `POST_NOTIFICATIONS` permission for Android 13+
- Show inline banner when permission denied (not blocking)
- **Test on REAL Vietnamese Android devices** (cheap Xiaomi/Samsung are most common)
**Phase:** Phase 4 (Notifications)

### 3. 🟡 Expo Managed Workflow Compatibility
**Risk:** MEDIUM — some native modules may not work in Expo managed
**Warning signs:** Library README says "bare workflow only" or "eject required"
**Prevention:**
- Day 1 spike: verify `react-native-view-shot` works in Expo managed (share card)
- Day 1 spike: verify WheelPicker component availability (may need `expo-dev-client`)
- If spike fails: use `expo-dev-client` (custom dev build) instead of Expo Go
- Widget spike: `react-native-android-widget` compatibility with Expo SDK
**Phase:** Phase 1 (Setup) + spike tasks

### 4. 🟡 Google Drive OAuth Setup Friction
**Risk:** MEDIUM — setup is complex, can delay v1
**Warning signs:** SHA-1 keystore mismatch, OAuth consent screen not approved
**Prevention:**
- GCP Console project setup early (not last minute)
- Register debug AND release SHA-1 fingerprints
- Use `drive.appdata` scope (no user-visible Drive access = simpler approval)
- Build local JSON export fallback FIRST (for devices without Google Play Services)
- Test OAuth flow on a real device (emulator OAuth can behave differently)
**Phase:** Phase 6 (Data Safety)

### 5. 🟡 Vietnamese Text Rendering
**Risk:** MEDIUM — diacritical clipping is embarrassing but not blocking
**Warning signs:** Characters with stacked diacritics (ệ, ổ, ượ) clip at top/bottom
**Prevention:**
- Set `lineHeight ≥ 1.4` on ALL Text components
- Use NotoSans font (best Vietnamese Unicode support)
- Test with long Vietnamese text including: ệ, ổ, ượ, ẳ, ữ
- Test at 150% system font size (accessibility)
- Set `allowFontScaling={true}` (except WheelPicker)
**Phase:** Phase 1 (Setup) — typography constants

### 6. 🟢 MMKV Data Migration
**Risk:** LOW in v1, HIGH later if schema changes
**Warning signs:** v2 schema breaks v1 data on upgrade
**Prevention:**
- Include `schemaVersion: 1` in Note interface from day 1
- Include `schemaVersion` in backup JSON format
- Write migration function skeleton even if empty for v1
- Validate schemaVersion before restore
**Phase:** Phase 1 (Setup) — data model

### 7. 🟢 Auto-Save Race Conditions
**Risk:** LOW — but will cause confusing bugs if not handled
**Warning signs:** Rapid typing creates multiple save operations that overlap
**Prevention:**
- Use proper debounce (500ms) with cancellation
- Don't save empty notes (0 characters → delete on back press)
- Generate UUID on note creation, not on first save
- Use MMKV synchronous write (not async) to avoid race conditions
**Phase:** Phase 1/2 (Note CRUD)

### 8. 🟢 WheelPicker UX on Low-End Devices
**Risk:** LOW — but target audience uses cheap phones
**Warning signs:** Picker is laggy on cheap Xiaomi Redmi devices
**Prevention:**
- Use fixed dimensions for picker (avoid layout recalculations)
- Limit visible rows to 5 (2 above + selected + 2 below)
- Avoid heavy renders during scroll (no live lunar conversion on every frame)
- Compute live preview with debounce, not on every scroll event
**Phase:** Phase 3 (Lunar Calendar)

## Common Mistakes to Avoid

| Mistake | Why It's Tempting | What To Do Instead |
|---------|------------------|-------------------|
| Using `lunar-calendar` (generic npm) | It's in the design doc | Use `@dqcai/vn-lunar` — Vietnamese-specific |
| Testing only on emulator | Faster dev cycle | Test notifications on REAL device Day 1 |
| Skipping battery optimization prompt | "Users will figure it out" | Prompt immediately — notifications will silently fail otherwise |
| Building widget before spike | "It's in the plan" | Spike first → decide. Don't burn days on uncertain compatibility |
| Storing dates as strings | Simplest to serialize | Store as numbers (unix ms) — easier to compare and sort |
| Ignoring 29-day lunar months | Only happens with some months | Clamp day to max, don't crash |
| Building backup first | "Data safety is important" | Build core value (lunar reminder) first — backup is a safety net |
