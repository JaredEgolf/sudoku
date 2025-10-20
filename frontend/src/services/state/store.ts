// store.ts
import { useState } from "react";
import { GridCell } from "../../components/Grid";

export function useSudokuStore(initialGrid: GridCell[][]) {
  const [cells, setCells] = useState(initialGrid);
  const [selected, setSelected] = useState<{ row: number; col: number }>({ row: 0, col: 0 });

  function selectCell(row: number, col: number) {
    setSelected({ row, col });
    setCells((prev) =>
      prev.map((r, rIdx) =>
        r.map((cell, cIdx) => ({
          ...cell,
          isSelected: rIdx === row && cIdx === col,
        }))
      )
    );
  }

  function setCellValue(row: number, col: number, value: number | null) {
    setCells(prev => {
      const next = prev.map(r => r.map(c => ({ ...c })));
      next[row][col].value = value;
      return applyConflicts(next);
    });
  }

  function applyConflicts(grid: GridCell[][]): GridCell[][] {
    const size = 9;
    const conflicts: Set<string> = new Set();
    // check rows
    for (let r = 0; r < size; r++) {
      const seen: Record<number, number[]> = {};
      for (let c = 0; c < size; c++) {
        const v = grid[r][c].value;
        if (!v) continue;
        if (!seen[v]) seen[v] = [];
        seen[v].push(c);
      }
      Object.entries(seen).forEach(([_, cols]) => {
        if (cols.length > 1) cols.forEach(c => conflicts.add(`${r}-${c}`));
      });
    }
    // check columns
    for (let c = 0; c < size; c++) {
      const seen: Record<number, number[]> = {};
      for (let r = 0; r < size; r++) {
        const v = grid[r][c].value;
        if (!v) continue;
        if (!seen[v]) seen[v] = [];
        seen[v].push(r);
      }
      Object.entries(seen).forEach(([_, rows]) => {
        if (rows.length > 1) rows.forEach(r => conflicts.add(`${r}-${c}`));
      });
    }
    // check 3x3 blocks
    for (let br = 0; br < 3; br++) {
      for (let bc = 0; bc < 3; bc++) {
        const seen: Record<number, string[]> = {};
        for (let r = br * 3; r < br * 3 + 3; r++) {
          for (let c = bc * 3; c < bc * 3 + 3; c++) {
            const v = grid[r][c].value;
            if (!v) continue;
            const key = `${r}-${c}`;
            if (!seen[v]) seen[v] = [];
            seen[v].push(key);
          }
        }
        Object.values(seen).forEach(keys => {
          if (keys.length > 1) keys.forEach(k => conflicts.add(k));
        });
      }
    }
    return grid.map((r, rIdx) => r.map((cell, cIdx) => ({
      ...cell,
      isConflicted: conflicts.has(`${rIdx}-${cIdx}`)
    })));
  }

  return {
    cells,
    setCells,
    selected,
    selectCell,
    setCellValue,
  };
}
