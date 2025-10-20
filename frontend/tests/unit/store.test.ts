import { describe, it, expect } from 'vitest';
import { useSudokuStore } from '../../src/services/state/store';
import { GridCell } from '../../src/components/Grid';
import { renderHook, act } from '@testing-library/react';

describe('state store', () => {
  it('selectCell marks only that cell selected', () => {
    const initial: GridCell[][] = Array.from({ length: 9 }, () =>
      Array.from({ length: 9 }, () => ({ value: null, isSelected: false, isConflicted: false }))
    );
    const { result } = renderHook(() => useSudokuStore(initial));
    act(() => result.current.selectCell(2, 3));
    expect(result.current.cells[2][3].isSelected).toBe(true);
    expect(result.current.cells[0][0].isSelected).toBe(false);
  });

  it('setCellValue updates value and conflict detection', () => {
    const initial: GridCell[][] = Array.from({ length: 9 }, () =>
      Array.from({ length: 9 }, () => ({ value: null, isSelected: false, isConflicted: false }))
    );
    const { result } = renderHook(() => useSudokuStore(initial));
    act(() => result.current.setCellValue(0, 0, 5));
    act(() => result.current.setCellValue(0, 1, 5)); // row conflict
    expect(result.current.cells[0][0].value).toBe(5);
    expect(result.current.cells[0][1].isConflicted).toBe(true);
    expect(result.current.cells[0][0].isConflicted).toBe(true);
  });
});
