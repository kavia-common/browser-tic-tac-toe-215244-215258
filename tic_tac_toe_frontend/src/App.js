import React, { useMemo, useState } from 'react';
import './App.css';
import Board from './components/Board';

/**
 * Compute the winner for a 3x3 tic tac toe board.
 * @param {(null|'X'|'O')[]} squares - Flat array length 9.
 * @returns {{winner: (null|'X'|'O'), line: number[] | null}} Winner info.
 */
function calculateWinner(squares) {
  const lines = [
    // rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // cols
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    const v = squares[a];
    if (v && v === squares[b] && v === squares[c]) {
      return { winner: v, line: [a, b, c] };
    }
  }
  return { winner: null, line: null };
}

/**
 * Determine if the board is full (draw when no winner).
 * @param {(null|'X'|'O')[]} squares
 * @returns {boolean}
 */
function isBoardFull(squares) {
  return squares.every((v) => v !== null);
}

// PUBLIC_INTERFACE
function App() {
  /** @type {[ (null|'X'|'O')[], Function ]} */
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const { winner, line } = useMemo(() => calculateWinner(squares), [squares]);
  const isDraw = !winner && isBoardFull(squares);

  const statusText = useMemo(() => {
    if (winner) return `Winner: ${winner}`;
    if (isDraw) return 'Draw!';
    return `Next player: ${xIsNext ? 'X' : 'O'}`;
  }, [winner, isDraw, xIsNext]);

  // PUBLIC_INTERFACE
  const handleSquareClick = (index) => {
    // Ignore clicks if game ended or square already occupied.
    if (winner || isDraw || squares[index] !== null) return;

    const next = squares.slice();
    next[index] = xIsNext ? 'X' : 'O';
    setSquares(next);
    setXIsNext((v) => !v);
  };

  // PUBLIC_INTERFACE
  const handleReset = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  return (
    <div className="App">
      <main className="retro-shell">
        <h1 className="retro-title">TIC TAC TOE</h1>

        <p className="retro-status" role="status" aria-live="polite">
          {statusText}
        </p>

        <Board
          squares={squares}
          winningLine={line}
          onSquareClick={handleSquareClick}
        />

        <button className="retro-btn" type="button" onClick={handleReset}>
          Reset
        </button>

        <p className="retro-hint">
          Tip: Use mouse/touch to play. First to 3 in a row wins.
        </p>
      </main>
    </div>
  );
}

export default App;
