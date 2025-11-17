from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity

from dotenv import load_dotenv
import os, datetime

from extensions import db

# Load environment variables
load_dotenv()

from flask import Flask, request, jsonify, session
from flask_cors import CORS

# ✅ Create Flask app ONLY ONCE
app = Flask(__name__, static_folder="../frontend/dist", static_url_path="/")

# ✅ Secret key required for sessions
app.config["SECRET_KEY"] = "super-secret-key-123"
app.config["SESSION_TYPE"] = "filesystem"
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_COOKIE_SECURE"] = False
# Enable CORS
CORS(app, resources={
    r"/*": {
        "origins": [
            "http://localhost:5173",
            "http://127.0.0.1:5173"
        ]
    }
}, supports_credentials=True)

# Instance folder + DB setup
INSTANCE_PATH = os.path.join(os.path.dirname(__file__), "instance")
os.makedirs(INSTANCE_PATH, exist_ok=True)
DB_PATH = os.path.join(INSTANCE_PATH, "career_ultimate.db")

app.config["SQLALCHEMY_DATABASE_URI"] = f"sqlite:///{DB_PATH}"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["JWT_SECRET_KEY"] = "supersecretkey"

# Initialize extensions
db.init_app(app)
jwt = JWTManager(app)

from models import User, JobRecommendation

# Create DB tables
with app.app_context():
    db.create_all()

print("✅ Flask app and database configured successfully.")

from openai import OpenAI
import os, datetime, io, json, httpx, re
from pathlib import Path
try:
    from flask_migrate import Migrate
except ImportError:
    Migrate = None

 # loads the .env file

DB_PATH = os.path.join(os.path.dirname(__file__), "instance", "career_ultimate.db")


# =====================================================
# ================ PATHS & ENVIRONMENT ================
# =====================================================

print("🧠 OpenAI Key Loaded:", os.getenv("OPENAI_API_KEY")) 
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOGO_DIR = os.path.join(BASE_DIR, "data", "logos")
COURSES_PATH = os.path.join(BASE_DIR, "data", "courses.json")
DEEP_DIR = Path(BASE_DIR) / "data" / "deep"

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()

# =====================================================
# ================ APP CONFIGURATION ==================
# =====================================================

# Configure app



# Initialize extensions



# Set up migrations if available
if Migrate is not None:
    migrate = Migrate(app, db)


@app.route("/test-key")
def test_key():
    try:
        response = openai.models.list()
        return {"message": "✅ API key working!", "models_count": len(response.data)}
    except Exception as e:
        return {"error": str(e)}, 500

@app.get("/api/ping")
def ping():
    return jsonify({"ok": True})

@app.get("/api/categories")
def get_categories():
    return jsonify([
        {"id": 1, "name": "Web Development"},
        {"id": 2, "name": "AI & Data Science"},
        {"id": 3, "name": "Digital Marketing"},
        {"id": 4, "name": "Cybersecurity"},
    ])

@app.get("/api/stats")
def get_stats():
    return jsonify({
        "total_courses": 45,
        "total_students": 2300,
        "popular_category": "Web Development",
    })

# Initialize app once

# =====================================================
# ================ OPENAI CLIENT ======================
# =====================================================
_httpx = httpx.Client(timeout=60)
openai_client = OpenAI(api_key=OPENAI_API_KEY or None, http_client=_httpx) if OPENAI_API_KEY else None

# =====================================================
# ================ HELPER FUNCTIONS ===================
# =====================================================
def load_courses():
    """Load courses safely from JSON file. Never crash even if file is missing or invalid."""
    try:
        with open(COURSES_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            # Ensure it's a list and not empty
            if isinstance(data, list) and len(data) > 0:
                return data
            else:
                print("⚠️ courses.json is empty or not a list — using default data")
    except FileNotFoundError:
        print("⚠️ courses.json not found — using default data")
    except json.JSONDecodeError as e:
        print("⚠️ Invalid JSON in courses.json:", e)
    except Exception as e:
        print("⚠️ Unexpected error loading courses:", e)

    # ✅ Safe fallback: always return some default courses
    return [
        {
            "id": 1,
            "title": "Full-Stack Web Development",
            "description": "Build complete web apps using React and Flask.",
            "department": "Web Development",
            "difficulty": "Intermediate",
            "duration": "8 months",
            "skills_gained": ["React", "Flask", "SQL", "Git"]
        },
        {
            "id": 11,
            "title": "Data Science & Machine Learning",
            "description": "Master Python, Pandas, and AI with real-world projects.",
            "department": "AI & Data Science",
            "difficulty": "Advanced",
            "duration": "12 months",
            "skills_gained": ["Python", "Pandas", "Machine Learning", "Statistics"]
        }
    ]


def slugify(s: str) -> str:
    s = s.lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")

def course_slug(course):
    return course.get("slug") or slugify(course.get("title", ""))

# =====================================================
# ============ AI RESUME SKILL EXTRACTOR ==============
# =====================================================
def extract_skills_from_resume(resume_text: str):
    """
    Uses OpenAI to extract key skills and job roles from a resume text.
    Returns structured data with skills, tools, and suggested job roles.
    """
    if not openai_client:
        return {"skills": [], "roles": [], "note": "AI client not configured"}

    try:
        prompt = f"""
        You are an experienced HR recruiter. Analyze the following resume and extract:
        1. Technical and soft skills
        2. Tools, frameworks, and programming languages
        3. Top 3 suitable job roles in the tech industry
        Resume Text:
        ---
        {resume_text}
        ---
        Return as JSON with keys: skills, tools, roles.
        """

        res = openai_client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You analyze resumes and identify suitable tech jobs."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.5,
            max_tokens=600
        )

        text = res.choices[0].message.content.strip()
        try:
            data = json.loads(text)
        except Exception:
            data = {"skills": [], "tools": [], "roles": [], "raw_text": text}

        return data

    except Exception as e:
        print("AI skill extraction error:", e)
        return {"skills": [], "roles": [], "error": str(e)}

