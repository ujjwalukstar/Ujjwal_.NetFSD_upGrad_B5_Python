const container = document.getElementById("quizContainer");
const loadingEl = document.getElementById("loading");
const submitBtn = document.getElementById("submitBtn");
const backBtn = document.getElementById("backBtn");
const resultEl = document.getElementById("result");

let answers = {};
let currentQuestions = [];
let selectedCourse = null;

function loadCourses() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(courses), 250);
  });
}

async function showCourseList() {
  selectedCourse = null;
  answers = {};
  currentQuestions = [];
  loadingEl.style.display = "";
  loadingEl.innerText = "Loading courses...";
  submitBtn.style.display = "none";
  backBtn.style.display = "none";
  resultEl.innerText = "";
  container.innerHTML = "";

  const courseList = await loadCourses();
  loadingEl.style.display = "none";

  container.innerHTML = `
    <p class="mt-3 text-muted">Start a quiz by selecting a course...</p>
    <div class="list-group">
      ${courseList
        .map(
          (c) =>
            `<button type="button" class="list-group-item list-group-item-action" onclick="selectCourse('${c.name}')">${c.name}</button>`,
        )
        .join("")}
    </div>
    
  `;
}

function selectCourse(courseName) {
  selectedCourse = courseName;
  answers = {};
  currentQuestions = quizQuestions[courseName] || [];

  if (!currentQuestions.length) {
    container.innerHTML = `<p>No quiz available for "${courseName}".</p>`;
    submitBtn.style.display = "none";
    backBtn.style.display = "";
    return;
  }

  renderQuiz();
}

function renderQuiz() {
  loadingEl.style.display = "none";
  resultEl.innerText = "";
  submitBtn.style.display = "";
  backBtn.style.display = "";

  container.innerHTML = `<h4>${selectedCourse} Quiz</h4>`;

  currentQuestions.forEach((q, index) => {
    container.innerHTML += `
      <div class="mb-3">
        <h5>${q.question}</h5>
        ${q.options
          .map(
            (o, i) => `
          <label class="d-block">
            <input type="radio" name="q${index}" value="${i}" onchange="saveAnswer(${index},${i})">
            ${o}
          </label>
        `,
          )
          .join("")}
      </div>
    `;
  });
}

function saveAnswer(q, a) {
  answers[q] = a;
}

function submitQuiz() {
  if (!selectedCourse) return;
  if (Object.keys(answers).length < currentQuestions.length) {
    alert("Please answer all questions");
    return;
  }

  let score = 0;
  currentQuestions.forEach((q, i) => {
    if (answers[i] == q.answer) score++;
  });

  let percent = Math.round((score / currentQuestions.length) * 100);
  let grade = percent >= 80 ? "A" : percent >= 60 ? "B" : "C";
  let message =
    grade === "A" ? "Excellent" : grade === "B" ? "Good" : "Practice more";

  resultEl.innerText = `Score: ${score} / ${currentQuestions.length} | ${percent}% | Grade: ${grade} | ${message}`;

  const completed = JSON.parse(localStorage.getItem("completed")) || [];
  if (!completed.includes(selectedCourse)) {
    completed.push(selectedCourse);
    localStorage.setItem("completed", JSON.stringify(completed));
  }
  localStorage.setItem(`${selectedCourse}-score`, percent + "%");
}

showCourseList();
