// App.jsx
// ─────────────────────────────────────────────────────────
// Component Drilling Tree:
//
//   App  (state lives here)
//   ├── StatsBar      ← receives goals[]
//   ├── GoalInput     ← receives inputValue, onInputChange, onAddGoal
//   └── GoalList      ← receives goals[], onMarkDone, onDelete
//         └── GoalItem  ← receives goal, index, onMarkDone, onDelete
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import GoalInput from './components/GoalInput';
import GoalList  from './components/GoalList';
import StatsBar  from './components/StatsBar';

function App() {
  // ── State ──────────────────────────────────────────────
  const [goals, setGoals]           = useState([]);
  const [inputValue, setInputValue] = useState('');

  // ── Handlers ───────────────────────────────────────────

  // Called when user clicks "Add Goal" or presses Enter
  const handleAddGoal = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;                          // ignore empty input

    const newGoal = {
      id:   Date.now(),                            // unique id
      text: trimmed,
      done: false,
    };

    setGoals((prev) => [...prev, newGoal]);        // add to list
    setInputValue('');                             // clear input
  };

  // Called when user clicks "Mark Done" on a goal
  const handleMarkDone = (id) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, done: true } : g))
    );
  };

  // Called when user clicks "Delete" on a goal
  const handleDelete = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  // ── Render ─────────────────────────────────────────────
  return (
    <div className="app-wrapper">

      {/* ── Header ── */}
      <header className="app-header">
        <h1>🎯 Goal Manager</h1>
        <p>Set your goals. Track your progress. Achieve greatness.</p>
      </header>

      {/* ── Stats Bar — goals[] drilled down ── */}
      <StatsBar goals={goals} />

      {/* ── Add Goal Form — inputValue, handlers drilled down ── */}
      <GoalInput
        inputValue={inputValue}
        onInputChange={setInputValue}
        onAddGoal={handleAddGoal}
      />

      {/* ── Goal Lists — divided and handlers drilled down ── */}
      <div className="lists-container">
        <GoalList
          title="UnDone goals"
          goals={goals.filter(g => !g.done)}
          onMarkDone={handleMarkDone}
          onDelete={handleDelete}
          emptyMessage="No pending goals. Add one!"
        />
        <GoalList
          title="Goal done by me"
          goals={goals.filter(g => g.done)}
          onMarkDone={handleMarkDone}
          onDelete={handleDelete}
          emptyMessage="You haven't completed any goals yet."
        />
      </div>

    </div>
  );
}

export default App;
