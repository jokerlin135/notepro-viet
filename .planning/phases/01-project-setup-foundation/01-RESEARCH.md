# Phase 1: Project Setup & Foundation - Research

**Researched:** 2026-03-26
**Domain:** Expo-managed React Native foundation for an offline-first Vietnamese note app
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Lock the v1 in-app display name as `NotePro`.
- Build the full v1-ready `Note` schema in Phase 1 rather than a minimal placeholder model.
- Include future-facing fields from the approved schema now so later phases can attach reminder, auto-color, prep-reminder, and backup-versioning behavior without a schema redesign.
- Opening a new note should create a draft identity immediately so the editor has a stable note id and timestamps from the start.
- Persist the draft only after the first keystroke.
- If the user backs out with 0 characters entered, delete the empty draft silently.
- Keep auto-save debounced at 500ms with no explicit Save button.
- Phase 1 must spike the risky native/library dependencies early: lunar library, WheelPicker, `react-native-view-shot`, and widget compatibility.
- The widget work in Phase 1 is compatibility spike only; widget feature implementation remains in later roadmap scope.

### the agent's Discretion
- Exact internal file layout, store/service API names, migration helper shape, and token file organization can be chosen during planning and implementation as long as they respect the locked decisions and canonical refs.

### Deferred Ideas (OUT OF SCOPE)
- Home screen widget implementation stays outside Phase 1. Only compatibility validation moves into the early spike set.

</user_constraints>

<research_summary>
## Summary

Phase 1 should use an Expo-managed foundation created from the current `create-expo-app` flow, then split work into three technical tracks: app/tooling bootstrap, UI/design-system shell, and data/storage foundation. This phase should not try to deliver reminder behavior yet; it should instead deliver the scaffolding that later reminder and share-card phases can build on without migrations or architectural churn.

The current official Expo documentation recommends `create-expo-app` and documents `jest-expo` as the standard unit-testing preset for Expo projects. For persistence, `react-native-mmkv` remains a strong fit because it is synchronous and explicitly faster than AsyncStorage, which aligns with the requirement for 500ms debounced auto-save. Zustand remains a good fit for a single typed note store with lightweight selectors and without provider boilerplate.

The biggest new constraint from current official docs is widget support: Expo's official `expo-widgets` library is iOS-only and alpha, so it cannot satisfy the Android widget requirement directly. Phase 1 should therefore spike Android widget feasibility as a risk investigation, not assume an implementation path. The primary actionable recommendation is: bootstrap with explicit Expo SDK template selection, adopt `@dqcai/vn-lunar`, `react-native-mmkv`, Zustand, `expo-font`, and `jest-expo`, then plan a dedicated spike track for the four risky integrations.

**Primary recommendation:** Plan Phase 1 as four executable plans: scaffold/toolchain, UI foundation, data foundation, and compatibility spikes.
</research_summary>

<standard_stack>
## Standard Stack

### Core
| Library | Purpose | Why standard for this phase |
|---------|---------|-----------------------------|
| `create-expo-app` with explicit SDK template | Bootstrap the Expo app | Official Expo docs recommend starting from the default project and currently document explicit template selection during the SDK 55 transition. |
| Expo Router | File-based routing and app shell | The default Expo project includes file-based routing and fits the planned `src/app` screen structure. |
| TypeScript | Typed domain model and safer refactors | Required for the note schema and later lunar/reminder logic. |
| `zustand` | App state store | Lightweight typed store with selector-based reads and low boilerplate. |
| `react-native-mmkv` | Synchronous local persistence | Matches the debounce auto-save requirement better than async storage. |
| `expo-font` | NotoSans loading | Official Expo path for bundled/runtime font loading. |
| `jest-expo` + `@testing-library/react-native` | Test baseline | Official Expo testing docs recommend this pairing. |

### Supporting
| Library | Purpose | When to use |
|---------|---------|-------------|
| `@dqcai/vn-lunar` | Vietnamese lunar conversion | Spike and wrap behind a service boundary now; full conversion logic lands in Phase 3. |
| `react-native-view-shot` | Share-card image capture | Spike feasibility now because later share-card delivery depends on it. |
| WheelPicker candidate (`react-native-wheel-pick` or equivalent Expo-compatible option) | Lunar date picker foundation | Spike now because Phase 3 depends on viable picker behavior on target Android devices. |
| `react-native-reanimated` | Animation baseline | Install early if app shell will standardize motion primitives, but actual delight animations belong later. |

### Alternatives Considered
| Instead of | Could use | Tradeoff |
|------------|-----------|----------|
| `@dqcai/vn-lunar` | `lunar-calendar` | Existing design doc named it, but project research and Vietnamese-specific scope favor `@dqcai/vn-lunar`. |
| `react-native-mmkv` | AsyncStorage | Simpler mental model, but async writes are a worse fit for frequent debounced persistence. |
| Zustand | Redux Toolkit | Strong tooling, but more boilerplate than Phase 1 needs. |
| Official Expo widgets | Android-specific third-party widget library | Expo's current widget offering is iOS-only and alpha, so Android requires separate evaluation. |

