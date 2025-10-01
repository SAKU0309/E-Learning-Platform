import React from "react";
import "./Recommendations.css";

const Recommendations = ({ courses }) => {
  return (
    <div className="recommendations">
      {courses.map((course, index) => (
        <div key={index} className="recommendation-card">
          <h4>{course.title}</h4>
          <p>{course.description}</p>
          <button>View</button>
        </div>
      ))}
    </div>
  );
};

export default Recommendations;
