import { PROBLEMS } from "./problems.js";

const STORAGE_KEY = "math-is-cool-4th-retry-v1";

function createInitialProblemState() {
  return {
    answer: "",
    submitted: false,
    correct: false,
    attempts: 0,
    lastSubmittedAnswer: "",
    feedbackMessage: "",
    hintsRevealed: 0,
    guideOpen: false,
    scratchpad: "",
    scratchpadOpen: false,
  };
}

function createInitialState() {
  const byId = {};
  for (const p of PROBLEMS) {
    byId[p.id] = createInitialProblemState();
  }
  return {
    viewMode: "focus", // "focus" | "all"
    activeIndex: 0,
    byId,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const fresh = createInitialState();
    if (parsed.viewMode === "focus" || parsed.viewMode === "all") {
      fresh.viewMode = parsed.viewMode;
    }
    if (Number.isInteger(parsed.activeIndex) && parsed.activeIndex >= 0 && parsed.activeIndex < PROBLEMS.length) {
      fresh.activeIndex = parsed.activeIndex;
    }
    if (parsed.byId && typeof parsed.byId === "object") {
      for (const p of PROBLEMS) {
        if (parsed.byId[p.id] && typeof parsed.byId[p.id] === "object") {
          fresh.byId[p.id] = {
            ...createInitialProblemState(),
            ...parsed.byId[p.id],
          };
        }
      }
    }
    return fresh;
  } catch {
    return createInitialState();
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable (private browsing quota, etc.)
  }
}

// DOM References
const liveAnnouncer = document.getElementById("live-announcer");
const modeFocusBtn = document.getElementById("mode-focus");
const modeAllBtn = document.getElementById("mode-all");
const openResetBtn = document.getElementById("open-reset-btn");
const celebrationResetBtn = document.getElementById("celebration-reset-btn");
const resetDialog = document.getElementById("reset-dialog");
const masteryCountEl = document.getElementById("mastery-count");
const masterySummaryEl = document.getElementById("mastery-summary");
const masteryProgressEl = document.getElementById("mastery-progress");
const problemPillsEl = document.getElementById("problem-pills");
const celebrationBannerEl = document.getElementById("celebration-banner");
const celebrationDetailEl = document.getElementById("celebration-detail");
const problemContainerEl = document.getElementById("problem-container");
const stepperNavEl = document.getElementById("stepper-nav");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const stepperIndicatorEl = document.getElementById("stepper-indicator");

function announce(text) {
  if (!liveAnnouncer) return;
  liveAnnouncer.textContent = "";
  window.setTimeout(() => {
    liveAnnouncer.textContent = text;
  }, 40);
}

function getMasteredCount() {
  return PROBLEMS.filter((p) => state.byId[p.id].correct).length;
}

