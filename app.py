"""
Aplicação principal - Anuncie Aqui
Flask + Jinja2 + SQLite
"""
import os
import sqlite3
from flask import Flask, render_template, g

# Caminho do banco SQLite na raiz do projeto
basedir = os.path.abspath(os.path.dirname(__file__))
DATABASE = os.environ.get("DATABASE_PATH") or os.path.join(basedir, "app.db")

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-secret-change-in-production")


def get_db():
    if "db" not in g:
        g.db = sqlite3.connect(DATABASE)
        g.db.row_factory = sqlite3.Row
    return g.db


@app.teardown_appcontext
def close_db(exception=None):
    db = g.pop("db", None)
    if db is not None:
        db.close()


@app.route("/")
def index():
    return render_template("index.html")


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
