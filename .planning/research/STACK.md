# Stack Research — ColorNote Pro Việt

## Recommended Stack (2025-2026)

### Core Framework
| Component | Recommendation | Version | Confidence | Rationale |
|-----------|---------------|---------|------------|-----------|
| Framework | React Native + Expo | SDK 52+ | ✅ High | Managed workflow, OTA updates, EAS builds. Cross-platform ready for iOS v2 |
| Language | TypeScript | 5.x | ✅ High | Type safety critical for lunar date math. First-class Expo support |
| State Management | Zustand | 5.x | ✅ High | Lightweight, no boilerplate. Perfect for simple note store. Overkill: Redux |

### Lunar Calendar (CRITICAL)
| Library | Recommendation | Confidence | Notes |
|---------|---------------|------------|-------|
| **`@dqcai/vn-lunar`** | ✅ PRIMARY | High | Vietnamese-specific. Solar↔Lunar 1200-2199 CE. Can Chi. Leap months. Zero deps. Cross-platform RN/Expo compatible |
| **`@forvn/vn-lunar-calendar`** | FALLBACK | High | Also Vietnamese-specific with bidirectional conversion. TypeScript support |
| `lunar-calendar` (npm) | ❌ AVOID | — | Chinese-focused, may not handle Vietnamese-specific edge cases. Design doc recommended this but newer Vietnamese-specific packages exist |
| Hồ Ngọc Đức algorithm | LAST RESORT | — | Manual implementation. Only if both npm packages fail spike |

**IMPORTANT UPDATE:** The design doc specified `lunar-calendar` npm package, but research reveals `@dqcai/vn-lunar` is purpose-built for Vietnamese lunar dates with zero dependencies and confirmed RN/Expo compatibility. **Recommend switching to `@dqcai/vn-lunar` as primary.**

### Storage
| Component | Recommendation | Version | Confidence | Rationale |
|-----------|---------------|---------|------------|-----------|
| Local Storage | `react-native-mmkv` | 3.x | ✅ High | 30x faster than AsyncStorage. Key-value perfect for notes JSON. Already in design doc |
| ❌ NOT | AsyncStorage | — | — | Too slow for frequent auto-save (500ms debounce) |
| ❌ NOT | SQLite/Realm | — | — | Overkill for simple Note[] schema |

### Notifications
| Component | Recommendation | Version | Confidence | Rationale |
|-----------|---------------|---------|------------|-----------|
| Notifications | `expo-notifications` | SDK 52+ | ✅ High | Managed workflow compatible. Local scheduling. Already in design doc |
| ❌ NOT | `react-native-push-notification` | — | — | Requires bare workflow. Not compatible with Expo managed |

### UI Components
| Component | Recommendation | Confidence | Rationale |
|-----------|---------------|------------|-----------|
| WheelPicker | `react-native-wheel-pick` or `@react-native-picker/picker` | Medium | Need to spike for Expo compatibility. Custom implementation may be needed |
| View capture | `react-native-view-shot` | Medium | Share card PNG generation. Spike needed for Expo managed compatibility |
| Animations | `react-native-reanimated` | ✅ High | Already in design doc. Spring animations for note card appearance |
| Icons | `@expo/vector-icons` | ✅ High | Built into Expo. MaterialIcons for toolbar |
| Font | NotoSans via `expo-font` | ✅ High | Excellent Vietnamese diacritical support |

### Backup
| Component | Recommendation | Confidence | Rationale |
|-----------|---------------|------------|-----------|
| Google Drive | `@react-native-google-signin/google-signin` + Drive REST API | Medium | OAuth + `drive.appdata` scope. Setup friction: GCP Console, SHA-1 |
| Local fallback | `expo-sharing` + `expo-file-system` | ✅ High | JSON export for devices without Google Play Services |

### What NOT to Use
- ❌ **Redux** — Overkill for simple Note[] state
- ❌ **MongoDB Realm** — Sync features not needed for offline-only v1
- ❌ **Firebase** — Adds complexity, not needed for offline-first
- ❌ **`@umalqura/core`** — Islamic (Hijri) calendar, NOT Vietnamese lunar
- ❌ **Moment.js** — Deprecated, use `date-fns` or native `Intl` if needed
