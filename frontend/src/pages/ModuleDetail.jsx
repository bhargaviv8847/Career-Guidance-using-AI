// src/pages/ModuleDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BookOpen, CheckCircle2, FileText, Wrench, GraduationCap, HelpCircle, Clock } from "lucide-react";

const MODULES = {
  1: {
    title: "Module 1: Core Foundations",
    duration: "4 Weeks",
    overview:
      "Kickstart your AI & Data Science journey by mastering the fundamentals: Python, data handling, problem-solving, and the end-to-end analytics workflow. You will build confidence with Jupyter, Pandas, and core visualization so you can tell clear stories with data.",
    outcomes: [
      "Understand the AI/DS lifecycle: data → cleaning → EDA → insights.",
      "Write clean Python with functions, loops, and data structures.",
      "Use Pandas to load, clean, join, and aggregate real datasets.",
      "Create clear visuals with Matplotlib/Seaborn and present findings.",
    ],
    prerequisites: [
      "Basic computer usage and willingness to learn.",
      "Optional: very basic programming exposure (not mandatory).",
    ],
    weekplan: [
      {
        week: "Week 1 — Orientation & Python Essentials",
        details: [
          "AI/DS in the real world: where it’s used and why it matters.",
          "Python refresher: types, lists/tuples/dicts, loops, functions.",
          "Jupyter Notebooks: cells, markdown, reproducible analysis.",
          "Hands-on: first mini-analysis notebook + simple charts.",
        ],
      },
      {
        week: "Week 2 — Data Handling with Pandas",
        details: [
          "CSV/Excel loading, data inspection (head/info/describe).",
          "Missing values, duplicates, datatypes, datetime parsing.",
          "Filtering, sorting, groupby, merge/join, pivot-style summaries.",
          "Hands-on: tidy a messy dataset and produce 3 key metrics.",
        ],
      },
      {
        week: "Week 3 — Exploratory Data Analysis (EDA) & Visualization",
        details: [
          "EDA mindset: distributions, outliers, correlations.",
          "Matplotlib & Seaborn: bar/line/hist/box/heatmap.",
          "Choosing the right chart and labelling best practices.",
          "Hands-on: build a compact EDA report with 5 useful visuals.",
        ],
      },
      {
        week: "Week 4 — Mini Project & Storytelling",
        details: [
          "Pick an India-relevant dataset (IPL, Railways, Banking, etc.).",
          "Define a question, explore, visualize, and summarise insights.",
          "Create a concise narrative using markdown + plots.",
          "Deliverable: 1 notebook + 1-page executive summary (PDF).",
        ],
      },
    ],
    lessons: [
      "AI & DS Basics — problems, value, and practical workflow.",
      "Python Quickstart — functions, loops, and files.",
      "Pandas I — loading/cleaning/tabular operations.",
      "Pandas II — joins/groupby/time series basics.",
      "Visualization — Matplotlib & Seaborn essentials.",
      "EDA — asking good questions and testing hypotheses.",
    ],
    labs: [
      "Notebook 1: Warm-up Python exercises.",
      "Notebook 2: Clean and join two CSVs; produce KPIs.",
      "Notebook 3: EDA with 5 plots + commentary.",
    ],
    project: {
      title: "Mini Project: India Open Data EDA",
      brief:
        "Choose a public dataset (e.g., IPL stats, rainfall, inflation, railway punctuality). Clean it, analyze it, and present 3–5 key insights with supporting visuals.",
      tasks: [
        "Define the problem: What decision could this data support?",
        "Load & clean data: handle missing values and bad types.",
        "Exploratory analysis: compute metrics and correlations.",
        "Visualize: pick the clearest charts to tell the story.",
        "Report: 1 notebook + 1-page executive summary.",
      ],
      deliverables: [
        "Jupyter notebook (.ipynb) with code and plots.",
        "Exported HTML or PDF of the notebook for viewing.",
        "One-page executive summary with insights and next steps.",
      ],
    },
    tools: [
      "Python 3.10+",
      "JupyterLab / VS Code + Jupyter extension",
      "Libraries: numpy, pandas, matplotlib, seaborn",
      "(Optional) plotly for interactive charts",
    ],
    readings: [
      "Pandas User Guide — Indexing, GroupBy, Merge/Join sections",
      "Matplotlib PyPlot tutorial — basic plotting patterns",
      "Seaborn tutorial — categorical & distribution plots",
      "‘The Visual Display of Quantitative Information’ (Tufte) — principles",
    ],
    assessment: [
      "Weekly exercises & labs — 40%",
      "Mini project quality (cleaning, analysis, visuals) — 40%",
      "Executive summary clarity and storytelling — 20%",
    ],
    faq: [
      {
        q: "Do I need advanced maths for this module?",
        a: "No. We focus on practical analysis, Python, and visual reasoning. Light statistics is introduced gently.",
      },
      {
        q: "Can I use Excel/Power BI instead?",
        a: "Yes for exploration, but you must submit a Python/Jupyter version to ensure coding proficiency.",
      },
      {
        q: "How big should my dataset be?",
        a: "Enough to answer a question meaningfully (typically 1K–100K rows). Focus on quality of insights over size.",
      },
    ],
  },

  // Lighter outlines for 2–4 so the page still works if users open them.
  2: {
    title: "Module 2: Applied Techniques",
    duration: "5 Weeks",
    overview:
      "Transform raw data into features, build strong visuals/dashboards, and collaborate with Git/GitHub.",
    lessons: [
      "Feature engineering, encoding, scaling",
      "Data visualization deep-dive (Seaborn/Plotly)",
      "APIs & databases for real-time data",
      "Git/GitHub workflows (branches, PRs)",
    ],
  },
  3: {
    title: "Module 3: Advanced ML Projects",
    duration: "6 Weeks",
    overview:
      "Supervised/unsupervised ML, evaluation, and a full industry-style project with reporting.",
    lessons: [
      "Regression & classification with scikit-learn",
      "Clustering & dimensionality reduction",
      "Metrics (accuracy/precision/recall/F1/ROC)",
      "Hyperparameter tuning and model comparison",
    ],
  },
  4: {
    title: "Module 4: Portfolio & Career Launch",
    duration: "4 Weeks",
    overview:
      "Polish your portfolio, refine your resume, and present a capstone that proves job-readiness.",
    lessons: [
      "Portfolio setup and curation",
      "Resume & LinkedIn for data roles",
      "Mock interviews & storytelling",
      "Capstone presentation",
    ],
  },
};

