// puzzleNewHandler.ts
import { Request, Response } from 'express';
import { generatePuzzle } from '../services/puzzle/puzzleGenerator';
import { Difficulty } from '../models/types';

export function puzzleNewHandler(req: Request, res: Response) {
  const difficulty: Difficulty = (req.query.difficulty as Difficulty) || 'easy';
  const data = generatePuzzle(difficulty);
  res.json({ puzzle: data.puzzle, solution: data.solution, difficulty: data.difficulty });
}
