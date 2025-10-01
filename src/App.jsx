import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Sidebar from "./components/CoursesPanel/CoursesPanel";
import CourseCard from "./components/CourseCard/CourseCard";
import ProgressTracker from "./components/ProgressBar/ProgressBar";
import QuizResults from "./components/QuizResults/QuizResults";
import Recommendations from "./components/Recommendations/Recommendations";
import image from "./assets/react.png";
import image2 from "./assets/js.jpeg";
import image3 from "./assets/ui.png";

import "./App.css";

function CoursesPage() {
  const courses = [
    { title: "React Basics", description: "Learn the basics of React", img: image },
    { title: "Advanced JS", description: "Deep dive into JavaScript", img: image2 },
    { title: "UI/UX Design", description: "Design beautiful interfaces", img: image3 },
  ];

  return (
    <div className="section">
      <h2>Courses</h2>
      <div className="cards-grid">
        {courses.map((course, index) => (
          <CourseCard key={index} {...course} />
        ))}
      </div>
    </div>
  );
}

function ProgressPage() {
  return (
    <div className="section">
      <ProgressTracker progress={60} />
    </div>
  );
}

function QuizResultsPage() {
  return (
    <div className="section">
      <QuizResults score={8} total={10} />
    </div>
  );
}

function RecommendationsPage() {
  const recommended = [
    { title: "Node.js Fundamentals", description: "Server-side JS" },
    { title: "Python for Data Science", description: "Analyze data with Python" },
    { title: "Machine Learning", description: "Intro to ML algorithms" },
  ];

  return (
    <div className="section">
      <h2>Recommended Courses</h2>
      <Recommendations courses={recommended} />
    </div>
  );
}

function Layout() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Header />
        <Routes>
          <Route path="/" element={<CoursesPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/quiz" element={<QuizResultsPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
