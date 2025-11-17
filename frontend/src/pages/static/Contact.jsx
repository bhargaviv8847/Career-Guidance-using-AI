import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
const res = await fetch("http://127.0.0.1:5174/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Contact Us</h2>
        <p style={styles.subtitle}>
          Have any questions, feedback, or suggestions? We’d love to hear from you.
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            id="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="email"
            id="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={handleChange}
            style={styles.input}
          />
          <textarea
            id="message"
            placeholder="Your Message"
            rows="5"
            required
            value={form.message}
            onChange={handleChange}
            style={styles.textarea}
          ></textarea>

          <button
            type="submit"
            style={{
              ...styles.button,
              backgroundColor: status === "sending" ? "#555" : "#4F46E5",
              cursor: status === "sending" ? "wait" : "pointer",
            }}
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p style={styles.success}>✅ Message sent successfully!</p>
          )}
          {status === "error" && (
            <p style={styles.error}>⚠️ Something went wrong. Try again later.</p>
          )}
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#f8f9fc",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 12px rgba(0, 0, 0, 0.1)",
    padding: "30px",
    maxWidth: "500px",
    width: "100%",
    textAlign: "center",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#4F46E5",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#555",
    marginBottom: "20px",
    fontSize: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px 14px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "15px",
  },
  textarea: {
    padding: "10px 14px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "15px",
    resize: "vertical",
  },
  button: {
    backgroundColor: "#4F46E5",
    color: "white",
    padding: "12px",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    transition: "0.3s ease",
  },
  success: {
    color: "green",
    marginTop: "10px",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
};