# =====================================================
# ================ DATABASE MODELS ====================
# =====================================================


class Roadmap(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(160), nullable=False)
    description = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(80), nullable=False)  # Technology/Data/Arts/...
    months = db.Column(db.String(40), nullable=True)
    modules_count = db.Column(db.Integer, default=0)
    courses_count = db.Column(db.Integer, default=0)
    difficulty = db.Column(db.String(40), default="Beginner")
    tags = db.Column(db.String(300), default="")  # comma-separated
    
    # Relationships
    modules = db.relationship('Module', backref='roadmap', lazy=True, cascade='all, delete-orphan')

class Module(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    roadmap_id = db.Column(db.Integer, db.ForeignKey('roadmap.id'), nullable=False)
    title = db.Column(db.String(160), nullable=False)
    order = db.Column(db.Integer, default=0)
    summary = db.Column(db.Text, default="")

    # Relationships
    lessons = db.relationship('Lesson', backref='module', lazy=True, cascade='all, delete-orphan')

class Lesson(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    module_id = db.Column(db.Integer, db.ForeignKey('module.id'), nullable=False)
    title = db.Column(db.String(160), nullable=False)
    order = db.Column(db.Integer, default=0)
    theory = db.Column(db.Text, default="")
    reading_minutes = db.Column(db.Integer, default=12)
    
class ContactMessage(db.Model):
    __tablename__ = "contact_messages"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    message = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)

    def __repr__(self):
        return f"<ContactMessage {self.name}>"


# =====================================================
# ================ BASIC COURSE ROUTES ================
# =====================================================

@app.get("/api/logo/<slug>.svg")
def serve_logo(slug):
    path = os.path.join(LOGO_DIR, f"{slug}.svg")
    if os.path.exists(path):
        return send_from_directory(LOGO_DIR, f"{slug}.svg")
    # fallback generic if not found
    return send_from_directory(LOGO_DIR, "generic.svg") if os.path.exists(os.path.join(LOGO_DIR, "generic.svg")) else ("", 404)


@app.get("/api/courses")
def get_courses():
    return jsonify(load_courses())

@app.get("/api/course/<int:course_id>")
def get_course(course_id):
    """Return a single course safely from the JSON file."""
    try:
        courses = load_courses()
        if not courses:
            return jsonify({"error": "No courses found"}), 404

        for c in courses:
            if int(c.get("id", 0)) == int(course_id):
                # Ensure all values are JSON-safe (no NoneType issues)
                clean_course = {k: (v if v is not None else "") for k, v in c.items()}
                return jsonify(clean_course)

        return jsonify({"error": "Course not found"}), 404

    except Exception as e:
        print(f"❌ Error loading course {course_id}: {e}")
        return jsonify({"error": str(e)}), 500


# =====================================================
# ================ DASHBOARD / STATS ==================
# =====================================================
@app.get("/api/stats")
def stats():
    """Return simple counts. Never crash."""
    try:
        return jsonify({
            "roadmaps": Roadmap.query.count(),
            "modules": Module.query.count(),
            "lessons": Lesson.query.count(),
            "users": User.query.count()
        })
    except Exception as e:
        print("stats error:", e)
        # fallback (0s) so frontend never breaks
        return jsonify({"roadmaps": 0, "modules": 0, "lessons": 0, "users": 0})

@app.get("/api/categories")
def categories():
    """List distinct roadmap categories. Provide safe fallback."""
    try:
        rows = db.session.query(Roadmap.category).distinct().all()
        cats = sorted([r[0] for r in rows if r and r[0]]) or ["Technology", "Data", "Commerce", "Arts", "Healthcare"]
        return jsonify(cats)
    except Exception as e:
        print("categories error:", e)
        return jsonify(["Technology", "Data", "Commerce", "Arts", "Healthcare"])

@app.get("/api/roadmaps")
def list_roadmaps():
    """Return a list of roadmaps, or details for a specific roadmap ID."""
    roadmap_id = request.args.get("id")

    try:
        # If a specific roadmap ID is provided
        if roadmap_id:
            roadmap = Roadmap.query.get(int(roadmap_id))
            if roadmap:
                modules = Module.query.filter_by(roadmap_id=roadmap.id).order_by(Module.order.asc()).all()
                module_list = []
                for m in modules:
                    lessons = Lesson.query.filter_by(module_id=m.id).order_by(Lesson.order.asc()).all()
                    lesson_list = [
                        {
                            "title": l.title,
                            "theory": l.theory or "",
                            "reading_minutes": l.reading_minutes,
                        }
                        for l in lessons
                    ]
                    module_list.append({
                        "title": m.title,
                        "summary": m.summary or "",
                        "lessons": lesson_list,
                    })

                return jsonify({
                    "id": roadmap.id,
                    "title": roadmap.title,
                    "description": roadmap.description,
                    "category": roadmap.category,
                    "months": roadmap.months,
                    "difficulty": roadmap.difficulty,
                    "courses_count": roadmap.courses_count,
                    "tags": roadmap.tags.split(",") if roadmap.tags else [],
                    "modules": module_list,
                    "modules_count": len(module_list),
                })

        # Otherwise, list all roadmaps
        q = (request.args.get("q", "") or "").lower()
        cat = request.args.get("category", "") or ""
        query = Roadmap.query
        if cat:
            query = query.filter(Roadmap.category == cat)
        rows = query.order_by(Roadmap.title.asc()).all()

        result = []
        for r in rows:
            hay = f"{(r.tags or '').lower()} {r.title.lower()} {r.description.lower()}"
            if q and q not in hay:
                continue

            modules = Module.query.filter_by(roadmap_id=r.id).order_by(Module.order.asc()).all()
            module_list = []
            for m in modules:
                lessons = Lesson.query.filter_by(module_id=m.id).order_by(Lesson.order.asc()).all()
                lesson_list = [
                    {
                        "title": l.title,
                        "theory": l.theory or "",
                        "reading_minutes": l.reading_minutes,
                    }
                    for l in lessons
                ]
                module_list.append({
                    "title": m.title,
                    "summary": m.summary or "",
                    "lessons": lesson_list,
                })

            result.append({
                "id": r.id,
                "title": r.title,
                "description": r.description,
                "category": r.category,
                "months": r.months,
                "difficulty": r.difficulty,
                "courses_count": r.courses_count,
                "tags": r.tags.split(",") if r.tags else [],
                "modules": module_list,
                "modules_count": len(module_list),
            })

        # Fallback data if DB is empty
        if not result:
            result = [
                {
                    "id": 1,
                    "title": "Full-Stack Web Development",
                    "description": "Build production-ready web apps with React, Flask, and SQL.",
                    "category": "Technology",
                    "months": "8–12 months",
                    "difficulty": "Intermediate",
                    "courses_count": 20,
                    "tags": ["React", "Flask", "SQL"],
                    "modules": [
                        {
                            "title": "Module 1: Web Development Fundamentals",
                            "summary": "Learn the foundations of web development",
                            "lessons": ["HTML & CSS Basics", "JavaScript Essentials", "Responsive Design"],
                        },
                        {
                            "title": "Module 2: Backend Development",
                            "summary": "Server-side programming with Flask",
                            "lessons": ["Python Basics", "Flask Framework", "Database Design"],
                        },
                    ],
                    "modules_count": 2,
                },
                {
                    "id": 2,
                    "title": "Data Science & Machine Learning",
                    "description": "Python, statistics, ML workflows, and deployment basics.",
                    "category": "Data",
                    "months": "10–14 months",
                    "difficulty": "Advanced",
                    "courses_count": 24,
                    "tags": ["Python", "Pandas", "ML"],
                    "modules": [
                        {
                            "title": "Module 1: Data Science Foundations",
                            "summary": "Core concepts and tools",
                            "lessons": ["Python for Data Science", "Statistics Basics", "Data Visualization"],
                        },
                        {
                            "title": "Module 2: Machine Learning",
                            "summary": "ML algorithms and implementations",
                            "lessons": ["Supervised Learning", "Model Evaluation", "Deep Learning Intro"],
                        },
                    ],
                    "modules_count": 2,
                },
            ]
        return jsonify(result)

    except Exception as e:
        print("list_roadmaps error:", e)
        return jsonify([]), 500

# =====================================================
# ============ SINGLE MODULE DETAIL ENDPOINT ==========
# =====================================================
@app.get("/api/module/<int:module_id>")
def get_module_detail(module_id):
    """Return detailed info for one specific module."""
    try:
        modules_data = [
            {
                "id": 1,
                "title": "Module 1: Core Foundations",
                "duration": "4 Weeks",
                "description": "This module introduces you to the fundamentals of AI and Data Science, including workflows, Python basics, and initial problem-solving skills.",
                "lessons": [
                    "Introduction to AI & Data Science",
                    "Understanding Data Pipelines",
                    "Hands-on: Python & Jupyter Basics",
                    "Mini Project: Exploratory Data Analysis"
                ],
                "objectives": [
                    "Understand AI/ML ecosystem",
                    "Build confidence with Python for data tasks",
                    "Learn to clean, analyze and visualize data"
                ],
                "mentor": {
                    "name": "Dr. Ananya Rao",
                    "title": "Lead Data Engineer • Infosys",
                    "experience": "10+ years in AI and training"
                }
            },
            {
                "id": 2,
                "title": "Module 2: Applied Techniques",
                "duration": "5 Weeks",
                "description": "Dive deeper into applying techniques such as feature engineering, model building, and business-focused data storytelling.",
                "lessons": [
                    "Working with Real Datasets",
                    "Feature Engineering Techniques",
                    "Visualization Dashboards with Power BI",
                    "Workshop: Building an ML Model"
                ],
                "objectives": [
                    "Hands-on with datasets",
                    "Develop ML pipelines",
                    "Understand model evaluation metrics"
                ],
                "mentor": {
                    "name": "Mr. Rahul Mehta",
                    "title": "Senior ML Engineer • TCS",
                    "experience": "8+ years in ML and analytics"
                }
            },
            {
                "id": 3,
                "title": "Module 3: Advanced Projects",
                "duration": "6 Weeks",
                "description": "Work on end-to-end case studies to create AI/ML solutions with real-world datasets and presentations.",
                "lessons": [
                    "Case Study 1: E-Commerce Data Prediction",
                    "Optimization Techniques",
                    "Team Collaboration & Presentation",
                    "Project Feedback Session"
                ],
                "objectives": [
                    "Design and deploy ML models",
                    "Gain teamwork and communication skills",
                    "Handle full AI project lifecycle"
                ],
                "mentor": {
                    "name": "Dr. Neha Sinha",
                    "title": "Senior Data Scientist • Capgemini",
                    "experience": "12+ years in Analytics & Consulting"
                }
            },
            {
                "id": 4,
                "title": "Module 4: Portfolio & Career Launch",
                "duration": "3 Weeks",
                "description": "Prepare for interviews, build your portfolio, and present your capstone project.",
                "lessons": [
                    "Resume Building & LinkedIn Optimization",
                    "Mock Technical Interviews",
                    "Capstone Project Showcase",
                    "Career Guidance Session"
                ],
                "objectives": [
                    "Create recruiter-ready portfolio",
                    "Gain interview confidence",
                    "Apply for internships effectively"
                ],
                "mentor": {
                    "name": "Ms. Priya Natarajan",
                    "title": "Career Coach • Ex-Accenture",
                    "experience": "9+ years in IT & Career Training"
                }
            }
        ]

        module = next((m for m in modules_data if m["id"] == module_id), None)
        if not module:
            return jsonify({"error": "Module not found"}), 404

        return jsonify(module)

    except Exception as e:
        print("get_module_detail error:", e)
        return jsonify({"error": str(e)}), 500






@app.get("/api/roadmaps/<int:id>")
def get_roadmap_by_id(id):
    # In real setup, you’d query DB or AI generator
    data = {
        5: {
            "id": 5,
            "title": "AI & ML",
            "description": "Comprehensive roadmap to master Artificial Intelligence and Machine Learning from scratch.",
            "months": "10–14 months",
            "difficulty": "Intermediate",
            "modules_count": 4,
            "modules": [
                {"title": "Module 1: Core Foundations"},
                {"title": "Module 2: Applied Techniques"},
                {"title": "Module 3: Advanced ML Projects"},
                {"title": "Module 4: Portfolio & Career Launch"}
            ]
        }
    }
    return jsonify(data.get(id, {"error": "No module found"}))


# =====================================================
# ✅ FIXED: AI Roadmap Generation Route
# =====================================================

@app.route("/api/roadmaps/generate", methods=["POST"])
def generate_roadmap():
    """
    Generate a detailed, real-world roadmap for a career (India-focused).
    Uses OpenAI if available; otherwise returns curated modules.
    Body: { "career": "Data Analyst", "months": "6–9 months" }
    """
    data = request.get_json() or {}
    career = (data.get("career") or "").strip()
    months = data.get("months") or "6–9 months"
    if not career:
        return jsonify({"error": "Missing 'career' field"}), 400

    # If OpenAI is configured, ask it for a structured roadmap
    if openai_client:
        try:
            prompt = f"""
            Create an India-focused, hands-on learning roadmap for: {career}.
            Target duration: {months}. Structure as JSON with fields:
            {{
              "title": "...",
              "description": "...",
              "months": "...",
              "modules": [
                {{
                  "title": "...",
                  "summary": "...",
                  "lessons": [
                    {{
                      "title": "...",
                      "theory": "200-300 words practical explanation",
                      "example": "India context example",
                      "project": "short hands-on task"
                    }}
                  ]
                }}
              ],
              "career_tips": ["...","..."]
            }}
            Keep tone practical, student-friendly, and India-first.
            """
            res = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "You are a career mentor for Indian students. You give practical, structured roadmaps."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.6,
                max_tokens=1600
            )
            text = res.choices[0].message.content

            # First try: parse the raw text as JSON
            try:
                obj = json.loads(text)
                return jsonify(obj)
            except Exception:
                # If raw parse fails, attempt to clean fenced json blocks then parse again
                    cleaned = text.strip()
                    cleaned = re.sub(r"^```(?:json)?", "", cleaned, flags=re.IGNORECASE).strip("` \n")
                    cleaned = re.sub(r"```$", "", cleaned).strip()

            try:
                    obj = json.loads(cleaned)
                    return jsonify(obj)
            except Exception:
                    # Couldn't parse; return as text fallback
                    return jsonify({
                        "title": f"{career} Roadmap (AI Generated)",
                        "description": cleaned,
                        "months": months,
                        "modules": [],
                        "career_tips": []
                    })
        except Exception as e:
            print("AI roadmap error:", e)



    # Fallback curated roadmaps (India)
    templates = {
        "full stack developer": {
            "title": "Full-Stack Developer — India Roadmap",
            "description": "Hands-on path using React + Flask/Node, DBs, CI/CD, and deployment on Indian-friendly cloud.",
            "months": months,
            "modules": [
                {
                    "title": "Foundations",
                    "summary": "HTML, CSS, JS, Git, VS Code, problem-solving",
                    "lessons": [
                        {"title":"HTML/CSS/JS refresh", "theory":"Layout, responsive grids, forms, basic JS.", "example":"Build a simple landing page for a local business.", "project":"Make a 3-page responsive site with a contact form."},
                        {"title":"Git & workflow", "theory":"Branching, PRs, reviews.", "example":"Simulate team PR review.", "project":"Create repo, branches, open PRs and merge."},
                    ]
                },
                {
                    "title": "Frontend (React)",
                    "summary": "Components, hooks, routing, state management",
                    "lessons": [
                        {"title":"React basics", "theory":"Components, props, state.", "example":"Todo app.", "project":"Build a dashboard with 3 widgets."},
                        {"title":"Routing & forms", "theory":"React Router v6 and forms.", "example":"Course catalog filters.", "project":"Add search + filter + localStorage save."},
                    ]
                },
                {
                    "title": "Backend (Flask/Node)",
                    "summary": "REST APIs, auth, SQL/NoSQL, testing",
                    "lessons": [
                        {"title":"Flask APIs", "theory":"Blueprints, JWT.", "example":"User login and protected routes.", "project":"Build /api/courses with CRUD + JWT."},
                        {"title":"DB integration", "theory":"SQLite/Postgres, migrations.", "example":"Models for Users/Courses.", "project":"Add enrollments & progress tracking."},
                    ]
                },
                {
                    "title": "DevOps & Deploy",
                    "summary": "Docker basics, CI, deployment",
                    "lessons": [
                        {"title":"Docker", "theory":"Dockerfile, images, containers.", "example":"Containerize Flask.", "project":"Create Dockerfile + docker-compose."},
                        {"title":"Deploy", "theory":"Railway/Render/AWS EC2.", "example":"Deploy for Indian users, add HTTPS.", "project":"Deploy demo, share link and metrics."},
                    ]
                }
            ],
            "career_tips": [
                "Target TCS/Infosys/Wipro/Accenture/Zoho; contribute to small OSS.",
                "Make a GitHub portfolio with 3 demo apps; add Loom walkthroughs.",
                "Apply via college TPO, LinkedIn, and referrals."
            ]
        },
        "data analyst": {
            "title": "Data Analyst — India Roadmap",
            "description": "Python, Pandas, SQL, Excel/Power BI, real datasets, and business storytelling.",
            "months": months,
            "modules": [
                {
                    "title":"Foundations",
                    "summary":"Python, Jupyter, Pandas basics, data cleaning",
                    "lessons":[
                        {"title":"Setup & Python", "theory":"Install Anaconda/Miniconda, basics.", "example":"Read CSVs.", "project":"Clean a public India dataset (Aadhaar, IRCTC, etc.)."},
                        {"title":"EDA & Viz", "theory":"EDA patterns, plots.", "example":"Power cuts data.", "project":"EDA notebook + PPT story."},
                    ]
                },
                {
                    "title":"SQL & BI",
                    "summary":"SQL queries and visual dashboards",
                    "lessons":[
                        {"title":"SQL practice", "theory":"SELECT/JOIN/GROUP BY.", "example":"Retail sales DB.", "project":"Top 5 insights with SQL screenshots."},
                        {"title":"Power BI", "theory":"Data model, DAX basics.", "example":"District-wise KPI dashboard.", "project":"Publish a Power BI report."},
                    ]
                },
                {
                    "title":"Projects & Careers",
                    "summary":"Portfolio, resume, mock interviews",
                    "lessons":[
                        {"title":"Portfolio", "theory":"Choose 3 projects.", "example":"BFSI churn, Retail sales, Logistics delay.", "project":"Publish 3 repos + 3 short videos."},
                        {"title":"Interviews", "theory":"Case-based Qs.", "example":"Explain your EDA logic.", "project":"Mock interview with a friend."},
                    ]
                }
            ],
            "career_tips":[
                "Target Mu Sigma, Fractal, Tiger Analytics, Tredence, Accenture.",
                "Do Google Data Analytics, IBM DS basics.",
                "Publish dashboards and stories on LinkedIn."
            ]
        }
    }

    key = career.lower().strip()
    picked = None
    for k, v in templates.items():
        if k in key:
            picked = v; break
    if not picked:
        picked = {
            "title": f"{career} — India Roadmap",
            "description": f"Hands-on path for {career} with practical, small projects and Indian context.",
            "months": months,
            "modules": [
                {"title":"Foundations","summary":"Core terms and tools","lessons":[
                    {"title":"Basics","theory":"Definitions and value.","example":"Local sector example.","project":"Build a tiny demo."},
                    {"title":"Tools","theory":"Install and test.","example":"Free-tier tools.","project":"Record a 1-min demo."}
                ]},
                {"title":"Intermediate","summary":"Projects and patterns","lessons":[
                    {"title":"Project 1","theory":"Scoping and trade-offs.","example":"Constraint-driven build.","project":"Ship v1 and collect feedback."},
                    {"title":"Project 2","theory":"Improve reliability.","example":"Measure outcomes.","project":"Compare before/after KPIs."}
                ]},
                {"title":"Careers","summary":"Portfolio and interviews","lessons":[
                    {"title":"Portfolio","theory":"Artifacts that matter.","example":"Indian recruiters’ expectations.","project":"3 repos + 2 short videos."},
                    {"title":"Interview","theory":"Behavioral + case-based.","example":"Explain decisions.","project":"Mock interview and notes."}
                ]}
            ],
            "career_tips":[
                "Target India recruiters and publish artifacts.",
                "Use referrals, TPO, LinkedIn, Internshala."
            ]
        }
    return jsonify(picked)



