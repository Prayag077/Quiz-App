import questions from "./question.js";

let idx = 0;
let total = questions.length;
let right = 0;
let wrong = 0;

const quesBox = document.querySelector("#quesBox");
const optionsInput = document.querySelectorAll(".options");
const btn = document.querySelector("button");

const loadQuestion = () => {
    if (idx === total) {
        return endQuiz();
    }

    reset();

    const data = questions[idx];
    quesBox.innerText = `${idx + 1}) ${data.que}`;
    optionsInput[0].nextElementSibling.innerText = data.a;
    optionsInput[1].nextElementSibling.innerText = data.b;
    optionsInput[2].nextElementSibling.innerText = data.c;
    optionsInput[3].nextElementSibling.innerText = data.d;
};

const submitQuiz = () => {
    const data = questions[idx];
    const ans = getAnswer();

    if (ans === undefined) {
        alert("Please select an option!");
        return;
    }

    if (ans === data.correct) {
        right++;
    } else {
        wrong++;
    }

    idx++;
    loadQuestion();
};

const getAnswer = () => {
    let answer;
    optionsInput.forEach((input) => {
        if (input.checked) {
            answer = input.value;
        }
    });
    return answer;
};

const reset = () => {
    optionsInput.forEach((input) => {
        input.checked = false;
    });
};

const endQuiz = () => {
    document.querySelector("#box").innerHTML = `
        <h3>Thank you for playing the quiz 🙏</h3>
        <h2>${right} / ${total} correct</h2>
    `;
};

btn.addEventListener("click", submitQuiz);
loadQuestion();
