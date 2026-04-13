export default function Results({ score, totalQuestions, highScore, onRestart }) {
  return (
    <div className="card">
      <h2>Quiz Complete</h2>
      <p>Your Score: {score} / {totalQuestions}</p>
      <p>High Score: {highScore}</p>

      <button onClick={onRestart}>Play Again</button>
    </div>
  );
}