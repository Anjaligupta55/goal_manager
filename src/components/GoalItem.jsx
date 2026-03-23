// GoalItem.jsx
// Receives a single goal object + handlers (onMarkDone, onDelete) drilled down from App → GoalList → GoalItem

function GoalItem({ goal, index, onMarkDone, onDelete }) {
  return (
    <li className={`goal-item ${goal.done ? 'done' : ''}`} id={`goal-item-${goal.id}`}>
      {/* Badge showing goal number */}
      <div className="goal-number">{index + 1}</div>

      {/* Goal text */}
      <span className="goal-text">{goal.text}</span>

      {/* Show "Done" badge if completed */}
      {goal.done && <span className="done-badge">✓ Done</span>}

      {/* Action buttons — handlers drilled from App */}
      <div className="goal-actions">
        <button
          id={`done-btn-${goal.id}`}
          className="btn btn-done"
          onClick={() => onMarkDone(goal.id)}
          disabled={goal.done}
          title={goal.done ? 'Already completed' : 'Mark as done'}
        >
          {goal.done ? '✓ Done' : '✔ Mark Done'}
        </button>
        <button
          id={`delete-btn-${goal.id}`}
          className="btn btn-delete"
          onClick={() => onDelete(goal.id)}
          title="Delete goal"
        >
          🗑 Delete
        </button>
      </div>
    </li>
  );
}

export default GoalItem;
