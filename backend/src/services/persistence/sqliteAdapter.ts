// sqliteAdapter.ts
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../data/sudoku.db');

export async function getDb() {
  return open({ filename: dbPath, driver: sqlite3.Database });
}

export async function saveGame(puzzleId: number, state: string) {
  const db = await getDb();
  await db.run('INSERT INTO games (puzzle_id, state) VALUES (?, ?)', [puzzleId, state]);
  await db.close();
}

export async function loadGame(id: number) {
  const db = await getDb();
  const row = await db.get('SELECT * FROM games WHERE id = ?', [id]);
  await db.close();
  return row;
}
