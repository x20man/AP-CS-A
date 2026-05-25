"""WSGI entry point for the AP CS A course site on PythonAnywhere.

MkDocs builds the static site into ./site/. Flask just hands files back
from that directory. Run `mkdocs build` once after every git pull.
"""

from pathlib import Path

from flask import Flask, abort, send_from_directory

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site"

app = Flask(__name__)


def _safe_join(filename: str) -> Path:
    """Resolve a request path under SITE and reject traversal attempts."""
    target = (SITE / filename).resolve()
    if SITE not in target.parents and target != SITE:
        abort(403)
    return target


@app.route("/")
def index():
    return send_from_directory(SITE, "index.html")


@app.route("/<path:filename>")
def serve(filename: str):
    target = _safe_join(filename)
    # Trailing-slash directories: serve dir/index.html
    if target.is_dir():
        idx = target / "index.html"
        if idx.is_file():
            return send_from_directory(SITE, str(idx.relative_to(SITE)))
        abort(404)
    if not target.is_file():
        abort(404)
    return send_from_directory(SITE, filename)


if __name__ == "__main__":
    # Local dev: serves the MkDocs build at http://127.0.0.1:5001/
    # (Use `mkdocs serve` for live-reload during authoring instead.)
    app.run(host="127.0.0.1", port=5001, debug=True)
