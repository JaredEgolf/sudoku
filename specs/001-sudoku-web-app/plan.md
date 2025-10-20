# Implementation Plan: Sudoku Web Play Experience

**Branch**: `001-sudoku-web-app` | **Date**: 2025-10-18 | **Spec**: ../spec.md
**Input**: Feature specification from `/specs/001-sudoku-web-app/spec.md`

**Note**: This plan derives from the approved specification and constitution requirements.

## Summary

Build a browser-based Sudoku play experience with: interactive accessible grid, validation and
completion feedback, persistence (server-backed with local cache), and difficulty selection.
Approach: Modular separation of UI, core puzzle logic, solver/validation, and persistence adapter.
Emphasis on accessibility (keyboard navigation + focus states), high test coverage (≥85% overall,
100% branch for solver/validation), and extensible architecture enabling future variants or hint
systems with localized additions.

## Technical Context

**Language/Version**: TypeScript 5 (frontend + lightweight Node 20 backend)  
**Primary Dependencies**: React 18 (UI components), Vite (build tooling), Node/Express (minimal API),
Persistence: SQLite (file-based) or better (NEEDS CLARIFICATION: choose SQLite vs. Postgres for initial MVP)  
**Storage**: SQLite (game_state, puzzles) with abstraction allowing swap-out; localStorage cache for fast reload  
**Testing**: Vitest + React Testing Library (unit/UI), Playwright (integration/e2e), NYC or built-in coverage reporting  
**Target Platform**: Modern desktop & mobile browsers (Chrome, Firefox, Safari, Edge)  
**Project Type**: web (frontend + backend split)  
**Performance Goals**: First interactive grid <1.5s; cell input latency <100ms p95; persistence save <300ms round trip  
**Constraints**: Must function offline for active session (cached state) and sync when reconnected; <150KB initial JS payload (gzipped)  
**Scale/Scope**: Single user sessions; up to 1k concurrent lightweight API requests for save/restore (future scaling via DB swap)  

Outstanding Clarification (1): Select persistence engine (SQLite vs. Postgres). Defaulting to SQLite for simplicity in MVP unless storage migrations/horizontal scaling required early.

## Constitution Check

1. Clean UI:
   - Components: `Grid`, `Cell`, `DifficultySelector`, `Timer`, `ValidationModal`, `ResumePrompt`.
   - Accessibility Plan: Keyboard arrow navigation, Home/End for row/col jumps, aria-label per cell (`"Row X Column Y"`), focus ring tokens, WCAG AA contrast palette.
2. Clear Documented Code:
   - Modules needing documentation: puzzle generation (`puzzleGenerator.ts`), validation (`validator.ts`), persistence adapter (`persistence/sqliteAdapter.ts`), UI components directory `frontend/src/components/`.
   - Docstring Checklist: purpose, inputs/outputs, side-effects, performance notes (generation, validation), rationale for algorithmic choices.
3. Test Coverage Discipline:
   - Expected Coverage Delta: Introduce baseline >85% for new modules; solver & validator 100% branch.
   - Planned Tests:
     - Unit: puzzle generation determinism, validation rules, persistence adapter save/load.
     - Integration: start → play → validate → complete flow; resume after refresh.
     - UI: keyboard navigation, conflict highlighting, focus visibility.
4. Extensibility & Modularity:
   - Extension Points: `puzzleGenerator` strategy interface; `validator` rules registry; `difficultyConfig` constants; `persistence` adapter pattern.
   - Anti-Circular Strategy: Layering: core logic (no React imports) → adapters → UI consume core + adapters; lint rule import graph check (optional future).

Gate 0 Result: PASS (one storage backend clarification noted but does not block architectural readiness).

## Project Structure

### Documentation (this feature)

```
specs/001-sudoku-web-app/
├── plan.md
├── research.md          # To be generated (Phase 0)
├── data-model.md        # To be generated (Phase 1)
├── quickstart.md        # To be generated (Phase 1)
├── contracts/           # To be generated (Phase 1)
└── tasks.md             # Generated later by /speckit.tasks
```

### Source Code (repository root)

```
backend/
├── src/
│   ├── models/          # Data representations (GameState persistence schema)
│   ├── services/        # Puzzle generation, validation, persistence logic
│   └── api/             # Express route handlers (save, load, new puzzle, validate)
└── tests/               # Backend unit + integration tests

frontend/
├── src/
│   ├── components/      # Grid, Cell, DifficultySelector, Timer, ValidationModal
│   ├── pages/           # Main game page, maybe /resume
│   └── services/        # Client adapters (fetch, caching, state management)
└── tests/               # UI/unit + Playwright e2e tests

docs/
├── architecture.md
├── ui-components.md
└── persistence.md
```

**Structure Decision**: Adopt web application split for clear separation of UI and server persistence concerns, enabling future scaling by replacing SQLite with external DB without touching frontend.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Separate backend folder | Isolates persistence & API boundary | Embedding API in frontend dev server couples layers, harder to scale |
| Server persistence (SQLite) | Durable resume beyond browser limits | LocalStorage only risks quota issues & no multi-device future |

_No additional violations beyond intentional two-project split._

## Phase 0: Research Plan (Preview)

Unknown to resolve: SQLite vs. Postgres decision criteria (migration effort, resource footprint). Security best practices for storing anonymous session IDs. Performance profile for puzzle generation algorithm complexity.

Research Tasks (to populate `research.md`):
- Task: Research SQLite durability & migration path vs. Postgres for low-write puzzle saves.
- Task: Best practices for anonymous session management (UUID collision risk, expiration strategy).
- Task: Benchmark common Sudoku generation algorithms (backtracking vs. pattern templates) for target latency.

## Phase 1: Design Artifacts (Planned)

Will produce `data-model.md` (entities + fields + constraints), `contracts/` (OpenAPI spec: `POST /puzzle/new`, `POST /state/save`, `GET /state/{session}`, `POST /validate`), `quickstart.md` (setup, run, test, coverage commands).

## Readiness

Gate ready for Phase 0 research execution; after research finalization re-run Constitution Check to adjust any model or test strategy details.

---

Plan ready. Proceed with Phase 0 generation when /speckit.plan workflow continues.
