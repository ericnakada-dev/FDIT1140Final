const surveyStart = document.getElementById("surveyStart");
const surveyQuestion = document.getElementById("surveyQuestion");
const surveyThankYou = document.getElementById("surveyThankYou");

const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const ratingOptions = document.getElementById("ratingOptions");

const startButton = document.getElementById("surveyStartButton");
const noButton = document.getElementById("surveyNoButton");
const nextButton = document.getElementById("surveyNextButton");
const backButton = document.getElementById("surveyBackButton");
const endButton = document.getElementById("surveyEndButton");
const thankBackButton = document.getElementById("surveyThankBackButton");

// Replace these with your final questions.
const questions = [
  "Did you feel safe in the facility?",
  "Did the facility provide rehabilitation?",
  "Would you support this redevelopment?"
];

let currentQuestion = 0;
let answers = [null, null, null];

function showSurveyPage(page) {
  surveyStart.hidden = page !== "start";
  surveyQuestion.hidden = page !== "question";
  surveyThankYou.hidden = page !== "thankyou";
}

function renderQuestion() {
  questionTitle.textContent = `Question ${currentQuestion + 1}`;
  questionText.textContent = questions[currentQuestion];

  ratingOptions.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const radio = document.createElement("input");

    radio.type = "radio";
    radio.name = "surveyRating";
    radio.value = i;
    radio.className = "rating-option";
    radio.setAttribute("aria-label", `Rating ${i + 1} of 5`);

    radio.checked = answers[currentQuestion] === i;

    radio.addEventListener("change", () => {
      answers[currentQuestion] = i;
    });

    ratingOptions.appendChild(radio);
  }
}

function startSurvey() {
  currentQuestion = 0;
  renderQuestion();
  showSurveyPage("question");
}

function goNext() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
    showSurveyPage("question");
  } else {
    showSurveyPage("thankyou");
  }
}

function goBack() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
    showSurveyPage("question");
  } else {
    showSurveyPage("start");
  }
}

function resetSurvey() {
  currentQuestion = 0;
  answers = [null, null, null];
  showSurveyPage("start");
}

startButton.addEventListener("click", startSurvey);

noButton.addEventListener("click", () => {
  showSurveyPage("thankyou");
});

nextButton.addEventListener("click", goNext);

backButton.addEventListener("click", goBack);

endButton.addEventListener("click", resetSurvey);

thankBackButton.addEventListener("click", () => {
  currentQuestion = questions.length - 1;
  renderQuestion();
  showSurveyPage("question");
});

// Start at the welcome screen.
showSurveyPage("start");