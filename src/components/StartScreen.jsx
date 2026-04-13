export default function StartScreen({ highScore, loading, error, onStart }) {
  return (
    <div className="card">
      <p>Test your knowledge with 5 trivia questions.</p>
      <p>Each question has a 15-second timer.</p>
      <p>High Score: {highScore}</p>

      {error && <p className="error">{error}</p>}

      <button onClick={onStart} disabled={loading}>
        {loading ? "Loading..." : "Start Quiz"}
      </button>
    </div>
  );
}