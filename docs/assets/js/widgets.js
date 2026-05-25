// Custom widgets for AP CS A course site.
// Scans the page for special data-attributes and turns them into interactive UI.
// All state per-widget; per-student progress stored in localStorage.
console.log("[AP-CS-A widgets] v1 loaded");

// ------------------------------------------------------------------
// Utilities

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

function readJSON(el, attr) {
  try {
    return JSON.parse(el.getAttribute(attr));
  } catch (e) {
    console.error("Bad JSON in", attr, "on", el, e);
    return null;
  }
}

function storageKey(scope, id) {
  return `apcs.${scope}.${id}`;
}

// ------------------------------------------------------------------
// Flashcards
// Markup:
//   <div class="flashcard-deck" data-id="unit01-vocab"
//        data-cards='[{"front":"int","back":"32-bit integer primitive"}, ...]'></div>

function initFlashcards() {
  for (const root of document.querySelectorAll(".flashcard-deck:not(.ready)")) {
    const cards = readJSON(root, "data-cards") || [];
    const id = root.dataset.id || "unnamed";
    if (cards.length === 0) {
      root.classList.add("empty", "ready");
      root.textContent = "(no cards yet)";
      continue;
    }
    let idx = 0;
    root.classList.add("ready");
    root.innerHTML = `
      <div class="flashcard-stage">
        <button class="flashcard-nav prev" aria-label="Previous">‹</button>
        <div class="flashcard" tabindex="0" role="button" aria-label="Tap to flip">
          <div class="flashcard-inner">
            <div class="flashcard-face flashcard-front">
              <div>
                <div class="term"></div>
                <div class="hint">tap · space to flip</div>
              </div>
            </div>
            <div class="flashcard-face flashcard-back"></div>
          </div>
        </div>
        <button class="flashcard-nav next" aria-label="Next">›</button>
      </div>
      <div class="flashcard-meter"></div>
    `;
    const cardEl = root.querySelector(".flashcard");
    const term = root.querySelector(".term");
    const back = root.querySelector(".flashcard-back");
    const meter = root.querySelector(".flashcard-meter");

    const render = () => {
      cardEl.classList.remove("flipped");
      term.innerHTML = cards[idx].front;
      back.innerHTML = cards[idx].back;
      meter.textContent = `${idx + 1} / ${cards.length}`;
    };

    cardEl.addEventListener("click", () => cardEl.classList.toggle("flipped"));
    cardEl.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        cardEl.classList.toggle("flipped");
      }
    });
    root.querySelector(".prev").addEventListener("click", () => {
      idx = (idx - 1 + cards.length) % cards.length;
      render();
    });
    root.querySelector(".next").addEventListener("click", () => {
      idx = (idx + 1) % cards.length;
      render();
    });
    render();
  }
}

// ------------------------------------------------------------------
// Multiple-choice quiz
// Markup:
//   <div class="mc-quiz" data-id="unit01-quiz"
//        data-questions='[{"q":"...","options":["A","B","C","D"],"answer":2,"explain":"..."}, ...]'></div>