# =====================================================
# ================ AUTHENTICATION =====================
# =====================================================
@app.post("/api/auth/register")
def register():
    data = request.get_json() or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not name or not email or not password:
        return jsonify({"error": "Missing fields"}), 400

    # unique email check
    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Email already registered"}), 409

    u = User(name=name, email=email, password=password)  # plaintext to match your login
    db.session.add(u)
    db.session.commit()

    token = create_access_token(identity=u.id, expires_delta=datetime.timedelta(days=7))
    return jsonify({"token": token, "user": {"id": u.id, "name": u.name, "email": u.email}})


@app.post("/api/auth/login")
def login():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    u = User.query.filter_by(email=email, password=password).first()
    if not u:
        return jsonify({"error": "Invalid credentials"}), 401

    token = create_access_token(identity=u.id, expires_delta=datetime.timedelta(days=7))
    return jsonify({"token": token, "user": {"id": u.id, "name": u.name, "email": u.email}})

@app.get("/api/me")
@jwt_required()
def me():
    uid = get_jwt_identity()
    u = User.query.get(uid)
    return jsonify({"id": u.id, "name": u.name, "email": u.email})

# =====================================================
# ============== PROGRESS API ENDPOINTS ===============
# =====================================================
from flask import jsonify, request

@app.route("/api/progress/<int:user_id>", methods=["GET"])
def get_progress(user_id):
    progress = Progress.query.filter_by(user_id=user_id).first()
    if not progress:
        # create a blank progress record if none exists
        progress = Progress(user_id=user_id)
        db.session.add(progress)
        db.session.commit()
    return jsonify({
        "classes": progress.classes,
        "quizzes": progress.quizzes,
        "projects": progress.projects,
        "results": progress.results,
       
    })



