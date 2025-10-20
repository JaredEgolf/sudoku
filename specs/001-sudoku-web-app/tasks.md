---
description: "Task list for Sudoku Web Play Experience feature implementation"
---

# Tasks: Sudoku Web Play Experience

**Input**: Design documents from `/specs/001-sudoku-web-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are MANDATORY per constitution (coverage discipline). Each user story MUST list unit + integration + UI tests before implementation tasks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline tooling.

- [x] T001 Create `backend/` and `frontend/` directory scaffolds
- [x] T002 Initialize frontend project (Vite + React) in `frontend/`
- [x] T003 Initialize backend project (Node + Express) in `backend/`
- [x] T004 Add TypeScript configs `frontend/tsconfig.json` and `backend/tsconfig.json`
- [x] T005 [P] Configure ESLint + Prettier in `frontend/.eslintrc.*` and `backend/.eslintrc.*`
- [x] T006 [P] Add accessibility style tokens `frontend/src/styles/tokens.css`
- [x] T007 [P] Setup test frameworks (Vitest + React Testing Library) `frontend/package.json`
- [x] T008 Setup Playwright e2e tests `frontend/tests/ui/playwright.config.ts`
- [x] T009 Configure coverage thresholds (≥85%) `frontend/vitest.config.ts` & `backend/package.json`
- [x] T010 Create SQLite init script `backend/src/models/dbInit.ts`
- [x] T011 Add README scaffolds `docs/architecture.md` and `docs/ui-components.md`
- [x] T012 [P] Add persistence doc `docs/persistence.md`
- [x] T013 [P] Implement basic Git hooks (optional) `/.husky/` pre-commit lint & test stub

---


## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST exist before any user story logic.

- [x] T014 Implement session UUID generator `backend/src/services/session/sessionService.ts`
- [x] T015 Implement puzzle generator skeleton (backtracking) `backend/src/services/puzzle/puzzleGenerator.ts`
- [x] T016 Implement validator skeleton `backend/src/services/validation/validator.ts`
- [x] T017 Implement persistence adapter (SQLite) `backend/src/services/persistence/sqliteAdapter.ts`
- [x] T018 Define data model interfaces `backend/src/models/types.ts`
- [x] T019 [P] Create API route scaffolds (no logic) `backend/src/api/routes.ts`
- [x] T020 Configure CORS & JSON middleware `backend/src/api/server.ts`
- [x] T021 [P] Client fetch wrapper `frontend/src/services/apiClient.ts`
- [x] T022 [P] State management setup (simple store) `frontend/src/services/state/store.ts`
- [x] T023 Add difficulty config constants `frontend/src/services/config/difficulty.ts`
- [x] T024 Add import graph lint rule placeholder `frontend/.eslintrc.*`
- [x] T025 Document core architecture `docs/architecture.md`

**Checkpoint**: Foundational ready - user story work can proceed independently.

---

## Phase 3: User Story 1 - Start & Play a Puzzle (Priority: P1) 🎯 MVP

**Goal**: Interactive, accessible grid with conflict highlighting & keyboard controls.
**Independent Test**: Load puzzle, enter digits, navigate cells, observe conflict UI.

### Tests (Write FIRST)

 - [x] T026 [P] [US1] Unit tests puzzle generation determinism `backend/tests/unit/puzzleGenerator.test.ts`
 - [x] T027 [P] [US1] Unit tests validation rule basics `backend/tests/unit/validatorRules.test.ts`
 - [x] T028 [P] [US1] Unit tests state store operations `frontend/tests/unit/store.test.ts`
 - [ ] T029 [P] [US1] UI test keyboard navigation & focus `frontend/tests/ui/keyboardNavigation.test.ts`
 - [ ] T030 [P] [US1] UI test conflict highlighting `frontend/tests/ui/conflictHighlight.test.ts`
 - [ ] T031 [US1] Integration test start → play flow `frontend/tests/integration/playFlow.test.ts`

### Implementation

 - [x] T032 [P] [US1] Implement `Grid` component `frontend/src/components/Grid.tsx`
 - [x] T033 [P] [US1] Implement `Cell` component `frontend/src/components/Cell.tsx`
 - [x] T034 [US1] Implement keyboard navigation logic `frontend/src/services/state/navigation.ts`
 - [x] T035 [US1] Implement conflict detection integration UI `frontend/src/components/ConflictLayer.tsx` (inline in store for now)
 - [x] T036 [US1] Wire puzzle generator endpoint `/puzzle/new` client call `frontend/src/services/api/puzzle.ts`
 - [x] T037 [US1] Implement `/puzzle/new` logic `backend/src/api/puzzleNewHandler.ts`
 - [x] T038 [US1] Wire initial load & state hydration `frontend/src/pages/GamePage.tsx`
 - [x] T039 [US1] Add docstrings to puzzle & validator modules `backend/src/services/puzzle/puzzleGenerator.ts` & `backend/src/services/validation/validator.ts`
 - [ ] T040 [US1] Accessibility audit script stub `frontend/scripts/a11yAudit.ts`

**Checkpoint**: User Story 1 independently functional & testable.

---

## Phase 4: User Story 2 - Validate Progress & Completion (Priority: P2)

**Goal**: Validation feedback and completion modal.
**Independent Test**: Insert invalid state → see conflict; solve puzzle → see completion modal.

### Tests (Write FIRST)

- [ ] T041 [P] [US2] Unit tests advanced validation cases `backend/tests/unit/validatorAdvanced.test.ts`
- [ ] T042 [P] [US2] Unit tests completion detection `backend/tests/unit/completion.test.ts`
- [ ] T043 [P] [US2] UI test completion modal appearance `frontend/tests/ui/completionModal.test.ts`
- [ ] T044 [US2] Integration test validation & completion flow `frontend/tests/integration/validationFlow.test.ts`

### Implementation

- [ ] T045 [P] [US2] Add validation rule refinements `backend/src/services/validation/validator.ts`
- [ ] T046 [P] [US2] Implement `/validate` endpoint `backend/src/api/validateHandler.ts`
- [ ] T047 [US2] Implement completion modal component `frontend/src/components/CompletionModal.tsx`
- [ ] T048 [US2] Add elapsed time tracking integration `frontend/src/services/state/timeTracker.ts`
- [ ] T049 [US2] Update GameState transitions logic `backend/src/services/state/gameStateService.ts`
- [ ] T050 [US2] Documentation updates validation rationale `docs/architecture.md`

**Checkpoint**: User Stories 1 & 2 independently testable.

---

## Phase 5: User Story 3 - Save, Resume & Difficulty Selection (Priority: P3)

**Goal**: Persist game state & resume; difficulty selection influences clue count.
**Independent Test**: Save progress, refresh, resume; start new Hard puzzle → appropriate clue count.

### Tests (Write FIRST)

- [ ] T051 [P] [US3] Unit tests persistence adapter save/load `backend/tests/unit/persistenceAdapter.test.ts`
- [ ] T052 [P] [US3] Unit tests session expiration logic `backend/tests/unit/sessionExpiration.test.ts`
- [ ] T053 [P] [US3] UI test resume prompt display `frontend/tests/ui/resumePrompt.test.ts`
- [ ] T054 [US3] Integration test save → refresh → resume `frontend/tests/integration/resumeFlow.test.ts`
- [ ] T055 [US3] Integration test difficulty selection clue counts `frontend/tests/integration/difficultyFlow.test.ts`

### Implementation

- [ ] T056 [P] [US3] Implement `/state/save` handler `backend/src/api/stateSaveHandler.ts`
- [ ] T057 [P] [US3] Implement `/state/{sessionId}` handler `backend/src/api/stateLoadHandler.ts`
- [ ] T058 [US3] Implement resume logic client `frontend/src/services/api/resume.ts`
- [ ] T059 [US3] Implement difficulty selector component `frontend/src/components/DifficultySelector.tsx`
- [ ] T060 [US3] Implement timer component `frontend/src/components/Timer.tsx`
- [ ] T061 [US3] Implement resume prompt component `frontend/src/components/ResumePrompt.tsx`
- [ ] T062 [US3] Update persistence doc `docs/persistence.md`
- [ ] T063 [US3] Add docstrings to persistence & session modules `backend/src/services/persistence/sqliteAdapter.ts` & `backend/src/services/session/sessionService.ts`

**Checkpoint**: All three user stories independently functional.

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T064 [P] Performance profiling script `frontend/scripts/profileGeneration.ts`
- [ ] T065 [P] Accessibility audit run & remediation `frontend/tests/ui/a11yAudit.test.ts`
- [ ] T066 Coverage threshold verification `frontend/scripts/verifyCoverage.ts`
- [ ] T067 [P] Import graph check implementation `frontend/scripts/importGraphCheck.ts`
- [ ] T068 Documentation refinement UI components `docs/ui-components.md`
- [ ] T069 [P] Refactor duplication in validation logic `backend/src/services/validation/validator.ts`
- [ ] T070 Security review session ID handling `backend/src/services/session/sessionService.ts`
- [ ] T071 Add changelog entry & version notes `docs/architecture.md`

---

## Dependencies & Execution Order

### Phase Dependencies
- Setup (Phase 1) → Foundational (Phase 2)
- Foundational completion unlocks User Stories 1–3
- User stories can proceed in parallel after Phase 2, but recommended sequential (P1 → P2 → P3) for MVP

### User Story Dependencies
- US1: No dependency besides foundational
- US2: Depends on validation skeleton from foundational + US1 grid for integration tests
- US3: Depends on persistence adapter + session service (foundational). Independent of US2 aside from shared GameState updates

### Within Each User Story
- Tests MUST be written and fail before implementation tasks
- Models/services before endpoints
- Endpoints before UI wiring
- Complete story before moving next priority unless parallel capacity available

### Parallel Opportunities
- Setup: T005, T006, T007, T012, T013 can run concurrently
- Foundational: T019, T021, T022, T023, T024 in parallel
- US1 Tests: T026–T030 in parallel; T031 after generation & validation skeleton exist
- US2 Tests: T041–T043 in parallel; T044 after endpoints ready
- US3 Tests: T051–T053 in parallel; T054–T055 after handlers exist
- Polish: T064, T065, T067, T069 in parallel

### Parallel Example: User Story 1
```
Tasks to run together:
T026 Unit puzzle generation tests
T027 Unit validation rule tests
T028 Unit store tests
T029 UI keyboard navigation test
T030 UI conflict highlighting test
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Setup + Foundational
2. Implement User Story 1 (tests first) → Validate grid play
3. Optional deploy/demo to gather feedback before persistence

### Incremental Delivery
1. Deliver US1 (play) → Demo
2. Deliver US2 (validation/completion) → Demo
3. Deliver US3 (save/resume/difficulty) → Demo
4. Polish & cross-cutting improvements

### Parallel Team Strategy
With multiple contributors:
- Developer A: US1
- Developer B: US2 (after foundational + initial grid in place)
- Developer C: US3 (after foundational)

---

## Total Tasks
Setup: 13
Foundational: 12
US1: 15
US2: 10
US3: 13
Polish: 8
TOTAL: 71

## Independent Test Criteria Summary
- US1: Interactive grid functions & accessibility
- US2: Validation + completion flows
- US3: Save/resume + difficulty clue distribution

## MVP Scope Recommendation
Implement only Phase 1–2 and US1 for first release.

## Format Validation
All tasks follow required format: `- [ ] T### [P?] [US?] Description with file path`.

