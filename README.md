# AP Computer Science A · course site

A teacher-built course site for AP CS A. Each unit page has notes, code
examples, interactive walkthroughs, Python Tutor code traces, practice
problems, flashcards, and a quiz. The **FRQ section** focuses on the
five failure modes most students hit on free-response questions.

Built with **MkDocs + Material theme**. Hosted on **PythonAnywhere** via
a minimal Flask WSGI shim.

## Quick start

```sh
git clone https://github.com/<your-user>/AP-CS-A.git
cd AP-CS-A
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Author content with live reload

```sh
mkdocs serve
# open http://127.0.0.1:8000
```

Every Markdown edit hot-reloads the browser. This is the loop you'll
use to write Units 2–10.

### Build the static site

```sh
mkdocs build
```

Output goes to `./site/` (which is `.gitignore`'d — only the Markdown
sources are tracked).

### Run the Flask wrapper (same as PythonAnywhere will)

```sh
python flask_app.py
# open http://127.0.0.1:5001
```

## Project structure

```
AP-CS-A/
├── mkdocs.yml             # site config (nav, theme, extensions)
├── flask_app.py           # WSGI entry for PythonAnywhere
├── requirements.txt
├── docs/                  # Markdown sources
│   ├── index.md           # home / syllabus
│   ├── unit-01-primitives.md
│   ├── unit-02-objects.md ... unit-10-recursion.md
│   ├── frq/
│   │   ├── index.md
│   │   └── wordpair.md    # the Anatomy demo
│   ├── setup-replit.md
│   └── assets/
│       ├── css/custom.css # widget styling
│       └── js/
│           ├── widgets.js # flashcards, MC quiz, walkthrough
│           └── frq.js     # FRQ Anatomy logic
└── site/                  # mkdocs build output (gitignored)
```

## Authoring guide — how to add a unit

Copy `docs/unit-01-primitives.md` to the new unit's filename, then
overwrite the content. The page template includes:

1. **Learning objectives** (checkbox list)
2. **Notes** with section headers — `## 1.1`, `## 1.2`, ...
3. **Code examples** in fenced ` ```java ` blocks
4. **Replit buttons** — `<a class="replit-btn" href="https://replit.com/new/java" target="_blank">Try in Replit</a>`
5. **Interactive walkthrough** — `<div class="walkthrough" data-code="..." data-steps='[...]'></div>`
6. **Python Tutor embed** — paste the iframe with `lang=java` in the URL
7. **Practice problems** — `??? practice "Title"` admonitions
8. **Flashcards** — `<div class="flashcard-deck" data-cards='[...]'></div>`
9. **MC quiz** — `<div class="mc-quiz" data-questions='[...]'></div>`
10. **Common mistakes** — `!!! warning` admonitions

All custom widgets are documented inline in `docs/assets/js/widgets.js`.

## Deploying to PythonAnywhere

The first time:

1. PA Bash console: `git clone https://github.com/<you>/AP-CS-A.git`
2. `cd AP-CS-A && python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt`
3. `mkdocs build` (creates `site/`)
4. **Web tab → Add a new web app → Manual configuration → Python 3.10+**
5. **Virtualenv:** `/home/<your-user>/AP-CS-A/.venv`
6. **WSGI configuration file** — replace contents with:
   ```python
   import sys
   sys.path.insert(0, '/home/<your-user>/AP-CS-A')
   from flask_app import app as application
   ```
7. Hit the green **Reload** button.

Visit `https://<your-user>.pythonanywhere.com/`.

### Subsequent updates

Local:
```sh
git add -A && git commit -m "..." && git push
```

PythonAnywhere console:
```sh
cd ~/AP-CS-A && git pull && mkdocs build && touch /var/www/<your-user>_pythonanywhere_com_wsgi.py
```

The `mkdocs build` rebuilds `site/`. The `touch` triggers a no-downtime
WSGI reload.

## Roadmap

- **Phase 1A** (done): Site scaffold, Unit 1 fully built, WordPair FRQ
  Anatomy demo, casting/overflow interactive walkthrough.
- **Phase 1B** (next): Full FRQ toolkit — Pattern Library (6 archetypes),
  Spot-the-Bug gallery, Rubric Checklist reusable across every FRQ page.
- **Phase 2** (Jul–Aug): Write Units 2–10 (teacher's domain expertise).
- **Phase 3** (during semester): polish, fix bugs surfaced by students,
  add per-unit FRQ practice as topics get covered.
