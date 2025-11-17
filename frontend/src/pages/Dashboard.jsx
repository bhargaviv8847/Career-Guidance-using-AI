import React from "react";
import { PieChart, Pie, Cell } from "recharts";
import { Book, CheckCircle, Code, Award } from "lucide-react";

export default function Dashboard() {
  const name = "Bhargavi V";

  const stats = [
    { label: "Classes", value: 4, icon: <Book size={22} color="#6366F1" /> },
  
    { label: "Projects", value: 1, icon: <Code size={22} color="#10B981" /> },
    { label: "Results", value: 1, icon: <Award size={22} color="#F59E0B" /> },
  ];

  const progressData = [
    { name: "Completed", value: 8 },
    { name: "Remaining", value: 2 },
  ];
  const COLORS = ["#4F46E5", "#E5E7EB"];

  return (
    <div style={styles.container}>
      {/* Welcome Section */}
      <div style={styles.header}>
        <h1 style={styles.title}>Welcome back, {name}! 👋</h1>
        <p style={styles.subtitle}>
          Here’s a snapshot of your learning journey — track your growth and achievements.
        </p>
      </div>

      {/* Stats Section */}
      <div style={styles.statsGrid}>
        {stats.map((s, i) => (
          <div key={i} style={styles.statCard}>
            <div style={styles.iconBox}>{s.icon}</div>
            <h2 style={styles.statValue}>{s.value}</h2>
            <p style={styles.statLabel}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Progress Section */}
      <div style={styles.progressBox}>
        <h2 style={styles.sectionTitle}>📈 Your Learning Progress</h2>
        <div style={styles.progressRow}>
          <PieChart width={200} height={200}>
            <Pie
              data={progressData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={90}
              dataKey="value"
            >
              {progressData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
          <div style={styles.progressText}>
            <h3 style={styles.progressMessage}>
              Excellent work, {name.split(" ")[0]}! 🌟
            </h3>
            <p style={styles.progressInfo}>
              You’ve completed <b>80%</b> of your goals this term.
              Stay on track and aim for 100% 🚀
            </p>
          </div>
        </div>
      </div>

      {/* Motivation Section */}
      <div style={styles.motivationBox}>
        <h2 style={styles.motivationTitle}>💡 Keep Pushing Forward!</h2>
        <p style={styles.motivationText}>
          "Success is built by the small steps you take every day. Consistency
          beats intensity — keep showing up, and your future self will thank you."
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background:
      "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 50%, #C7D2FE 100%)",
    minHeight: "100vh",
    padding: "60px 80px",
    fontFamily: "'Poppins', sans-serif",
    color: "#1F2937",
  },
  header: {
    textAlign: "center",
    marginBottom: "50px",
  },
  title: {
    fontSize: "40px",
    fontWeight: "800",
    color: "#3730A3",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "17px",
    color: "#4B5563",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "25px",
    marginBottom: "60px",
  },
  statCard: {
    background: "rgba(255, 255, 255, 0.8)",
    backdropFilter: "blur(8px)",
    borderRadius: "16px",
    textAlign: "center",
    padding: "25px 20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
  },
  iconBox: {
    background: "linear-gradient(135deg, #4F46E5, #9333EA)",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "0 auto 10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  statValue: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1E3A8A",
    margin: "5px 0",
  },
  statLabel: {
    fontSize: "15px",
    color: "#4B5563",
  },
  progressBox: {
    background: "white",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    marginBottom: "50px",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#312E81",
    marginBottom: "20px",
  },
  progressRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "40px",
  },
  progressText: {
    maxWidth: "400px",
    textAlign: "left",
  },
  progressMessage: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#1F2937",
  },
  progressInfo: {
    fontSize: "15px",
    color: "#4B5563",
    marginTop: "8px",
  },
  motivationBox: {
    background:
      "linear-gradient(135deg, #4F46E5 0%, #7C3AED 60%, #9333EA 100%)",
    color: "#fff",
    borderRadius: "18px",
    padding: "45px 30px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  motivationTitle: {
    fontSize: "26px",
    fontWeight: "800",
    marginBottom: "15px",
  },
  motivationText: {
    fontSize: "16px",
    fontStyle: "italic",
    lineHeight: "1.6",
  },
};
