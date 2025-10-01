import React from "react";
import { NavLink } from "react-router-dom";
import "./CoursesPanel.css";

const CoursesPanel = () => {
  const menu = [
    { name: "Courses", path: "/" },
    { name: "Progress", path: "/progress" },
    { name: "Quizzes", path: "/quiz" },
    { name: "Recommendations", path: "/recommendations" },
  ];

  return (
    <div className="sidebar">
      {menu.map((item, index) => (
        <NavLink
          key={index}
          to={item.path}
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
          end
        >
          {item.name}
        </NavLink>
      ))}
    </div>
  );
};

export default CoursesPanel;
