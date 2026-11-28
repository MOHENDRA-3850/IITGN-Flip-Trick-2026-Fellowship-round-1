# 🎯 FLIP TRICK — The Mathematics of Hidden Changes

> **IIT Gandhinagar · Winter Internship / Fellowship 2026 — First-Round Assignment**
>
> *Ulat Plat Activity: Flip Trick Activity*
>
> 🌐 **Live Application:** [https://iitgn-fliptrick.netlify.app](https://iitgn-fliptrick.netlify.app)

---

## 📖 Project Overview

**Flip Trick** is an interactive web application that demonstrates the mathematical concept of **2D Even Parity** for error detection and localization. A grid of black and white coins is displayed for memorization, then one coin is secretly flipped — the player must identify which coin changed.

The application shows how parity-based error-detection codes work in practice: by constructing a grid where every row and every column contains an *even* number of black coins, a single flip breaks the parity of exactly one row and one column, and their intersection uniquely locates the changed cell.

---

## 🎓 Assignment Objective

Build a fully functional digital version of the Flip Trick activity that:

1. Generates a parity-balanced grid (`4×4` or `5×5`) of black and white coins.
2. Displays the original grid for a configurable timed memorization phase.
3. Secretly flips exactly one randomly selected coin (`Black → White` or `White → Black`) without visual hints.
4. Challenges the user to identify the changed coin by clicking on the modified grid.
5. Provides immediate feedback with parity localization, round stats, and a clear mathematical explanation.
6. Includes a dedicated educational walkthrough of the underlying 2D Even Parity logic.

---

## ✨ Features

- **Customizable Gameplay:** Choose difficulty presets (`Easy`, `Medium`, `Hard`), grid dimensions (`4×4` or `5×5`), and memorization timers (`5s`, `10s`, or `15s`).
- **True 2D Even Parity Engine:** Automatically builds an $(N-1)\times(N-1)$ random core and appends a parity column and parity row so every row and column has even parity.
- **Blind Challenge Mode:** Non-revealing flip transition ensures the target cell stays hidden until the user submits their answer.
- **Interactive Result Analysis:** Side-by-side comparison of Original vs. Modified boards highlighting the broken odd-parity row, odd-parity column, and changed cell.
- **Scoreboard & Metrics:** Tracks attempts, correct identifications, accuracy percentage, and difficulty-weighted score across rounds.
- **Educational Walkthrough:** Dedicated *Learn the Math* view with a concrete `4×4 → 5×5` worked example.
- **Responsive Design:** Dark glassmorphic UI built for both desktop and mobile viewports with zero backend dependencies.

---

## 🧮 Mathematical Foundation (2D Even Parity)

### Binary Representation

| Coin    | Binary Value |
|---------|--------------|
| ● Black | `1`          |
| ○ White | `0`          |

### Grid Construction

For a final **N × N** board:

1. **Core Matrix:** Generate a random **(N−1) × (N−1)** binary matrix of `0`s and `1`s.
2. **Row Parity Column:** For each row, count the black coins (`1`s). Append `1` if the count is odd, or `0` if even. Every row now has even parity.
3. **Column Parity Row:** For each column (including the new parity column), count the black coins (`1`s) and append `1` if odd, or `0` if even. Every column now also has even parity.

### How Error Detection & Localization Works

1. Before the flip, **every row** and **every column** has an even number of black coins (`sum mod 2 = 0`).
2. Secretly flipping **one cell** (`0 → 1` or `1 → 0`) changes the count of black coins by `±1` in its row and its column.
3. Consequently, **exactly one row** and **exactly one column** switch to odd parity (`sum mod 2 = 1`).
4. The **intersection** of that odd row and odd column uniquely identifies the flipped cell.

This is the same principle behind 2D parity-check codes used in computer memory and storage systems.

---

## ⚙️ Algorithm & Implementation Details

### Core Utility Functions (`src/utils/gameLogic.js`)

| Function | Description |
|---|---|
| `generateRandomGrid(rows, cols)` | Creates a random binary matrix |
| `calculateRowParity(row)` | Returns `0` (even) or `1` (odd) for a row |
| `calculateColumnParity(grid, colIdx)` | Returns `0` (even) or `1` (odd) for a column |
| `addParityColumn(grid)` | Appends a parity column to ensure even row parity |
| `addParityRow(grid)` | Appends a parity row to ensure even column parity |
| `createParityGrid(size)` | Builds a complete `N×N` even-parity grid |
| `flipCellAt(grid, row, col)` | Flips a specific cell's state (`0 ↔ 1`) |
| `flipRandomCell(grid)` | Flips one random cell; returns modified grid + coordinates |
| `identifyFlippedCell(grid)` | Finds the flipped cell via odd-row / odd-column intersection |
| `verifyAllParityEven(grid)` | Validates that all rows and columns have even parity |
| `calculateAccuracy(correct, total)` | Computes accuracy percentage |
| `calculateRoundPoints(gridSize, memTime, difficulty)` | Computes points awarded for a correct round |

### Game Flow

```text
Welcome → Configuration → Memorization (timed) → Secret Flip Transition → Challenge → Result → (repeat)
                                                                                         ↘ Learn the Math
```

### Component Architecture

```text
src/
├── App.jsx
├── main.jsx
├── index.css
├── utils/
│   ├── gameLogic.js
│   └── gameLogic.test.js
└── components/
    ├── CustomCursor.jsx / .module.css
    ├── Hero3DCanvas.jsx
    ├── Navbar.jsx / .module.css
    ├── WelcomeScreen.jsx / .module.css
    ├── GameConfiguration.jsx / .module.css
    ├── MemorizationScreen.jsx / .module.css
    ├── ChallengeScreen.jsx / .module.css
    ├── ResultScreen.jsx / .module.css
    ├── ParityExplanation.jsx / .module.css
    ├── ScoreBoard.jsx / .module.css
    ├── CoinGrid.jsx / .module.css
    └── CoinCell.jsx / .module.css
```

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **Vite 6** | Build tool & dev server |
| **Three.js (WebGL)** | Interactive 3D glass & ceramic coin hero instrument |
| **JavaScript (ES Modules)** | Application & algorithm implementation |
| **CSS Modules** | Scoped 3D glassmorphic component styling |
| **Lucide React** | Iconography |
| **Vitest** | Automated unit testing |
| **Netlify** | Production hosting ([https://iitgn-fliptrick.netlify.app](https://iitgn-fliptrick.netlify.app)) |

---

## 🚀 Installation & Execution

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Clone & Install

```bash
git clone https://github.com/MOHENDRA-3850/IITGN-Flip-Trick-2026-Fellowship-round-1.git
cd IITGN-Flip-Trick-2026-Fellowship-round-1
npm install
```

### Run Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## 🧪 Testing

Automated unit tests are implemented using **Vitest** in `src/utils/gameLogic.test.js` (17 tests covering):

- `4×4`, `5×5`, and `6×6` parity grid generation and invariant checks (`verifyAllParityEven`) across 100+ randomized trials
- Both `Black → White (1 → 0)` and `White → Black (0 → 1)` flips
- Immutability of the original grid during flips
- Accurate parity-based error localization (`identifyFlippedCell`)
- Accuracy percentage and round score calculations

Run the test suite:

```bash
npm test
```

---

## 🌐 Live Deployment

- **Production URL:** [https://iitgn-fliptrick.netlify.app](https://iitgn-fliptrick.netlify.app)

---

## 📄 Assignment Context

Developed for the **IIT Gandhinagar Winter Internship / Fellowship 2026 — First-Round Assignment** (*Ulat Plat Activity: Flip Trick Activity*).
