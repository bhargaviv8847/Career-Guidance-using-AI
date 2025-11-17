import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Brain,
  Briefcase,
  Palette,
  Stethoscope,
  Scale,
  Wrench,
} from "lucide-react";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  useEffect(() => {
    fetch("/api/courses")
      .then((res) => res.json())
      .then((data) => {
        const validData = Array.isArray(data) ? data : data.results || [];
        setCourses(validData);
        setFiltered(validData);
      })
      .catch((err) => console.error("Failed to load courses:", err));
  }, []);

  useEffect(() => {
    let results = courses;

    if (department !== "All")
      results = results.filter((c) => c.department === department);
    if (difficulty !== "All")
      results = results.filter((c) => c.difficulty === difficulty);
    if (search.trim()) {
      const term = search.toLowerCase();
      results = results.filter(
        (c) =>
          c.title.toLowerCase().includes(term) ||
          c.description.toLowerCase().includes(term) ||
          (c.skills_gained || []).some((s) =>
            s.toLowerCase().includes(term)
          )
      );
    }
    setFiltered(results);
  }, [search, department, difficulty, courses]);

  const departments = ["All", ...new Set(courses.map((c) => c.department))];
  const difficulties = ["All", ...new Set(courses.map((c) => c.difficulty))];

  const exportToCSV = () => {
    const headers = [
      "ID,Title,Department,Difficulty,Duration,Description,Skills Gained",
    ];
    const rows = courses.map(
      (c) =>
        [
          c.id,
          `"${c.title}"`,
          c.department,
          c.difficulty,
          c.duration,
          `"${c.description}"`,
          `"${(c.skills_gained || []).join("; ")}"`,
        ].join(",")
    );
    const csvContent = [headers, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "courses_catalog.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getIconForDepartment = (dept) => {
    if (!dept) return <Wrench size={20} />;
    const d = dept.toLowerCase();
    if (d.includes("tech")) return <BookOpen size={20} />;
    if (d.includes("data")) return <Brain size={20} />;
    if (d.includes("commerce")) return <Briefcase size={20} />;
    if (d.includes("art")) return <Palette size={20} />;
    if (d.includes("health")) return <Stethoscope size={20} />;
    if (d.includes("law")) return <Scale size={20} />;
    return <Wrench size={20} />;
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📚 Course Catalog</h1>
      <p style={styles.subtitle}>
        Explore <b>50+ professional learning paths</b> across Technology,
        Commerce, Arts, Healthcare, and more.
      </p>

      {/* Filters */}
      <div style={styles.filters}>
        <input
          type="text"
          placeholder="🔍 Search by title or skill..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          style={styles.select}
        >
          {departments.map((dep) => (
            <option key={dep}>{dep}</option>
          ))}
        </select>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={styles.select}
        >
          {difficulties.map((diff) => (
            <option key={diff}>{diff}</option>
          ))}
        </select>
        <button style={styles.exportBtn} onClick={exportToCSV}>
          ⬇ Export CSV
        </button>
      </div>

      {/* Courses Grid */}
      {filtered.length === 0 ? (
        <p style={styles.empty}>No courses found.</p>
      ) : (
        <div style={styles.grid}>
          {filtered.map((course) => (
            <div key={course.id} style={styles.card}>
              <div style={styles.cardHeader}>
                {getIconForDepartment(course.department)}
                <h2 style={styles.cardTitle}>{course.title}</h2>
              </div>
              <p style={styles.cardDesc}>
                {course.description?.slice(0, 100)}...
              </p>
              <div style={styles.tags}>
                <span style={styles.tag}>{course.department}</span>
                <span style={styles.tag}>{course.difficulty}</span>
                <span style={styles.tag}>{course.duration}</span>
              </div>
              {course.skills_gained && (
                <div style={styles.skills}>
                  {course.skills_gained.slice(0, 3).map((s, i) => (
                    <span key={i} style={styles.skill}>
                      {s}
                    </span>
                  ))}
                </div>
              )}
              <Link to={`/courses/${course.id}`} style={styles.viewLink}>
                View Details →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    background: "linear-gradient(135deg, #f9faff, #eef2ff)",
    minHeight: "100vh",
    padding: "60px 80px",
  },
  heading: {
    fontSize: "36px",
    fontWeight: "800",
    color: "#3a3a8a",
    textAlign: "center",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#555",
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "16px",
  },
  filters: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "40px",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "240px",
    fontSize: "15px",
  },
  select: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  exportBtn: {
    backgroundColor: "#4F46E5",
    color: "#fff",
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "14px",
    boxShadow: "0 5px 12px rgba(0, 0, 0, 0.1)",
    padding: "22px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#4F46E5",
    marginBottom: "10px",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#333",
  },
  cardDesc: {
    color: "#555",
    fontSize: "14.5px",
    marginBottom: "15px",
    lineHeight: "1.6",
  },
  tags: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "12px",
  },
  tag: {
    backgroundColor: "#f0f3ff",
    borderRadius: "6px",
    padding: "4px 8px",
    fontSize: "12px",
    color: "#444",
  },
  skills: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    marginBottom: "10px",
  },
  skill: {
    fontSize: "12px",
    backgroundColor: "#e0e7ff",
    color: "#2d2db0",
    padding: "4px 8px",
    borderRadius: "20px",
  },
  viewLink: {
    color: "#4F46E5",
    fontWeight: "600",
    textDecoration: "none",
  },
  empty: {
    textAlign: "center",
    color: "#888",
    marginTop: "30px",
  },
};