**Installation baseline:**
```bash
npx create-expo-app@latest --template default@sdk-55 .
npx expo install expo-font expo-splash-screen @expo/vector-icons react-native-reanimated
npx expo install react-native-view-shot
npx expo install jest-expo jest @types/jest --dev
npx expo install @testing-library/react-native --dev
npm install zustand
```

**Storage note:** `react-native-mmkv` currently documents an Expo flow that also requires `react-native-nitro-modules` and `npx expo prebuild`, so the plan should treat MMKV integration as a native-capability task rather than a pure JS install.
</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Recommended Project Structure
```text
src/
├── app/            # Expo Router screens and layout
├── components/     # Shared UI shell components
├── constants/      # Colors, spacing, typography, sizing tokens
├── services/       # Storage adapters and spike wrappers
├── store/          # Zustand store
├── types/          # Note and settings schemas
└── __tests__/      # App-level tests
```

### Pattern 1: Service boundary around platform-risky libraries
**What:** Wrap MMKV, lunar conversion, and spike libraries in service modules instead of importing them straight into screens.
**When to use:** Always for native or experimental dependencies.
**Why:** Lets Phase 1 establish stable interfaces while the underlying implementation is still being validated.

### Pattern 2: Typed single-store foundation
**What:** Start with one typed Zustand note store for notes plus derived helpers, then split later only if state shape becomes unwieldy.
**When to use:** Early-phase product foundations with a limited domain surface.
**Why:** Reduces boilerplate while still allowing selector-driven reads and isolated tests.

### Pattern 3: Auto-save as a persistence policy, not a UI side effect
**What:** Put draft creation, first-keystroke persistence, 500ms debounce, and empty-draft deletion rules in store/service logic rather than scattering them across screen components.
**When to use:** Any time note editor behavior must stay consistent across navigation or future editor variants.
**Why:** Prevents duplicate save logic and makes NOTE-05 / NOTE-06 testable without rendering the full UI.

### Anti-Patterns to Avoid
- **Binding domain logic to screen files:** Makes later Phase 2/3 editor changes risky and hard to test.
- **Using AsyncStorage for note writes:** Conflicts with the requirement for frequent debounced persistence and predictable state flushes.
- **Treating widget support as solved up front:** Official Expo widgets do not cover Android; Phase 1 must preserve this as a spike outcome, not a hidden assumption.
</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

| Problem | Don't build | Use instead | Why |
|---------|-------------|-------------|-----|
| Expo bootstrap | Manual React Native + Expo setup from scratch | `create-expo-app` | Official template reduces configuration drift. |
| Font pipeline | Custom native font wiring first | `expo-font` config/runtime APIs | Expo already provides the supported font path. |
| Test harness | Ad hoc Jest config | `jest-expo` preset | Expo docs already define the baseline configuration. |
| Local key-value persistence | Custom file-backed JSON store for notes | `react-native-mmkv` wrapper | Existing native storage is faster and simpler to verify. |

**Key insight:** Phase 1 should hand-roll domain policy, not platform plumbing.
</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: MMKV in Expo is not zero-config
**What goes wrong:** Planning assumes MMKV is a pure JS dependency and misses the native setup path.
**Why it happens:** The API looks simple, but the current MMKV docs describe an Expo install path with Nitro Modules and prebuild.
**How to avoid:** Make MMKV setup its own explicit task with acceptance criteria around config, app boot, and basic read/write tests.
**Warning signs:** Storage adapter compiles locally but app boot fails after native sync steps.

### Pitfall 2: Widget scope drifts from spike into delivery
**What goes wrong:** Phase 1 starts implementing Android widget behavior instead of validating feasibility.
**Why it happens:** Widget demand is already documented, and teams tend to blur "spike" into "feature."
**How to avoid:** Plan Phase 1 widget work as findings + prototype + documented verdict only.
**Warning signs:** Tasks start editing production widget UX flows instead of a spike artifact or decision doc.

### Pitfall 3: Auto-save logic leaks into UI handlers
**What goes wrong:** Different screens or callbacks end up saving differently, causing ghost notes or inconsistent deletion.
**Why it happens:** Auto-save looks trivial until navigation and empty-draft behavior are added.
**How to avoid:** Centralize draft and persistence rules in the store/service layer and test them directly.
**Warning signs:** Empty-note cleanup depends on screen unmount timing or duplicated debounce utilities.

### Pitfall 4: Font loading is handled only at runtime
**What goes wrong:** The app renders with fallback fonts or flashes unexpectedly during startup.
**Why it happens:** Runtime font loading is easy to demo, but Expo docs recommend the config plugin when possible for native builds.
**How to avoid:** Decide deliberately between config-plugin embedding and runtime `useFonts`; do not mix both casually.
**Warning signs:** Splash/loading logic becomes tangled with typography setup.
</common_pitfalls>

## Validation Architecture

Phase 1 should establish test infrastructure immediately because several foundation requirements are better verified through fast automated checks than through manual app inspection.

