# IITGN Flip Trick

An interactive mathematical memory game demonstrating the concept of **two-dimensional even parity** and **single-bit error localization**, built with React, Vite, Three.js, and CSS Modules.

---

## Live Demo

- **Live Website:** [https://iitgn-fliptrick-project.netlify.app](https://iitgn-fliptrick-project.netlify.app)
- **GitHub Repository:** [https://github.com/MOHENDRA-3850/IITGN-Flip-Trick-2026-Fellowship-round-1](https://github.com/MOHENDRA-3850/IITGN-Flip-Trick-2026-Fellowship-round-1)

---

## Project Preview

The application presents an obsidian-and-lime 3D glassmorphic interface centered around a real-time **WebGL 3D Parity Instrument** on the landing page and physical ceramic-and-metal coin grids throughout gameplay:

| View | Purpose | Highlights |
|---|---|---|
| **Hero & Explore** | Introduction & 3D spatial instrument | Three.js 4×4 even-parity ceramic coin board on a translucent glass plinth, `#how-it-works` walkthrough |
| **Game Configuration** | Round setup | Difficulty presets (`Easy`, `Medium`, `Hard`), `4×4` / `5×5` grid dimensions, `5s` / `10s` / `15s` timer, point preview |
| **Memorization Phase** | Timed board study | Non-interactive coin grid, circular SVG countdown ring, linear progress bar |
| **Flip Transition** | Blind state change | Brief non-revealing transition while one random cell is inverted |
| **Identification Phase** | Challenge & answer lock | Interactive coin selection with `R1..RN` / `C1..CN` labels and luminous selection border |
| **Result & Scoreboard** | Verification & feedback | Side-by-side Original vs. Modified grids highlighting the odd-parity row/column intersection and cumulative score |
| **Mathematics Lab** | Educational visualizer | Interactive `4×4` / `5×5` single-flip playground, `Animate Proof` step-by-step scanner, and 1D even-parity row tester |

---

## About the Flip Trick

The **Flip Trick** (also known as the *Ulat Plat* activity) is a classic mathematical puzzle that turns parity-check error correction into an interactive game:

1. A player observes a grid of black and white coins for a short memorization period.
2. While the player isn't looking, **one coin** is secretly flipped (`Black → White` or `White → Black`).
3. Even on a large grid, someone who understands the underlying parity structure can locate the exact changed coin immediately—not by memorizing every cell, but by checking which **row** and which **column** lost even parity.

---

## Mathematical Foundation

### Binary Encoding

Every coin on the board represents a binary bit:

| Coin | Visual Material | Binary Value |
|---|---|---|
| Black Coin | Obsidian ceramic | `1` |
| White Coin | Pearl-white ceramic | `0` |

### Even Parity

A row or column of bits $(b_1, b_2, \dots, b_n)$ satisfies **even parity** when its sum of `1`s (black coins) is even:

$$\sum_{i=1}^{n} b_i \equiv 0 \pmod{2}$$

### 2D Parity Construction

To build an $N \times N$ parity-protected board:

1. Generate a random $(N - 1) \times (N - 1)$ binary core matrix.
2. **Row Parity:** Append one parity bit to the end of each row (`0` if the row has an even number of `1`s, `1` if odd).
3. **Column Parity:** Append one parity row at the bottom (`0` if the column has an even number of `1`s, `1` if odd).

Because the bottom-right corner bit makes the final column even *and* simultaneously satisfies the final row (the sum of all row sums equals the sum of all column sums), **every row and every column** in the resulting $N \times N$ matrix has even parity.

### Single-Bit Flip Detection & Localization

When exactly one cell $(r, c)$ is flipped ($0 \leftrightarrow 1$):

- Row $r$'s black-coin count changes by $\pm 1$, flipping its parity from **even** (`0`) to **odd** (`1`).
- Column $c$'s black-coin count changes by $\pm 1$, flipping its parity from **even** (`0`) to **odd** (`1`).
- All other rows and columns remain **even**.

Therefore, the unique intersection **(Odd Row $\cap$ Odd Column)** identifies the exact changed coin $(r, c)$.

---

## How the Game Works

```text
Welcome / Explore → Configuration → Memorization (Timed) → Secret Flip Transition → Challenge → Result
                                                                                                   ↘ Mathematics Lab
```

1. **Configure:** Select difficulty (`Easy`, `Medium`, `Hard`), grid size (`4×4` or `5×5`), and memorization time (`5s`, `10s`, or `15s`).
2. **Memorize:** Study the locked arrangement until the countdown timer reaches `0s`.
3. **Secret Flip:** One randomly chosen cell changes state internally without any visual hint.
4. **Identify:** Click the coin you believe was flipped (you can adjust your selection before submitting) and click **Submit Answer**.
5. **Analyze:** Review the side-by-side Original and Modified boards showing the odd-parity row/column intersection, round explanation, and updated scoreboard.

---

## Key Features

- **2D Even Parity Engine:** Mathematically guaranteed all-even parity boards (`4×4` and `5×5`) with zero backend dependencies.
- **Blind Challenge Enforcement:** No target coordinates or visual highlights leak prior to answer submission.
- **WebGL 3D Hero Instrument:** Interactive Three.js 3D glass plinth and ceramic-bevel coins on the landing page (code-split via `React.lazy`, with CSS 3D fallback if WebGL is unavailable).
- **Custom Dual-Element Precision Cursor:** `requestAnimationFrame`-interpolated targeting reticle and trailing glow for fine pointers (automatically disabled on touch devices and when `prefers-reduced-motion: reduce` is enabled).
- **Interactive Mathematics Lab:** Live `4×4` / `5×5` single-flip playground, `Animate Proof` step-by-step parity scanner, and interactive 1D row parity tester.
- **Session Scoreboard:** Tracks attempts, correct answers, accuracy percentage, and difficulty-weighted score (`calculateRoundPoints`).
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports.

---

## Technology Stack

| Technology | Version / Role |
|---|---|
| **React** | `^18.3.1` — Component UI & state management |
| **Vite** | `^6.0.1` — Development server & production bundler (`base: './'`) |
| **Three.js** | `^0.187.0` — WebGL 3D glass & ceramic coin hero instrument |
| **Lucide React** | `^0.460.0` — Vector UI iconography |
| **CSS Modules** | Scoped 3D glassmorphic styling & responsive layouts |
| **Vitest** | `^2.1.8` — Automated unit tests for parity & scoring logic |
| **Netlify** | Static production hosting |

---

## Project Architecture

The application keeps pure mathematical and scoring logic decoupled from React presentation components:

- **State Orchestration (`src/App.jsx`):** Manages active screen (`welcome`, `config`, `memorize`, `flip`, `challenge`, `result`, `learn`), configuration (`gridSize`, `memTime`, `difficulty`), current round matrices (`originalGrid`, `modifiedGrid`, `flippedCoord`), and cumulative `stats`.
- **Pure Logic Layer (`src/utils/gameLogic.js`):** Implements matrix generation, parity computation, immutable cell flipping, parity-based error localization, accuracy, and scoring.
- **UI & Visualization Layer (`src/components/`):** Modular screen and primitive components styled via isolated `.module.css` sheets and shared tokens in `src/index.css`.

---

## Installation Instructions

### Prerequisites

- **Node.js** `>= 18`
- **npm** `>= 9`

### Setup

```bash
git clone https://github.com/MOHENDRA-3850/IITGN-Flip-Trick-2026-Fellowship-round-1.git
cd IITGN-Flip-Trick-2026-Fellowship-round-1
npm install
```

---

## Running Locally

Start the Vite development server:

```bash
npm run dev
```

Run the automated Vitest unit test suite (`src/utils/gameLogic.test.js`):

```bash
npm test
```

---

## Build Instructions

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Mathematical Algorithm

Implemented in `src/utils/gameLogic.js`:

| Function | Responsibility |
|---|---|
| `generateRandomGrid(rows, cols)` | Generates an $(N-1) \times (N-1)$ random matrix of `0`s and `1`s |
| `calculateRowParity(row)` | Computes `sum(row) % 2` (`0` = even, `1` = odd) |
| `calculateColumnParity(grid, colIdx)` | Computes column `sum % 2` for `colIdx` |
| `addParityColumn(grid)` | Appends the row-parity bit to each row |
| `addParityRow(grid)` | Appends the column-parity row across all columns |
| `createParityGrid(size)` | Produces a complete $N \times N$ board with all-even row/column parity |
| `flipCellAt(grid, row, col)` | Returns a cloned matrix with `(row, col)` inverted (`0 ↔ 1`) |
| `flipRandomCell(grid)` | Selects a random `(r, c)`, flips it immutably, and returns coordinates |
| `identifyFlippedCell(grid)` | Scans row and column parities to locate `(oddRow, oddCol)` |
| `verifyAllParityEven(grid)` | Asserts every row and column has even parity |
| `calculateAccuracy(correct, total)` | Computes rounded accuracy percentage |
| `calculateRoundPoints(gridSize, memTime, difficulty)` | Computes score from grid size, timer bonus, and difficulty multiplier |

---

## Example of Row and Column Parity

Consider a random `4×4` core matrix:

```text
1  0  1  1
0  1  1  0
1  1  0  1
0  0  1  0
```

**Step 1 — Append Row Parity Column:**

```text
1  0  1  1  |  1    (sum = 3, odd  → append 1)
0  1  1  0  |  0    (sum = 2, even → append 0)
1  1  0  1  |  1    (sum = 3, odd  → append 1)
0  0  1  0  |  1    (sum = 1, odd  → append 1)
```

**Step 2 — Append Column Parity Row (Resulting `5×5` Board):**

```text
1  0  1  1  1
0  1  1  0  0
1  1  0  1  1
0  0  1  0  1
─────────────
0  0  1  0  1    (column sums: 2, 2, 3, 2, 3 → parity row: 0, 0, 1, 0, 1)
```

Every row and every column now sums to an even number.

**Step 3 — Flip One Coin (e.g., Row 2, Column 3: `1 → 0`):**

- Row 2 becomes `[0, 1, 0, 0, 0]` → sum = `1` (**odd**)
- Column 3 becomes `[1, 0, 0, 1, 1]` → sum = `3` (**odd**)
- All other rows and columns stay even.
- **Intersection:** `(Row 2, Column 3)` uniquely identifies the changed coin.

---

## Repository Structure

```text
IITGN-Flip-Trick-2026-Fellowship-round-1/
├── .gitignore
├── LICENSE
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   └── vite.svg
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── utils/
    │   ├── gameLogic.js
    │   └── gameLogic.test.js
    └── components/
        ├── ChallengeScreen.jsx / .module.css
        ├── CoinCell.jsx / .module.css
        ├── CoinGrid.jsx / .module.css
        ├── CustomCursor.jsx / .module.css
        ├── GameConfiguration.jsx / .module.css
        ├── Hero3DCanvas.jsx
        ├── MemorizationScreen.jsx / .module.css
        ├── Navbar.jsx / .module.css
        ├── ParityExplanation.jsx / .module.css
        ├── ResultScreen.jsx / .module.css
        ├── ScoreBoard.jsx / .module.css
        └── WelcomeScreen.jsx / .module.css
```

---

## Deployment Information

- **Production URL:** [https://iitgn-fliptrick-project.netlify.app](https://iitgn-fliptrick-project.netlify.app)
- **Hosting Platform:** Netlify (static SPA deployment)
- **Relative Asset Paths:** `vite.config.js` configures `base: './'` so generated assets in `dist/` resolve reliably across static hosts.
- **Re-deploying:** Run `npm run build` and publish the generated `dist/` directory to Netlify (or connect Netlify to the `main` branch with build command `npm run build` and publish directory `dist`).

---

## Author Information

- **Author:** Mohendra Dey
- **GitHub:** [https://github.com/MOHENDRA-3850](https://github.com/MOHENDRA-3850)

---

## Acknowledgements

- Inspired by the **"Ulat Plat Activity: Flip Trick Activity"** assignment prompt created for first-round fellowship evaluation (this repository is an independent applicant implementation and is not officially endorsed by or affiliated with IIT Gandhinagar).
- Built with open-source tooling including React, Vite, Three.js, Lucide Icons, and Vitest.
