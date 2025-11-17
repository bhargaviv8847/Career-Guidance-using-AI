# backend/extensions.py
from flask_sqlalchemy import SQLAlchemy

# create the DB instance *without* binding it to an app here
db = SQLAlchemy()
