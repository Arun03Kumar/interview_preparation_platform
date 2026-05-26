import { useEffect, useState } from "react";

import { getQuestions, submitAnswer } from "../services/authService";

function MCQPage() {
  const [questions, setQuestions] = useState([]);

  const [score, setScore] = useState(0);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const data = await getQuestions();

      setQuestions(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAnswer = async (questionId, selectedAnswer) => {
    try {
      const response = await submitAnswer({
        questionId,
        selectedAnswer,
      });

      if (response.alreadySolved) {
        alert("Question already solved");

        return;
      }

      if (response.correct) {
        // alert("Correct Answer");

        // save solved questions
        const solved = JSON.parse(
          localStorage.getItem("solvedQuestions") || "[]",
        );

        if (!solved.includes(questionId)) {
          solved.push(questionId);

          localStorage.setItem("solvedQuestions", JSON.stringify(solved));
        }
      } else {
        // alert("Wrong Answer");
      }

      setScore(response.score);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Coding MCQs</h2>

      <h3>Score: {score}</h3>

      {questions.map((q) => (
        <div key={q._id} className="question-card">
          <h3>{q.question}</h3>

          {q.options.map((option, index) => (
            <button key={index} onClick={() => handleAnswer(q._id, index)}>
              {option}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default MCQPage;
