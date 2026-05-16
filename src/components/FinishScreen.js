function FinishScreen({ points, MaxPossiblePoints, highScore, dispatch }) {
  const percentage = (points / MaxPossiblePoints) * 100;

  let emoji;
  //   if (percentage === 100) emoji = "%";
  // if (percentage >= 80 && percentage < 100) emoji = "%";
  // if (percentage >= 50 && percentage < 80) emoji =
  // if (percentage >= 0 && percentage < 50) emoji =
  // if (percentage === 0) emoji =
  return (
    <>
      <p className="result">
        You Score <strong>{points}</strong> out of {MaxPossiblePoints} (
        {Math.ceil(percentage)}%)
      </p>
      <p className="highscore">HighScore {highScore} Points</p>

      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restartQuiz" })}
      >
        Restart Quiz
      </button>
    </>
  );
}

export default FinishScreen;
