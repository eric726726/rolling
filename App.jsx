import React, { useState } from "react";
import questions from "./questions";
import "./style.css";

export default function App() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const q = questions[step];

  const choose = (val) => {
    setScore(score + val);
    setStep(step + 1);
  };

  if (step >= questions.length) {
    return (
      <div className="container">
        <h1>你的物慾指數</h1>
        <h2>{score} 分</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>{q.question}</h1>
      {q.options.map((o, i) => (
        <button key={i} onClick={() => choose(o.value)}>
          {o.text}
        </button>
      ))}
    </div>
  );
}
