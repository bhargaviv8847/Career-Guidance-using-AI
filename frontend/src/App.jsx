import React from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import RoadmapModuleDetail from "./pages/RoadmapModuleDetail";
import ResumeAdvisor from "./pages/resume/ResumeAdvisor.jsx";
import Home from "./pages/Home";
import ModuleDetail from "./pages/ModuleDetail.jsx";
import Login from "./pages/Login.jsx";
import AIAdvisor from "./pages/ai/AIAdvisor.jsx";
import ResumeBuilder from "./pages/resume/ResumeBuilder.jsx";

import Chat from "./pages/Chat.jsx";

import About from "./pages/static/About.jsx";
import Contact from "./pages/static/Contact.jsx";
import { useAuth } from "./services/auth.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import Dashboard from "./pages/Dashboard";
import RoadmapDetail from "./pages/RoadmapDetail.jsx";
import RoadmapCourseDetail from "./pages/RoadmapCourseDetail";

export default function App() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <div>
      <nav className="nav">
        <div className="brand">
          <Link to="/">Career Guidance AI — Ultimate</Link>
        </div>
        <div className="nav-actions">
          
          
          <Link className="btn" to="/resume">Resume</Link>
          <Link className="btn" to="/about">About</Link>
          <Link className="btn" to="/contact">Contact</Link>
          

          {user ? (
            <>
         
          <Link className="btn" to="/ai">AI Advisor</Link>
          <Link className="btn" to="/courses">Courses</Link>
          <Link className="btn" to="/dashboard">Dashboard</Link>
             
              <button
                className="btn"
                onClick={() => {
                  logout();
                  nav("/");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn">Sign in</Link>
          )}

          {/* Use Link instead of <a> to prevent reload */}
          <Link className="btn primary" to="/explore-paths">Explore Paths</Link>
        </div>
      </nav>

      {/* ✅ SINGLE Routes block — no nested Routes inside */}
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />

        {/* Roadmap / Career Path pages */}
        <Route path="/explore-paths" element={<RoadmapDetail />} />
        <Route path="/roadmap/:courseId" element={<RoadmapCourseDetail />} />
        <Route
          path="/roadmap/:courseId/module/:moduleId"
          element={<RoadmapModuleDetail />}
        />
<Route path="/resume/advisor" element={<ResumeAdvisor />} />
        {/* Courses */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/module/:id" element={<ModuleDetail />} />
<Route path="/chat" element={<Chat />} />




        {/* Other pages */}
        <Route path="/ai" element={<AIAdvisor />} />
        <Route path="/resume" element={<ResumeBuilder />} />
       
        
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Optional fallback */}
        <Route path="*" element={<Home />} />
      </Routes>

      <footer className="footer">
        Built for every stream: Arts • Commerce • Science • Technology • Healthcare • Public Sector • Vocational.
      </footer>
    </div>
  );
}
