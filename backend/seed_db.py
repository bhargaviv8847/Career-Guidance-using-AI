# backend/seed_db.py
import json, os
from pathlib import Path
from app import app, db, Roadmap, Module, Lesson

BASE_DIR = Path(os.path.dirname(os.path.abspath(__file__)))
DATA = BASE_DIR / "data" / "seed_roadmaps.json"

def run():
    with app.app_context():
        if not DATA.exists():
            print("Missing:", DATA); return
        items = json.loads(DATA.read_text(encoding="utf-8"))
        created = 0
        for r in items:
            if Roadmap.query.filter_by(title=r["title"]).first():
                continue
            row = Roadmap(
                title=r["title"], description=r["description"], category=r["category"],
                months=r.get("months",""), difficulty=r.get("difficulty","Beginner"),
                tags=",".join(r.get("tags",[]))
            )
            db.session.add(row); db.session.flush()
            mod_order = 1
            total_lessons = 0
            for m in r.get("modules", []):
                mod = Module(roadmap_id=row.id, title=m["title"], order=mod_order, summary=m.get("summary",""))
                db.session.add(mod); db.session.flush(); mod_order += 1
                les_order = 1
                for les in m.get("lessons", []):
                    L = Lesson(module_id=mod.id, title=les["title"], order=les_order, theory=les.get("theory",""), reading_minutes=15)
                    db.session.add(L); les_order += 1; total_lessons += 1
            row.modules_count = len(r.get("modules", []))
            row.courses_count = total_lessons
            db.session.add(row); created += 1
        db.session.commit()
        print(f"Seeded {created} new roadmaps.")

if __name__ == "__main__":
    run()
