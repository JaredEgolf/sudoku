import React from "react";
import { Cell } from "./Cell";

export type GridCell = {
  value: number | null;
  isSelected: boolean;
  isConflicted: boolean;
};

type GridProps = {
  cells: GridCell[][];
  onCellClick: (row: number, col: number) => void;
  onCellKeyDown: (row: number, col: number, e: React.KeyboardEvent<HTMLDivElement>) => void;
};

export const Grid: React.FC<GridProps> = ({ cells, onCellClick, onCellKeyDown }) => {
  return (
    <div className="sudoku-grid" role="grid">
      {cells.map((row, rowIdx) => (
        <div className="sudoku-row" role="row" key={rowIdx}>
          {row.map((cell, colIdx) => (
            <Cell
              key={colIdx}
              value={cell.value}
              isSelected={cell.isSelected}
              isConflicted={cell.isConflicted}
              onClick={() => onCellClick(rowIdx, colIdx)}
              onKeyDown={(e) => onCellKeyDown(rowIdx, colIdx, e)}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
