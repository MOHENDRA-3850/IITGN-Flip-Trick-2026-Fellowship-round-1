// ─────────────────────────────────────────────────────────
//  Flip Trick – Core Parity & Game Logic  (pure functions)
// ─────────────────────────────────────────────────────────

/**
 * Generate a random binary matrix of size `rows × cols`.
 * Each cell is 0 (white) or 1 (black) with equal probability.
 */
export function generateRandomGrid(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => (Math.random() < 0.5 ? 1 : 0))
  );
}

/**
 * Calculate row parity for a single row.
 * Returns 0 if the count of 1s (black coins) is even, 1 if odd.
 */
export function calculateRowParity(row) {
  return row.reduce((sum, val) => sum + val, 0) % 2;
}

/**
 * Calculate column parity for the entire grid at column index `colIdx`.
 * Returns 0 if the count of 1s (black coins) is even, 1 if odd.
 */
export function calculateColumnParity(grid, colIdx) {
  return grid.reduce((sum, row) => sum + row[colIdx], 0) % 2;
}

export const rowParity = calculateRowParity;
export const columnParity = calculateColumnParity;

/**
 * Append a parity column to every row so each row has even parity.
 */
export function addParityColumn(grid) {
  return grid.map((row) => [...row, calculateRowParity(row)]);
}

/**
 * Append a parity row so every column has even parity.
 * Assumes the parity column has already been added.
 */
export function addParityRow(grid) {
  const cols = grid[0].length;
  const parityRow = Array.from({ length: cols }, (_, c) =>
    calculateColumnParity(grid, c)
  );
  return [...grid, parityRow];
}

/**
 * Build a complete N×N parity grid.
 *
 * 1. Generate a random (N-1)×(N-1) core grid.
 * 2. Append a parity column → (N-1)×N
 * 3. Append a parity row    → N×N
 *
 * The resulting grid has even parity in every row and column.
 */
export function createParityGrid(size) {
  if (!Number.isInteger(size) || size < 2) {
    throw new Error('Grid size must be an integer >= 2');
  }
  const core = generateRandomGrid(size - 1, size - 1);
  const withCol = addParityColumn(core);
  return addParityRow(withCol);
}

/**
 * Deep-clone a 2-D grid so mutations don't affect the original.
 */
export function cloneGrid(grid) {
  return grid.map((row) => [...row]);
}

/**
 * Flip a specific cell's state (0 → 1 or 1 → 0) and return a new grid.
 */
export function flipCellAt(grid, row, col) {
  const modified = cloneGrid(grid);
  modified[row][col] = modified[row][col] === 1 ? 0 : 1;
  return modified;
}

/**
 * Flip exactly one randomly chosen cell and return the modified grid
 * together with the flipped coordinate and previous/new values.
 */
export function flipRandomCell(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const r = Math.floor(Math.random() * rows);
  const c = Math.floor(Math.random() * cols);
  const previousValue = grid[r][c];
  const modifiedGrid = flipCellAt(grid, r, c);
  return {
    modifiedGrid,
    flippedRow: r,
    flippedCol: c,
    previousValue,
    newValue: modifiedGrid[r][c],
  };
}

/**
 * Given a grid where exactly one cell has been flipped (breaking
 * even parity in one row and one column), identify that cell by
 * finding the row and column with odd parity.
 */
export function identifyFlippedCell(grid) {
  let oddRow = -1;
  let oddCol = -1;

  for (let r = 0; r < grid.length; r++) {
    if (calculateRowParity(grid[r]) !== 0) {
      oddRow = r;
      break;
    }
  }

  const cols = grid[0].length;
  for (let c = 0; c < cols; c++) {
    if (calculateColumnParity(grid, c) !== 0) {
      oddCol = c;
      break;
    }
  }

  return { row: oddRow, col: oddCol };
}

/**
 * Verify that every row and every column of `grid` has even parity.
 */
export function verifyAllParityEven(grid) {
  for (const row of grid) {
    if (calculateRowParity(row) !== 0) return false;
  }
  for (let c = 0; c < grid[0].length; c++) {
    if (calculateColumnParity(grid, c) !== 0) return false;
  }
  return true;
}

/**
 * Calculate accuracy percentage from correct / total counts.
 */
export function calculateAccuracy(correct, total) {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

/**
 * Compute points earned for a single correct round based on grid size and timer.
 */
export function calculateRoundPoints(gridSize, memTime, difficulty) {
  const base = gridSize >= 5 ? 150 : 100;
  const timeBonus = memTime <= 5 ? 75 : memTime <= 10 ? 35 : 0;
  const diffMultiplier = difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.2 : 1;
  return Math.round((base + timeBonus) * diffMultiplier);
}
