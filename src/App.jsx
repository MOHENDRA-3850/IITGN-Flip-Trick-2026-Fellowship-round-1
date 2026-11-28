import { useState, useCallback, useEffect } from 'react';
import { Shuffle } from 'lucide-react';
import CustomCursor from './components/CustomCursor.jsx';
import Navbar from './components/Navbar.jsx';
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

const PARTICLES = [
  { left: '10%', top: '76%', size: 5, duration: '11s', delay: '0s' },
  { left: '24%', top: '84%', size: 4, duration: '14s', delay: '2s' },
  { left: '42%', top: '72%', size: 5, duration: '13s', delay: '1s' },
  { left: '66%', top: '82%', size: 4, duration: '12s', delay: '3.5s' },
  { left: '78%', top: '74%', size: 5, duration: '15s', delay: '1.5s' },
  { left: '90%', top: '80%', size: 4, duration: '10s', delay: '4s' },
];

function FlipTransition({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 5.5rem)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
      }}
    >
      <div
        className="glass-card animate-in"
        style={{ maxWidth: 440, width: '100%', textAlign: 'center' }}
      >
        <div
          style={{
            width: 62,
            height: 62,
            borderRadius: '50%',
            background: 'rgba(216, 255, 114, 0.14)',
            border: '1px solid rgba(216, 255, 114, 0.38)',
            boxShadow: '0 0 28px rgba(216, 255, 114, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.15rem',
            color: 'var(--lime)',
          }}
        >
          <Shuffle size={24} />
        </div>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Secret Flip in Progress…
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          One coin has been secretly flipped. Inspect the modified matrix next.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [activeSection, setActiveSection] = useState('hero');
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
    setActiveSection('hero');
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
  const goToConfig = () => {
    setActiveSection('hero');
    setScreen('config');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToWelcome = () => {
    setActiveSection('hero');
    setScreen('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToHowItWorks = () => {
    setActiveSection('how-it-works');
    setScreen('welcome');
    window.setTimeout(() => {
      const el = document.getElementById('how-it-works');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const openLearnFrom = (origin) => {
    const safeReturn =
      origin === 'result' || origin === 'config' ? origin : 'welcome';
    setLearnReturnScreen(safeReturn);
    setScreen('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <CustomCursor />

      {/* Multi-layered 3D spatial world */}
      <div className="world-bg" aria-hidden="true">
        <div className="world-beam" />
        <div className="world-horizon" />
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Floating 3D glass navigation */}
      <Navbar
        screen={screen}
        activeSection={activeSection}
        stats={stats}
        onExplore={goToWelcome}
        onPlay={startRound}
        onMathematics={() => openLearnFrom(screen)}
        onHowItWorks={goToHowItWorks}
        onConfigure={goToConfig}
      />

      <main className="page-shell">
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
          <ParityExplanation
            onBack={() => setScreen(learnReturnScreen)}
            onStartChallenge={goToConfig}
          />
        )}
      </main>
    </>
  );
}
