import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";

const dbPath = path.resolve(__dirname, "../data/sudoku.db");

export async function initDb() {
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });
  await db.exec(`
    CREATE TABLE IF NOT EXISTS puzzles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      puzzle TEXT NOT NULL,
      solution TEXT NOT NULL,
      difficulty TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS games (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      puzzle_id INTEGER,
      state TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(puzzle_id) REFERENCES puzzles(id)
    );
  `);
  await db.close();
}

if (require.main === module) {
  initDb().then(() => {
    console.log("Database initialized.");
  });
}