export default function ModuleDetail() {
  const { id } = useParams();
  const mod = MODULES[id];

  if (!mod) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600">
        <p>No module found.</p>
      </div>
    );
  }

  const isM1 = Number(id) === 1;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Top nav back */}
      <div className="max-w-6xl mx-auto px-6 py-6">
        <Link
          to="/roadmap/1"
          className="inline-flex items-center text-indigo-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Roadmap
        </Link>
      </div>

      {/* Header */}
      <section className="max-w-6xl mx-auto px-6 pb-2">
        <div className="bg-white shadow-sm rounded-2xl p-8 border border-gray-100">
          <h1 className="text-3xl font-bold text-indigo-700 mb-3 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            {mod.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
            <Clock className="w-4 h-4" />
            {mod.duration || "Self-paced"}
          </div>
          <p className="text-gray-700 leading-relaxed">{mod.overview}</p>
        </div>
      </section>

      {/* Deep content for Module 1 */}
      {isM1 ? (
        <section className="max-w-6xl mx-auto px-6 py-10 grid lg:grid-cols-3 gap-8">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Outcomes */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                What you’ll achieve
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {mod.outcomes.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>

            {/* Prerequisites */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Prerequisites
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {mod.prerequisites.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>

            {/* Week plan */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Week-by-week plan</h2>
              <div className="space-y-5">
                {mod.weekplan.map((w, i) => (
                  <div key={i} className="rounded-xl border p-4">
                    <h3 className="font-semibold text-indigo-700 mb-2">{w.week}</h3>
                    <ul className="list-disc pl-6 space-y-1 text-gray-700">
                      {w.details.map((d, j) => (
                        <li key={j}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Lessons */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Lessons</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {mod.lessons.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>

            {/* Labs */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Labs</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {mod.labs.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>

            {/* Project */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                🧠 {mod.project.title}
              </h2>
              <p className="text-gray-700 mb-4">{mod.project.brief}</p>
              <h3 className="font-semibold text-gray-900 mb-2">Tasks</h3>
              <ul className="list-disc pl-6 space-y-1 text-gray-700 mb-4">
                {mod.project.tasks.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
              <h3 className="font-semibold text-gray-900 mb-2">Deliverables</h3>
              <ul className="list-disc pl-6 space-y-1 text-gray-700">
                {mod.project.deliverables.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column */}
          <aside className="space-y-6">
            {/* Tools */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Wrench className="w-5 h-5 text-indigo-600" /> Tools you’ll use
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {mod.tools.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            {/* Readings */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" /> Recommended reading
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {mod.readings.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            {/* Assessment */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-indigo-600" /> Assessment
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {mod.assessment.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-600" /> FAQ
              </h3>
              <div className="space-y-4">
                {mod.faq.map((f, i) => (
                  <div key={i}>
                    <p className="font-medium text-gray-900">{f.q}</p>
                    <p className="text-gray-700">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>
      ) : (
        // Simple render for modules 2–4 so the page still looks clean if opened
        <section className="max-w-6xl mx-auto px-6 py-10">
          <div className="bg-white rounded-2xl p-8 shadow-sm border">
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">What’s inside</h2>
            <p className="text-gray-700 mb-6">{mod.overview}</p>
            {mod.lessons && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Key lessons</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  {mod.lessons.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
