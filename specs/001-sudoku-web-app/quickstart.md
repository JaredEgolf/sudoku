# Quickstart: Sudoku Web Play Experience

## Prerequisites
- Node.js 20+
- npm or yarn

## Setup
```bash
# Clone repo and checkout feature branch
cd /path/to/sudoku
git checkout 001-sudoku-web-app

# Install dependencies
cd frontend && npm install
cd ../backend && npm install
```

## Running Locally
```bash
# Start backend API (SQLite default)
cd backend
npm run dev

# Start frontend (Vite dev server)
cd ../frontend
npm run dev
```

## Testing
```bash
# Run unit and UI tests
cd frontend
npm run test

# Run backend tests
cd ../backend
npm run test

# Run end-to-end tests (Playwright)
cd frontend
npx playwright test
```

## Coverage
```bash
# Generate coverage report
cd frontend
npm run coverage
cd ../backend
npm run coverage
```

## Linting & Formatting
```bash
cd frontend && npm run lint && npm run format
cd ../backend && npm run lint && npm run format
```

## API Reference
See `contracts/openapi.yaml` for endpoint details.

## Notes
- SQLite is used for persistence in MVP; swap to Postgres by updating backend config.
- All code must meet accessibility, documentation, and coverage gates per constitution.
- For offline play, frontend caches state and syncs when reconnected.
