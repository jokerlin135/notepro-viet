# Phase 1: Project Setup & Foundation - Context

**Gathered:** 2026-03-26
**Status:** Ready for planning

<domain>
## Phase Boundary

Initialize the Expo/TypeScript app foundation for ColorNote Pro Viet, including storage, state management, design tokens, typography/accessibility rules, the core Note data model, and auto-save behavior. This phase establishes the technical and product-facing foundation for later note, lunar, notification, and backup phases, but does not implement those later capabilities yet.

</domain>

<decisions>
## Implementation Decisions

### App identity
- **D-01:** Lock the v1 in-app display name as `NotePro`.

### Note schema posture
- **D-02:** Build the full v1-ready `Note` schema in Phase 1 rather than a minimal placeholder model.
- **D-03:** Include future-facing fields from the approved schema now so later phases can attach reminder, auto-color, prep-reminder, and backup-versioning behavior without a schema redesign.

### Draft lifecycle
- **D-04:** Opening a new note should create a draft identity immediately so the editor has a stable note id and timestamps from the start.
- **D-05:** Persist the draft only after the first keystroke.
- **D-06:** If the user backs out with 0 characters entered, delete the empty draft silently.
- **D-07:** Keep auto-save debounced at 500ms with no explicit Save button.

### Phase 1 spike scope
- **D-08:** Phase 1 must spike the risky native/library dependencies early: lunar library, WheelPicker, `react-native-view-shot`, and widget compatibility.
- **D-09:** The widget work in Phase 1 is compatibility spike only; widget feature implementation remains in later roadmap scope.

### the agent's Discretion
- Exact internal file layout, store/service API names, migration helper shape, and token file organization can be chosen during planning and implementation as long as they respect the locked decisions and canonical refs below.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and product constraints
- `.planning/ROADMAP.md` — Phase 1 goal, mapped requirements, success criteria, and the original Day 1 spike list.
- `.planning/REQUIREMENTS.md` — NOTE-05, NOTE-06, and UI-01 through UI-05 constraints that Phase 1 must satisfy.
- `.planning/PROJECT.md` — Target audience, core value, Android-first/offline-first constraints, typography choice, and cultural constraints.

### Product and UX specification
- `plans/design.md` — Approved product definition, target wedge, baseline Note/LunarReminder schema, and overall v1 direction.
- `plans/plan-ceo.md` — Canonical v1.1 schema, auto-save and draft lifecycle decisions, design-system decisions, and widget spike gating.
- `plans/wireframe.html` — Initial visual direction for the home, editor, and reminder shells that informs foundational tokens and shell structure.

### Technical direction and research
- `.planning/research/STACK.md` — Stack selections and the research-backed switch from `lunar-calendar` to `@dqcai/vn-lunar`.
- `.planning/research/ARCHITECTURE.md` — Recommended 3-layer architecture, initial file structure, and Phase 1 build order.
- `.planning/research/PITFALLS.md` — Phase 1 watchouts for Expo compatibility spikes, Vietnamese text rendering, schema versioning, and auto-save race prevention.
- `.planning/research/SUMMARY.md` — Consolidated research summary and cross-phase watchouts that affect foundational choices.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- No reusable application code exists yet; this repository is still at the planning stage.
- Existing planning artifacts already define the initial architecture, schema direction, and visual system and should be treated as the starting assets for Phase 1.

### Established Patterns
- Use the Presentation -> Service -> Storage split defined in `.planning/research/ARCHITECTURE.md`.
- Use `react-native-mmkv` for synchronous local persistence and Zustand for the primary note store.
- Treat `schemaVersion` as part of the Note model from day 1 to avoid migration churn later.
- Use NotoSans, a 4dp spacing scale, and the approved orange/red palette from the design docs as the initial design-token system.

### Integration Points
- Foundation work should anchor around `src/app`, `src/store`, `src/services`, `src/constants`, and `src/types` as proposed in `.planning/research/ARCHITECTURE.md`.
- Note persistence should be designed around MMKV-backed `notes` and `settings` storage keys.
- Phase 1 spikes must validate `@dqcai/vn-lunar`, WheelPicker availability, `react-native-view-shot`, and widget compatibility before later phases rely on them.

</code_context>

<specifics>
## Specific Ideas

- The v1 display name should be `NotePro`.
- Phase 1 should favor a future-ready schema over a minimal placeholder schema.
- Draft notes should feel safe and invisible: stable id immediately, first-save on first keystroke, silent deletion if truly empty.
- Widget work should be investigated early, but only as a compatibility spike and not as full feature delivery in this phase.

</specifics>

<deferred>
## Deferred Ideas

- Home screen widget implementation stays outside Phase 1. Only compatibility validation moves into the early spike set.

</deferred>

---

*Phase: 01-project-setup-foundation*
*Context gathered: 2026-03-26*
