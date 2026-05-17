import { useEffect } from "react";

function Timer({ dispatch, secondsRemain }) {
  const mins = Math.floor(secondsRemain / 60);
  const secs = secondsRemain % 60;
  useEffect(
    function () {
      const id = setInterval(function () {
        dispatch({ type: "tick" });
      }, 1000);

      return () => clearInterval(id);
    },
    [dispatch],
  );
  return (
    <div className="timer">{`${mins.toString().padStart(2, 0)}:${secs.toString().padStart(2, 0)}`}</div>
  );
}

export default Timer;