@app.route("/api/progress/<int:user_id>", methods=["PUT"])
def save_progress(user_id):
    data = request.get_json()
    print(f"Received progress update for user {user_id}: {data}")

    progress = Progress.query.filter_by(user_id=user_id).first()
    if not progress:
        progress = Progress(user_id=user_id)
        db.session.add(progress)

    # ✅ Update values safely
    progress.classes = data.get("classes", progress.classes)
    progress.quizzes = data.get("quizzes", progress.quizzes)
    progress.projects = data.get("projects", progress.projects)
    progress.results = data.get("results", progress.results)

    db.session.commit()

    return jsonify({"message": "Progress updated successfully!"}), 200




# =====================================================
# ================ USER PROGRESS MODEL =================
# =====================================================
class Progress(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    classes = db.Column(db.Integer, default=0)
    quizzes = db.Column(db.Integer, default=0)
    projects = db.Column(db.Integer, default=0)
    results = db.Column(db.Integer, default=0)
    recordings = db.Column(db.Integer, default=0)

    user = db.relationship("User", backref=db.backref("progress", lazy=True))


# =====================================================
# ================ QUIZ ENDPOINTS =====================
# =====================================================
@app.get("/api/quiz/questions")
def get_quiz_questions():
    quiz_data = [
        {
            "id": 1,
            "question": "Which field deals with analyzing data and predicting future trends?",
            "options": ["Web Development", "Data Science", "Cyber Security", "Networking"],
            "answer": "Data Science",
        },
        {
            "id": 2,
            "question": "Which programming language is most used for Machine Learning?",
            "options": ["C", "Java", "Python", "Ruby"],
            "answer": "Python",
        },
    ]
    return jsonify(quiz_data)

@app.post("/api/quiz/score")
def calculate_quiz_score():
    data = request.get_json() or {}
    user_answers = data.get("answers", [])
    correct_answers = {1: "Data Science", 2: "Python"}
    score = sum(1 for qid, ans in enumerate(user_answers, start=1) if correct_answers.get(qid) == ans)
    return jsonify({"score": score, "total": len(correct_answers)})

# =====================================================
# ============ DEEP COURSE CONTENT ROUTES =============
# =====================================================
@app.get("/api/course/<int:course_id>/toc")
def course_toc(course_id):
    """Return table of contents for a course (list of chapters)."""
    courses = load_courses()
    course = next((c for c in courses if c.get("id") == course_id), None)
    if not course:
        return jsonify({"error": "Course not found"}), 404

    cslug = course_slug(course)
    cdir = DEEP_DIR / cslug
    toc = []
    if cdir.exists():
        for p in sorted(cdir.glob("*.md")):
            base = p.stem
            m = re.match(r"(\d{3})-(.+)", base)
            if m:
                idx, raw = m.groups()
                title = raw.replace("-", " ").title()
            else:
                idx = "999"
                title = base.replace("-", " ").title()
            toc.append({"index": int(idx), "file": p.name, "title": title})
    return jsonify({"course_id": course_id, "slug": cslug, "chapters": toc})

@app.get("/api/course/<int:course_id>/section")
def course_section(course_id):
    """Return a single chapter by file or by index."""
    courses = load_courses()
    course = next((c for c in courses if c.get("id") == course_id), None)
    if not course:
        return jsonify({"error": "Course not found"}), 404

    cslug = course_slug(course)
    cdir = DEEP_DIR / cslug
    if not cdir.exists():
        return jsonify({"title": "No Content", "markdown": "# No deep content yet for this course."})

    file = request.args.get("file")
    n = request.args.get("n", type=int)

    files = sorted(cdir.glob("*.md"))

    def title_from(p):
        base = p.stem
        m = re.match(r"(\d{3})-(.+)", base)
        if m:
            _, raw = m.groups()
            return raw.replace("-", " ").title()
        return base.replace("-", " ").title()

    target = None
    if file:
        target = cdir / file
    elif n and 1 <= n <= len(files):
        target = files[n - 1]
    elif files:
        target = files[0]

    if not target or not target.exists():
        return jsonify({"error": "Chapter not found"}), 404

    md = target.read_text(encoding="utf-8")
    return jsonify({
        "title": title_from(target),
        "markdown": md,
        "file": target.name,
        "index": files.index(target) + 1,
        "total": len(files)
    })

# =====================================================
# ================ AI CHAT (optional) =================
# =====================================================
# =====================================================
# ================ AI CHAT (optional) =================
# =====================================================
@app.post("/api/chat")
def chat_ai():
    import traceback
    data = request.get_json() or {}
    message = (data.get("message") or "").strip()
    session_id = data.get("session", "default")

    if not message:
        return jsonify({"reply": "Please type a message."})

    # 🧠 Initialize session memory
    if "chat_memory" not in globals():
        globals()["chat_memory"] = {}
    if session_id not in globals()["chat_memory"]:
        globals()["chat_memory"][session_id] = [
            {"role": "user", "parts": "You are CareerNavigator AI, a friendly and knowledgeable career counselor for students."}
        ]

    globals()["chat_memory"][session_id].append({"role": "user", "parts": message})

    try:
        # ✅ OpenAI Chat Integration
        if openai_client:
            client = openai_client
        else:
            from openai import OpenAI
            client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

        try:
            # 🧠 Create chat messages
            messages = [
                {"role": "system", "content": "You are CareerNavigator AI, a friendly and knowledgeable career counselor for students."},
                {"role": "user", "content": message}
            ]

            # 🧩 Call OpenAI API
            res = client.chat.completions.create(
                model="gpt-4o-mini",  # or use "gpt-3.5-turbo" if you prefer
                messages=messages,
                temperature=0.6,
                max_tokens=600
            )

            reply = res.choices[0].message.content.strip()

        except Exception as e:
            print("OpenAI Chat Error:", e)
            reply = "I'm having trouble connecting to OpenAI right now. Please try again later."

        # store the bot reply
        globals()["chat_memory"][session_id].append({"role": "model", "parts": reply})

        return jsonify({
            "reply": reply,
            "provider": "openai",
            "session": session_id
        })

    except Exception as e:
        print("⚠️ Chat Error:", e)
        traceback.print_exc()
        return jsonify({
            "reply": "Unexpected error. Please try again later.",
            "provider": "error"
        }), 500





# =====================================================
# ================ SERVE FRONTEND =====================
# =====================================================
@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_spa(path):
    dist_dir = app.static_folder
    index_path = os.path.join(dist_dir, "index.html")
    if path and os.path.exists(os.path.join(dist_dir, path)):
        return send_from_directory(dist_dir, path)
    if os.path.exists(index_path):
        return send_from_directory(dist_dir, "index.html")
    return jsonify({"message": "Frontend not built yet. Run Vite dev server."})



@app.get("/api/module/<int:id>")
def get_module(id):
    modules = {
        1: {"id": 1, "title": "Module 1: Core Foundations", "duration": "4 Weeks"},
        2: {"id": 2, "title": "Module 2: Applied Techniques", "duration": "5 Weeks"},
        3: {"id": 3, "title": "Module 3: Advanced ML Projects", "duration": "6 Weeks"},
        4: {"id": 4, "title": "Module 4: Portfolio & Career Launch", "duration": "4 Weeks"},
    }
    return jsonify(modules.get(id, {"error": "Module not found"}))


# =====================================================
# ============ AI RESUME JOB MATCH ROUTE ==============
# =====================================================

@app.route("/api/resume/jobmatch", methods=["POST"])
def jobmatch_route():
    try:
        data = request.get_json(silent=True) or {}
        resume_text = (data.get("resume") or "").strip()

        if not resume_text:
            return jsonify({"error": "Resume text is empty"}), 400

        # 🧠 If OpenAI client available, use AI to match jobs
        if openai_client:
            prompt = f"""
            You are an AI career advisor for Indian students.
            Analyze the resume or skill list below and output:
            - Key skills
            - Relevant job roles in India
            - Recommended tools or frameworks
            - Top 3 job matches with match scores and descriptions.

            Resume or Skills:
            {resume_text}

            Respond in pure JSON format (no text outside JSON):
            {{
                "skills": ["Python", "React", "Flask"],
                "roles": ["Full Stack Developer", "Backend Engineer"],
                "tools": ["Git", "VS Code", "Postman"],
                "matches": [
                    {{
                        "title": "Full Stack Developer",
                        "match_score": "92%",
                        "matched_skills": ["Python", "Flask", "React"],
                        "description": "Build end-to-end web applications using Flask and React."
                    }},
                    {{
                        "title": "Backend Developer",
                        "match_score": "87%",
                        "matched_skills": ["Python", "Flask", "SQL"],
                        "description": "Develop REST APIs and manage databases."
                    }}
                ]
            }}
            """

            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "You are a structured, JSON-only career recommender."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.6,
                max_tokens=800
            )

            text = response.choices[0].message.content.strip()

            try:
                cleaned = text.strip().strip("`").replace("json", "")
                ai_result = json.loads(cleaned)
                return jsonify({
                    "message": "AI-based job recommendations generated successfully",
                    **ai_result
                }), 200

            except Exception as e:
                print("⚠️ JSON Parse Error:", e)
                return jsonify({
                    "message": "AI response could not be parsed correctly.",
                    "raw_output": text
                }), 200

        # 🧩 Fallback when no OpenAI key
        else:
            return jsonify({
                "message": "Sample job recommendations (OpenAI not configured)",
                "skills": ["Python", "Flask", "React", "SQL", "Git"],
                "roles": ["Full Stack Developer", "Backend Engineer"],
                "tools": ["VS Code", "GitHub", "Postman"],
                "matches": [
                    {
                        "title": "Full Stack Developer",
                        "match_score": "92%",
                        "matched_skills": ["Python", "Flask", "React"],
                        "description": "Develop end-to-end applications using Flask and React."
                    },
                    {
                        "title": "Backend Engineer",
                        "match_score": "85%",
                        "matched_skills": ["Python", "SQL"],
                        "description": "Create APIs and database schemas for web applications."
                    }
                ]
            }), 200

    except Exception as e:
        print("AI JobMatch error:", e)
        return jsonify({"error": str(e)}), 500






