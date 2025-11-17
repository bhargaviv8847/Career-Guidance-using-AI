import React, { useState } from "react";
import { useAuth } from "../services/auth.jsx";
import { useNavigate } from "react-router-dom";
import { LogIn, UserPlus, Loader2 } from "lucide-react";
import "../styles/login.css"; // 👈 Make sure this path matches your folder

export default function Login() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") await login(email, password);
      else await register(name, email, password);
      nav("/dashboard");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        {/* 🌟 Logo Section */}
        <div className="logo-header">
          <img
            src="https://i.imgur.com/hEC6ZRU.png" // ✅ Career Guidance AI logo added here
            alt="Career Guidance AI"
            className="career-logo"
          />
          <h1 className="brand">
            Career<span>Guidance AI</span>
          </h1>
        </div>

        {/* Auth Box */}
        <div className="auth-box">
          <h2>{mode === "login" ? "Welcome Back 👋" : "Create Your Account"}</h2>
          <p>
            {mode === "login"
              ? "Sign in to continue your learning journey."
              : "Start exploring AI-powered career guidance today."}
          </p>

          <form onSubmit={onSubmit}>
            {mode === "register" && (
              <div className="input-group">
                <label>Full Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your name"
                />
              </div>
            )}

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>

            {error && <div className="error">{error}</div>}

            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? (
                <>
                  <Loader2 size={18} className="spin" /> Processing...
                </>
              ) : mode === "login" ? (
                <>
                  Sign In <LogIn size={18} />
                </>
              ) : (
                <>
                  Create Account <UserPlus size={18} />
                </>
              )}
            </button>

            <p className="toggle">
              {mode === "login" ? (
                <>
                  Don’t have an account?{" "}
                  <span onClick={() => setMode("register")}>Create one</span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span onClick={() => setMode("login")}>Sign in</span>
                </>
              )}
            </p>
          </form>
        </div>

        <footer>
          © {new Date().getFullYear()} <b>Career Guidance AI</b> — Empowering
          learners worldwide 🌍
        </footer>
      </div>
    </div>
  );
}
