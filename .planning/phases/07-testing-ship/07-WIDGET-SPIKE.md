# Phase 7 Widget Spike

## Objective

Decide whether the Android home screen widget should enter v1 or defer to v2.

## Local repo reality

| Area | Current state | Impact on widget scope |
|------|---------------|------------------------|
| Expo SDK | `expo ~55.0.8` | Compatible with current managed/CNG workflow, but native widget work still needs a dev-build path |
| App entry | `package.json.main = "expo-router/entry"` | Widget integration would require a custom `index.ts` entry to register the widget task handler |
| App config | Static `app.json` with existing plugins only | A widget plugin block plus preview assets and native regeneration would be required |
| Android release config | No `android.package`, no `eas.json` | Ship path is not yet ready for an extra native surface |
| React Compiler | `experiments.reactCompiler = true` | Widget component files would need explicit opt-out (`'use no memo';`) to avoid compiler-added hooks |

## Evidence gathered

### What is feasible

- `react-native-android-widget@0.20.1` currently advertises `expo >=54.0.0` as an optional peer, so package-level compatibility with this repo's Expo 55 baseline is plausible.
- The library exposes an Expo config plugin path, so Android widget registration can be driven through Expo config instead of hand-editing native files first.
- The library supports opening the app from the widget via click actions such as `OPEN_APP` or `OPEN_URI`, which fits the existing `notepro` deep-link scheme.

### What is not low-risk

- This library is not part of Expo Go's built-in third-party set, so real validation needs a development build or release build.
- Widget setup is not a drop-in JS change. The documented Expo path still requires:
  - a custom `index.ts` entry
  - `registerWidgetTaskHandler(...)`
  - widget-only component files built from widget primitives
  - preview image assets
  - config-plugin driven native regeneration
- Widget components cannot use normal React Native primitives or hooks. That creates a second UI rendering model beside the current Expo Router app.
- Because React Compiler is enabled in this repo, widget files would also need `'use no memo';` to stop the compiler from injecting hook-based memoization that the widget runtime cannot accept.
- Android widget periodic refreshes are not guaranteed more often than every 30 minutes with `updatePeriodMillis`, while the planned product behavior wants refresh on app open plus midnight rollover. The "app open" refresh is straightforward, but the "daily 0:00" expectation adds extra native scheduling and runtime validation work.

## Smallest realistic integration seam

To prove this path honestly for v1, the repo would need at least:

1. `react-native-android-widget` added to dependencies.
2. `app.json` or `app.config.*` updated with the widget config plugin and preview assets.
3. A custom `index.ts` that boots Expo Router and also registers the widget task handler.
4. One widget render function built with widget primitives only.
5. A development build on Android to verify add-widget, update-widget, click-to-open, and next-occurrence projection.

That is already larger than a one-day, low-risk spike when combined with the app's still-open device UAT and release config tasks.

## Decision

## Recommendation: Defer to v2

The widget path is technically feasible, but it is not release-safe for the current v1 milestone.

### Why defer

- The repo still lacks final Android release identifiers and build-pipeline config.
- Phase 7 already has unresolved device-only validation for the core reminder and backup promises.
- Widget work introduces a second native delivery lane and a second rendering boundary at the same time.
- The accepted v1 scope already allows defer if native complexity or verification risk is non-trivial.

### Release impact

- v1 remains valid without the widget.
- Defer does not break the core value proposition because the app already delivers note-first lunar reminders, share flow, and backup.
- Shipping without the widget reduces launch risk and keeps Phase 7 aligned with "blocker fixes + ship prep only".

## Fix now vs defer

| Bucket | Item | Decision |
|--------|------|----------|
| Fix now | None in app code for widget | No widget code should land in Phase 7 |
| Release blocker | Widget support | Not a blocker because explicit defer is accepted by phase context |
| Defer | Full Android widget implementation | Move to v2 with its own native-focused phase |
| Defer | Midnight refresh and add-widget lifecycle validation | Revisit when build pipeline and device matrix are in place |

## Re-entry conditions for v2

- Finalize `android.package` and release build pipeline first.
- Create a dedicated native/widget phase with a real Android device matrix.
- Budget for custom `index.ts`, config plugin wiring, preview assets, and widget-specific rendering constraints.
- Validate `OPEN_APP`/deep-link behavior, widget refresh cadence, and next-occurrence projection on real devices after cold boot and day rollover.

## References

- Expo third-party library policy: https://docs.expo.dev/versions/latest/sdk/third-party-overview/
- Expo config plugins: https://docs.expo.dev/config-plugins/plugins/
- React Native Android Widget docs: https://saleksovski.github.io/react-native-android-widget/
- React Native Android Widget Expo registration tutorial: https://saleksovski.github.io/react-native-android-widget/docs/tutorial/register-widget-expo
- React Native Android Widget task handler docs: https://saleksovski.github.io/react-native-android-widget/docs/tutorial/register-task-handler
- React Native Android Widget design constraints: https://saleksovski.github.io/react-native-android-widget/docs/tutorial/widget-design
- Android widget update guidance: https://developer.android.com/develop/ui/views/appwidgets/advanced