@app.route("/api/resume/save_jobmatch", methods=["POST"])
@jwt_required(optional=True)
def save_jobmatch():
    try:
        uid = get_jwt_identity()
        data = request.get_json() or {}
        resume_text = (data.get("resume") or "").strip()
        ai_result = data.get("ai_result", {})

        if not resume_text:
            return jsonify({"error": "Resume is empty"}), 400

        rec = JobRecommendation(
            user_id=uid,
            resume_text=resume_text,
            skills=json.dumps(ai_result.get("skills", [])),
            roles=json.dumps(ai_result.get("roles", [])),
            tools=json.dumps(ai_result.get("tools", [])),
            matches=ai_result.get("matches", [])
        )
        db.session.add(rec)
        db.session.commit()

        return jsonify({"message": "Job recommendations saved successfully!", "id": rec.id}), 200
    except Exception as e:
        print("save_jobmatch error:", e)
        return jsonify({"error": str(e)}), 500


# ✅ History endpoint
@app.route("/api/resume/history", methods=["GET"])
@jwt_required()
def get_resume_history():
    uid = get_jwt_identity()
    recs = JobRecommendation.query.filter_by(user_id=uid)\
        .order_by(JobRecommendation.created_at.desc()).all()

    data = []
    for r in recs:
        data.append({
            "id": r.id,
            "created_at": r.created_at.isoformat(),
            "skills": json.loads(r.skills or "[]"),
            "roles": json.loads(r.roles or "[]"),
            "tools": json.loads(r.tools or "[]"),
            "matches": r.matches or []
        })
    return jsonify(data), 200


