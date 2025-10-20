# Persistence (Initial Draft)

MVP uses SQLite. Tables: sessions, puzzles, game_states. Future: migrate to Postgres for multi-user scaling.

Save frequency: after each move or 5s debounce whichever first.
