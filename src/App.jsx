import { useState, useCallback, useEffect } from 'react';
import { Shuffle } from 'lucide-react';
import WelcomeScreen from './components/WelcomeScreen.jsx';
import GameConfiguration from './components/GameConfiguration.jsx';
import MemorizationScreen from './components/MemorizationScreen.jsx';
import ChallengeScreen from './components/ChallengeScreen.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import ParityExplanation from './components/ParityExplanation.jsx';
import {
  createParityGrid,
  flipRandomCell,
  calculateRoundPoints,
} from './utils/gameLogic.js';

const INITIAL_STATS = { rounds: 0, correct: 0, score: 0 };

function FlipTransition({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
      }}
    >
      <div
        className="glass-card animate-in"
        style={{ maxWidth: 420, width: '100%', textAlign: 'center' }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: 'rgba(99, 102, 241, 0.14)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem',
            color: 'var(--accent)',
          }}
        >
          <Shuffle size={24} />
        </div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Secret Flip in Progress…
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          One coin has been flipped. Get ready to inspect the grid.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [learnReturnScreen, setLearnReturnScreen] = useState('welcome');
  const [gridSize, setGridSize] = useState(5);
  const [memTime, setMemTime] = useState(10);
  const [difficulty, setDifficulty] = useState('medium');

  // Round state
  const [originalGrid, setOriginalGrid] = useState(null);
  const [modifiedGrid, setModifiedGrid] = useState(null);
  const [flippedCoord, setFlippedCoord] = useState(null);
  const [userSelection, setUserSelection] = useState(null);
  const [isLastCorrect, setIsLastCorrect] = useState(false);
  const [lastPoints, setLastPoints] = useState(0);

  // Cumulative stats
  const [stats, setStats] = useState(INITIAL_STATS);

  // ── Start a new round ──
  const startRound = useCallback(() => {
    const grid = createParityGrid(gridSize);
    const { modifiedGrid: mGrid, flippedRow, flippedCol } = flipRandomCell(grid);
    setOriginalGrid(grid);
    setModifiedGrid(mGrid);
    setFlippedCoord({ row: flippedRow, col: flippedCol });
    setUserSelection(null);
    setIsLastCorrect(false);
    setLastPoints(0);
    setScreen('memorize');
  }, [gridSize]);

  // ── After memorization timer expires ──
  const onMemorizationEnd = useCallback(() => {
    setScreen('flip');
  }, []);

  // ── After brief non-revealing flip transition ──
  const onFlipDone = useCallback(() => {
    setScreen('challenge');
  }, []);

  // ── User submits answer ──
  const onSubmitAnswer = useCallback(
    (selectedRow, selectedCol) => {
      const correct =
        selectedRow === flippedCoord.row && selectedCol === flippedCoord.col;
      const pointsEarned = correct
        ? calculateRoundPoints(gridSize, memTime, difficulty)
        : 0;

      setUserSelection({ row: selectedRow, col: selectedCol });
      setIsLastCorrect(correct);
      setLastPoints(pointsEarned);
      setStats((prev) => ({
        rounds: prev.rounds + 1,
        correct: prev.correct + (correct ? 1 : 0),
        score: prev.score + pointsEarned,
      }));
      setScreen('result');
    },
    [flippedCoord, gridSize, memTime, difficulty]
  );

  // ── Navigation helpers ──
  const goToConfig = () => setScreen('config');
  const goToWelcome = () => setScreen('welcome');
  const openLearnFrom = (origin) => {
    setLearnReturnScreen(origin);
    setScreen('learn');
  };

  return (
    <>
      {screen === 'welcome' && (
        <WelcomeScreen
          onStart={goToConfig}
          onLearn={() => openLearnFrom('welcome')}
        />
      )}

      {screen === 'config' && (
        <GameConfiguration
          gridSize={gridSize}
          setGridSize={setGridSize}
          memTime={memTime}
          setMemTime={setMemTime}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          onStartChallenge={startRound}
          onBack={goToWelcome}
        />
      )}

      {screen === 'memorize' && (
        <MemorizationScreen
          grid={originalGrid}
          duration={memTime}
          onTimerEnd={onMemorizationEnd}
        />
      )}

      {screen === 'flip' && <FlipTransition onDone={onFlipDone} />}

      {screen === 'challenge' && (
        <ChallengeScreen
          grid={modifiedGrid}
          gridSize={gridSize}
          onSubmit={onSubmitAnswer}
        />
      )}

      {screen === 'result' && (
        <ResultScreen
          originalGrid={originalGrid}
          modifiedGrid={modifiedGrid}
          flippedCoord={flippedCoord}
          userSelection={userSelection}
          isCorrect={isLastCorrect}
          lastPoints={lastPoints}
          stats={stats}
          onPlayAgain={startRound}
          onChangeSize={goToConfig}
          onHome={goToWelcome}
          onLearn={() => openLearnFrom('result')}
        />
      )}

      {screen === 'learn' && (
        <ParityExplanation onBack={() => setScreen(learnReturnScreen)} />
      )}
    </>
  );
}
