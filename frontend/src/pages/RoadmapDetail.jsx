import React from "react";
import { Link } from "react-router-dom";
import { Folder, Clock, Target, ArrowRight } from "lucide-react";
import { coursesData } from "./data/careerData";

export default function RoadmapDetail() {
  return (
    <div
      style={{
        background:
          "linear-gradient(180deg, #EEF2FF 0%, #E0E7FF 40%, #F9FAFB 100%)",
        minHeight: "100vh",
        padding: "80px 20px 100px",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* ===== HEADER SECTION ===== */}
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1
          style={{
            fontSize: "2.8rem",
            fontWeight: "800",
            color: "#1E3A8A",
            marginBottom: "15px",
          }}
        >
          Pick a Path — Career Roadmaps
        </h1>
        <p
          style={{
            fontSize: "1.1rem",
            color: "#475569",
            maxWidth: "800px",
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          Choose from carefully curated learning journeys designed to master
          skills in technology, business, healthcare, design, and more. Each
          roadmap includes interactive modules, lessons, and career insights to
          help you become industry-ready.
        </p>
      </div>

      {/* ===== GRID OF CARDS ===== */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "35px",
          maxWidth: "1150px",
          margin: "0 auto",
        }}
      >
        {coursesData.map((course, i) => (
          <div
            key={i}
            className="hover-card"
            style={{
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(250,250,255,0.6))",
              borderRadius: "22px",
              padding: "30px 25px",
              boxShadow:
                "0 4px 12px rgba(0,0,0,0.08), inset 0 1px 1px rgba(255,255,255,0.4)",
              border: "1px solid rgba(255,255,255,0.4)",
              transition: "all 0.3s ease",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backdropFilter: "blur(10px)",
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: "700",
                  color: "#1E3A8A",
                  marginBottom: "8px",
                }}
              >
                {course.title}
              </h3>
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "#475569",
                  marginBottom: "15px",
                  minHeight: "60px",
                }}
              >
                {course.description}
              </p>
            </div>

            <div style={{ fontSize: "0.9rem", color: "#334155", marginBottom: "15px" }}>
              <p style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Folder size={16} color="#6366F1" /> {course.category}
              </p>
              <p style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Clock size={16} color="#8B5CF6" /> {course.duration}
              </p>
              <p style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Target size={16} color="#10B981" /> {course.level}
              </p>
            </div>

            <Link
              to={`/roadmap/${encodeURIComponent(
                String(course.id).toLowerCase()
              )}`}
              style={{
                background: "linear-gradient(135deg, #6366F1, #7C3AED)",
                color: "#fff",
                fontWeight: "600",
                textDecoration: "none",
                padding: "10px 14px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                transition: "all 0.3s ease",
              }}
              className="explore-btn"
            >
              Explore Roadmap <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </div>

      {/* ===== FOOTER ===== */}
      <footer
        style={{
          textAlign: "center",
          marginTop: "70px",
          color: "#475569",
          fontSize: "0.95rem",
        }}
      >
        Built with ❤️ by passionate learners to empower your career journey.
      </footer>

      {/* ===== Animations ===== */}
      <style>
        {`
          .hover-card:hover {
            transform: translateY(-10px) scale(1.02);
            box-shadow: 0 12px 25px rgba(0,0,0,0.15);
          }

          .explore-btn:hover {
            background: linear-gradient(135deg, #7C3AED, #6D28D9);
            transform: translateY(-2px);
            box-shadow: 0 5px 12px rgba(99,102,241,0.4);
          }
        `}
      </style>
    </div>
  );
}
