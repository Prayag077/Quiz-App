import ALL_QUESTIONS from "./questions500.js";

function getRandomQuestions(total = 15) {
  const shuffled = [...ALL_QUESTIONS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, total);
}

const questions = getRandomQuestions(15);

let idx = 0;
const answers = [];

const box = document.getElementById("box");
const quesBox = document.getElementById("quesBox");
const options = document.querySelectorAll(".options");
const spans = document.querySelectorAll(".row span");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const errorMsg = document.getElementById("errorMsg");

const selectSound = document.getElementById("selectSound");
const errorSound = document.getElementById("errorSound");
const finishSound = document.getElementById("finishSound");

const themeToggle = document.querySelector(".theme-toggle");


function loadQuestion() {
  const q = questions[idx];

  quesBox.innerText = q.que;
  spans[0].innerText = q.a;
  spans[1].innerText = q.b;
  spans[2].innerText = q.c;
  spans[3].innerText = q.d;

  // reset options
  options.forEach(o => (o.checked = false));

  // restore previous answer
  if (answers[idx]) {
    const selected = document.querySelector(
      `input[name="option"][value="${answers[idx]}"]`
    );
    if (selected) selected.checked = true;
  }

  progressText.innerText = `Question ${idx + 1} of ${questions.length}`;
  progressBar.style.width = `${((idx + 1) / questions.length) * 100}%`;

  errorMsg.style.display = "none";
  box.classList.remove("error", "shake");

  prevBtn.disabled = idx === 0;
  nextBtn.innerText = idx === questions.length - 1 ? "Submit" : "Next";
}

// OPTION SELECT
options.forEach(opt => {
  opt.addEventListener("change", () => {
    answers[idx] = opt.value;

    selectSound.currentTime = 0;
    selectSound.play();

    errorMsg.style.display = "none";
    box.classList.remove("error");
  });
});

nextBtn.onclick = () => {
  if (!answers[idx]) {
    errorMsg.style.display = "block";

    errorSound.currentTime = 0;
    errorSound.play();

    box.classList.add("error", "shake");
    setTimeout(() => box.classList.remove("shake"), 300);
    return;
  }

  if (idx === questions.length - 1) {
    finish();
    return;
  }

  idx++;
  loadQuestion();
};

prevBtn.onclick = () => {
  if (idx > 0) {
    idx--;
    loadQuestion();
  }
};

// FINISH QUIZ
function finish() {
  let score = 0;
  answers.forEach((a, i) => {
    if (a === questions[i].correct) score++;
  });

  if (finishSound) {
    finishSound.currentTime = 0;
    finishSound.play();
  }

  const percent = Math.round((score / questions.length) * 100);

  let bhaktName = "🌱 साधक";
  if (percent >= 40) bhaktName = "🔱 शिव भक्त";
  if (percent >= 70) bhaktName = "🕉️ महाभक्त";

  box.innerHTML = `
    <h2>🎉 Quiz Completed</h2>
    <p>You scored <b>${score}</b> / ${questions.length}</p>

    <div class="bhakt-box">
      <div class="bhakt-title">आप कितने बड़े भक्त हैं?</div>
      <div class="bhakt-bar">
        <div class="bhakt-fill" id="bhaktFill"></div>
      </div>
      <div class="bhakt-label">
        ${bhaktName} (${percent}%)
      </div>
    </div>

    <button onclick="goToHome()">Restart</button>
  `;

  // animate bar
  setTimeout(() => {
    document.getElementById("bhaktFill").style.width = percent + "%";
  }, 200);
}


window.goToHome = function () {
  window.location.href = "index.html";
};

themeToggle.onclick = () => {
  document.body.classList.toggle("light");
  themeToggle.textContent =
    document.body.classList.contains("light") ? "🌞" : "🌙";
};

// INIT
loadQuestion();
