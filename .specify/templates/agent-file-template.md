# Sudoku Development Guidelines

Auto-generated from all feature plans. Last updated: [DATE]

## Active Technologies
Python (pending confirmation) or relevant stack per plan.md; Testing framework MUST support coverage
reporting (e.g., pytest + coverage or equivalent). UI layer technology MUST support accessibility
instrumentation (e.g., React Testing Library, Playwright) if web-based.

## Project Structure
```
src/
	ui/            # UI components (accessible, themed)
	core/          # Game logic, puzzle state
	solver/        # Solving algorithms (100% covered)
	utils/         # Pure helpers (documented)
tests/
	unit/          # Unit tests (≥85% coverage new code)
	integration/   # Multi-component & flow tests
	ui/            # Accessibility & interaction tests
docs/
	architecture.md
	ui-components.md
```

## Commands
speckit.plan: Generates implementation plan including Constitution Check.
speckit.specify: Generates feature spec referencing testability & accessibility.
speckit.tasks: Produces tasks with mandatory test + doc items.
speckit.checklist: Builds review checklist enforcing principles.

## Code Style
Naming: descriptive, no ambiguous abbreviations. Docstrings: one-line summary + details.
Constants: ALL_CAPS with rationale where non-obvious.
No magic numbers: replace with named constant.
UI components: single responsibility; props typed & documented.
Avoid deep nesting (>3 levels) - refactor.

## Recent Changes
Placeholder until features added. Future entries list: feature name, modules, tests, docs updated.

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
