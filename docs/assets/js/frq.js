// FRQ Anatomy widget — pseudocode-first textarea + rubric checklist.
console.log("[AP-CS-A FRQ] v2 loaded");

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
  // The gate disables the reveal button until you've typed enough pseudocode.
  // Once you've revealed the solution at least once, the gate stops applying
  // to the button — it just toggles show/hide freely from then on.
  const MIN_PSEUDO = 50;
  let hasBeenRevealed = false;
  const REVEAL_LABEL = "Reveal sample solution";
  const HIDE_LABEL = "Hide sample solution";

  const updateLock = () => {
    const n = pseudoEl.value.trim().length;
    progressEl.textContent = `${n} / ${MIN_PSEUDO} characters`;
    if (n >= MIN_PSEUDO) {
      javaLock.classList.remove("frq-locked");
      revealBtn.disabled = false;
    } else {
      javaLock.classList.add("frq-locked");
      if (!hasBeenRevealed) revealBtn.disabled = true;
    }
  };
  pseudoEl.addEventListener("input", updateLock);
  updateLock();

  // --- Solution toggle (reveal / hide) -------------------------
  revealBtn.textContent = REVEAL_LABEL;
  revealBtn.addEventListener("click", () => {
    if (solutionEl.hidden) {
      solutionEl.hidden = false;
      hasBeenRevealed = true;
      revealBtn.textContent = HIDE_LABEL;
      solutionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      solutionEl.hidden = true;
      revealBtn.textContent = REVEAL_LABEL;
    }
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
