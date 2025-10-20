import React, { useEffect, useState } from "react";
import { Grid, GridCell } from "../components/Grid";
import { useSudokuStore } from "../services/state/store";
import { getNextPosition } from "../services/state/navigation";
import { fetchNewPuzzle } from "../services/api/puzzle";

const emptyGrid: GridCell[][] = Array.from({ length: 9 }, () =>
  Array.from({ length: 9 }, () => ({ value: null, isSelected: false, isConflicted: false }))
);

export const GamePage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { cells, setCells, selectCell, selected, setCellValue } = useSudokuStore(emptyGrid);

  useEffect(() => {
    fetchNewPuzzle("easy")
      .then((data) => {
        const grid = data.puzzle.map((row) =>
          row.map((val) => ({ value: val === 0 ? null : val, isSelected: false, isConflicted: false }))
        );
        setCells(grid);
        selectCell(0, 0);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
    // eslint-disable-next-line
  }, []);

  if (loading) return <div>Loading puzzle...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Sudoku Game</h2>
      <Grid
        cells={cells}
        onCellClick={selectCell}
        onCellKeyDown={(row, col, e) => {
          if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            const dir = e.key.replace("Arrow", "").toLowerCase() as "up" | "down" | "left" | "right";
            const next = getNextPosition({ row, col }, dir);
            selectCell(next.row, next.col);
            return;
          }
          if (/^[1-9]$/.test(e.key)) {
            setCellValue(row, col, parseInt(e.key, 10));
            return;
          }
          if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
            setCellValue(row, col, null);
          }
        }}
      />
    </div>
  );
};
