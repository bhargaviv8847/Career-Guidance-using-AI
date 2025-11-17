// frontend/src/api/api.js

// ✅ Base URL — use relative path so Vite proxy redirects to Flask
const api = axios.create({
  baseURL: "http://127.0.0.1:5000", // <- use your Flask server
  headers: { "Content-Type": "application/json" },
});

// --- Courses ---
export async function fetchCourses() {
  const res = await fetch(`${BASE_URL}/api/courses`);
  if (!res.ok) throw new Error("Failed to fetch courses");
  return res.json();
}

export async function fetchCourseById(id) {
  const res = await fetch(`${BASE_URL}/api/course/${id}`);
  if (!res.ok) throw new Error("Failed to fetch course");
  return res.json();
}

// --- AI Roadmap ---
export async function generateRoadmap(career, months = "6–9 months") {
  const res = await fetch(`${BASE_URL}/api/roadmaps/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ career, months }),
  });
  if (!res.ok) throw new Error("Failed to generate roadmap");
  return res.json();
}
