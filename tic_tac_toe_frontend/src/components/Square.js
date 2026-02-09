import React from 'react';

/**
 * @typedef {(null|'X'|'O')} Mark
 */

/**
 * Square button for the board.
 * @param {{value: Mark, index: number, isWinning: boolean, onClick: (index:number)=>void}} props
 */
export default function Square({ value, index, isWinning, onClick }) {
  const label = value ? `Square ${index + 1}, ${value}` : `Square ${index + 1}, empty`;

  return (
    <button
      type="button"
      className={`square ${isWinning ? 'square--win' : ''}`}
      onClick={() => onClick(index)}
      aria-label={label}
    >
      <span className="square__mark" aria-hidden="true">
        {value ?? ''}
      </span>
    </button>
  );
}
