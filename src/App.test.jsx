import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Goal Manager App', () => {
  it('creates a new goal when "Add Goal" button is clicked', () => {
    render(<App />);

    // Find input and type
    const input = screen.getByPlaceholderText('e.g. Learn React in 30 days…');
    fireEvent.change(input, { target: { value: 'Learn Vitest' } });

    // Assert value
    expect(input.value).toBe('Learn Vitest');

    // Find and click 'Add Goal' button
    const addButton = screen.getByRole('button', { name: /Add Goal/i });
    fireEvent.click(addButton);

    // Goal should be in the list
    const newGoalText = screen.getByText('Learn Vitest');
    expect(newGoalText).toBeInTheDocument();
  });
});
