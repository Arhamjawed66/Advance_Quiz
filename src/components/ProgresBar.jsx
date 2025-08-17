function ProgressBar({ currentQuestion, totalQuestions }) {
  const progress = ((currentQuestion ) / totalQuestions) * 100;

  return (
    <div className="w-full bg-gray-300 rounded-full h-5 mt-4">
      <div
        className="h-5 rounded-full transition-all duration-500 ease-in-out bg-gradient-to-r from-green-400 via-yellow-400 to-red-500"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
}

export default ProgressBar;

