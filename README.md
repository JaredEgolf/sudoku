# Sudoku Web Application

> **🤖 Built with AI in ~2 Hours**: This entire application was created using the [GitHub Copilot SpecKit](https://github.com/DannyMac180/speckit) in approximately 2 real hours of development time. The SpecKit provides a constitution-driven, specification-first workflow that enabled rapid development of this full-stack application with comprehensive testing, documentation, and accessibility features built-in from the start.

A modern, accessible web-based Sudoku game built with React and Node.js. Play Sudoku directly in your browser with an intuitive interface, keyboard navigation, and real-time conflict detection.

## Features

- **Interactive Gameplay**: Click or use keyboard navigation to fill in the Sudoku grid
- **Conflict Detection**: Instant visual feedback when duplicate numbers are placed in the same row, column, or 3×3 block
- **Keyboard Support**: Full arrow key navigation and number entry for accessibility
- **Responsive Design**: Clean, modern UI with CSS Grid layout
- **Accessibility First**: ARIA attributes, semantic HTML, and keyboard-only operation

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- CSS Grid
- Vitest + Playwright for testing

### Backend
- Node.js + Express
- TypeScript
- SQLite for persistence
- RESTful API

## Getting Started

### Prerequisites
- Node.js 20+
- npm 9+

### Installation

1. Clone the repository:
```bash
git clone https://github.com/JaredEgolf/sudoku.git
cd sudoku
```

2. Install dependencies:
```bash
cd frontend && npm install
cd ../backend && npm install
```

3. Initialize the database:
```bash
cd backend
npx ts-node scripts/initDb.ts
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm run dev
```
The backend will run on http://localhost:3001

2. In a new terminal, start the frontend:
```bash
cd frontend
npm run dev
```
The frontend will run on http://localhost:5173

3. Open your browser to http://localhost:5173 and start playing!

## Development

### Project Structure
```
sudoku/
├── frontend/           # React frontend application
│   ├── src/
│   │   ├── components/ # Reusable UI components (Grid, Cell)
│   │   ├── pages/      # Page components (GamePage)
│   │   ├── services/   # API clients, state management
│   │   └── styles/     # CSS styling and tokens
│   └── tests/          # Frontend tests
├── backend/            # Node.js backend API
│   ├── src/
│   │   ├── api/        # API routes and handlers
│   │   ├── services/   # Business logic (puzzle generation, validation)
│   │   └── models/     # TypeScript types and interfaces
│   └── tests/          # Backend tests
├── docs/               # Documentation
└── specs/              # Project specifications and planning
```

### Running Tests

**Frontend:**
```bash
cd frontend
npm test              # Run unit tests
npx playwright test   # Run E2E tests
npm run coverage      # Generate coverage report
```

**Backend:**
```bash
cd backend
npm test              # Run unit tests
npm run coverage      # Generate coverage report
```

### Code Quality
```bash
npm run lint          # Check for linting errors
npm run format        # Format code with Prettier
```

## Roadmap

- [x] Basic Sudoku grid and gameplay
- [x] Keyboard navigation
- [x] Conflict detection and highlighting
- [ ] Advanced puzzle generation algorithm
- [ ] Multiple difficulty levels
- [ ] Game completion detection and celebration
- [ ] Save/load game state
- [ ] Timer and statistics
- [ ] Hints system
- [ ] Undo/redo functionality

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## Documentation

- [Quickstart Guide](docs/quickstart.md) - Detailed setup and development guide
- [Project Specifications](specs/001-sudoku-web-app/spec.md) - Full technical specifications
- [Architecture Documentation](specs/001-sudoku-web-app/plan.md) - System design and architecture

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with modern web technologies and best practices
- Follows WCAG accessibility guidelines
- Designed with test-driven development principles

## Contact

Jared Egolf - [@JaredEgolf](https://github.com/JaredEgolf)

Project Link: [https://github.com/JaredEgolf/sudoku](https://github.com/JaredEgolf/sudoku)
