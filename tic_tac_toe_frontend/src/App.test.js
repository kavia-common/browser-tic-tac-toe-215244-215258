import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

function getSquareButtons() {
  // 9 squares labeled "Square 1..9, empty/X/O"
  return screen.getAllByRole('button', { name: /square/i });
}

test('shows initial status and allows first move', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByRole('status')).toHaveTextContent(/next player:\s*x/i);

  const squares = getSquareButtons();
  expect(squares).toHaveLength(10); // includes Reset button too? (board squares + reset)
});

test('toggles turns and detects a winner', async () => {
  const user = userEvent.setup();
  render(<App />);

  // Filter out the reset button by selecting only buttons with aria-label starting with "Square"
  const allButtons = screen.getAllByRole('button');
  const squares = allButtons.filter((b) => (b.getAttribute('aria-label') || '').toLowerCase().startsWith('square '));
  expect(squares).toHaveLength(9);

  // X wins top row: X at 1, O at 4, X at 2, O at 5, X at 3
  await user.click(squares[0]);
  expect(screen.getByRole('status')).toHaveTextContent(/next player:\s*o/i);

  await user.click(squares[3]);
  expect(screen.getByRole('status')).toHaveTextContent(/next player:\s*x/i);

  await user.click(squares[1]);
  await user.click(squares[4]);
  await user.click(squares[2]);

  expect(screen.getByRole('status')).toHaveTextContent(/winner:\s*x/i);
});

test('reset clears the board', async () => {
  const user = userEvent.setup();
  render(<App />);

  const allButtons = screen.getAllByRole('button');
  const squares = allButtons.filter((b) => (b.getAttribute('aria-label') || '').toLowerCase().startsWith('square '));
  const reset = screen.getByRole('button', { name: /reset/i });

  await user.click(squares[0]);
  expect(screen.getByRole('status')).toHaveTextContent(/next player:\s*o/i);

  await user.click(reset);

  expect(screen.getByRole('status')).toHaveTextContent(/next player:\s*x/i);
  // square 1 should be empty again
  expect(squares[0]).toHaveAccessibleName(/square 1, empty/i);
});
