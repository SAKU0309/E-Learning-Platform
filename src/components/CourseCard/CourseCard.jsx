import React from "react";
import "./CourseCard.css";

const CourseCard = ({ title, description, img }) => {
  return (
    <div className="course-card">
      <img src={img} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <button>Start Course</button>
    </div>
  );
};

export default CourseCard;
