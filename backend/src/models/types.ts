// types.ts
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface PuzzleData {
  puzzle: number[][]; // 0 for empty
  solution: number[][];
  difficulty: Difficulty;
}

export interface GameState {
  id?: number;
  puzzleId?: number;
  current: number[][]; // current player entries (0 for empty)
  startedAt: string;
  updatedAt: string;
}
