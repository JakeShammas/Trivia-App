export default function Quiz({
  questions,
  currentQuestionIndex,
  score,
  timeLeft,
  onAnswerClick,
}) {
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="card">
      <p>
        Question {currentQuestionIndex + 1} of {questions.length}
      </p>
      <p>Score: {score}</p>
      <p>Time Left: {timeLeft}</p>

      <h2>{currentQuestion.question}</h2>

      <div className="answers">
        {currentQuestion.answers.map((answer, index) => (
          <button key={index} onClick={() => onAnswerClick(answer)}>
            {answer}
          </button>
        ))}
      </div>
    </div>
  );
}