function getTotalAttempts() {
  return PROBLEMS.reduce((sum, p) => sum + state.byId[p.id].attempts, 0);
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderHeaderAndNav() {
  const mastered = getMasteredCount();
  const total = PROBLEMS.length;

  masteryCountEl.textContent = `${mastered} of ${total}`;
  masteryProgressEl.value = mastered;
  masteryProgressEl.max = total;
  masteryProgressEl.textContent = `${mastered} of ${total}`;

  if (mastered === total) {
    masterySummaryEl.textContent = "Every single missed question is now mastered!";
    celebrationBannerEl.hidden = false;
    celebrationDetailEl.textContent = `You mastered all ${total} retry problems in ${getTotalAttempts()} total submissions!`;
  } else if (mastered === 0) {
    masterySummaryEl.textContent = "Only the 6 problems missed on the test are included";
    celebrationBannerEl.hidden = true;
  } else {
    const remaining = total - mastered;
    masterySummaryEl.textContent = `${remaining} ${remaining === 1 ? "problem" : "problems"} left to master — keep going!`;
    celebrationBannerEl.hidden = true;
  }

  modeFocusBtn.setAttribute("aria-pressed", String(state.viewMode === "focus"));
  modeAllBtn.setAttribute("aria-pressed", String(state.viewMode === "all"));

  problemPillsEl.innerHTML = "";
  PROBLEMS.forEach((problem, index) => {
    const ps = state.byId[problem.id];
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn";
    if (ps.correct) {
      btn.classList.add("status-correct");
    } else if (ps.submitted) {
      btn.classList.add("status-wrong");
    }
    if (state.viewMode === "focus" && state.activeIndex === index) {
      btn.setAttribute("aria-current", "step");
    }

    const statusLabel = ps.correct ? "Mastered" : ps.submitted ? "Needs retry" : "Not tried";
    const statusIcon = ps.correct ? "✓" : ps.submitted ? "!" : String(index + 1);

    btn.setAttribute("aria-label", `Problem #${problem.testNumber}: ${problem.title} (${statusLabel})`);
    btn.innerHTML = `<span class="pill-dot" aria-hidden="true">${statusIcon}</span><span>#${problem.testNumber}</span>`;

    btn.addEventListener("click", () => {
      state.activeIndex = index;
      saveState();
      if (state.viewMode === "focus") {
        renderAll({ focusProblemHeading: true });
      } else {
        renderHeaderAndNav();
        const card = document.getElementById(`card-${problem.id}`);
        card?.scrollIntoView({ behavior: "smooth", block: "start" });
        const heading = card?.querySelector(".problem-title");
        heading?.focus({ preventScroll: true });
      }
    });

    li.appendChild(btn);
    problemPillsEl.appendChild(li);
  });

  if (state.viewMode === "focus") {
    stepperNavEl.hidden = false;
    stepperIndicatorEl.textContent = `Problem ${state.activeIndex + 1} of ${total} (Test #${PROBLEMS[state.activeIndex].testNumber})`;
    prevBtn.disabled = state.activeIndex === 0;
    nextBtn.disabled = state.activeIndex === total - 1;
  } else {
    stepperNavEl.hidden = true;
  }
}

function buildProblemCard(problem, index) {
  const ps = state.byId[problem.id];
  const card = document.createElement("article");
  card.id = `card-${problem.id}`;
  card.className = `problem-card${ps.correct ? " is-correct" : ""}`;
  card.setAttribute("aria-labelledby", `heading-${problem.id}`);

  const statusPillClass = ps.correct
    ? "pill-correct"
    : ps.submitted
      ? "pill-wrong"
      : "pill-unsolved";
  const statusPillText = ps.correct
    ? "✓ Correct!"
    : ps.submitted
      ? "Try Again"
      : "Ready to Solve";

  const hasMoreHints = ps.hintsRevealed < problem.hints.length;
  const nextHintNumber = ps.hintsRevealed + 1;
  const submitLabel = ps.submitted ? "Submit Again" : "Submit Answer";

  const unlockedHintsHtml = problem.hints
    .slice(0, ps.hintsRevealed)
    .map(
      (hint) => `
      <li class="hint-item">
        <strong>${escapeHtml(hint.label)}:</strong> ${escapeHtml(hint.text)}
      </li>
    `
    )
    .join("");

  const stepsHtml = problem.steps
    .map(
      (step) => `
      <li>
        <span class="guide-step-title">${escapeHtml(step.title)}:</span>
        ${escapeHtml(step.body)}
      </li>
    `
    )
    .join("");

  const nextProblemExists = index < PROBLEMS.length - 1;

  card.innerHTML = `
    <div class="problem-header">
      <div class="problem-title-wrap">
        <span class="problem-number-badge">Test Problem #${problem.testNumber}</span>
        <h2 id="heading-${problem.id}" class="problem-title" tabindex="-1">${escapeHtml(problem.title)}</h2>
        <span class="topic-chip">${escapeHtml(problem.topic)}</span>
      </div>
      <span class="status-pill ${statusPillClass}">${statusPillText}</span>
    </div>

    <p class="problem-prompt">${escapeHtml(problem.prompt)}</p>

    <figure class="problem-figure">
      ${problem.diagram.svg}
      <figcaption>${escapeHtml(problem.diagram.caption)}</figcaption>
    </figure>

    <form class="answer-form" id="form-${problem.id}" aria-labelledby="heading-${problem.id}" novalidate>
      <label class="answer-label" for="input-${problem.id}">Your Answer</label>
      <p class="format-hint" id="format-${problem.id}">${escapeHtml(problem.formatHint)}</p>
      <div class="answer-row">
        <input
          type="text"
          id="input-${problem.id}"
          name="answer"
          class="answer-input"
          inputmode="${problem.inputMode}"
          enterkeyhint="done"
          autocorrect="off"
          autocapitalize="none"
          spellcheck="false"
          autocomplete="off"
          placeholder="${escapeHtml(problem.placeholder)}"
          aria-describedby="format-${problem.id} error-${problem.id}"
          value="${escapeHtml(ps.answer)}"
        >
        <button type="submit" class="btn btn-primary">${submitLabel}</button>
      </div>
      <p class="field-error" id="error-${problem.id}" hidden></p>
    </form>

    <div
      class="grade-banner ${ps.correct ? "grade-correct" : "grade-wrong"}"
      id="grade-${problem.id}"
      ${ps.submitted ? "" : "hidden"}
    >
      <div class="grade-top">
        <span class="grade-heading">
          <span aria-hidden="true">${ps.correct ? "✓" : "✗"}</span>
          <span>${ps.correct ? "Correct! Great work!" : "Not quite yet — try again!"}</span>
        </span>
        <span class="grade-meta">
          ${ps.attempts > 0 ? `Attempt #${ps.attempts} · You entered: ${escapeHtml(ps.lastSubmittedAnswer)}` : ""}
        </span>
      </div>
      <p class="grade-message">${escapeHtml(ps.feedbackMessage)}</p>
      <div class="grade-actions">
        ${
          ps.correct
            ? `
              <button type="button" class="btn btn-secondary retry-btn">Retry This Problem</button>
              ${
                state.viewMode === "focus" && nextProblemExists
                  ? `<button type="button" class="btn btn-primary goto-next-btn">Next Problem →</button>`
                  : ""
              }
            `
            : `
              <button type="button" class="btn btn-secondary retry-focus-btn">Edit &amp; Retry Answer</button>
              ${
                hasMoreHints
                  ? `<button type="button" class="btn btn-hint banner-hint-btn">Get Hint ${nextHintNumber} of ${problem.hints.length}</button>`
                  : ""
              }
              <button type="button" class="btn btn-secondary open-guide-btn">
                ${ps.guideOpen ? "Hide Step-by-Step Guide" : "See Step-by-Step Guide"}
              </button>
            `
        }
      </div>
    </div>

    <div class="support-stack">
      <div class="hint-box">
        <div class="hint-header">
          <div>
            <h3 class="hint-title">Need a nudge?</h3>
            <span class="hint-counter">${ps.hintsRevealed} of ${problem.hints.length} hints revealed</span>
          </div>
          <button
            type="button"
            class="btn btn-hint reveal-hint-btn"
            ${hasMoreHints ? "" : "disabled"}
          >
            ${
              hasMoreHints
                ? `Show Hint ${nextHintNumber} of ${problem.hints.length}`
                : "All Hints Shown"
            }
          </button>
        </div>
        <ol class="hint-list" ${ps.hintsRevealed === 0 ? "hidden" : ""}>
          ${unlockedHintsHtml}
        </ol>
      </div>

      ${
        ps.submitted
          ? `
            <details class="disclosure guide-disclosure" id="guide-${problem.id}" ${ps.guideOpen ? "open" : ""}>
              <summary>Step-by-Step Guide for Problem #${problem.testNumber}</summary>
              <div class="disclosure-body">
                <ol class="guide-steps">
                  ${stepsHtml}
                </ol>
                <div class="guide-answer-box">
                  Final Answer: ${escapeHtml(problem.finalAnswerDisplay)}
                </div>
              </div>
            </details>
          `
          : `
            <p class="guide-locked-note">
              <strong>Step-by-Step Guide:</strong> Submit your answer first to get graded and unlock the full step-by-step walkthrough!
            </p>
          `
      }

      <details class="disclosure scratchpad-disclosure" id="scratchpad-${problem.id}" ${ps.scratchpadOpen ? "open" : ""}>
        <summary>Scratchpad (optional work space)</summary>
        <div class="disclosure-body">
          <label class="scratchpad-label" for="notes-${problem.id}">Jot down your calculations here:</label>
          <textarea
            id="notes-${problem.id}"
            name="scratchpad"
            class="scratchpad-textarea"
            placeholder="Write your work steps here..."
          >${escapeHtml(ps.scratchpad)}</textarea>
        </div>
      </details>
    </div>
  `;

  // Wire up interactive listeners cleanly (no inline handlers)
  const form = card.querySelector(`#form-${problem.id}`);
  const input = card.querySelector(`#input-${problem.id}`);
  const fieldError = card.querySelector(`#error-${problem.id}`);
  const revealHintBtn = card.querySelector(".reveal-hint-btn");
  const bannerHintBtn = card.querySelector(".banner-hint-btn");
  const retryFocusBtn = card.querySelector(".retry-focus-btn");
  const retryBtn = card.querySelector(".retry-btn");
  const openGuideBtn = card.querySelector(".open-guide-btn");
  const gotoNextBtn = card.querySelector(".goto-next-btn");
  const guideDetails = card.querySelector(`#guide-${problem.id}`);
  const scratchpadDetails = card.querySelector(`#scratchpad-${problem.id}`);
  const scratchpadTextarea = card.querySelector(`#notes-${problem.id}`);

  input.addEventListener("input", () => {
    state.byId[problem.id].answer = input.value;
    if (input.getAttribute("aria-invalid") === "true") {
      input.removeAttribute("aria-invalid");
      fieldError.textContent = "";
      fieldError.hidden = true;
    }
    saveState();
  });

  // IME-safe Enter handling is automatic on form submit, guard composing keydown
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.isComposing) {
      event.preventDefault();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = input.value.trim();
    if (!raw) {
      input.setAttribute("aria-invalid", "true");
      fieldError.textContent = "Please type an answer before submitting.";
      fieldError.hidden = false;
      input.focus();
      announce("Please type an answer before submitting.");
      return;
    }

    const result = problem.grade(raw);
    const current = state.byId[problem.id];
    current.answer = raw;
    current.lastSubmittedAnswer = raw;
    current.submitted = true;
    current.attempts += 1;
    current.correct = result.correct;
    current.feedbackMessage = result.message;
    // Automatically open the step-by-step guide when Correct; keep user's choice (or closed for spoiler-free retry) when Wrong
    if (result.correct) {
      current.guideOpen = true;
    }
    saveState();

    const statusAnnouncement = result.correct
      ? `Problem #${problem.testNumber} graded correct! ${result.message} Step-by-step guide is now open.`
      : `Problem #${problem.testNumber} graded not quite yet. ${result.message} You can retry, reveal a hint, or open the step-by-step guide.`;
    announce(statusAnnouncement);
    renderAll();

    // Keep context smooth: focus the grade banner or input cleanly
    const updatedCard = document.getElementById(`card-${problem.id}`);
    updatedCard?.querySelector(`#grade-${problem.id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  function unlockNextHint() {
    const current = state.byId[problem.id];
    if (current.hintsRevealed < problem.hints.length) {
      current.hintsRevealed += 1;
      saveState();
      const hintObj = problem.hints[current.hintsRevealed - 1];
      announce(`${hintObj.label}: ${hintObj.text}`);
      renderAll();
    }
  }

  revealHintBtn?.addEventListener("click", unlockNextHint);
  bannerHintBtn?.addEventListener("click", unlockNextHint);

  retryFocusBtn?.addEventListener("click", () => {
    input.focus();
    input.select();
  });

  retryBtn?.addEventListener("click", () => {
    const current = state.byId[problem.id];
    current.answer = "";
    current.submitted = false;
    current.correct = false;
    current.feedbackMessage = "";
    current.guideOpen = false;
    saveState();
    announce(`Problem #${problem.testNumber} cleared for another try.`);
    renderAll();
    document.getElementById(`input-${problem.id}`)?.focus();
  });

  openGuideBtn?.addEventListener("click", () => {
    const current = state.byId[problem.id];
    current.guideOpen = !current.guideOpen;
    saveState();
    renderAll();
    if (current.guideOpen) {
      document.getElementById(`guide-${problem.id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  gotoNextBtn?.addEventListener("click", () => {
    if (state.activeIndex < PROBLEMS.length - 1) {
      state.activeIndex += 1;
      saveState();
      renderAll({ focusProblemHeading: true });
    }
  });

  guideDetails?.addEventListener("toggle", () => {
    state.byId[problem.id].guideOpen = guideDetails.open;
    saveState();
    const toggleBtn = card.querySelector(".open-guide-btn");
    if (toggleBtn) {
      toggleBtn.textContent = guideDetails.open ? "Hide Step-by-Step Guide" : "See Step-by-Step Guide";
    }
  });

  scratchpadDetails?.addEventListener("toggle", () => {
    state.byId[problem.id].scratchpadOpen = scratchpadDetails.open;
    saveState();
  });

  scratchpadTextarea?.addEventListener("input", () => {
    state.byId[problem.id].scratchpad = scratchpadTextarea.value;
    saveState();
  });

  return card;
}

function renderProblems({ focusProblemHeading = false } = {}) {
  problemContainerEl.innerHTML = "";
  if (state.viewMode === "focus") {
    const problem = PROBLEMS[state.activeIndex];
    const card = buildProblemCard(problem, state.activeIndex);
    problemContainerEl.appendChild(card);
    document.title = `Problem #${problem.testNumber} — Math Is Cool 4th Grade Retry`;
    if (focusProblemHeading) {
      card.querySelector(".problem-title")?.focus();
    }
  } else {
    PROBLEMS.forEach((problem, index) => {
      problemContainerEl.appendChild(buildProblemCard(problem, index));
    });
    document.title = "All 6 Missed Problems — Math Is Cool 4th Grade Retry";
  }
}

function renderAll(options = {}) {
  renderHeaderAndNav();
  renderProblems(options);
}

// View mode toggle
modeFocusBtn.addEventListener("click", () => {
  if (state.viewMode !== "focus") {
    state.viewMode = "focus";
    saveState();
    renderAll();
    announce("Switched to one problem at a time view.");
  }
});

modeAllBtn.addEventListener("click", () => {
  if (state.viewMode !== "all") {
    state.viewMode = "all";
    saveState();
    renderAll();
    announce("Showing all 6 missed problems.");
  }
});

// Stepper buttons
prevBtn.addEventListener("click", () => {
  if (state.activeIndex > 0) {
    state.activeIndex -= 1;
    saveState();
    renderAll({ focusProblemHeading: true });
  }
});

nextBtn.addEventListener("click", () => {
  if (state.activeIndex < PROBLEMS.length - 1) {
    state.activeIndex += 1;
    saveState();
    renderAll({ focusProblemHeading: true });
  }
});

// Native modal dialog for Reset
function openResetDialog() {
  if (typeof resetDialog.showModal === "function") {
    resetDialog.showModal();
  } else {
    resetAllProgress();
  }
}

function resetAllProgress() {
  const prevMode = state.viewMode;
  state = createInitialState();
  state.viewMode = prevMode;
  saveState();
  renderAll({ focusProblemHeading: true });
  announce("All 6 problems have been reset. Ready for a fresh start!");
}

openResetBtn.addEventListener("click", openResetDialog);
celebrationResetBtn.addEventListener("click", openResetDialog);

resetDialog.addEventListener("close", () => {
  if (resetDialog.returnValue === "confirm") {
    resetAllProgress();
  }
});

// Initial render
renderAll();
