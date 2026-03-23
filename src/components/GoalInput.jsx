// GoalInput.jsx
// Receives: inputValue, onInputChange, onAddGoal (passed down from App via props drilling)

function GoalInput({ inputValue, onInputChange, onAddGoal }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onAddGoal();
  };

  return (
    <div className="add-goal-card">
      <h2>+ New Goal</h2>
      <div className="input-row">
        <input
          id="goal-input"
          type="text"
          className="goal-input"
          placeholder="e.g. Learn React in 30 days…"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button id="add-goal-btn" className="btn-add" onClick={onAddGoal}>
          Add Goal
        </button>
      </div>
    </div>
  );
}

export default GoalInput;