### Recommended validation stack
- **Framework:** Jest via `jest-expo`
- **Component test library:** `@testing-library/react-native`
- **Focus for this phase:** domain/store tests, storage-adapter tests, token export checks, and a minimal app-shell smoke test

### Validation goals for Phase 1
- Verify the `Note` schema and draft lifecycle rules in isolated tests.
- Verify MMKV-backed storage read/write behavior and schemaVersion persistence.
- Verify design-token modules export the approved color, spacing, and typography primitives.
- Verify the root app shell can load fonts and render without crashing.

### Sampling strategy
- After each implementation task, run a narrow Jest command against the files added by that task.
- At the end of each wave, run the full Phase 1 Jest suite in non-watch mode.
- Keep quick feedback under 20 seconds by scoping tests while the app is still small.

### Manual-only checks that still matter
- Real Android boot after native dependency setup
- Vietnamese diacritical rendering with NotoSans on device/emulator
- Spike confirmation for WheelPicker, `react-native-view-shot`, and Android widget feasibility

</research_summary>

<open_questions>
## Open Questions

1. **Exact Expo bootstrap template shape**
   - What we know: Expo docs currently recommend explicit template selection during the SDK 55 transition period.
   - What's unclear: Whether the repo should start from the default routed template unchanged or trim it immediately after scaffold.
   - Recommendation: Start with the official default template, then remove unused demo code in the scaffold plan instead of inventing a custom bootstrap.

2. **Android widget implementation path**
   - What we know: Expo's official widget library is iOS-only and alpha; the project needs Android widget support.
   - What's unclear: Whether the third-party Android widget library chosen in the original planning docs is viable with the current Expo/CNG setup.
   - Recommendation: Keep this as a spike verdict in Phase 1 and defer production commitment until the spike confirms build/runtime viability.

3. **MMKV integration depth in managed workflow**
   - What we know: Current MMKV docs expose an Expo install path that includes Nitro Modules and prebuild.
   - What's unclear: Whether this repo should stay fully Expo-managed or move to development builds/CNG immediately for MMKV support.
   - Recommendation: Treat MMKV setup as a first-class acceptance item in Plan 01 so the implementation proves the actual workflow, not just the API surface.

4. **Phase 1 requirement mapping inconsistency**
   - What we know: The Phase 1 roadmap section lists `UI-06` and `UI-07`, but the detailed requirement descriptions tie animation and reminder-save snackbar behavior to later reminder/home flows.
   - What's unclear: Whether Phase 1 is expected to deliver those end-user behaviors now or only lay the shell that later phases will attach them to.
   - Recommendation: Keep Phase 1 scoped to foundation work, document the inconsistency in planning, and avoid blocking execution on full reminder/snackbar delivery before the reminder feature exists.
</open_questions>

<sources>
## Sources

### Primary
- Expo docs: [Create a project](https://docs.expo.dev/get-started/create-a-project/) — current bootstrap command and SDK-template note
- Expo docs: [Unit testing with Jest](https://docs.expo.dev/develop/unit-testing/) — official Jest/Jest Expo setup
- Expo docs: [Expo Font](https://docs.expo.dev/versions/latest/sdk/font/) — official font loading/config-plugin guidance
- Expo docs: [Expo Widgets](https://docs.expo.dev/versions/latest/sdk/widgets/) — official widget scope and iOS-only limitation
- Zustand docs: [Introduction](https://zustand.docs.pmnd.rs/getting-started/introduction) and [Testing](https://zustand.docs.pmnd.rs/learn/guides/testing) — typed store and testing guidance
- react-native-mmkv repo: [README](https://github.com/mrousavy/react-native-mmkv) — Expo install path, synchronous API, current release metadata
- react-native-view-shot repo: [README](https://github.com/gre/react-native-view-shot) — Expo install path and capture/sharing usage

### Project-local
- `.planning/research/STACK.md`
- `.planning/research/ARCHITECTURE.md`
- `.planning/research/PITFALLS.md`
- `plans/design.md`
- `plans/plan-ceo.md`
- `.planning/phases/01-project-setup-foundation/01-CONTEXT.md`
</sources>

<metadata>
## Metadata

**Research scope:**
- Core technology: Expo-managed React Native foundation
- Ecosystem: Expo, Jest, Zustand, MMKV, lunar conversion, capture/widget spike libs
- Patterns: store/service boundaries, draft lifecycle centralization, spike isolation
- Pitfalls: native setup, widget feasibility, font loading, auto-save policy drift

**Confidence breakdown:**
- Standard stack: HIGH — backed by official Expo docs plus project-local research
- Architecture: HIGH — consistent across project-local architecture docs and current library guidance
- Pitfalls: HIGH — directly affects the app's core Phase 1 risks
- Widget path: MEDIUM — official Expo path is clear, Android alternative remains a spike

**Research date:** 2026-03-26
**Valid until:** 2026-04-25
</metadata>

---

*Phase: 01-project-setup-foundation*
*Research completed: 2026-03-26*
*Ready for planning: yes*
