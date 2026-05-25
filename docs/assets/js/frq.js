// FRQ Anatomy widget — pseudocode-first textarea + rubric checklist.
console.log("[AP-CS-A FRQ] v1 loaded");

function initFrqAnatomy() {
  const pseudoEl = document.getElementById("frq-pseudocode");
  const javaEl = document.getElementById("frq-java");
  const javaLock = document.getElementById("frq-java-lock");
  const progressEl = document.getElementById("frq-pseudocode-progress");
  const revealBtn = document.getElementById("frq-reveal-btn");
  const solutionEl = document.getElementById("frq-solution");
  const rubricEl = document.getElementById("frq-rubric");

  if (!pseudoEl) return; // not on an FRQ page

  // --- Pseudocode unlock gate -----------------------------------
  const MIN_PSEUDO = 50;
  const updateLock = () => {
    const n = pseudoEl.value.trim().length;
    progressEl.textContent = `${n} / ${MIN_PSEUDO} characters`;
    if (n >= MIN_PSEUDO) {
      javaLock.classList.remove("frq-locked");
      revealBtn.disabled = false;
    } else {
      javaLock.classList.add("frq-locked");
      revealBtn.disabled = true;
    }
  };
  pseudoEl.addEventListener("input", updateLock);
  updateLock();

  // --- Solution reveal ------------------------------------------
  revealBtn.addEventListener("click", () => {
    solutionEl.hidden = false;
    revealBtn.disabled = true;
    revealBtn.textContent = "Solution revealed ↓";
    solutionEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // --- Rubric checklist -----------------------------------------
  if (rubricEl) {
    const tally = document.createElement("div");
    tally.className = "score-tally";
    rubricEl.appendChild(tally);

    const updateTally = () => {
      const checks = rubricEl.querySelectorAll('input[type="checkbox"]');
      let got = 0, total = 0;
      for (const cb of checks) {
        const pts = Number(cb.dataset.pts || "1");
        total += pts;
        if (cb.checked) got += pts;
      }
      tally.textContent = `Self-graded score: ${got} / ${total}`;
    };
    rubricEl.addEventListener("change", (e) => {
      if (e.target.matches('input[type="checkbox"]')) updateTally();
    });
    updateTally();
  }

  // --- Annotation tooltips on hover ------------------------------
  // Each [class*="anno-"] element should have a data-tip attribute
  // explaining what that highlighted bit means.
  for (const el of document.querySelectorAll('[class*="anno-"]')) {
    const tip = el.dataset.tip;
    if (tip) el.title = tip;
  }
}

if (window.document$) {
  window.document$.subscribe(() => initFrqAnatomy());
} else {
  document.addEventListener("DOMContentLoaded", initFrqAnatomy);
}