function initMCQuizzes() {
  for (const root of document.querySelectorAll(".mc-quiz:not(.ready)")) {
    const qs = readJSON(root, "data-questions") || [];
    const id = root.dataset.id || "unnamed";
    if (qs.length === 0) {
      root.classList.add("ready");
      continue;
    }
    root.classList.add("ready");

    let curr = 0;
    let answered = new Array(qs.length).fill(null); // index of chosen option per q

    root.innerHTML = `
      <h4>Quick check (${qs.length} questions)</h4>
      <div class="question-text"></div>
      <div class="options"></div>
      <div class="explain" hidden></div>
      <div class="nav">
        <button class="prev">← Previous</button>
        <span class="meter"></span>
        <span class="score" hidden></span>
        <button class="next">Next →</button>
      </div>
    `;
    const qEl = root.querySelector(".question-text");
    const optsEl = root.querySelector(".options");
    const explainEl = root.querySelector(".explain");
    const meterEl = root.querySelector(".meter");
    const scoreEl = root.querySelector(".score");
    const prevBtn = root.querySelector(".prev");
    const nextBtn = root.querySelector(".next");

    const render = () => {
      const q = qs[curr];
      qEl.innerHTML = q.q;
      optsEl.innerHTML = "";
      explainEl.hidden = true;
      explainEl.textContent = "";
      const chosen = answered[curr];
      q.options.forEach((opt, i) => {
        const div = document.createElement("div");
        div.className = "option";
        div.dataset.idx = String(i);
        div.innerHTML = `<strong>${String.fromCharCode(65 + i)}.</strong> ${opt}`;
        if (chosen !== null) {
          div.classList.add("locked");
          if (i === q.answer) div.classList.add("correct");
          else if (i === chosen) div.classList.add("incorrect");
        }
        div.addEventListener("click", () => {
          if (answered[curr] !== null) return;
          answered[curr] = i;
          render();
        });
        optsEl.appendChild(div);
      });
      if (chosen !== null) {
        explainEl.hidden = false;
        const isCorrect = chosen === q.answer;
        explainEl.innerHTML =
          `<strong>${isCorrect ? "Correct" : "Not quite"}.</strong> ${q.explain || ""}`;
      }
      meterEl.textContent = `${curr + 1} / ${qs.length}`;
      const answeredCount = answered.filter((a) => a !== null).length;
      const correctCount = qs.reduce(
        (n, q, i) => n + (answered[i] === q.answer ? 1 : 0),
        0,
      );
      if (answeredCount === qs.length) {
        scoreEl.hidden = false;
        scoreEl.textContent = `Score: ${correctCount} / ${qs.length}`;
      } else {
        scoreEl.hidden = true;
      }
      prevBtn.disabled = curr === 0;
      nextBtn.disabled = curr === qs.length - 1;
    };
    prevBtn.addEventListener("click", () => {
      if (curr > 0) {
        curr--;
        render();
      }
    });
    nextBtn.addEventListener("click", () => {
      if (curr < qs.length - 1) {
        curr++;
        render();
      }
    });
    render();
  }
}

// ------------------------------------------------------------------
// Interactive walkthrough — narrated code stepper
// Markup:
//   <div class="walkthrough" data-id="overflow-demo"
//        data-title="Integer overflow"
//        data-code="line1\nline2\nline3"
//        data-steps='[{"highlight":[1],"title":"...","text":"..."}, ...]'></div>

function initWalkthroughs() {
  for (const root of document.querySelectorAll(".walkthrough:not(.ready)")) {
    const code = (root.dataset.code || "").split("\n");
    const steps = readJSON(root, "data-steps") || [];
    const title = root.dataset.title || "Walkthrough";
    if (steps.length === 0) {
      console.warn("Walkthrough with no steps:", root);
      continue;
    }
    root.classList.add("ready");
    root.innerHTML = `
      <div class="walkthrough-header">${escapeHtml(title)}</div>
      <div class="walkthrough-body">
        <pre class="walkthrough-code"></pre>
        <div class="walkthrough-narration">
          <div>
            <div class="walkthrough-step-title"></div>
            <div class="walkthrough-step-text"></div>
          </div>
          <div class="walkthrough-controls">
            <button class="prev" disabled>← Back</button>
            <span class="walkthrough-step-meter"></span>
            <button class="next">Next →</button>
          </div>
        </div>
      </div>
    `;
    const codeEl = root.querySelector(".walkthrough-code");
    const titleEl = root.querySelector(".walkthrough-step-title");
    const textEl = root.querySelector(".walkthrough-step-text");
    const meterEl = root.querySelector(".walkthrough-step-meter");
    const prev = root.querySelector(".prev");
    const next = root.querySelector(".next");

    let i = 0;
    const render = () => {
      const step = steps[i];
      const hl = new Set(step.highlight || []);
      codeEl.innerHTML = code
        .map((line, idx) => {
          const cls = hl.has(idx + 1) ? "line hl" : "line";
          return `<span class="${cls}">${escapeHtml(line) || " "}</span>`;
        })
        .join("\n");
      titleEl.textContent = step.title || `Step ${i + 1}`;
      textEl.innerHTML = step.text || "";
      meterEl.textContent = `Step ${i + 1} / ${steps.length}`;
      prev.disabled = i === 0;
      next.disabled = i === steps.length - 1;
    };
    prev.addEventListener("click", () => {
      if (i > 0) {
        i--;
        render();
      }
    });
    next.addEventListener("click", () => {
      if (i < steps.length - 1) {
        i++;
        render();
      }
    });
    render();
  }
}

