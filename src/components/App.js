import Header from "./Header.js";
import Main from "./Main.js";
import Loader from "./Loader.js";
import Error from "./Error.js";
import StartScreen from "./StartScreen.js";
import Question from "./Question.js";
import NextButton from "./NextButton.js";
import Progress from "./Progress.js";
import FinishScreen from "./FinishScreen.js";
import Timer from "./Timer.js";
import Footer from "./Footer.js";

import { useEffect, useReducer } from "react";

const SECS_PER_QUESTIONS = 30;
const initialState = {
  questions: [],
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
  nextQuestion: 0,
  highScore: 0,
  secondsRemain: 10,
};

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFailed":
      return { ...state, questions: [], status: "failed" };
    case "start":
      return {
        ...state,
        status: "active",
        secondsRemain: state.questions.length * SECS_PER_QUESTIONS,
      };
    case "newAnswer":
      const question = state.questions.at(state.index);
      return {
        ...state,
        answer: action.payload,
        points:
          question.correctOption === action.payload
            ? state.points + question.points
            : state.points,
      };

    case "finished":
      return {
        ...state,
        status: "finish",
        highScore:
          state.points > state.highScore ? state.points : state.highScore,
      };

    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };

    case "restartQuiz":
      return {
        ...initialState,
        status: "ready",
        questions: state.questions,
      };

    case "tick":
      return {
        ...state,
        secondsRemain: state.secondsRemain - 1,
        status: state.secondsRemain === 0 ? "finish" : state.status,
      };

    default:
      throw new Error("Action UnKnown");
  }
}

function App() {
  // const [state, dispatch] = useReducer(reducer, initialState);
  // useEffect(function () {
  //   async function fetchQuestion() {
  //     try {
  //       const req = await fetch("http://localhost:8000/questions");
  //       const res = await req.json();

  //       if (res) {
  //         dispatch({ type: "dataReceived", payload: res });
  //       }
  //     } catch (err) {
  //       dispatch({ type: "dataFailed" });
  //     }
  //   }

  //   fetchQuestion();
  // }, []);

  const [
    { status, questions, index, answer, points, highScore, secondsRemain },
    dispatch,
  ] = useReducer(reducer, initialState);

  const numQuestions = questions.length;
  const MaxPossiblePoints = questions.reduce(
    (prev, cur) => prev + cur.points,
    0,
  );

  console.log(questions);

  useEffect(() => {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch((err) => dispatch({ type: "dataFailed" }));
  }, []);
  return (
    <div className="app">
      <Header />

      <Main>
        {status === "loading" && <Loader />}
        {status === "failed" && <Error />}
        {status === "ready" && (
          <StartScreen numQuestions={numQuestions} dispatch={dispatch} />
        )}
        {status === "active" && (
          <>
            <Progress
              index={index}
              numQuestions={numQuestions}
              points={points}
              MaxPossiblePoints={MaxPossiblePoints}
              answer={answer}
            />
            <Question
              question={questions[index]}
              dispatch={dispatch}
              answer={answer}
            />
            <Footer>
              <Timer dispatch={dispatch} secondsRemain={secondsRemain} />
              <NextButton
                dispatch={dispatch}
                answer={answer}
                numQuestions={numQuestions}
                index={index}
              />
            </Footer>
          </>
        )}
        {status === "finish" && (
          <FinishScreen
            points={points}
            MaxPossiblePoints={MaxPossiblePoints}
            highScore={highScore}
            dispatch={dispatch}
          />
        )}
      </Main>
    </div>
  );
}

export default App;