@app.route("/api/resume/feedback", methods=["POST"])
@jwt_required(optional=True)
def resume_feedback():
    data = request.get_json() or {}
    resume_text = (data.get("resume") or "").strip()

    if not resume_text:
        return jsonify({"error": "Resume text is empty"}), 400

    if not openai_client:
        # fallback when no OpenAI key
        return jsonify({
            "feedback": [
                "Add measurable achievements (e.g., improved performance by X%).",
                "Include relevant skills aligned with your target role.",
                "Keep resume under two pages and use consistent formatting."
            ],
            "provider": "offline"
        }), 200

    try:
        prompt = f"""
        Analyze the following resume text and suggest improvements.
        Return feedback as 4–6 concise bullet points focusing on:
        - Missing skills or certifications
        - Clarity and grammar
        - Impact verbs and quantifiable results
        - Format & structure
        - ATS (Applicant Tracking System) readiness

        Resume text:
        {resume_text}
        """

        res = openai_client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are an expert career coach specializing in resume optimization."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.5,
            max_tokens=400
        )

        text = res.choices[0].message.content.strip()
        feedback_points = [
            line.strip("• ").strip()
            for line in text.split("\n") if line.strip()
        ]

        return jsonify({
            "feedback": feedback_points,
            "provider": "openai"
        }), 200

    except Exception as e:
        print("resume_feedback error:", e)
        return jsonify({
            "error": str(e),
            "feedback": [
                "Try using strong action verbs like Developed, Designed, Managed.",
                "Quantify achievements wherever possible."
            ]
        }), 500
