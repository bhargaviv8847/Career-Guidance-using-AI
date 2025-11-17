import React, { useState } from "react";

export default function ResumeAdvisor() {
  const [resume, setResume] = useState("");
  const [goal, setGoal] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔙 Simple back button function
  const handleBack = () => {
    window.history.back();
  };

  // 👉 Frontend Resume Validation
const isResumeValid = (text) => {
  if (!text || text.trim() === "") return false;

  const lower = text.toLowerCase();

  // 1️⃣ Minimum characters
  if (text.trim().length < 100) return false;

  // 2️⃣ Minimum words
  if (text.trim().split(/\s+/).length < 30) return false;
 if ((text.match(/\n/g) || []).length < 2) return false;
  // 3️⃣ Must contain at least 3 sections
  const sections = [
    "education",
    "skills",
    "experience",
    "work experience",
    "projects",
    "summary",
    "certifications",
    "achievements",
    "internship"
  ];

  let sectionCount = 0;
  for (const sec of sections) {
    if (lower.includes(sec)) sectionCount++;
  }
  if (sectionCount < 3) return false;

  // 4️⃣ Must include formatting styles
  const formattingPatterns = [
    /\n/g,       // new lines
    /•|-|\*/g,   // bullet points
    /\d+\./g,    // numbered lists like 1. 2. 3.
    /[A-Z]{3,}/  // UPPERCASE headings
  ];

  const hasFormatting = formattingPatterns.some((pattern) => pattern.test(text));
  if (!hasFormatting) return false;

  // 5️⃣ Must match at least 3 keywords
  const keywords = [
    "developer",
    "engineer",
    "internship",
    "team",
    "lead",
    "designed",
    "built",
    "managed",
    "framework",
    "technology",
    "react",
    "python",
    "java",
    "database",
    "project",
    "api",
    "frontend",
    "backend"
  ];

  const matchedKeywords = keywords.filter((k) => lower.includes(k)).length;
  if (matchedKeywords < 3) return false;

  // 6️⃣ Reject repeated nonsense
  const words = lower.split(/\s+/);
  const uniqueWords = new Set(words);
  if (uniqueWords.size / words.length < 0.6) {
    // Too many repeats → fake text
    return false;
  }

  return true;
};


  // 🔍 Send data to Flask API
  const analyzeResume = async () => {
    setError("");
    setResult(null);

    // ❌ Reject random text
    if (!isResumeValid(resume)) {
      setError(
        "This doesn't look like a resume. Please paste a proper resume with at least 10–15 words and some experience/skills."
      );
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/ai/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, goal }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Something went wrong.");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("❌ analyzeResume error:", err);
      setError(err.message || "Unable to process your resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* 🔙 Back Button */}
        <button onClick={handleBack} style={styles.backButton}>
          ← Back
        </button>

        <h2 style={styles.title}>Your Resume (paste text)</h2>
        <textarea
          placeholder="Paste your resume or summary here..."
          value={resume}
          onChange={(e) => setResume(e.target.value)}
          style={styles.textarea}
        />

        <label style={styles.label}>Career Goal (optional)</label>
        <input
          type="text"
          placeholder="e.g., Become a Full Stack Developer"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          style={styles.input}
        />

        <button
          onClick={analyzeResume}
          style={{
            ...styles.button,
            backgroundColor: loading ? "#555" : "#4F46E5",
            cursor: loading ? "wait" : "pointer",
          }}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "✨ Get AI Feedback & Advice"}
        </button>

        {error && <p style={styles.error}>⚠️ {error}</p>}

        {result && (
          <div style={styles.resultCard}>
            <h2>💼 Career Recommendations</h2>

            <h3>🧑‍💻 Recommended Roles</h3>
            <ul>
              {result.roles?.map((role, i) => (
                <li key={i}>{role}</li>
              ))}
            </ul>

            <h3>🎯 Skills to Learn</h3>
            <ul>
              {result.skills_to_learn?.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>

            <h3>📚 Recommended Courses</h3>
            <ul>
              {result.courses?.map((course, i) =>
                typeof course === "string" ? (
                  <li key={i}>{course}</li>
                ) : (
                  <li key={i}>
                    {course.name} — {course.platform}
                  </li>
                )
              )}
            </ul>

            <h3>💡 Career Advice</h3>
            <p>{result.advice}</p>

            <small style={{ color: "#666" }}>
              ⏱ Response Time: {result.response_time}s
            </small>
          </div>
        )}
      </div>
    </div>
  );
}

// 🖌️ Same inline styling (unchanged)
const styles = {
  page: {
    backgroundColor: "#f8f9fc",
    minHeight: "100vh",
    padding: "40px 20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
    padding: "30px",
    maxWidth: "700px",
    width: "100%",
  },
  backButton: {
    background: "#f3f4f6",
    border: "none",
    borderRadius: "8px",
    padding: "8px 14px",
    fontSize: "15px",
    fontWeight: "600",
    color: "#333",
    cursor: "pointer",
    marginBottom: "15px",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#4F46E5",
    marginBottom: "10px",
  },
  textarea: {
    width: "100%",
    height: "180px",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    resize: "vertical",
    fontSize: "15px",
    marginBottom: "10px",
  },
  label: {
    fontWeight: "600",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "15px",
    marginBottom: "15px",
  },
  button: {
    width: "100%",
    backgroundColor: "#4F46E5",
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "0.3s",
  },
  error: {
    color: "red",
    marginTop: "10px",
    textAlign: "center",
  },
  resultCard: {
    marginTop: "30px",
    background: "#fafaff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
};
