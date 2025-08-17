import { useState } from "react";
import "./App.css";
import ProgressBar from "./components/ProgresBar";

function App() {
  const questions = [
    {
      questionText: "Who is the CEO of Tesla?",
      answerOptions: [
        { answerText: "Jeff Bezos", isCorrect: false },
        { answerText: "Bill Gates", isCorrect: false },
        { answerText: "Elon Musk", isCorrect: true },
        { answerText: "Mark Zuckerberg", isCorrect: false },
      ],
    },
    {
      questionText: "Which company developed the iPhone?",
      answerOptions: [
        { answerText: "Google", isCorrect: false },
        { answerText: "Apple", isCorrect: true },
        { answerText: "Samsung", isCorrect: false },
        { answerText: "Microsoft", isCorrect: false },
      ],
    },
    {
      questionText: "What is the capital of France?",
      answerOptions: [
        { answerText: "Berlin", isCorrect: false },
        { answerText: "Madrid", isCorrect: false },
        { answerText: "Paris", isCorrect: true },
        { answerText: "Rome", isCorrect: false },
      ],
    },
    {
      questionText: "Which planet is known as the Red Planet?",
      answerOptions: [
        { answerText: "Earth", isCorrect: false },
        { answerText: "Mars", isCorrect: true },
        { answerText: "Venus", isCorrect: false },
        { answerText: "Jupiter", isCorrect: false },
      ],
    },
    {
      questionText: "Who wrote 'Harry Potter'?",
      answerOptions: [
        { answerText: "J.K. Rowling", isCorrect: true },
        { answerText: "Stephen King", isCorrect: false },
        { answerText: "George R.R. Martin", isCorrect: false },
        { answerText: "Suzanne Collins", isCorrect: false },
      ],
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);

  const [progressStep, setProgressStep] = useState(0);

  const [resultMessage, setResultMessage] = useState("");

  const handleAnswerOption = (index, isCorrect) => {
    setAnswered(true);
    setSelectedAnswer(index);

    if (isCorrect) {
      setScore(score + 1);
      setResultMessage("Correct Answer!");
    } else {
      setResultMessage(" Wrong Answer!");
    }
  };

  const nextQuestion = () => {
    setCurrentQuestion(currentQuestion + 1);
    setAnswered(false);
    setSelectedAnswer(null);
    setResultMessage("");
    setProgressStep(progressStep + 1);
  };



  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-tl from-gray-50 to-gray-100">
      <div className="bg-blue-100 p-5 rounded-lg shadow-lg w-full max-w-lg">
        <div className="p-2 border text-center font-bold mb-2 text-xl">
          Quiz App
        </div>
        <div>
          <div className="font-semibold text-lg mb-4 ">
            {questions[currentQuestion].questionText}
          </div>
          <div className="grid grid-cols-2 gap-4 text-center ">
            {questions[currentQuestion].answerOptions.map((option, index) => (

              <button
                key={index}
                onClick={() => handleAnswerOption(index, option.isCorrect)}
                className={`block w-full p-2 mt-2 rounded border ${answered
                    ? option.isCorrect
                      ? "bg-green-500 text-fuchsia-100"
                      : selectedAnswer === index
                        ? "bg-red-500 text-fuchsia-100"
                        : ""
                    : ""
                  }`}
                disabled={answered}
              >
                {option.answerText}
              </button>
            ))}

            {answered && (
              <p
                className={`mt-3 font-medium text-center ${resultMessage.includes("Correct")
                    ? "text-green-600 "
                    : "text-red-600"
                  }`}
              >
                {resultMessage}

              </p>
            )}
          </div>
          <div className="">

            <button
              onClick={nextQuestion}
              className={`${answered ? " bg-black text-white" : "bg-gray-700 text-white"
                } "w-1/2 mx-auto block  px-4 py-2 rounded-lg mt-6 hover:bg-gray-800 transition-all"`}
              disabled={!answered}
            >
              Next Question
            </button>
          </div>

          <ProgressBar currentQuestion={currentQuestion} totalQuestions={questions.length} />


          <p className="text-center text-gray-400 text-sm mt-2">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>
      </div>
    </div>

  );
}

export default App;