// ------------------------------------------------------------------
// Rubric Checklist — reusable across every FRQ page.
// Markup:
//   <div class="rubric-widget"
//        data-id="wordpair-rubric"
//        data-items='[{"text":"Class is declared public","pts":1}, ...]'></div>

function initRubrics() {
  for (const root of document.querySelectorAll(".rubric-widget:not(.ready)")) {
    const items = readJSON(root, "data-items") || [];
    const id = root.dataset.id || "unnamed";
    if (items.length === 0) {
      console.warn("Rubric widget with no items:", root);
      continue;
    }
    root.classList.add("ready", "frq-rubric");

    const ul = document.createElement("ul");
    items.forEach((it, i) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <input type="checkbox" data-pts="${Number(it.pts || 1)}" />
        <span>${it.text}</span>
        <span class="pts">+${Number(it.pts || 1)}</span>
      `;
      ul.appendChild(li);
    });
    root.innerHTML = "";
    const heading = document.createElement("h3");
    const total = items.reduce((s, it) => s + Number(it.pts || 1), 0);
    heading.textContent = `Rubric — ${total} points`;
    root.appendChild(heading);
    root.appendChild(ul);

    const tally = document.createElement("div");
    tally.className = "score-tally";
    root.appendChild(tally);

    const update = () => {
      let got = 0, max = 0;
      for (const cb of root.querySelectorAll('input[type="checkbox"]')) {
        const p = Number(cb.dataset.pts || "1");
        max += p;
        if (cb.checked) got += p;
      }
      tally.textContent = `Self-graded score: ${got} / ${max}`;
    };
    root.addEventListener("change", (e) => {
      if (e.target.matches('input[type="checkbox"]')) update();
    });
    update();
  }
}

// ------------------------------------------------------------------
// Spot-the-Bug — show buggy code, MC on what's wrong, reveal explanation.
// Markup:
//   <div class="spot-the-bug"
//        data-id="bug-1"
//        data-title="What's wrong with this constructor?"
//        data-code="line1\nline2"
//        data-options='["option A","option B","option C","option D"]'
//        data-answer="1"
//        data-explain="..."></div>

function initSpotTheBug() {
  for (const root of document.querySelectorAll(".spot-the-bug:not(.ready)")) {
    const code = root.dataset.code || "";
    const title = root.dataset.title || "Spot the bug";
    const options = readJSON(root, "data-options") || [];
    const answer = Number(root.dataset.answer || 0);
    const explain = root.dataset.explain || "";
    if (options.length === 0) {
      console.warn("Spot-the-Bug with no options:", root);
      continue;
    }
    root.classList.add("ready");
    root.innerHTML = `
      <div class="stb-header">${escapeHtml(title)}</div>
      <pre class="stb-code"></pre>
      <div class="stb-prompt">What's the bug?</div>
      <div class="stb-options"></div>
      <div class="stb-explain" hidden></div>
    `;
    root.querySelector(".stb-code").textContent = code;
    const optsEl = root.querySelector(".stb-options");
    const explainEl = root.querySelector(".stb-explain");
    let locked = false;
    options.forEach((opt, i) => {
      const div = document.createElement("div");
      div.className = "stb-option";
      div.innerHTML = `<strong>${String.fromCharCode(65 + i)}.</strong> ${opt}`;
      div.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const correct = i === answer;
        for (const o of optsEl.querySelectorAll(".stb-option")) {
          o.classList.add("locked");
        }
        if (correct) div.classList.add("correct");
        else {
          div.classList.add("incorrect");
          optsEl.children[answer].classList.add("correct");
        }
        explainEl.hidden = false;
        explainEl.innerHTML =
          `<strong>${correct ? "Correct" : "Not quite"}.</strong> ${explain}`;
      });
      optsEl.appendChild(div);
    });
  }
}

// ------------------------------------------------------------------
// Boot — re-run on every page navigation (Material uses instant nav)

function initAll() {
  initFlashcards();
  initMCQuizzes();
  initWalkthroughs();
  initRubrics();
  initSpotTheBug();
}

if (window.document$) {
  // Material's instant-loading: subscribe to navigation events
  window.document$.subscribe(() => initAll());
} else {
  document.addEventListener("DOMContentLoaded", initAll);
}
