# Data Model: Sudoku Web Play Experience

## Entities & Fields

### Puzzle
- id: UUID
- difficulty: Enum (Easy, Medium, Hard)
- initialClues: Integer (count)
- initialGrid: 9x9 array (immutable)
- solutionGrid: 9x9 array (immutable)

### Cell
- row: Integer (0-8)
- col: Integer (0-8)
- initialValue: Integer (1-9 or null)
- userValue: Integer (1-9 or null)
- conflictState: Enum (none, row, col, block)
- readonly: Boolean

### GameState
- sessionId: UUID
- puzzleId: UUID
- cells: Array of Cell
- timerStart: Timestamp
- elapsed: Integer (seconds)
- difficulty: Enum
- status: Enum (in-progress, completed)
- movesCount: Integer

### ValidationResult
- conflicts: Array of {cellRef: {row, col}, type: Enum}
- isComplete: Boolean
- timestamp: Timestamp

### PersistenceRecord
- sessionId: UUID
- gameState: GameState
- lastUpdated: Timestamp
- versionHash: String

### Session
- sessionId: UUID
- created: Timestamp
- expires: Timestamp (30 days inactivity)

## Relationships
- GameState references Puzzle and Session
- PersistenceRecord references GameState and Session
- ValidationResult references GameState

## Validation Rules
- Cell userValue must be 1-9 or null
- No duplicate values in any row, column, or 3x3 block
- Puzzle initialGrid must be solvable (validated on generation)
- GameState status transitions: in-progress → completed only if all cells filled and no conflicts

## State Transitions
- New puzzle: create Puzzle, initialize GameState
- User move: update Cell userValue, increment movesCount, update conflictState
- Validate: generate ValidationResult, update GameState status if complete
- Save: persist GameState in PersistenceRecord
- Resume: hydrate GameState from PersistenceRecord

---

Model ready for contract and quickstart generation.
