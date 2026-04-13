import { useEffect, useState } from "react";
import StartScreen from "./components/StartScreen";
import Quiz from "./components/Quiz";
import Results from "./components/Results";

const START_SCREEN = "START_SCREEN";
const QUIZ_ACTIVE = "QUIZ_ACTIVE";
const RESULTS_SCREEN = "RESULTS_SCREEN";

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function decodeHtml(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

export default function App() {
  const [gameState, setGameState] = useState(START_SCREEN);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem("highScore")) || 0;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("highScore", highScore);
  }, [highScore]);

  useEffect(() => {
    if (gameState !== QUIZ_ACTIVE) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleNextQuestion();
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, currentQuestionIndex]);

  async function startQuiz() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("https://opentdb.com/api.php?amount=5&type=multiple");
      const data = await response.json();

      const formattedQuestions = data.results.map((q) => {
        const answers = shuffleArray([
          ...q.incorrect_answers.map((answer) => decodeHtml(answer)),
          decodeHtml(q.correct_answer),
        ]);

        return {
          question: decodeHtml(q.question),
          correctAnswer: decodeHtml(q.correct_answer),
          answers,
        };
      });

      setQuestions(formattedQuestions);
      setCurrentQuestionIndex(0);
      setScore(0);
      setTimeLeft(15);
      setGameState(QUIZ_ACTIVE);
    } catch (err) {
      setError("Failed to load questions. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleAnswerClick(selectedAnswer) {
    const currentQuestion = questions[currentQuestionIndex];
    const newScore =
      selectedAnswer === currentQuestion.correctAnswer ? score + 1 : score;

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(newScore);
    }

    handleNextQuestion(newScore);
  }

  function handleNextQuestion(updatedScore = score) {
    const nextIndex = currentQuestionIndex + 1;

    if (nextIndex < questions.length) {
      setCurrentQuestionIndex(nextIndex);
      setTimeLeft(15);
    } else {
      if (updatedScore > highScore) {
        setHighScore(updatedScore);
      }
      setGameState(RESULTS_SCREEN);
    }
  }

  function restartQuiz() {
    setGameState(START_SCREEN);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setScore(0);
    setTimeLeft(15);
    setError("");
  }

  return (
    <div className="app">
      <h1>Trivia App</h1>

      {gameState === START_SCREEN && (
        <StartScreen
          highScore={highScore}
          loading={loading}
          error={error}
          onStart={startQuiz}
        />
      )}

      {gameState === QUIZ_ACTIVE && questions.length > 0 && (
        <Quiz
          questions={questions}
          currentQuestionIndex={currentQuestionIndex}
          score={score}
          timeLeft={timeLeft}
          onAnswerClick={handleAnswerClick}
        />
      )}

      {gameState === RESULTS_SCREEN && (
        <Results
          score={score}
          totalQuestions={questions.length}
          highScore={highScore}
          onRestart={restartQuiz}
        />
      )}
    </div>
  );
}