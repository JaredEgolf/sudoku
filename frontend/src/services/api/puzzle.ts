// puzzle.ts
import { apiFetch } from "../apiClient";

export type PuzzleResponse = {
  puzzle: number[][];
  solution: number[][];
  difficulty: string;
};

export async function fetchNewPuzzle(difficulty: string): Promise<PuzzleResponse> {
  return apiFetch<PuzzleResponse>(`http://localhost:3001/puzzle/new?difficulty=${difficulty}`);
}
