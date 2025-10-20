# Phase 0 Research: Sudoku Web Play Experience

## Unknowns & Research Tasks

1. **Persistence Engine: SQLite vs. Postgres**
   - Task: Research durability, migration path, and resource footprint for SQLite vs. Postgres in low-write, single-user puzzle save context.
2. **Anonymous Session Management**
   - Task: Best practices for generating, storing, and expiring anonymous session IDs (UUID collision risk, expiration strategy).
3. **Sudoku Generation Algorithm Performance**
   - Task: Benchmark common algorithms (backtracking, pattern templates) for puzzle generation latency and solvability guarantees.

---

## Findings & Decisions

### 1. Persistence Engine: SQLite vs. Postgres
- **Decision**: Use SQLite for MVP. It is file-based, lightweight, and requires no external service. Migration to Postgres is feasible if multi-user or horizontal scaling is needed.
- **Rationale**: SQLite offers sufficient durability for single-user, low-write scenarios. It simplifies deployment and local development. Postgres is reserved for future scaling or multi-user features.
- **Alternatives Considered**: Postgres (more complex setup, better for concurrent writes), in-memory store (not durable), browser-only storage (quota limits, no cross-device resume).

### 2. Anonymous Session Management
- **Decision**: Generate UUIDv4 for each session, store in server DB with expiration (30 days inactivity). No user login required.
- **Rationale**: UUIDv4 collision risk is negligible for this scale. Expiration ensures stale sessions are cleaned up. No PII stored.
- **Alternatives Considered**: Short random tokens (less unique), browser fingerprinting (privacy concerns), persistent cookies (less control over expiration).

### 3. Sudoku Generation Algorithm Performance
- **Decision**: Use backtracking with randomization for puzzle generation, pre-validate solvability, and clue count per difficulty. Cache generated puzzles for common difficulties.
- **Rationale**: Backtracking is well-understood, guarantees solvable puzzles, and is performant for 9x9 grids. Pattern templates considered for speed but less flexible for clue count tuning.
- **Alternatives Considered**: Pattern templates (faster, less flexible), constraint programming (overkill for MVP), pre-generated puzzle sets (limits variety).

---

## Summary
All technical unknowns resolved for MVP. SQLite chosen for persistence, UUIDv4 for session management, and backtracking for puzzle generation. No blockers for Phase 1 design.
