
# Career Guidance AI — Ultimate (React + Vite + Flask + SQLite + JWT + OpenAI)

**Why Ultimate?**
- 40+ **diverse** roadmaps (Arts, Commerce, Science, Technology, Healthcare, Public Sector, Vocational, Social)
- **AI chat counselor** using OpenAI (fallback when offline)
- **AI roadmap generation** endpoint `/api/roadmaps/generate`
- Roadmaps with **enroll + mark complete** (JWT)
- Resume builder: **TXT + PDF** (ReportLab)
- Resume → Company **matcher**
- Career **quiz** (wider categories)
- About, Contact, Dashboard
- Flask 3.x compatible; Vite proxy; SQLite auto-seeded

## Setup & Run

### 1) Backend
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt

# (optional, for real AI)
set OPENAI_API_KEY=sk-...   # Windows PowerShell: $env:OPENAI_API_KEY="sk-..."
# or export OPENAI_API_KEY=sk-... on macOS/Linux

python app.py
# → http://localhost:5174
```

### 2) Frontend (dev)
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173  (proxies /api to Flask)
```

### 3) Production (single port)
```bash
cd frontend && npm run build
cd ../backend && python app.py
# Open http://localhost:5174
```

### Notes
- If PDF download errors, make sure `reportlab` is installed (included) and server has permissions.
- If you don’t set `OPENAI_API_KEY`, AI will still reply with a helpful **fallback**.
- “Mark complete” requires sign-in (JWT).

## Structure
```
backend/
  app.py, requirements.txt
frontend/
  index.html, vite.config.js
  src/
    pages/ (Home, AI, Roadmaps, Resume, Quiz, About, Contact, Dashboard)
    services/ (api.js, auth.jsx)
    styles/global.css
```
