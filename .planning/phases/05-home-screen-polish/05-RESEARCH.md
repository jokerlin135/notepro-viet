# Phase 5: Home Screen Polish - Research

**Researched:** 2026-03-27
**Domain:** Reminder-first home feed presentation, lunar header copy, share-card generation, and one-shot cross-route delight feedback on top of the completed reminder system
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Use a pure home-feed projection service so reminder notes sort by `daysUntilNext` before plain notes.
- Show the home header as `"Hôm nay: [DD tháng MM Âm] · [nearest giỗ] còn [N] ngày"` or `"Không có ngày giỗ sắp tới"` when there is no reminder.
- Show a compact `N ngày nữa` chip on reminder note cards so the new ordering is obvious.
- Use `react-native-view-shot` with a dedicated 1080x540 share canvas plus React Native `Share.share()`.
- Keep share available only for notes with a lunar reminder and place it in the note editor action row.
- Use next upcoming Gregorian occurrence for the share card, with plain-text fallback if image capture fails.
- Introduce a small ephemeral UI feedback path for the reminder-save snackbar and one-shot home-card animation.
- Lock snackbar copy to `✓ Nhắc nhở đã đặt — [DD/MM Âm] mỗi năm` for 2.5 seconds.
- Keep motion subtle: 200ms spring scale-in on the affected note card and restrained header transitions only.

### the agent's Discretion
- Exact split between home projection, share generation, and ephemeral feedback modules
- Exact snackbar primitive and mounting location
- Whether header transitions use slide or cross-fade

### Deferred Ideas (OUT OF SCOPE)
- Settings and backup screen work
- Widget work
- Hoàng Đạo / ngày tốt-xấu information
- Backup/restore snackbars and broader settings polish

</user_constraints>

<research_summary>
## Summary

Phase 5 should stay lightweight if it treats “home polish” as three separable systems instead of one giant UI refactor: a pure projection layer for reminder-first home data, an isolated share-card capture path, and an ephemeral feedback channel for the snackbar/animation return flow. The most important constraint is to keep all reminder dates and countdown math aligned with the existing lunar engine and Phase 4 scheduling semantics; otherwise the home order, header, share card, and reminder notifications will drift from each other.

The highest-leverage split is:

1. home-feed projection, lunar header, and countdown presentation
2. share-card generation plus note-editor share integration
3. reminder-save snackbar and one-shot note-card animation

This structure matches the roadmap while keeping risk localized: home math stays testable, share capture stays off-screen and replaceable, and UI feedback remains ephemeral rather than contaminating note data.

**Primary recommendation:** Plan Phase 5 as 3 executable plans across 2 waves: home-feed projection and share-card work in Wave 1, then cross-route feedback/motion polish in Wave 2.
</research_summary>

<standard_stack>
## Standard Stack

### Core
| Library / API | Purpose | Why it fits this phase |
|---------------|---------|------------------------|
| Existing lunar conversion services (`src/services/lunar/*`) | Today’s lunar date, next occurrence, and countdown math | Prevents home/header/share logic from diverging from reminder scheduling behavior. |
| Existing notification scheduling semantics (`src/services/notifications/*`) | Source of truth for current-year occurrence expectations | Phase 5 should reuse the same date contract that users already trust from notifications. |
| `react-native-view-shot` | Capture off-screen React Native share card to PNG | Already installed and explicitly called out by earlier spike notes. |
| React Native `Share` | Native Android share sheet | Satisfies the v1 share requirement without another dependency. |

### Supporting
| Utility | Purpose | Recommendation |
|---------|---------|----------------|
| `src/services/home/homeFeed.ts` | Pure home sorting/header/countdown projection | Centralize `daysUntilNext`, nearest reminder, and fallback copy before UI rendering. |
| `src/services/share/shareCardService.ts` | Share payload generation and capture/fallback orchestration | Keep share flow testable and decoupled from note-editor layout code. |
| Small ephemeral UI feedback store | One-shot snackbar + card animation trigger | Avoid route-param churn and avoid persisting transient display state on notes. |

### Alternatives Considered
| Instead of | Could use | Tradeoff |
|------------|-----------|----------|
| Pure home-feed projection service | Inline sort/countdown code inside `app/index.tsx` and `HomeScreen.tsx` | Faster initially, but brittle and hard to test as header/card/share needs grow. |
| Dedicated off-screen share canvas | Capture the visible editor screen | Less code at first, but unstable image output and harder to keep at 1080x540 spec. |
| Ephemeral feedback state | Route params or note-level flags for snackbar/highlight | Simpler wiring, but awkward with back navigation and wrong for one-shot display state. |

</standard_stack>

<architecture_patterns>
## Architecture Patterns

### Pattern 1: Home projections stay pure
Sorting, nearest reminder selection, and header copy should be derived in a pure service before any UI component renders.

### Pattern 2: Share rendering is isolated from runtime layout
The share card should render in a dedicated canvas/stage component so capture output is consistent across devices and does not depend on the note editor’s live layout.

