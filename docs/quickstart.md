# Sudoku Web App Quickstart

This guide will help you set up, develop, and test the Sudoku web application.

## Prerequisites
- Node.js 20+
- npm 9+

## 1. Install Dependencies

```
cd frontend && npm install
cd ../backend && npm install
```

## 2. Initialize the Database

```
cd backend
npx ts-node scripts/initDb.ts
```

## 3. Start the Backend Server

```
cd backend
npx ts-node src/server.ts
```

The backend will run on [http://localhost:3001](http://localhost:3001).

## 4. Start the Frontend Dev Server

```
cd frontend
npm run dev
```

The frontend will run on [http://localhost:5173](http://localhost:5173).

## 5. Run Tests

### Frontend
```
cd frontend
npx vitest
npx playwright test
```

### Backend
```
cd backend
npx vitest
npx playwright test
```

## 6. Lint and Format

```
cd frontend && npx eslint . && npx prettier --check .
cd ../backend && npx eslint . && npx prettier --check .
```

## 7. Husky Pre-commit Hook

Husky is set up to run lint and tests before each commit. If you need to re-install hooks:

```
npx husky install
```

---

For more details, see the project documentation in the `docs/` folder.
