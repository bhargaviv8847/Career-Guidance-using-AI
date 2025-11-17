import React, { useState } from "react";
import { FileText, Download, Wand2 } from "lucide-react";

export default function ResumeBuilder() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    skills: "",
    education: "",
    expRole: "",
    expCompany: "",
    expDuration: "",
    expDetails: "",
  });

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleDownload(endpoint, filename) {
    const payload = {
      ...form,
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      experience: [
        {
          role: form.expRole,
          company: form.expCompany,
          duration: form.expDuration,
          details: form.expDetails,
        },
      ],
    };

    const res = await fetch(`/api/resume/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      alert("PDF generator not available. Please try .txt instead.");
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={styles.page}>
      {/* Header */}
      

      {/* Form */}
      <div style={styles.formWrapper}>
        <h3 style={styles.sectionTitle}>Personal Information</h3>
        <Input label="Full Name" placeholder="John Doe" value={form.name} onChange={(v) => updateField("name", v)} />
        <div style={styles.row}>
          <Input label="Email" placeholder="john@email.com" value={form.email} onChange={(v) => updateField("email", v)} />
          <Input label="Phone" placeholder="+91 98765 43210" value={form.phone} onChange={(v) => updateField("phone", v)} />
        </div>
        <Input label="Location" placeholder="Bangalore, India" value={form.location} onChange={(v) => updateField("location", v)} />

        <h3 style={styles.sectionTitle}>Summary</h3>
        <Textarea
          label="Professional Summary"
          placeholder="A passionate developer skilled in building scalable web apps..."
          value={form.summary}
          onChange={(v) => updateField("summary", v)}
        />

        <h3 style={styles.sectionTitle}>Skills & Education</h3>
        <Input
          label="Skills (comma-separated)"
          placeholder="React, Node.js, Python, Leadership"
          value={form.skills}
          onChange={(v) => updateField("skills", v)}
        />
        <Input
          label="Education"
          placeholder="B.Tech in Computer Science, XYZ University"
          value={form.education}
          onChange={(v) => updateField("education", v)}
        />

        <h3 style={styles.sectionTitle}>Experience</h3>
        <div style={styles.row}>
          <Input label="Role" placeholder="Frontend Developer" value={form.expRole} onChange={(v) => updateField("expRole", v)} />
          <Input label="Company" placeholder="ABC Tech Pvt. Ltd." value={form.expCompany} onChange={(v) => updateField("expCompany", v)} />
        </div>
        <div style={styles.row}>
          <Input label="Duration" placeholder="Jan 2023 – Present" value={form.expDuration} onChange={(v) => updateField("expDuration", v)} />
          <Input
            label="Highlights"
            placeholder="Built an AI chatbot that improved user retention by 40%"
            value={form.expDetails}
            onChange={(v) => updateField("expDetails", v)}
          />
        </div>

        {/* Buttons */}
        <div style={styles.buttonGroup}>
          <button
            style={{ ...styles.button, background: "linear-gradient(135deg, #4F46E5, #6366F1)" }}
            onClick={() => handleDownload("build", "resume.txt")}
          >
            <Download size={16} /> Download .txt
          </button>
          <button
            style={{ ...styles.button, background: "linear-gradient(135deg, #7C3AED, #8B5CF6)" }}
            onClick={() => handleDownload("pdf", "resume.pdf")}
          >
            <Download size={16} /> Download PDF
          </button>
          
          <a href="/resume/advisor" style={styles.greenButton}>
            <Wand2 size={16} /> AI Resume Advisor
          </a>
        </div>
      </div>
    </div>
  );
}

// ✅ Reusable Input + Textarea Components
function Input({ label, placeholder, value, onChange }) {
  return (
    <div style={styles.inputGroup}>
      <label style={styles.label}>{label}</label>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={styles.input}
      />
    </div>
  );
}

function Textarea({ label, placeholder, value, onChange }) {
  return (
    <div style={styles.inputGroup}>
      <label style={styles.label}>{label}</label>
      <textarea
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={styles.textarea}
      />
    </div>
  );
}

// 🎨 Styles
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(120deg, #EEF2FF 0%, #E0E7FF 50%, #C7D2FE 100%)",
    fontFamily: "'Inter', sans-serif",
    padding: "60px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  header: {
    textAlign: "center",
    background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
    color: "#fff",
    padding: "40px 60px",
    borderRadius: "20px",
    width: "65%",
    boxShadow: "0 10px 30px rgba(79,70,229,0.3)",
    marginBottom: "50px",
  },
  iconCircle: {
    background: "rgba(255,255,255,0.2)",
    width: 55,
    height: 55,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    margin: "0 auto 15px",
  },
  title: {
    fontSize: "36px",
    fontWeight: "800",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "16px",
    lineHeight: "1.6",
    opacity: 0.95,
  },
  formWrapper: {
    background: "rgba(255,255,255,0.95)",
    padding: "45px 55px",
    borderRadius: "20px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    width: "65%",
    color: "#1F2937",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#4338CA",
    margin: "30px 0 15px",
  },
  inputGroup: {
    marginBottom: "18px",
  },
  label: {
    fontWeight: 600,
    fontSize: "14px",
    color: "#374151",
    marginBottom: "6px",
    display: "block",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #D1D5DB",
    borderRadius: "10px",
    fontSize: "15px",
    outline: "none",
    transition: "0.2s ease",
  },
  textarea: {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #D1D5DB",
    borderRadius: "10px",
    minHeight: "100px",
    fontSize: "15px",
    outline: "none",
  },
  row: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },
  buttonGroup: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: "25px",
  },
  button: {
    color: "#fff",
    border: "none",
    padding: "12px 22px",
    borderRadius: "10px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
    transition: "all 0.25s ease",
  },
  outlineButton: {
    textDecoration: "none",
    background: "#E0E7FF",
    color: "#4338CA",
    padding: "12px 22px",
    borderRadius: "10px",
    fontWeight: "600",
    transition: "all 0.25s ease",
  },
  greenButton: {
    textDecoration: "none",
    background: "linear-gradient(135deg, #10B981, #059669)",
    color: "#fff",
    padding: "12px 22px",
    borderRadius: "10px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    transition: "all 0.25s ease",
  },
};
