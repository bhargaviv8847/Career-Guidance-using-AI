import React from "react";

export default function About() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>About Career Guidance AI — Ultimate</h1>
        <p style={styles.intro}>
          <b>Career Guidance AI — Ultimate</b> is a personalized AI-powered career platform
          that helps students and professionals discover their ideal career path
          based on their <b>skills</b>, <b>personality</b>, and <b>goals</b>.
          <br />
          <br />
          It provides learning roadmaps, quizzes, and intelligent feedback powered
          by cutting-edge AI technologies like OpenAI and Google Gemini.
        </p>

        <div style={styles.section}>
          <h2 style={styles.subtitle}>🎯 Our Mission</h2>
          <p style={styles.text}>
            To empower learners across India to make informed, confident, and
            data-driven career decisions — bridging the gap between education
            and employability.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.subtitle}>💡 Why Choose Us?</h2>
          <ul style={styles.list}>
            <li>🤖 AI-powered personalized career guidance.</li>
            <li>💬 Interactive chatbot and dynamic course recommendations.</li>
            <li>📘 Comprehensive career roadmaps for all streams.</li>
            <li>🧾 Smart resume insights and career quiz analysis.</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h2 style={styles.subtitle}>💻 Built by Students, for Students</h2>
          <p style={styles.text}>
            Designed and developed by passionate <b>Computer Science students</b> to
            help every learner shape their future through technology, curiosity, and
            innovation.
          </p>
        </div>

        <div style={styles.footer}>
          
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "linear-gradient(135deg, #f8faff 0%, #eef2ff 100%)",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "60px 20px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.08)",
    maxWidth: "900px",
    padding: "50px",
    color: "#333",
    lineHeight: "1.7",
  },
  title: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#3a3a8a",
    marginBottom: "20px",
    textAlign: "center",
  },
  intro: {
    fontSize: "17px",
    color: "#444",
    textAlign: "justify",
    marginBottom: "35px",
  },
  section: {
    marginBottom: "35px",
  },
  subtitle: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#2d2db0",
    marginBottom: "10px",
  },
  text: {
    color: "#555",
    fontSize: "16px",
    textAlign: "justify",
  },
  list: {
    listStyleType: "none",
    padding: "0",
    margin: "0",
    color: "#444",
    fontSize: "16px",
  },
  footer: {
    marginTop: "40px",
    paddingTop: "20px",
    borderTop: "1px solid #ddd",
    textAlign: "center",
    color: "#555",
    fontStyle: "italic",
  },
};