import traceback, time, json

@app.route("/api/ai/advisor", methods=["POST"])
def ai_advisor():
    try:
        data = request.get_json() or {}
        resume = (data.get("resume") or "").strip()
        goal = (data.get("goal") or "").strip().lower()

        if not resume and not goal:
            return jsonify({"error": "Please provide either a resume or a goal."}), 400

        start = time.time()

        # 🧠 Use OpenAI if available
        if openai_client:
            try:
                prompt = f"""
                You are an Indian AI career advisor.
                Resume summary:
                {resume}

                Career goal:
                {goal}

                Suggest:
                - 3 ideal job roles
                - 5 skills to learn next
                - 3 online courses (name + platform)
                - 2-line personalized advice
                Return valid JSON only:
                {{
                  "roles": [...],
                  "skills_to_learn": [...],
                  "courses": [...],
                  "advice": "..."
                }}
                """

                res = openai_client.chat.completions.create(
                    model="gpt-4o-mini",
                    messages=[
                        {"role": "system", "content": "You are a concise, factual AI career mentor."},
                        {"role": "user", "content": prompt}
                    ],
                    temperature=0.6,
                    max_tokens=700,
                )

                text = res.choices[0].message.content.strip()

                try:
                    parsed = json.loads(text)
                except Exception:
                    # handle non-JSON response gracefully
                    cleaned = text.replace("```json", "").replace("```", "").strip()
                    parsed = json.loads(cleaned)

                parsed["response_time"] = round(time.time() - start, 2)
                return jsonify(parsed), 200

            except Exception as e:
                print("⚠️ OpenAI error, using fallback:", e)
                traceback.print_exc()

        # 🧩 2️⃣ Local fallback (if AI fails or API key missing)
        response = {
            "roles": [
                "AI Engineer",
                "Machine Learning Engineer",
                "Full Stack Developer"
            ],
            "skills_to_learn": [
                "Python",
                "TensorFlow / PyTorch",
                "Machine Learning Algorithms",
                "Deep Learning (CNNs, RNNs)",
                "Model Deployment (Flask / FastAPI)"
            ],
            "courses": [
                {"name": "Machine Learning by Andrew Ng", "platform": "Coursera"},
                {"name": "Deep Learning Specialization", "platform": "Coursera"},
                {"name": "AI for Everyone", "platform": "Coursera"}
            ],
            "advice": (
                "Build small AI or web projects and post them on GitHub. "
                "Focus on practical implementation and consistent learning."
            ),
            "response_time": round(time.time() - start, 2)
        }
        return jsonify(response), 200

    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": f"Server error: {str(e)}"}), 500



