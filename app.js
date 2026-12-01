const STORAGE_PREFIX = "quick_revision_seen_";

let currentCategoryKey = null;
let sessionQueue = [];
let currentQuestion = null;

// DOM Elements
const categoryView = document.getElementById("category-view");
const practiceView = document.getElementById("practice-view");
const categoryGrid = document.getElementById("category-grid");
const backBtn = document.getElementById("back-btn");
const categoryBadge = document.getElementById("category-badge");
const progressText = document.getElementById("progress-text");
const questionContent = document.getElementById("question-content");
const completedContent = document.getElementById("completed-content");
const questionText = document.getElementById("question-text");
const hintToggleBtn = document.getElementById("hint-toggle-btn");
const hintDrawer = document.getElementById("hint-drawer");
const hintList = document.getElementById("hint-list");
const controlsBar = document.getElementById("controls-bar");
const nextBtn = document.getElementById("next-btn");
const resetCategoryBtn = document.getElementById("reset-category-btn");

function init() {
  renderCategories();
  bindEvents();
}

function getSeenIds(categoryKey) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + categoryKey);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveSeenIds(categoryKey, ids) {
  try {
    localStorage.setItem(STORAGE_PREFIX + categoryKey, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

function clearSeenIds(categoryKey) {
  try {
    localStorage.removeItem(STORAGE_PREFIX + categoryKey);
  } catch {
    // Ignore
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderCategories() {
  categoryGrid.innerHTML = "";
  Object.entries(QUESTION_BANK).forEach(([key, category]) => {
    const validIds = new Set(category.questions.map((q) => q.id));
    const seenCount = getSeenIds(key).filter((id) => validIds.has(id)).length;
    const totalCount = category.questions.length;

    const btn = document.createElement("button");
    btn.className = "category-card";
    btn.innerHTML = `
      <div>
        <h3>${category.label}</h3>
        <p>${category.description}</p>
      </div>
      <p style="margin-top: 0.85rem; color: var(--accent); font-weight: 500;">
        ${seenCount}/${totalCount} completed
      </p>
    `;
    btn.addEventListener("click", () => startCategory(key));
    categoryGrid.appendChild(btn);
  });
}

function startCategory(categoryKey) {
  currentCategoryKey = categoryKey;
  const category = QUESTION_BANK[categoryKey];
  const seenIds = new Set(getSeenIds(categoryKey));

  const unseenQuestions = category.questions.filter((q) => !seenIds.has(q.id));
  sessionQueue = shuffleArray(unseenQuestions);

  categoryBadge.textContent = category.label;
  categoryView.classList.remove("active");
  practiceView.classList.add("active");

  loadNextQuestion();
}

function loadNextQuestion() {
  const category = QUESTION_BANK[currentCategoryKey];
  const totalCount = category.questions.length;
  const validIds = new Set(category.questions.map((q) => q.id));
  let seenIds = getSeenIds(currentCategoryKey).filter((id) => validIds.has(id));

  // Collapse hint drawer on every new question
  hintDrawer.classList.add("hidden");
  hintToggleBtn.setAttribute("aria-expanded", "false");
  hintToggleBtn.querySelector("span").textContent = "Show Resume Hint";

  if (sessionQueue.length === 0) {
    questionContent.classList.add("hidden");
    controlsBar.classList.add("hidden");
    completedContent.classList.remove("hidden");
    progressText.textContent = `${totalCount} of ${totalCount} seen`;
    return;
  }

  completedContent.classList.add("hidden");
  questionContent.classList.remove("hidden");
  controlsBar.classList.remove("hidden");

  currentQuestion = sessionQueue.pop();

  if (!seenIds.includes(currentQuestion.id)) {
    seenIds.push(currentQuestion.id);
    saveSeenIds(currentCategoryKey, seenIds);
  }

  progressText.textContent = `Question ${seenIds.length} of ${totalCount}`;
  questionText.textContent = currentQuestion.question;

  hintList.innerHTML = "";
  currentQuestion.hints.forEach((hint) => {
    const li = document.createElement("li");
    li.textContent = hint;
    hintList.appendChild(li);
  });
}

function toggleHint() {
  const isHidden = hintDrawer.classList.contains("hidden");
  if (isHidden) {
    hintDrawer.classList.remove("hidden");
    hintToggleBtn.setAttribute("aria-expanded", "true");
    hintToggleBtn.querySelector("span").textContent = "Hide Resume Hint";
  } else {
    hintDrawer.classList.add("hidden");
    hintToggleBtn.setAttribute("aria-expanded", "false");
    hintToggleBtn.querySelector("span").textContent = "Show Resume Hint";
  }
}

function bindEvents() {
  backBtn.addEventListener("click", () => {
    practiceView.classList.remove("active");
    categoryView.classList.add("active");
    renderCategories();
  });

  nextBtn.addEventListener("click", loadNextQuestion);
  hintToggleBtn.addEventListener("click", toggleHint);

  resetCategoryBtn.addEventListener("click", () => {
    clearSeenIds(currentCategoryKey);
    startCategory(currentCategoryKey);
  });

  document.addEventListener("keydown", (e) => {
    if (!practiceView.classList.contains("active")) return;

    if ((e.code === "Space" || e.code === "ArrowRight") && !controlsBar.classList.contains("hidden")) {
      e.preventDefault();
      loadNextQuestion();
    } else if (e.key.toLowerCase() === "h" && !questionContent.classList.contains("hidden")) {
      toggleHint();
    }
  });
}

init();
