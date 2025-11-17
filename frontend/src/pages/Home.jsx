import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      {/* ===== HERO SECTION ===== */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.title}>
            Discover Your Dream Career <br />
            <span style={styles.gradient}>Powered by AI</span>
          </h1>
          <p style={styles.subtitle}>
            Take our personality quiz, explore guided career paths, chat with an
            AI mentor, and build your resume — all in one place.
          </p>
          <div style={styles.btnRow}>
            
            <button
              style={styles.secondaryBtn}
              onClick={() => navigate("/ai")}
            >
              🤖 Ask AI Advisor
            </button>
          </div>
        </div>
      </section>

      {/* ===== FEATURE SECTION ===== */}
      <section style={styles.features}>
        <h2 style={styles.sectionTitle}>What You Can Do Here</h2>
        <div style={styles.featureGrid}>
          {[
            {
              icon: "🧠",
              title: "AI Career Advisor",
              desc: "Chat with your personalized AI mentor for instant career suggestions.",
              path: "/ai",
            },
            {
              icon: "📚",
              title: "Career Roadmaps",
              desc: "Follow detailed learning paths for every domain from tech to arts.",
              path: "/explore-paths",
            },
            {
              icon: "💼",
              title: "Smart Resume Builder",
              desc: "Create a job-ready resume instantly with AI tips and formatting.",
              path: "/resume",
            },
            {
              icon: "🧩",
              title: "Skill & Personality Quiz",
              desc: "Understand your strengths and get the best-fit career options.",
              path: "/quiz",
            },
          ].map((f, i) => (
            <div
              key={i}
              style={styles.featureCard}
              onClick={() => navigate(f.path)}
            >
              <div style={styles.icon}>{f.icon}</div>
              <h3 style={styles.cardTitle}>{f.title}</h3>
              <p style={styles.cardDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ROADMAPS / CATEGORIES ===== */}
      <section style={styles.categories}>
        <h2 style={styles.sectionTitle}>Explore Career Domains</h2>
        <div style={styles.categoryGrid}>
          {[
            "Web Development",
            "AI & Data Science",
            "Digital Marketing",
            "Finance & Accounting",
            "Healthcare",
            "Cybersecurity",
            "UI/UX Design",
            "Education",
          ].map((cat, i) => (
            <button
              key={i}
              style={styles.categoryBtn}
              onClick={() => navigate("/explore-paths")}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section style={styles.stats}>
        {[
          { num: "45+", label: "Career Roadmaps" },
          { num: "1,200+", label: "Learners Guided" },
          { num: "8,500+", label: "Lessons" },
          { num: "97%", label: "Happy Students" },
        ].map((s, i) => (
          <div key={i} style={styles.statCard}>
            <h3 style={styles.statNum}>{s.num}</h3>
            <p style={styles.statLabel}>{s.label}</p>
          </div>
        ))}
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section style={styles.howItWorks}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.steps}>
          {[
            {
              step: "1️⃣",
              title: "Take the AI Quiz",
              text: "Answer a few questions about your skills and interests.",
            },
            {
              step: "2️⃣",
              title: "Get Your Career Matches",
              text: "AI analyzes your responses and suggests perfect roles.",
            },
            {
              step: "3️⃣",
              title: "Explore Learning Paths",
              text: "Follow structured guides and learn the skills you need.",
            },
            {
              step: "4️⃣",
              title: "Build Your Resume",
              text: "Turn your progress into a professional job-ready resume.",
            },
          ].map((s, i) => (
            <div key={i} style={styles.stepCard}>
              <div style={styles.stepIcon}>{s.step}</div>
              <h3 style={styles.stepTitle}>{s.title}</h3>
              <p style={styles.stepText}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section style={styles.cta}>
        <h2>Ready to Take the Next Step?</h2>
        <p>Let AI guide your journey toward the right career.</p>
        <div style={styles.btnRow}>
          <button style={styles.primaryBtn} onClick={() => navigate("/quiz")}>
            🚀 Start Now
          </button>
          <button style={styles.secondaryBtn} onClick={() => navigate("/ai")}>
            💬 Talk to AI Advisor
          </button>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div>
            <h4>Career Guidance AI</h4>
            <p>
              Built for students and professionals to make smarter career
              choices using AI.
            </p>
          </div>

          

          <div>
            <h4>Follow Us</h4>
            <p>🌐 LinkedIn | 📘 Facebook | 🐦 Twitter</p>
          </div>
        </div>
        <p style={styles.copy}>
          © {new Date().getFullYear()} Career Guidance AI — All Rights Reserved
        </p>
      </footer>
    </div>
  );
}

/* ====== STYLES ====== */
const styles = {
  page: { fontFamily: "'Poppins', sans-serif", color: "#1E293B", background: "#F9FAFB" },
  hero: {
    padding: "100px 20px 70px",
    textAlign: "center",
    background: "linear-gradient(135deg, #EEF2FF, #E0E7FF, #C7D2FE)",
  },
  heroContent: { maxWidth: "900px", margin: "0 auto" },
  title: { fontSize: "3.5rem", fontWeight: 800, color: "#312E81", lineHeight: 1.2 },
  gradient: {
    background: "linear-gradient(90deg, #6366F1, #7C3AED)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    marginTop: 15,
    color: "#475569",
    fontSize: "1.1rem",
    lineHeight: 1.6,
    maxWidth: 700,
    margin: "0 auto 40px",
  },
  btnRow: { display: "flex", justifyContent: "center", gap: 15, flexWrap: "wrap" },
  primaryBtn: {
    background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
    color: "#fff",
    padding: "12px 24px",
    border: "none",
    borderRadius: 10,
    fontWeight: 600,
    cursor: "pointer",
  },
  secondaryBtn: {
    background: "#E0E7FF",
    color: "#4338CA",
    padding: "12px 24px",
    borderRadius: 10,
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
  },
  sectionTitle: {
    fontSize: "1.8rem",
    fontWeight: 700,
    color: "#1E3A8A",
    marginBottom: "25px",
    textAlign: "center",
  },
  features: { padding: "80px 20px" },
  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 25,
    maxWidth: 1000,
    margin: "0 auto",
  },
  featureCard: {
    background: "#fff",
    borderRadius: 15,
    padding: "25px 20px",
    boxShadow: "0 8px 15px rgba(0,0,0,0.05)",
    transition: "0.3s ease",
    cursor: "pointer",
  },
  icon: { fontSize: "2.2rem", marginBottom: 10 },
  cardTitle: { color: "#312E81", fontWeight: 700, marginBottom: 5 },
  cardDesc: { color: "#475569", fontSize: "0.95rem", lineHeight: 1.5 },
  categories: { background: "#F3F4F6", padding: "70px 20px" },
  categoryGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "12px",
    maxWidth: "900px",
    margin: "0 auto",
  },
  categoryBtn: {
    background: "#fff",
    border: "1px solid #C7D2FE",
    padding: "10px 18px",
    borderRadius: 20,
    color: "#4338CA",
    fontWeight: 500,
    cursor: "pointer",
  },
  stats: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 25,
    padding: "60px 20px",
  },
  statCard: {
    background: "#fff",
    borderRadius: 15,
    padding: "20px 35px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },
  statNum: { color: "#4F46E5", fontSize: "2rem", fontWeight: 700 },
  statLabel: { color: "#475569" },
  howItWorks: { background: "#fff", padding: "80px 20px" },
  steps: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 25,
    maxWidth: 900,
    margin: "0 auto",
  },
  stepCard: {
    background: "#F9FAFB",
    borderRadius: 15,
    padding: "25px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },
  stepIcon: { fontSize: "1.5rem" },
  stepTitle: { fontWeight: 700, color: "#312E81" },
  stepText: { color: "#475569", fontSize: "0.95rem" },
  cta: {
    background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
    color: "#fff",
    padding: "90px 20px",
    textAlign: "center",
  },
  footer: {
    background: "#111827",
    color: "#E5E7EB",
    padding: "60px 20px",
    marginTop: "0px",
  },
  footerInner: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 20,
    maxWidth: 1000,
    margin: "0 auto",
  },
  footerList: { listStyle: "none", padding: 0, margin: 0, cursor: "pointer" },
  copy: { marginTop: 30, fontSize: "0.9rem", color: "#9CA3AF" },
};
