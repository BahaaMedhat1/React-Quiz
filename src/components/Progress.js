function Progress({ index, numQuestions, MaxPossiblePoints, points, answer }) {
  return (
    <header className="progress">
      <progress max={numQuestions} value={index + Number(answer !== null)} />
      <p>
        Question <strong>{index}</strong> /{numQuestions}
      </p>
      <p>
        <strong>{points}</strong> / {MaxPossiblePoints}
      </p>
    </header>
  );
}

export default Progress;
