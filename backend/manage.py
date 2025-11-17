from app import app, db  # import app and db directly
from flask_migrate import Migrate

# ✅ Initialize migrations
migrate = Migrate(app, db)

# No need to import Course separately; app already loads it.
if __name__ == "__main__":
    app.run(debug=True)
