// navigation.ts
export type Position = { row: number; col: number };

export function getNextPosition(
  current: Position,
  direction: 'up' | 'down' | 'left' | 'right',
  gridSize = 9
): Position {
  let { row, col } = current;
  switch (direction) {
    case 'up':
      row = (row - 1 + gridSize) % gridSize;
      break;
    case 'down':
      row = (row + 1) % gridSize;
      break;
    case 'left':
      col = (col - 1 + gridSize) % gridSize;
      break;
    case 'right':
      col = (col + 1) % gridSize;
      break;
  }
  return { row, col };
}
