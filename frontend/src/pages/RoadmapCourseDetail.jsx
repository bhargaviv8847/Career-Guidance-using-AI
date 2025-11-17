import React from "react";
import { useParams, Link } from "react-router-dom";
import { BookOpen, Clock, Folder, Target } from "lucide-react";
import { coursesData } from "./data/careerData";

export default function RoadmapCourseDetail() {
  const { courseId } = useParams();
  const course = coursesData.find(
    (c) => String(c.id).toLowerCase() === String(courseId).toLowerCase()
  );

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-gray-700 font-[Poppins]">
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

  // 💡 Unique sample contents per module
  const moduleContents = [
    [
      "Understanding core fundamentals and terminologies",
      "Real-world use cases & industry applications",
      "Quick quizzes to test understanding",
      "Mini project: Build your first concept demo",
    ],
    [
      "Diving deeper into intermediate tools and practices",
      "Hands-on lab exercises",
      "Analyzing case studies from top companies",
      "Group activity: Collaborative learning task",
    ],
    [
      "Advanced techniques and optimization strategies",
      "Best practices from professionals",
      "Real-world simulation project",
      "Mid-level assessment and peer review",
    ],
    [
      "Capstone project with end-to-end execution",
      "Portfolio presentation tips",
      "Interview and job preparation module",
      "Final evaluation and certification guidance",
    ],
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50 text-gray-800 font-[Poppins] py-16 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        {/* 🔙 Back Button */}
        <Link
          to="/explore-paths"
          className="inline-flex items-center gap-2 text-gray-700 border border-gray-200 bg-white/70 px-4 py-2 rounded-xl hover:shadow-md hover:bg-white transition mb-10 backdrop-blur-sm"
        >
          ← Back to Paths
        </Link>

        {/* 🌟 Course Header */}
        <div className="bg-white/90 backdrop-blur-lg border border-gray-100 rounded-3xl shadow-lg p-10 mb-16 hover:shadow-2xl transition-all duration-300">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            {course.title}
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
            {course.description}
          </p>

          <div className="flex flex-wrap gap-3 mt-6 text-sm">
            <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full">
              <Target size={15} /> {course.level}
            </span>
            <span className="flex items-center gap-1 bg-purple-50 text-purple-700 px-3 py-1.5 rounded-full">
              <Clock size={15} /> {course.duration}
            </span>
            <span className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
              <Folder size={15} /> {course.category}
            </span>
          </div>
        </div>

        {/* 🧠 About Section */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            About This Learning Path
          </h2>
          <div className="bg-gradient-to-br from-white/90 to-indigo-50/50 border border-gray-100 rounded-3xl p-10 shadow-sm hover:shadow-md transition backdrop-blur-md">
            <p className="text-gray-600 leading-relaxed mb-4">
              This <strong>{course.title}</strong> roadmap combines conceptual
              understanding, real-world applications, and guided practice. You’ll
              progress smoothly through beginner to advanced modules — learning
              not just how to do things, but *why* they work.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Each step is built with balance — theory, application, and
              projects. By the end, you’ll have a complete skill set to stand
              out in your career path.
            </p>
          </div>
        </section>

        {/* 📘 Curriculum */}
        <section className="mb-20">
          <h2 className="text-3xl font-semibold mb-10 text-gray-800 text-center">
            Program Curriculum
          </h2>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {course.modules.map((module, index) => (
              <div
                key={index}
                className="group bg-white/90 backdrop-blur-sm border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-lg font-semibold text-indigo-700 mb-3">
                  Module {index + 1}: {module.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {module.description}
                </p>

                {/* 🌿 Realistic unique contents */}
                <ul className="text-gray-500 text-sm space-y-2 list-disc list-inside">
                  {(moduleContents[index] || moduleContents[0]).map(
                    (content, i) => (
                      <li key={i}>{content}</li>
                    )
                  )}
                </ul>

                <Link
                  to={`/roadmap/${course.id}/module/${index + 1}`}
                  className="mt-5 inline-block text-indigo-600 font-medium text-sm hover:underline"
                >
                  Explore Full Module
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 🚀 CTA */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-3xl p-14 text-center shadow-2xl hover:shadow-indigo-500/30 transition-all duration-300">
          <BookOpen size={46} className="mx-auto mb-4 opacity-90" />
          <h3 className="text-3xl font-semibold mb-3 tracking-tight">
            Begin Your Journey
          </h3>
          <p className="text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
            Ready to transform your learning into real-world results? Get
            started with hands-on projects, mentor tips, and a roadmap that grows
            with you.
          </p>
          <Link
            to={`/roadmap/${course.id}/module/1`}
            className="inline-block bg-white text-indigo-700 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition transform hover:scale-[1.02]"
          >
            Start with Module 1 →
          </Link>
        </section>

        {/* 🧩 Footer */}
        
      </div>
    </div>
  );
}
