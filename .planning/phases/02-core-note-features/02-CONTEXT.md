# Phase 2: Core Note Features - Context

**Gathered:** 2026-03-26
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the first complete user-facing note workflow: home screen grid, note editor, checklist support, color picker, delete confirmation, empty state, and the baseline top-bar/FAB shell. Lunar conversion, reminder-driven sorting, notifications, and backup remain outside this phase.

</domain>

<decisions>
## Implementation Decisions

### Home shell and creation flow
- **D-01:** Home uses the `NotePro` app bar title with a top-right overflow menu containing `Cài đặt & Sao lưu` and `Giới thiệu`; no tabs or drawer.
- **D-02:** The home FAB stays fixed at bottom-right and immediately creates a draft via the store before routing into the editor.
- **D-03:** Empty state must show an illustration, the line `Chưa có ghi chú nào`, and CTA `Tạo ghi chú giỗ`, using the same draft-on-open flow as the FAB.

### Grid and card behavior
- **D-04:** Phase 2 home stays a 2-column colored card grid on Android phone widths; do not add a list or masonry variant.
- **D-05:** Until reminder sorting exists in Phase 5, notes sort by `updatedAt` descending.
- **D-06:** Cards show title plus a compact body preview; checklist cards should render a readable checklist summary instead of raw serialized JSON.

### Editor model and note-type switching
- **D-07:** Use one editor screen for both text and checklist notes, with title first and a bottom action row for type, color, and destructive actions.
- **D-08:** Switching from text to checklist converts each non-empty line into an unchecked checklist item; if the note is empty, create a single blank checklist row.
- **D-09:** Switching from checklist back to text flattens checklist item text into newline-separated plain text; checked state does not survive the conversion.
- **D-10:** Back navigation relies on the Phase 1 draft lifecycle rules: untouched drafts disappear silently, edited notes persist through autosave, and there is no explicit Save button.

### Color and destructive actions
- **D-11:** Color selection lives in an editor bottom sheet with the 10-color culturally appropriate palette; tapping a swatch applies the color immediately and dismisses the sheet.
- **D-12:** Manual color selection always sets `autoColor` to `false`; the baseline manual/default color remains `#FAFAFA`.
- **D-13:** Long-pressing a home card goes directly to the delete confirmation flow in Phase 2; no bulk selection, undo, or action sheet is added yet.

### the agent's Discretion
- Exact card spacing, elevation tuning, and preview truncation details can follow the existing design tokens.
- The illustration asset/style for the empty state can be chosen during planning as long as it stays culturally neutral and simple.
- Exact editor toolbar iconography and bottom-sheet animation details are open to planning.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and requirements
- `.planning/ROADMAP.md` — Phase 2 goal, requirement mapping, and success criteria.
- `.planning/REQUIREMENTS.md` — NOTE-01 through NOTE-04, NOTE-07, COLOR-01 through COLOR-04, HOME-01, and HOME-05 through HOME-08.
- `.planning/PROJECT.md` — target users, Android-first constraints, typography choice, and cultural design guardrails.

### Prior foundation work
- `.planning/phases/01-project-setup-foundation/01-CONTEXT.md` — locked Phase 1 decisions such as `NotePro`, full schema posture, and draft lifecycle rules.
- `.planning/phases/01-project-setup-foundation/01-01-SUMMARY.md` — Expo Router shell, smoke test, and spike baseline.
- `.planning/phases/01-project-setup-foundation/01-02-SUMMARY.md` — NotoSans setup, token modules, and shared UI primitives.
- `.planning/phases/01-project-setup-foundation/01-03-SUMMARY.md` — note schema, MMKV storage helpers, and Zustand draft store behavior.

### Product and UX specification
- `plans/design.md` — approved product wedge, note/checklist model, and v1 scope boundaries.
- `plans/plan-ceo.md` — canonical v1.1 note schema, home shell decisions, auto-color rules, and design-system details.
- `plans/wireframe.html` — baseline visual structure for the home grid and editor shell.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/ui/AppScreen.tsx` — safe-area screen shell ready for the home and editor screens.
- `src/components/ui/AppText.tsx` — shared text primitive with scaling enabled and token-based variants.
- `src/constants/colors.ts`, `src/constants/spacing.ts`, `src/constants/typography.ts` — approved design system modules for Phase 2 UI work.
- `src/store/noteStore.ts` — draft creation, autosave, deletion, and in-memory note state.
- `src/types/note.ts` — canonical `Note`, `ChecklistItem`, and `LunarReminder` types for all Phase 2 note editing behavior.

### Established Patterns
- Expo Router routes live under root `app/*`.
- State and persistence boundaries are already split: screens should talk to `useNoteStore`, not directly to MMKV.
- Autosave and empty-draft cleanup are store policies, not screen-local effects.

### Integration Points
- Home and editor routes should attach to the existing Router shell in `app/`.
- CRUD UI should read/write through `src/store/noteStore.ts`.
- Checklist/text conversion should stay compatible with the `Note.body` storage contract in `src/types/note.ts`.

</code_context>

<specifics>
## Specific Ideas

- Follow the `plans/wireframe.html` home/editor structure as the baseline rather than inventing a new navigation pattern.
- Keep the Phase 2 UI close to the ColorNote mental model: dense colored cards, fast note entry, low ceremony.
- The app bar/FAB should continue to use the orange brand identity already encoded in the token set.
- Checklist cards should preview actual checklist content, not raw JSON or generic placeholder text.

</specifics>

<deferred>
## Deferred Ideas

- Reminder-aware sorting and the âm lịch header bar remain Phase 5 work.
- Reminder badges, share actions, and any lunar-specific card affordances remain later-phase features.
- Bulk selection, undo snackbars, and quick home-screen recolor actions stay out of Phase 2.

</deferred>

---

*Phase: 02-core-note-features*
*Context gathered: 2026-03-26*
