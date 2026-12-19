
const questions = [
  {
    text: "Which tag is a heading?",
    choices: ["h1", "p", "div"],
    answer: 0
  },
  {
    text: "Which language styles a page?",
    choices: ["CSS", "SQL", "C++"],
    answer: 0
  },
  {
    text: "How many days are there in a week?",
    choices: ["5", "7", "9"],
    answer: 1
  }
];

let index = 0;
let score = 0;
let answered = false;

function render() {
  const question = document.getElementById("question");
  const answers = document.getElementById("answers");
  const feedback = document.getElementById("feedback");
  const scoreDisplay = document.getElementById("score");
  const nextButton = document.getElementById("next");

  question.textContent = questions[index].text;
  answers.innerHTML = "";
  feedback.textContent = "";
  scoreDisplay.textContent = "";
  nextButton.disabled = false;
  answered = false;

  questions[index].choices.forEach((choice, i) => {
    const button = document.createElement("button");

    button.textContent = choice;
    button.type = "button";

    button.onclick = () => {
      if (answered) return;

      answered = true;

      if (i === questions[index].answer) {
        score++;
        feedback.textContent = "Correct!";
      } else {
        feedback.textContent = "Incorrect! Try the next question.";
      }

      answers.querySelectorAll("button").forEach(btn => {
        btn.disabled = true;
      });
    };

    answers.appendChild(button);
  });
}

document.getElementById("next").onclick = () => {
  if (!answered) {
    document.getElementById("feedback").textContent =
      "Please select an answer first!";
    return;
  }

  index++;

  if (index < questions.length) {
    render();
  } else {
    document.getElementById("question").textContent =
      "Quiz Completed!";

    document.getElementById("answers").innerHTML = "";

    document.getElementById("feedback").textContent = "";

    document.getElementById("score").textContent =
      `Your final score is ${score} out of ${questions.length}.`;

    document.getElementById("next").disabled = true;
  }
};

render();
