import React from 'react';
import Square from './Square';

/**
 * @typedef {(null|'X'|'O')} Mark
 */

/**
 * Board component renders the 3x3 grid.
 * @param {{squares: Mark[], winningLine: (number[]|null), onSquareClick: (index:number)=>void}} props
 */
export default function Board({ squares, winningLine, onSquareClick }) {
  const isWinningIndex = (idx) => Array.isArray(winningLine) && winningLine.includes(idx);

  return (
    <section className="board" aria-label="Tic Tac Toe board">
      {squares.map((value, idx) => (
        <Square
          // eslint-disable-next-line react/no-array-index-key
          key={idx}
          value={value}
          index={idx}
          isWinning={isWinningIndex(idx)}
          onClick={onSquareClick}
        />
      ))}
    </section>
  );
}
