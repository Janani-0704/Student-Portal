import { useState } from "react";

function AIexam1() {
  // Example Questions
  const questions = [
    {
      question: "Which of the following is a branch of AI?",
      options: ["Data Mining", "Machine Learning", "Networking", "DBMS"],
      answer: "Machine Learning",
    },
    {
      question: "Who is considered the father of Artificial Intelligence?",
      options: ["Alan Turing", "John McCarthy", "Geoffrey Hinton", "Andrew Ng"],
      answer: "John McCarthy",
    },
    {
      question: "Which algorithm is used for pathfinding in AI?",
      options: ["Dijkstra's Algorithm", "Bubble Sort", "DFS", "Merge Sort"],
      answer: "Dijkstra's Algorithm",
    },
    // ➕ add more questions up to 15
  ];

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleOptionChange = (qIndex, option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [qIndex]: option,
    });
  };

  const handleSubmit = () => {
    let newScore = 0;
    questions.forEach((q, i) => {
      if (selectedAnswers[i] === q.answer) {
        newScore++;
      }
    });
    setScore(newScore);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">📝 AI Exam 1</h1>

      {!submitted ? (
        <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-md">
          {questions.map((q, index) => (
            <div key={index} className="mb-6">
              <h3 className="font-semibold mb-3">
                {index + 1}. {q.question}
              </h3>
              <div className="space-y-2">
                {q.options.map((option, i) => (
                  <label
                    key={i}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={selectedAnswers[index] === option}
                      onChange={() => handleOptionChange(index, option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Submit Exam
          </button>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl shadow-md text-center w-full max-w-md">
          <h2 className="text-xl font-bold mb-4">✅ Exam Submitted</h2>
          <p className="text-lg">Your Score: {score} / {questions.length}</p>
          <p className="mt-2 text-gray-600">
            {score >= questions.length / 2 ? "🎉 Good Job!" : "📖 Keep Practicing!"}
          </p>
        </div>
      )}
    </div>
  );
}

export default AIexam1;
