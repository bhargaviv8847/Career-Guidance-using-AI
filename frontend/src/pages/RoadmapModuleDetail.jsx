import React from "react";
import { useParams, Link } from "react-router-dom";
import { coursesData } from "./data/careerData";
import { BookOpen, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function RoadmapModuleDetail() {
  const { courseId, moduleId } = useParams();

  const course = coursesData.find(
    (c) => String(c.id).toLowerCase() === String(courseId).toLowerCase()
  );

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-gray-700 font-[Poppins]">
        <h2 className="text-3xl font-semibold mb-3">Course not found</h2>
        <Link
          to="/explore-paths"
          className="mt-4 px-5 py-2 bg-indigo-600 text-white rounded-xl shadow-md hover:bg-indigo-700 transition"
        >
          ← Back to Explore
        </Link>
      </div>
    );
  }

  const module = course.modules[Number(moduleId) - 1];
  if (!module) {
    return (
      <div className="text-center mt-20 text-gray-600">
        <p>Module not found (Module {moduleId})</p>
        <Link
          to={`/roadmap/${course.id}`}
          className="text-indigo-600 underline"
        >
          Back to Course
        </Link>
      </div>
    );
  }

  // 🌟 Deep explanation placeholder for realism
  const detailedInfo = [
    "This module takes a hands-on approach — blending structured guidance with open-ended tasks. You'll learn through doing, building, and reflection.",
    "By the end of this section, you'll have a working understanding of real-world applications, tested through micro-projects and assessments.",
    "You’ll also explore best practices, optimization techniques, and how to apply these concepts to real business or technical scenarios.",
    "Every topic in this module is curated to help you build critical thinking skills that employers value in 2025 and beyond."
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50 text-gray-800 font-[Poppins] py-16 px-6 sm:px-10">
      <div className="max-w-5xl mx-auto">

        {/* 🔙 Back Button */}
        <Link
          to={`/roadmap/${course.id}`}
          className="inline-flex items-center gap-2 text-gray-700 border border-gray-200 bg-white/70 px-4 py-2 rounded-xl hover:shadow-md hover:bg-white transition mb-10 backdrop-blur-sm"
        >
          <ArrowLeft size={16} /> Back to {course.title}
        </Link>

        {/* 🌟 Module Header */}
        <div className="bg-white/90 backdrop-blur-lg border border-gray-100 rounded-3xl shadow-lg p-10 mb-16 hover:shadow-2xl transition-all duration-300">
          <h1 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">
            {module.title}
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
            {module.description}
          </p>
        </div>

        {/* 📘 Lessons Section */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-8 mb-12 hover:shadow-xl transition-all duration-300">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-6 flex items-center gap-2">
            <BookOpen size={22} /> Lessons Covered
          </h2>

          <div className="grid gap-4">
            {module.lessons.map((lesson, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-gradient-to-r from-indigo-50/60 to-purple-50/60 border border-gray-100 p-4 rounded-xl hover:shadow-md transition"
              >
                <CheckCircle2
                  size={18}
                  className="text-indigo-600 mt-1 flex-shrink-0"
                />
                <p className="text-gray-700 leading-relaxed">{lesson}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 🧠 Deep Explanation */}
        <div className="bg-gradient-to-br from-white/90 to-indigo-50/50 border border-gray-100 rounded-3xl p-10 shadow-sm hover:shadow-md transition backdrop-blur-md mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            In-Depth Learning Focus
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-3 leading-relaxed">
            {detailedInfo.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>

        {/* 🚀 Outcome Section */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-3xl p-12 text-center shadow-2xl hover:shadow-indigo-500/30 transition-all duration-300">
          <h3 className="text-3xl font-semibold mb-3 tracking-tight">
            What You'll Achieve
          </h3>
          <p className="text-white/90 max-w-2xl mx-auto mb-6 leading-relaxed">
            By completing this module, you'll gain practical experience that
            directly translates into job-ready expertise. You'll finish with a
            stronger understanding, a refined portfolio, and confidence in your
            skillset.
          </p>
          <Link
            to={`/roadmap/${course.id}/module/${Number(moduleId) + 1}`}
            className="inline-block bg-white text-indigo-700 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition transform hover:scale-[1.02]"
          >
            Next Module →
          </Link>
        </section>

        {/* 🧩 Footer */}
       
      </div>
    </div>
  );
}
