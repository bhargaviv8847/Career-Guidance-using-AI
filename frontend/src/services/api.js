// ===============================
// ✅ API SERVICE (FIXED VERSION)
// ===============================

// Set full backend base URL so requests reach Flask, not React
const BASE = "http://127.0.0.1:5174/api";

// Helper function to safely parse responses
function parse(res) {
  if (!res.ok) {
    // Try to read JSON first; if fails, read text to catch HTML errors
    return res
      .json()
      .catch(() => res.text())
      .then((d) => {
        const msg =
          typeof d === "string" ? d : d.error || "Request failed (server error)";
        throw new Error(msg);
      });
  }
  return res.json();
}

// Add Authorization header if token is stored
export function authHeader() {
  const token = localStorage.getItem("token");
  return {
    headers: {
      "Authorization": "Bearer " + token,
    },
  };
}

// Main API helper
const api = {
  async get(path, opts = {}) {
    try {
      const res = await fetch(`${BASE}${path}`, opts);
      return await parse(res);
    } catch (err) {
      console.error("GET Error:", err.message);
      throw err;
    }
  },

  async post(path, body = {}, opts = {}) {
    const headers = {
      "Content-Type": "application/json",
      ...(opts.headers || {}),
    };

    try {
      const res = await fetch(`${BASE}${path}`, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      });
      return await parse(res);
    } catch (err) {
      console.error("POST Error:", err.message);
      throw err;
    }
  },
};

export default api;

// ===============================
// ✅ Roadmap Generator
// ===============================
export async function generateRoadmap(career, months = "6–9 months") {
  const res = await fetch(`http://127.0.0.1:5174/api/roadmaps/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ career, months }),
  });

  if (!res.ok) {
    const txt = await res.text();
    console.error("Roadmap Error:", txt);
    throw new Error("Failed to generate roadmap");
  }

  return res.json();
}
