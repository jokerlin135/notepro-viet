# Phase 5: Home Screen Polish - Context

**Gathered:** 2026-03-27
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the home-screen delight layer on top of the live reminder system: smart reminder-first sorting, the âm lịch header bar, reminder countdown presentation on note cards, share-card generation/share fallback, the one-shot reminder-save snackbar, and subtle note-card animation when the updated note returns to home. Settings, backup, widget work, and broader app-shell changes remain outside this phase.

</domain>

<decisions>
## Implementation Decisions

### Home feed and reminder presentation
- **D-01:** Phase 5 derives home ordering from a pure home-feed projection service. Reminder notes sort by `daysUntilNext` ascending; plain notes follow by `updatedAt` descending.
- **D-02:** The home header bar shows today's lunar date plus the nearest upcoming giỗ using the exact content shape `"Hôm nay: [DD tháng MM Âm] · [nearest giỗ] còn [N] ngày"`. If there is no reminder note, the fallback copy is `"Không có ngày giỗ sắp tới"`.
- **D-03:** Reminder notes expose a compact `N ngày nữa` chip on the card so the new ordering is legible at a glance. Plain notes keep the existing lightweight metadata treatment.

### Share card and outbound share
- **D-04:** Phase 5 uses the already-installed `react-native-view-shot` path with a dedicated 1080x540 React Native share canvas plus React Native `Share.share()`. No additional share/image dependency is introduced.
- **D-05:** Share is available only for notes with a lunar reminder and lives on the note editor action row, not on the home overflow menu.
- **D-06:** Share-card Gregorian date must always be the next upcoming occurrence from the existing lunar engine. If view capture fails, Phase 5 falls back to the specified plain-text share message rather than blocking the share flow.

### Feedback and motion
- **D-07:** Phase 5 introduces a small ephemeral UI feedback path for the one-shot reminder-save snackbar and home card highlight/animation. These signals must not be persisted on the note model or encoded into route params.
- **D-08:** Reminder-save snackbar behavior is now locked: after a successful reminder save, the note editor shows `✓ Nhắc nhở đã đặt — [DD/MM Âm] mỗi năm` for 2.5 seconds.
- **D-09:** The delight animation stays subtle: the affected note card uses a single 200ms spring scale-in on return to home, and the home header may only use a restrained cross-fade or slide transition. No confetti, badge bursts, or celebratory motion.

### the agent's Discretion
- Exact split between the home-feed projection service, share service, and ephemeral feedback store
- Exact snackbar component implementation and placement shell
- Whether the home header transition is cross-fade or slide, as long as it stays subtle and Android-safe

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase scope and requirements
- `.planning/ROADMAP.md` — Phase 5 goal, requirement mapping, and downstream dependency into backup/settings work
- `.planning/REQUIREMENTS.md` — `HOME-02`, `HOME-03`, `HOME-04`, `SHARE-01` through `SHARE-05`, `UI-06`, `UI-07`
- `.planning/PROJECT.md` — core value, Android-first constraint, and product positioning

### Prior phase context
- `.planning/phases/04-reminders-notifications/04-CONTEXT.md` — what Phase 4 intentionally deferred into home polish
- `.planning/phases/04-reminders-notifications/04-01-SUMMARY.md` — notification engine and current-year occurrence behavior now in place
- `.planning/phases/04-reminders-notifications/04-02-SUMMARY.md` — reminder route and timing state now exist on real notes
- `.planning/phases/04-reminders-notifications/04-03-SUMMARY.md` — app-level notification/deep-link flow is complete and Phase 5 can build on real reminder data
- `.planning/phases/02-core-note-features/02-01-SUMMARY.md` — existing home shell, grid, and empty-state baseline

### Product and UX specification
- `plans/design.md` — product framing and the role of the home screen in the v1 wedge
- `plans/plan-ceo.md` — home sort order, header copy, share-card spec, snackbar copy, and motion guidance
- `.planning/research/ARCHITECTURE.md` — suggested build order and home-screen responsibilities
- `.planning/phases/01-project-setup-foundation/01-SPIKE-NOTES.md` — `react-native-view-shot` spike status and caveats

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `app/index.tsx` already owns the home route and currently sorts all notes by `updatedAt`.
- `src/components/home/HomeScreen.tsx` already contains the top bar, grid shell, and empty state that Phase 5 will extend.
- `src/components/note/NoteCard.tsx` already renders the home cards and is the natural place for reminder countdown presentation plus one-shot scale-in polish.
- `src/services/lunar/lunarCalendar.ts` and the Phase 4 notification services already provide the next-occurrence semantics needed for `daysUntilNext`.
- `react-native-view-shot` is already installed, so Phase 5 can wire share-card capture without a new dependency step.

### Established Patterns
- Thin route shells in `app/` compose store and navigation state while reusable rendering/service logic lives in `src/components/*` and `src/services/*`.
- Reminder writes still flow through `useNoteStore.updateDraft()`, so Phase 5 feedback should react to existing saves rather than adding a new reminder submit path.
- The project currently has no snackbar/toast infrastructure and no ephemeral UI feedback store; Phase 5 must add the lightest possible path that does not pollute note data.

### Integration Points
- Phase 4 now schedules real reminders and writes the full reminder contract onto notes, so home sorting and share-card dates should derive from real reminder data instead of placeholder logic.
- The note editor action row currently exposes reminder/color/delete only; Phase 5 can add share there without altering the route structure.
- Home tests exist but only cover empty state and basic card rendering; Phase 5 needs new coverage for sorting, header copy, and reminder-specific presentation.

</code_context>

<specifics>
## Specific Ideas

- Keep home-feed projections pure and test-first: derive `daysUntilNext`, nearest reminder, and header copy before touching UI components.
- Keep the share card on a dedicated off-screen canvas so the exported image is stable and independent from runtime screen layout.
- Let the snackbar and home-note animation share one ephemeral feedback channel so “reminder saved” state flows once through the return path and then disappears.

</specifics>

<deferred>
## Deferred Ideas

- Settings-screen backup/restore entry wiring beyond the existing placeholder overflow items
- Widget work and any Android widget spike acceptance
- Hoàng Đạo / ngày tốt-xấu content
- Backup/restore snackbars and settings polish
- Backup, restore, and prep-reminder default editing screens

</deferred>

---
*Phase: 05-home-screen-polish*
*Context gathered: 2026-03-27*
