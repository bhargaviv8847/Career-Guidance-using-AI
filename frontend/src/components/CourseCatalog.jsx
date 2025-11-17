import React, { useState, useEffect } from 'react';

const CourseCatalog = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/courses")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch courses");
        return res.json();
      })
      .then((data) => {
        setCourses(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load courses");
        setLoading(false);
      });
  }, []);

  const filtered = courses.filter(course => {
    const q = query.toLowerCase();
    const title = (course.title || "").toLowerCase();
    const description = (course.description || course.overview || "").toLowerCase();
    return title.includes(q) || description.includes(q);
  });

  if (loading) {
    return <div>Loading courses...</div>;
  }

  if (error) {
    return <div style={{ color: "red" }}>{error}</div>;
  }

  return (
    <div className="course-catalog">
      <h1>Comprehensive Course Catalog</h1>
      <p className="lead">Explore detailed, real-world courses from all fields of study 🚀</p>

      <input
        type="text"
        placeholder="🔍 Search by course name or topic..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      <div className="course-grid">
        {filtered.map((course) => (
          <div key={course.id} className="course-card">
            <div className="course-header">
              <h3>{course.title}</h3>
              <button
                className="details-btn"
                onClick={() => setSelectedCourse(selectedCourse === course.id ? null : course.id)}
              >
                {selectedCourse === course.id ? "Hide Details" : "View Details"}
              </button>
            </div>

            <p>{course.description || course.overview || ""}</p>

            {selectedCourse === course.id && (
              <div className="course-details">
                <h4>Theory & Concepts</h4>
                <p>{course.description || course.theory || ""}</p>

                <h4>Key Skills</h4>
                <ul>
                  {(course.skills_gained || course.skills || []).map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>

                <h4>Career Roles</h4>
                <ul>
                  {(course.jobs_india || course.career_roles || []).map((role, index) => (
                    <li key={index}>{role}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseCatalog;