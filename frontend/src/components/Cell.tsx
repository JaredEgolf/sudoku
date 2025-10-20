import React from "react";

type CellProps = {
  value: number | null;
  isSelected: boolean;
  isConflicted: boolean;
  onClick: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
};

export const Cell: React.FC<CellProps> = ({ value, isSelected, isConflicted, onClick, onKeyDown }) => {
  return (
    <div
      tabIndex={0}
      className={`cell${isSelected ? " selected" : ""}${isConflicted ? " conflicted" : ""}`}
      onClick={onClick}
      onKeyDown={onKeyDown}
      aria-label={value ? value.toString() : "empty"}
      aria-selected={isSelected}
      data-value={value ?? ''}
      role="gridcell"
    >
      {value || ""}
    </div>
  );
};
