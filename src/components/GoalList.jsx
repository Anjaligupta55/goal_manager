// GoalList.jsx
// Receives: goals array, onMarkDone, onDelete — drills them further down to GoalItem

import GoalItem from './GoalItem';

function GoalList({ title, goals, onMarkDone, onDelete, emptyMessage }) {
  return (
    <div className="goal-list-section">
      <h2>{title} ({goals.length})</h2>

      {goals.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">{title.toLowerCase().includes('done by me') ? '🏆' : '🎯'}</div>
          <p>{emptyMessage || 'No goals yet! Add your first goal above.'}</p>
        </div>
      ) : (
        <ul className="goal-list">
          {goals.map((goal, index) => (
            // Props drilled: goal, index, onMarkDone, onDelete → GoalItem
            <GoalItem
              key={goal.id}
              goal={goal}
              index={index}
              onMarkDone={onMarkDone}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default GoalList;
