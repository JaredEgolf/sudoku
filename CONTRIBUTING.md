# Contributing to Sudoku Web App

First off, thank you for considering contributing to this project! It's people like you that make this Sudoku app better for everyone.

## Code of Conduct

This project and everyone participating in it is expected to uphold professional and respectful behavior. By participating, you are expected to:

- Use welcoming and inclusive language
- Be respectful of differing viewpoints and experiences
- Gracefully accept constructive criticism
- Focus on what is best for the community
- Show empathy towards other community members

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples** to demonstrate the steps
- **Describe the behavior you observed** and what you expected to see
- **Include screenshots** if relevant
- **Note your environment**: OS, browser, Node.js version

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description** of the suggested enhancement
- **Explain why this enhancement would be useful** to most users
- **List any alternative solutions** you've considered

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Follow the existing code style** (run `npm run lint` and `npm run format`)
3. **Add tests** for any new functionality
4. **Ensure all tests pass** (`npm test` in both frontend and backend)
5. **Update documentation** as needed
6. **Write clear commit messages** following the format below

#### Commit Message Format
```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Example:
```
feat(puzzle): add difficulty level selection

- Added dropdown to select Easy, Medium, or Hard
- Updated puzzle generator to respect difficulty
- Added tests for difficulty-based clue counts
```

## Development Setup

1. Clone your fork:
```bash
git clone https://github.com/YOUR_USERNAME/sudoku.git
cd sudoku
```

2. Install dependencies:
```bash
cd frontend && npm install
cd ../backend && npm install
```

3. Create a feature branch:
```bash
git checkout -b feature/your-feature-name
```

4. Make your changes and test thoroughly

5. Push to your fork and submit a pull request

## Development Guidelines

### Code Style

- **TypeScript**: We use TypeScript for type safety
- **Linting**: Run `npm run lint` to check for issues
- **Formatting**: Run `npm run format` to auto-format code with Prettier
- **Naming**: Use clear, descriptive names for variables and functions

### Testing

- Write unit tests for new services and utilities
- Add UI tests for new components (Playwright)
- Ensure test coverage remains above 85% (lines/functions/statements)
- Run tests before submitting: `npm test`

### Accessibility

- Follow WCAG 2.1 Level AA guidelines
- Ensure keyboard navigation works for all interactive elements
- Include appropriate ARIA attributes
- Test with screen readers when possible

### Documentation

- Update README.md if you change setup/installation steps
- Add JSDoc comments for public APIs
- Update specs/ if you implement new features from the roadmap

## Project Structure

```
frontend/
  src/
    components/   # Reusable UI components
    pages/        # Page-level components
    services/     # API clients, state management
    styles/       # Global styles and tokens

backend/
  src/
    api/          # Route handlers
    services/     # Business logic
    models/       # TypeScript types
```

## Questions?

Feel free to open an issue with the `question` label if you need clarification on anything.

## Attribution

This Contributing Guide is adapted from open source best practices.
