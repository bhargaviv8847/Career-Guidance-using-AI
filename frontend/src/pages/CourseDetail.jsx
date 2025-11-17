import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch course details
  useEffect(() => {
    fetch(`/api/course/${id}`)
      .then((res) => res.json())
      .then((data) => setCourse(data))
      .catch((err) => console.error("Error loading course:", err));
  }, [id]);

  // ✅ Generate AI Roadmap
 const generateRoadmap = async () => {
  if (!course) return;
  setLoading(true);

  try {
    const res = await fetch("/api/roadmaps/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        career: course.title,
        months: course.duration,
      }),
    });

    let data = await res.json();

    // 👉 FIX: Sometimes backend sends big JSON inside a string
    try {
      if (typeof data === "string") {
        data = JSON.parse(data);
      }

      if (
        typeof data.description === "string" &&
        data.description.trim().startsWith("{")
      ) {
        data = JSON.parse(data.description);
      }
    } catch (e) {
      console.log("JSON clean error:", e);
    }

    setRoadmap(data);
  } catch (err) {
    console.error("Failed to generate roadmap:", err);
  } finally {
    setLoading(false);
  }
};

  if (!course)
    return (
      <div className="p-8 text-center text-gray-500">
        Loading course details...
      </div>
    );

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* 🔙 Back Link */}
      <div className="mb-4">
        <Link to="/courses" className="text-indigo-600 hover:underline">
          ← Back to Courses
        </Link>
      </div>

      {/* 🧾 Course Header */}
      <div className="bg-white p-6 rounded-2xl shadow-md border mb-8">
        <h1 className="text-4xl font-bold text-indigo-700 mb-3">
          {course.title}
        </h1>

        <div className="flex flex-wrap gap-2 text-sm text-gray-700 mb-3">
          <span className="px-3 py-1 bg-indigo-50 border rounded-full">
            Dept: {course.department || "—"}
          </span>
          <span className="px-3 py-1 bg-gray-50 border rounded-full">
            Difficulty: {course.difficulty || "—"}
          </span>
          <span className="px-3 py-1 bg-green-50 border rounded-full">
            Duration: {course.duration || "—"}
          </span>
        </div>

        <p className="text-gray-600 text-lg leading-relaxed">
          {course.description}
        </p>
      </div>

      {/* 🎯 Skills + 💼 Career Roles */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {/* Skills Gained */}
        <div className="bg-indigo-50 border p-5 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold text-indigo-700 mb-3">
            🎯 Skills Gained
          </h2>
          <ul className="list-disc ml-6 text-gray-700 leading-relaxed">
            {course.skills_gained && course.skills_gained.length > 0 ? (
              course.skills_gained.map((s, i) => <li key={i}>{s}</li>)
            ) : (
              <li>Not available</li>
            )}
          </ul>
        </div>

     
      </div>

      {/* 📚 Theory */}
      <div className="bg-gray-50 p-6 rounded-xl border mb-8 shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          📖 What You’ll Learn
        </h2>
        <p className="text-gray-700 leading-relaxed">{course.theory}</p>
      </div>

      {/* 🧩 Real Projects */}
      {course.real_world_projects && course.real_world_projects.length > 0 && (
        <div className="bg-blue-50 p-6 rounded-xl border mb-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-blue-700 mb-3">
            🧩 Real-World Projects
          </h2>
          <ul className="list-disc ml-6 text-gray-700 leading-relaxed">
            {course.real_world_projects.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 🤖 Generate Roadmap Button */}
      <div className="text-center">
        <button
          onClick={generateRoadmap}
          disabled={loading}
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          {loading ? "Generating..." : "🤖 Generate AI Roadmap"}
        </button>
      </div>

      {/* 🚀 AI-Generated Roadmap */}
      {roadmap && (
        <div className="mt-10 bg-white p-6 rounded-2xl border shadow-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-3">
            🚀 {roadmap.title || "AI Generated Roadmap"}
          </h2>
          <p className="text-gray-700 text-lg mb-2">
            {roadmap.description || "No description available."}
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Duration: {roadmap.months || "—"}
          </p>

          {/* Modules */}
          {roadmap.modules && roadmap.modules.length > 0 ? (
            roadmap.modules.map((mod, i) => (
              <div key={i} className="mb-8 border-t pt-5">
                <h3 className="text-xl font-semibold text-indigo-800 mb-2">
                  {i + 1}. {mod.title}
                </h3>
                <p className="text-gray-600 mb-3">{mod.summary}</p>
                <ul className="list-disc ml-6 space-y-2">
                  {mod.lessons?.map((lesson, j) => (
                    <li key={j}>
                      <strong>{lesson.title}</strong>: {lesson.theory}
                      {lesson.example && (
                        <p className="text-gray-500 italic mt-1">
                          📘 Example: {lesson.example}
                        </p>
                      )}
                      {lesson.project && (
                        <p className="text-green-700 mt-1">
                          🧩 Project: {lesson.project}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <p className="text-gray-500 italic">
              No modules available in this roadmap.
            </p>
          )}

          {/* Career Tips */}
          {roadmap.career_tips && roadmap.career_tips.length > 0 && (
            <div className="mt-8 bg-blue-50 p-5 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-semibold text-lg mb-2 text-blue-800">
                💡 Career Tips
              </h3>
              <ul className="list-disc ml-6 space-y-1">
                {roadmap.career_tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
