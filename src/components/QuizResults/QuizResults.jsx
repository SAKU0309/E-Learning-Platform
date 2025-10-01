import React from "react";
import "./QuizResults.css";

const QuizResults = ({ score, total }) => {
  return (
    <div className="quiz-results">
      <h3>Quiz Results</h3>
      <div className="score">{score}/{total}</div>
      <div className="details">{((score/total)*100).toFixed(1)}% Correct</div>
    </div>
  );
};

export default QuizResults;