@app.route("/api/contact", methods=["POST"])
def contact():
    try:
        data = request.get_json() or {}
        name = data.get("name")
        email = data.get("email")
        message = data.get("message")

        if not name or not email or not message:
            return jsonify({"error": "All fields are required"}), 422

        # ✅ Save to database
        new_msg = ContactMessage(name=name, email=email, message=message)
        db.session.add(new_msg)
        db.session.commit()

        print(f"📩 Saved message from {name} ({email})")
        return jsonify({
            "status": "success",
            "message": f"Thanks {name}, your message has been saved!"
        }), 200

    except Exception as e:
        print("❌ Contact error:", e)
        return jsonify({"error": str(e)}), 500
    
    
    # =====================================================
# ============ QUIZ RECOMMENDATION (XALIUS) ===========
# =====================================================
import joblib
import traceback
from flask import request, jsonify
import os

# Path to your model
MODEL_PATH = os.path.join(os.path.dirname(__file__), "project_xalius", "career_model.pkl")

# Load the model once when app starts


@app.post("/api/quiz/recommend")
def quiz_recommend():
    """
    This endpoint accepts quiz data (answers or skill scores)
    and uses the Xalius ML model to recommend a career.
    """
    try:
        data = request.get_json() or {}
        print("Received quiz data:", data)

        # Example: expecting features list or dict
        features = data.get("features") or data.get("answers")

        if not features:
            return jsonify({"error": "No input data provided"}), 400

        if not xalius_model:
            return jsonify({"error": "Model not loaded"}), 500

        # 🔹 Run prediction (adjust if your model expects specific format)
        prediction = xalius_model.predict([features])
        result = str(prediction[0])

        return jsonify({
            "career_recommendation": result,
            "model": "Xalius",
            "status": "success"
        }), 200

    except Exception as e:
        print("❌ Quiz Recommendation Error:", e)
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500



# --- END: Career Assessment route (STEP 1) ---

# =====================================================
# ================ RUN APPLICATION ====================
# =====================================================
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5174, debug=True)

   