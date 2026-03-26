# Phase 2: Core Note Features - Research

**Researched:** 2026-03-26
**Domain:** Note CRUD, checklist editing, color selection, and home/editor flows on top of the existing Expo Router + Zustand + MMKV foundation
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Keep the home shell on a `NotePro` top bar plus overflow menu and fixed bottom-right FAB.
- Use a 2-column updatedAt-sorted colored card grid in Phase 2.
- Open the editor by creating a draft immediately, then rely on Phase 1 autosave and empty-draft deletion rules.
- Use one editor screen for both text and checklist notes.
- Converting text to checklist should preserve content by splitting non-empty lines into unchecked checklist items.
- Converting checklist to text should flatten item text into newline-separated plain text.
- Color selection happens from an editor bottom sheet and manual color choice sets `autoColor = false`.
- Long-press on a home card goes straight to delete confirmation in Phase 2.

### the agent's Discretion
- Exact empty-state illustration
- Toolbar iconography and motion details
- Card preview truncation implementation

### Deferred Ideas (OUT OF SCOPE)
- Reminder-aware sorting and âm lịch header bar
- Reminder badges, share actions, and other lunar-specific affordances
- Bulk actions, undo snackbars, and home quick recolor actions

</user_constraints>

<research_summary>
## Summary

Phase 2 can stay on the current stack without adding a new routing, form, or modal library. The Phase 1 foundation already provides the main pieces: Expo Router for route structure, shared typography/screen primitives, and a Zustand/MMKV note store with draft-first autosave rules. The highest-leverage planning split is:

1. home shell + grid presentation
2. editor + checklist conversion
3. color/delete integration

The main technical nuance is that checklist data still lives in `Note.body` as a string, so Phase 2 should create explicit transformation helpers rather than scattering `JSON.parse()`/`JSON.stringify()` through screens. The other subtle requirement is the roadmap mismatch around `COLOR-02` to `COLOR-04`: reminder UI is not in this phase, but the color semantics should still be codified now through pure helper functions so later reminder phases can reuse them without reworking the editor.

**Primary recommendation:** Plan Phase 2 as 3 executable plans across 2 waves: home shell and editor in parallel first, then color/delete integration after both surfaces exist.
</research_summary>

<standard_stack>
## Standard Stack

### Core
| Library / API | Purpose | Why it fits this phase |
|---------------|---------|------------------------|
| Expo Router | Home/editor route structure | Already established in Phase 1 and sufficient for a home route plus `app/note/[id].tsx`. |
| Zustand store (`src/store/noteStore.ts`) | Note CRUD state | Already owns draft lifecycle and persistence timing, so Phase 2 should extend UI around it rather than introduce form-local persistence. |
| React Native core inputs (`TextInput`, `Pressable`, `FlatList`, `Modal`) | Editor, cards, and lightweight sheets/dialogs | Adequate for CRUD UI and avoids new dependency churn before reminder and lunar work. |
| MMKV service boundary (`src/services/noteStorage.ts`) | Persistence | Already done; Phase 2 should consume it only through the store. |

### Supporting
| Utility | Purpose | Recommendation |
|---------|---------|----------------|
| `src/services/noteTransforms.ts` | Text/checklist conversion and checklist parsing | Add as a pure helper so card previews, editor rendering, and tests share the same rules. |
| `src/services/noteColor.ts` or equivalent helper | Manual color override and future reminder auto-color semantics | Add now so `autoColor` behavior is testable before reminder UI exists. |

### Alternatives Considered
| Instead of | Could use | Tradeoff |
|------------|-----------|----------|
| Core `Modal` / lightweight sheets | `@gorhom/bottom-sheet` or another bottom-sheet package | Richer interaction, but unnecessary dependency cost for one palette sheet this early. |
| Shared transform helpers | Inline JSON parsing in screens | Faster in the short term, but risks raw JSON leakage and duplicated conversion logic. |
| One editor screen | Separate text/checklist routes | Simpler per-screen implementation, but contradicts the locked conversion and low-friction editing direction. |

</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Route shells stay thin
Use route files in `app/` as composition points only. Put UI logic in `src/components/home/*` and `src/components/editor/*`, and keep route files focused on params/navigation wiring.

### Pattern 2: Body-format conversion lives in services, not components
Checklist serialization is a domain rule, not a rendering concern. The editor, note card preview, and tests should all depend on the same pure helpers for:
- text -> checklist items
- checklist items -> stored string
- stored string -> checklist items
- checklist items -> plain text fallback

### Pattern 3: Store remains the source of truth
Phase 2 should not add a second local form store. Screen inputs should derive from `useNoteStore`, write through `updateDraft`, and let Phase 1 debounce/flush logic remain authoritative.

