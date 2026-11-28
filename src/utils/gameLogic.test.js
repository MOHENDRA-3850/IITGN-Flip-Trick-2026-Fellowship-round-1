// ─────────────────────────────────────────────────────────
//  Flip Trick – Automated Tests for Parity & Game Logic
// ─────────────────────────────────────────────────────────
import { describe, it, expect } from 'vitest';
import {
  generateRandomGrid,
  calculateRowParity,
  calculateColumnParity,
  addParityColumn,
  addParityRow,
  createParityGrid,
  cloneGrid,
  flipCellAt,
  flipRandomCell,
  identifyFlippedCell,
  verifyAllParityEven,
  calculateAccuracy,
  calculateRoundPoints,
} from './gameLogic.js';

const countOnes = (arr) => arr.reduce((s, v) => s + v, 0);

describe('generateRandomGrid', () => {
  it('creates a grid of the correct dimensions', () => {
    const g = generateRandomGrid(3, 4);
    expect(g.length).toBe(3);
    g.forEach((row) => expect(row.length).toBe(4));
  });

  it('contains only 0s and 1s', () => {
    const g = generateRandomGrid(5, 5);
    g.flat().forEach((v) => expect([0, 1]).toContain(v));
  });
});

describe('calculateRowParity / calculateColumnParity', () => {
  it('correctly computes row parity', () => {
    expect(calculateRowParity([1, 0, 1, 0])).toBe(0);
    expect(calculateRowParity([1, 1, 1, 0])).toBe(1);
    expect(calculateRowParity([0, 0, 0, 0])).toBe(0);
  });

  it('correctly computes column parity', () => {
    const grid = [
      [1, 0],
      [1, 1],
      [0, 1],
    ];
    expect(calculateColumnParity(grid, 0)).toBe(0);
    expect(calculateColumnParity(grid, 1)).toBe(0);
  });
});

describe('addParityColumn & addParityRow', () => {
  it('appends one column so each row has even parity', () => {
    const core = [
      [1, 0, 1],
      [1, 1, 1],
      [0, 0, 1],
    ];
    const result = addParityColumn(core);
    result.forEach((row) => {
      expect(row.length).toBe(4);
      expect(countOnes(row) % 2).toBe(0);
    });
  });

  it('appends one row so each column has even parity', () => {
    const withCol = addParityColumn([
      [1, 0, 1],
      [1, 1, 1],
      [0, 0, 1],
    ]);
    const result = addParityRow(withCol);
    expect(result.length).toBe(4);
    for (let c = 0; c < result[0].length; c++) {
      expect(calculateColumnParity(result, c)).toBe(0);
    }
  });
});

describe('createParityGrid', () => {
  for (const size of [4, 5, 6]) {
    it(`creates a ${size}×${size} grid with all-even parity`, () => {
      const grid = createParityGrid(size);
      expect(grid.length).toBe(size);
      grid.forEach((row) => expect(row.length).toBe(size));
      expect(verifyAllParityEven(grid)).toBe(true);
    });
  }

  it('produces even parity consistently across 100 4×4 and 5×5 grids', () => {
    for (let i = 0; i < 100; i++) {
      expect(verifyAllParityEven(createParityGrid(4))).toBe(true);
      expect(verifyAllParityEven(createParityGrid(5))).toBe(true);
    }
  });
});

describe('flipCellAt & flipRandomCell', () => {
  it('handles both Black→White (1→0) and White→Black (0→1) flips', () => {
    const grid = [
      [1, 0, 1, 0],
      [0, 1, 0, 1],
      [1, 1, 0, 0],
      [0, 0, 1, 1],
    ];
    expect(verifyAllParityEven(grid)).toBe(true);

    // Black -> White at (0, 0)
    const bw = flipCellAt(grid, 0, 0);
    expect(bw[0][0]).toBe(0);
    expect(identifyFlippedCell(bw)).toEqual({ row: 0, col: 0 });

    // White -> Black at (0, 1)
    const wb = flipCellAt(grid, 0, 1);
    expect(wb[0][1]).toBe(1);
    expect(identifyFlippedCell(wb)).toEqual({ row: 0, col: 1 });
  });

  it('flips exactly one cell without mutating the original grid', () => {
    const original = createParityGrid(5);
    const snapshot = cloneGrid(original);
    const { modifiedGrid, flippedRow, flippedCol, previousValue, newValue } =
      flipRandomCell(original);

    expect(original).toEqual(snapshot);
    expect(previousValue).not.toBe(newValue);

    let diffCount = 0;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (original[r][c] !== modifiedGrid[r][c]) diffCount++;
      }
    }
    expect(diffCount).toBe(1);
    expect(original[flippedRow][flippedCol]).toBe(previousValue);
    expect(modifiedGrid[flippedRow][flippedCol]).toBe(newValue);
  });
});

describe('identifyFlippedCell', () => {
  it('correctly locates the flipped cell via parity (100 trials on 5×5)', () => {
    for (let i = 0; i < 100; i++) {
      const original = createParityGrid(5);
      const { modifiedGrid, flippedRow, flippedCol } = flipRandomCell(original);
      expect(identifyFlippedCell(modifiedGrid)).toEqual({
        row: flippedRow,
        col: flippedCol,
      });
    }
  });

  it('works for 4×4 grids (100 trials)', () => {
    for (let i = 0; i < 100; i++) {
      const original = createParityGrid(4);
      const { modifiedGrid, flippedRow, flippedCol } = flipRandomCell(original);
      expect(identifyFlippedCell(modifiedGrid)).toEqual({
        row: flippedRow,
        col: flippedCol,
      });
    }
  });
});

describe('verifyAllParityEven', () => {
  it('returns false after a flip', () => {
    const original = createParityGrid(5);
    const { modifiedGrid } = flipRandomCell(original);
    expect(verifyAllParityEven(modifiedGrid)).toBe(false);
  });
});

describe('calculateAccuracy & calculateRoundPoints', () => {
  it('returns 0 for no rounds and rounds percentage correctly', () => {
    expect(calculateAccuracy(0, 0)).toBe(0);
    expect(calculateAccuracy(3, 4)).toBe(75);
    expect(calculateAccuracy(1, 3)).toBe(33);
    expect(calculateAccuracy(5, 5)).toBe(100);
  });

  it('awards higher points for larger grids and shorter timers', () => {
    const easyPts = calculateRoundPoints(4, 15, 'easy');
    const hardPts = calculateRoundPoints(5, 5, 'hard');
    expect(hardPts).toBeGreaterThan(easyPts);
  });
});
