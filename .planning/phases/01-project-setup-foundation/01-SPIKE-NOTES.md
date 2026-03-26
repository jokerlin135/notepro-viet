# Phase 1 Spike Notes

## @dqcai/vn-lunar

- Intended verification method: Add a thin service wrapper and compare output against the known Vietnamese lunar date fixtures defined for later accuracy testing.
- Success criteria: The library resolves day, month, year, and leap-month cases that match the approved fixture list and can run inside the Expo-managed runtime without native patching.
- Failure criteria: The library returns incorrect Vietnamese lunar conversions, cannot represent leap-month behavior, or requires platform steps that break the current Expo path.
- Current verdict: Pending runtime validation. Research remains favorable, so this stays the leading candidate.

## WheelPicker

- Intended verification method: Mount the chosen picker candidate in the spike harness, scroll month/day/year wheels on Android, and confirm readable labels plus stable touch behavior on smaller phones.
- Success criteria: The picker mounts in the managed app, scrolls smoothly, exposes the needed selection events, and remains readable for Vietnamese labels.
- Failure criteria: The picker fails to build, performs poorly on Android, or requires an unsupported native integration path.
- Current verdict: Pending candidate validation. Phase 1 records the harness slot but does not lock a package yet.

## react-native-view-shot

- Intended verification method: Install the library, mount a known view in the spike harness, call capture, and confirm a usable image URI is returned without crashes.
- Success criteria: A capture call succeeds on Android and produces a stable image output path that later share-card work can consume.
- Failure criteria: The package fails to install cleanly with Expo SDK 55, capture returns errors, or image output is unreliable.
- Current verdict: Installation path accepted for Phase 1. Runtime capture validation is still pending.

## Android widget

- Intended verification method: Document Expo-supported options first, then validate any Android widget path as an isolated spike outside production feature work.
- Success criteria: An Android-compatible path is proven with the current Expo/CNG workflow and can be isolated for a later feature phase.
- Failure criteria: The candidate path depends on unsupported Expo behavior, requires excessive native divergence, or cannot render/update reliably on Android.
- Current verdict: Deferred pending separate Android-specific spike. Official `expo-widgets` is iOS-only and alpha, so it does not satisfy the Android widget requirement for this project.
