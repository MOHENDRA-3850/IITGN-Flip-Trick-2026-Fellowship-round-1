import { ArrowLeft, Binary, Grid3X3, FlipVertical, Search, Lightbulb } from 'lucide-react';
import styles from './ParityExplanation.module.css';

export default function ParityExplanation({ onBack }) {
  return (
    <div className={styles.wrapper}>
      <div className={`${styles.card} glass-card animate-in`}>
        <button className={`btn btn-secondary btn-sm ${styles.backBtn}`} onClick={onBack}>
          <ArrowLeft size={16} /> Back
        </button>

        <h2 className={styles.title}>
          <Lightbulb size={22} className={styles.icon} />
          The Mathematics Behind the Flip Trick
        </h2>

        <p className={styles.intro}>
          The Flip Trick is based on a foundational concept from information theory
          called <strong>2D Even Parity</strong>. It enables us to detect <em>and</em>{' '}
          pinpoint a single flipped bit in a grid.
        </p>

        {/* ── Section 1: Binary Representation ── */}
        <Section icon={<Binary size={18} />} title="1. Binary Representation">
          <p>Every coin in the grid is encoded as a binary value:</p>
          <div className={styles.codeBlock}>
            <span className={styles.black}>● Black coin = 1</span>
            <span className={styles.white}>○ White coin = 0</span>
          </div>
          <p>This turns the coin arrangement into an N × N binary matrix.</p>
        </Section>

        {/* ── Section 2: Even Parity ── */}
        <Section icon={<Grid3X3 size={18} />} title="2. Even Parity">
          <p>
            A row or column has <strong>even parity</strong> when the count of 1s
            (black coins) in it is an <em>even</em> integer (0, 2, 4, …).
          </p>
          <div className={styles.example}>
            <code>[ 1  0  1  0 ]</code> → sum = 2 (even parity) ✓<br />
            <code>[ 1  1  1  0 ]</code> → sum = 3 (odd parity)  ✗
          </div>
        </Section>

        {/* ── Section 3: Row & Column Parity Construction ── */}
        <Section icon={<Grid3X3 size={18} />} title="3. Row & Column Parity Calculation">
          <p>
            To construct a final <strong>N × N</strong> board, we begin with a
            random <strong>(N−1) × (N−1)</strong> core grid:
          </p>
          <ol className={styles.stepsList}>
            <li>
              <strong>Row parity column:</strong> Count the black coins (1s) in each row.
              Append a white coin (0) if the count is even, or a black coin (1) if odd.
              Every row now has even parity.
            </li>
            <li>
              <strong>Column parity row:</strong> Count the black coins in each column
              (including the parity column) and append 0 if even, 1 if odd.
              Every column now has even parity as well.
            </li>
          </ol>
        </Section>

        {/* ── Section 4: Worked Example ── */}
        <Section icon={<Lightbulb size={18} />} title="4. Worked Example (4×4 Core → 5×5 Board)">
          <p>Start with a random 4×4 core:</p>
          <pre className={styles.matrix}>
{`  1  0  1  1
  0  1  1  0
  1  1  0  1
  0  0  1  0`}
          </pre>
          <p>Step A — Append the row-parity column (rightmost):</p>
          <pre className={styles.matrix}>
{`  1  0  1  1 | 1   (sum = 3, odd  → append 1)
  0  1  1  0 | 0   (sum = 2, even → append 0)
  1  1  0  1 | 1   (sum = 3, odd  → append 1)
  0  0  1  0 | 1   (sum = 1, odd  → append 1)`}
          </pre>
          <p>Step B — Append the column-parity row (bottom):</p>
          <pre className={styles.matrix}>
{`  1  0  1  1  1
  0  1  1  0  0
  1  1  0  1  1
  0  0  1  0  1
  ─────────────
  0  0  1  0  1   (col sums: 2, 2, 3, 2, 3 → parities: 0, 0, 1, 0, 1)`}
          </pre>
          <p>
            Notice that every row and every column in this 5×5 board has an even number of 1s. ✓
          </p>
          <p>
            Step C — Suppose <strong>Row 2, Column 3</strong> flips from <code>1</code> to{' '}
            <code>0</code>:
          </p>
          <pre className={styles.matrix}>
{`  Row 2 becomes: [ 0  1  0  0  0 ] → sum = 1 (ODD!)
  Col 3 becomes: [ 1  0  0  1  1 ]ᵀ → sum = 3 (ODD!)`}
          </pre>
        </Section>

        {/* ── Section 5: How a Single Flip Changes Parity ── */}
        <Section icon={<FlipVertical size={18} />} title="5. How a Single Flip Changes Parity">
          <p>
            Flipping one coin switches one value between <code>0</code> and <code>1</code>.
            This changes the sum of black coins in its row by ±1 and in its column by ±1,
            turning <strong>exactly one row</strong> and <strong>exactly one column</strong>{' '}
            from even to odd parity.
          </p>
        </Section>

        {/* ── Section 6: Intersection Identifies the Cell ── */}
        <Section icon={<Search size={18} />} title="6. Error Detection & Localization">
          <ol className={styles.stepsList}>
            <li>Scan each row to find the unique row with <em>odd</em> parity.</li>
            <li>Scan each column to find the unique column with <em>odd</em> parity.</li>
            <li>Their <strong>intersection</strong> uniquely identifies the flipped cell.</li>
          </ol>
          <div className={styles.highlight}>
            Odd Row (Row 2) ∩ Odd Column (Col 3) = Changed Cell (Row 2, Col 3)
          </div>
          <p>
            This is the same mathematical principle behind 2D parity-check codes used in
            digital memory and communications to detect and correct single-bit errors.
          </p>
        </Section>

        <button className="btn btn-primary" onClick={onBack} style={{ marginTop: '1rem', width: '100%' }}>
          Got it — Back
        </button>
      </div>
    </div>
  );
}

function Section({ icon, title, children }) {
  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
}
