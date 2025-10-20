import { describe, it, expect } from 'vitest';
import { generatePuzzle } from '../../src/services/puzzle/puzzleGenerator';

describe('puzzleGenerator', () => {
  it('returns a 9x9 puzzle grid', () => {
    const result = generatePuzzle('easy');
    expect(result.puzzle).toHaveLength(9);
    result.puzzle.forEach(row => expect(row).toHaveLength(9));
  });
});
