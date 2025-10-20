// validator.ts
// Basic Sudoku validation utilities (row/column/block duplicate checks)

export type Conflict = { row: number; col: number };
export type ValidationResult = { valid: boolean; conflicts: Conflict[] };

export function validateGrid(grid: number[][]): ValidationResult {
  const conflicts: Conflict[] = [];
  const size = 9;
  const seenRow: Set<string> = new Set();
  const seenCol: Set<string> = new Set();
  const seenBlock: Set<string> = new Set();

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const val = grid[r][c];
      if (val === 0) continue; // ignore empty
      const rowKey = `${r}-${val}`;
      const colKey = `${c}-${val}`;
      const block = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      const blockKey = `${block}-${val}`;
      let isConflict = false;
      if (seenRow.has(rowKey) || seenCol.has(colKey) || seenBlock.has(blockKey)) {
        isConflict = true;
        conflicts.push({ row: r, col: c });
      }
      seenRow.add(rowKey);
      seenCol.add(colKey);
      seenBlock.add(blockKey);
      if (isConflict) continue;
    }
  }

  return { valid: conflicts.length === 0, conflicts };
}