### Pattern 3: One-shot UI feedback stays ephemeral
Snackbar and “animate this card once” signals should live in a small ephemeral state channel, not in note persistence or route URLs.

### Pattern 4: Date semantics remain single-source
Phase 5 must reuse the existing lunar/notification services for next-occurrence logic so home, share, and notifications all agree on what “upcoming” means.

### Anti-Patterns to Avoid
- Re-implementing countdown math inside the card or header component
- Capturing the live note editor view instead of a dedicated share canvas
- Persisting snackbar/highlight booleans on notes
- Adding heavy celebratory motion that breaks the app’s respectful tone

</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

| Problem | Don't build | Use instead | Why |
|---------|-------------|-------------|-----|
| Share sheet | Custom native share module | React Native `Share.share()` | The requirement only needs native Android sharing, not a bespoke integration. |
| Reminder countdown math | Ad hoc date arithmetic in cards | Shared lunar/service projections | Home sort, header copy, and share output must stay in sync. |
| One-shot feedback | Persisted note flags | Small ephemeral UI feedback store | Snackbar/highlight state should disappear after use. |
| Share image sizing | Capture arbitrary live screen dimensions | Fixed 1080x540 share canvas | The visual spec is explicit and should not depend on screen size. |

</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Home sorting and notification dates disagree
If Phase 5 computes upcoming dates differently from Phase 4, users will see a card order that contradicts the scheduled reminder they receive.

### Pitfall 2: Share card date uses the wrong occurrence
The requirement is next upcoming occurrence, not most recent conversion or today’s year blindly.

### Pitfall 3: Snackbar/animation state repeats
If one-shot feedback is persisted or not cleared cleanly, the snackbar or scale-in will reappear on unrelated visits.

### Pitfall 4: Share capture depends on visible UI
Trying to capture the on-screen editor or card directly makes output quality and layout correctness device-dependent.

</common_pitfalls>

## Validation Architecture

Phase 5 should pair pure service tests for home/share projections with focused component tests for home presentation and reminder-save feedback. The biggest risk is semantic drift, not rendering complexity, so the service layer needs explicit tests first.

### Recommended validation stack
- **Framework:** `jest-expo`
- **Component test library:** `@testing-library/react-native`
- **Focus for this phase:** reminder-first ordering, header fallback/copy, share payload generation, capture fallback behavior, snackbar return-path behavior, and one-shot animation wiring seams

### Validation goals for Phase 5
- Verify reminder notes sort by nearest upcoming occurrence before plain notes
- Verify header copy for both nearest-reminder and no-reminder states
- Verify share card uses next upcoming occurrence and falls back to text share when capture fails
- Verify reminder-save snackbar and one-shot card highlight/animation signals fire once and clear

### Sampling strategy
- After each task commit, run only the touched Phase 5 suite(s)
- After each wave, run the full Phase 5 quick suite
- Keep the quick loop under 20 seconds

### Manual-only checks that still matter
- 1080x540 share-card visual fidelity and text scaling on device
- Native Android share sheet behavior from the note editor
- Home-card 200ms spring feel on real hardware
- Snackbar stacking with existing permission banner and route-return timing

</research_summary>

<open_questions>
## Open Questions

1. **Animation implementation path**
   - What we know: The behavior is tightly specified, but the implementation library is not.
   - Recommendation: Let execution choose the lightest Android-safe animation path that can be tested without destabilizing existing components.

2. **Share action density in the editor row**
   - What we know: The action row already contains reminder, color, and delete.
   - Recommendation: Add a share action only when the note has a reminder and keep the action row compact rather than moving share into overflow.

3. **Header transition style**
   - What we know: The motion must stay subtle.
   - Recommendation: Use cross-fade by default unless execution finds a simple slide transition that stays equally restrained.

</open_questions>

<sources>
## Sources

### Project-local
- `.planning/ROADMAP.md`
- `.planning/REQUIREMENTS.md`
- `.planning/PROJECT.md`
- `.planning/STATE.md`
- `.planning/phases/05-home-screen-polish/05-CONTEXT.md`
- `.planning/phases/04-reminders-notifications/04-01-SUMMARY.md`
- `.planning/phases/04-reminders-notifications/04-02-SUMMARY.md`
- `.planning/phases/04-reminders-notifications/04-03-SUMMARY.md`
- `.planning/research/ARCHITECTURE.md`
- `.planning/phases/01-project-setup-foundation/01-SPIKE-NOTES.md`
- `plans/design.md`
- `plans/plan-ceo.md`

### Codebase
- `app/index.tsx`
- `app/note/[id].tsx`
- `src/components/home/HomeScreen.tsx`
- `src/components/note/NoteCard.tsx`
- `src/components/home/__tests__/HomeScreen.test.tsx`
- `src/services/lunar/lunarCalendar.ts`
- `src/services/notifications/notificationScheduler.ts`

</sources>
