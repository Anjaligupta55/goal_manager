// StatsBar.jsx
// Receives: goals array — computes and displays summary stats

function StatsBar({ goals }) {
  const total  = goals.length;
  const done   = goals.filter((g) => g.done).length;
  const active = total - done;

  return (
    <div className="stats-bar">
      <div className="stat-chip">
        <span className="dot dot-total" />
        Total: <strong>{total}</strong>
      </div>
      <div className="stat-chip">
        <span className="dot dot-done" />
        Completed: <strong>{done}</strong>
      </div>
      <div className="stat-chip">
        <span className="dot dot-active" />
        Active: <strong>{active}</strong>
      </div>
    </div>
  );
}

export default StatsBar;