### Pattern 4: Color behavior is split into UI selection and pure note semantics
The palette UI can land in Phase 2, but the reminder-driven `autoColor` semantics should be pure helper logic so later reminder flows only call into an existing rule set.

### Anti-Patterns to Avoid
- Parsing checklist JSON separately in home cards and editor components
- Creating notes in navigation code without using `createDraft()`
- Introducing separate save buttons or submit flows that bypass the autosave model
- Overbuilding settings/about screens in Phase 2 just because the overflow menu exists

</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

| Problem | Don't build | Use instead | Why |
|---------|-------------|-------------|-----|
| Home layout shell | A new screen framework | `AppScreen` + `AppText` + note-specific components | Existing primitives already encode spacing, typography, and scaling rules. |
| Card grid data layer | New persistence or query abstraction | Existing `useNoteStore` state | The store already holds all notes and draft lifecycle behavior. |
| Delete modal state machine | Complex action framework | Direct confirmation dialog flow tied to note id | The requirement is simple and single-note only. |
| Checklist persistence | New schema field in Phase 2 | Current `body` string contract plus helpers | Schema is intentionally locked from Phase 1. |

</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Checklist raw JSON leaks into the UI
If card previews or editor bootstrapping read `body` naively, checklist notes will show serialized JSON. Use shared parse/serialize helpers everywhere.

### Pitfall 2: Draft creation and navigation drift apart
If the FAB navigates before `createDraft()` runs, the editor loses the stable note id required by the Phase 1 draft policy. Creation should happen first, navigation second.

### Pitfall 3: Type switching becomes destructive
Switching types by resetting note content would technically satisfy NOTE-07 but create obvious user frustration. Preserve content through deterministic conversion helpers.

### Pitfall 4: Phase 2 accidentally absorbs reminder logic
The roadmap maps some color semantics here, but reminder UI is later work. Keep Phase 2 to pure color-rule helpers and manual picker behavior; do not implement reminder controls yet.

### Pitfall 5: Long-press behavior competes with normal card taps
Delete entry must be deliberate and testable. Plan the gesture so press opens editor and long-press triggers delete confirmation without ambiguous intermediate states.

</common_pitfalls>

## Validation Architecture

Phase 2 should extend the existing Jest setup with component and pure-helper coverage rather than relying on device-only verification for every CRUD behavior.

### Recommended validation stack
- **Framework:** `jest-expo`
- **Component test library:** `@testing-library/react-native`
- **Focus for this phase:** home shell rendering, editor interactions, checklist conversion helpers, color/delete semantics

### Validation goals for Phase 2
- Verify empty state and populated 2-column home rendering
- Verify editor field changes flow through the existing store
- Verify text/checklist conversion logic with deterministic helpers
- Verify manual color selection semantics set `autoColor = false`
- Verify delete confirmation removes notes cleanly

### Sampling strategy
- After each task commit, run only the tests touched by that task
- After each wave, run the full Phase 2 suite
- Keep the quick loop under 20 seconds

### Manual-only checks that still matter
- Real Android long-press feel on note cards
- Keyboard behavior in the editor on smaller Android devices
- Visual review of the 2-column layout at 360dp width and large font scale

</research_summary>

<open_questions>
## Open Questions

1. **Overflow menu destination behavior**
   - What we know: HOME-07 requires the menu items to exist, but settings functionality is a later phase.
   - Recommendation: Phase 2 should implement the visible menu structure and use lightweight placeholder handling rather than full settings delivery.

2. **Exact 10-color palette values**
   - What we know: The product requires a 10-color culturally appropriate palette, but only semantic brand colors are locked today.
   - Recommendation: Let planning/execution choose exact swatches while anchoring the set on white, yellow/orange, red, and calm secondary colors that fit ColorNote expectations.

3. **Delete confirmation implementation surface**
   - What we know: Phase 2 needs a confirmation dialog, and long-press should lead directly into it.
   - Recommendation: Favor the smallest testable dialog implementation that works consistently on Android; do not create a broader action framework.

</open_questions>

<sources>
## Sources

### Project-local
- `.planning/ROADMAP.md`
- `.planning/REQUIREMENTS.md`
- `.planning/PROJECT.md`
- `.planning/phases/02-core-note-features/02-CONTEXT.md`
- `.planning/phases/01-project-setup-foundation/01-01-SUMMARY.md`
- `.planning/phases/01-project-setup-foundation/01-02-SUMMARY.md`
- `.planning/phases/01-project-setup-foundation/01-03-SUMMARY.md`
- `plans/design.md`
- `plans/plan-ceo.md`
- `plans/wireframe.html`

### Codebase
- `src/store/noteStore.ts`
- `src/types/note.ts`
- `src/components/ui/AppScreen.tsx`
- `src/components/ui/AppText.tsx`

</sources>
