//DOM ELEMENTS
const startScreen = document.getElementById("start-screen")
const quizScreen = document.getElementById("quiz-screen")
const resultScreen = document.getElementById("result-screen")
const startButton = document.getElementById("start-btn")
const questionText = document.getElementById("question-text")
const answersContainer = document.getElementById("answers-container")
const currentQuestionSpan = document.getElementById("current-question")
const totalQuestionsSpan = document.getElementById("total-questions")
const scoreSpan = document.getElementById("score")
const finalScoreSpan = document.getElementById("final-score")
const maxScoreSpan = document.getElementById("max-score")
const resultMessage = document.getElementById("result-message")
const restartButton = document.getElementById("restart-btn")
const progressBar = document.getElementById("progress")

const quizQuestions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "London", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false },
        ],
    },
    {
        question: "Which planet is known as Red Planet?",
        answers: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false },
        ],
    },
    {
        question: "What is the largest Ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
        ],
    },
    {
        question: "Which of these is NOT a programming language?",
        answers: [
            { text: "Java", correct: false },
            { text: "Python", correct: false },
            { text: "Banana", correct: true },
            { text: "Javascript", correct: false },
        ],
    },
    {
        question: "what is the chemical symbol for gold?",
        answers: [
            { text: "Go", correct: false },
            { text: "Gd", correct: false },
            { text: "Au", correct: true },
            { text: "Ag", correct: false },
        ],
    },
     {
        question: "what is the chemical symbol for water?",
        answers: [
            { text: "CO2", correct: false },
            { text: "H20", correct: true },
            { text: "02", correct: false },
            { text: "NaCl", correct: false },
        ],
    },
      {
        question: "What is the capital of Nigeria?",
        answers: [
            { text: "Nairobi", correct: false },
            { text: "Lagos", correct: false },
            { text: "Accra", correct: false },
            { text: "Abuja", correct: true },
        ],
    },
    {
        question: "Who wrote Romeo and Juliet?",
        answers: [
            { text: "Charles Dickens", correct: false },
            { text: "William Shakespare", correct: true },
            { text: "Mark Twain", correct: false },
            { text: "Jane Austen", correct: false },
        ],
    },
    {
        question: "How many continents are there in the world?",
        answers: [
            { text: "5", correct: false },
            { text: "6", correct: false },
            { text: "7", correct: true },
            { text: "8", correct: false },
        ],
    },
    {
        question: "Who discovered gravity?",
        answers: [
            { text: "Galileo", correct: false },
            { text: "Albert Einstein", correct: false },
            { text: "Isaac Newton", correct: true },
            { text: "Charles Darwin", correct: false },
        ],
    },


]


// QUIZ STATE VARS

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length
maxScoreSpan.textContent = quizQuestions.length

//EVENT LISTENERS

startButton.addEventListener("click", startQuiz)
restartButton.addEventListener("click", restartQuiz)

function startQuiz() {
    //reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active")

    showQuestion()
}

function showQuestion() {
    //reset state
    answersDisabled = false
    const currentQuestion = quizQuestions[currentQuestionIndex]

    currentQuestionSpan.textContent = currentQuestionIndex + 1

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question

    //explain this in a econd
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text
        button.classList.add("answer-btn");

        //what is dataset? : it is a properety of the button element that allows you to store custom data
        button.dataset.correct = answer.correct

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    //optimization check
    if (answersDisabled) return

    answersDisabled = true

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");

        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;

        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();

        }
    }, 1000)
}

function showResults() {
    resultScreen.classList.add("active")
    quizScreen.classList.remove("active")


    const percentage = (score / quizQuestions.length) * 100;

    finalScoreSpan.textContent = score;




    if (percentage === 100) {
        resultMessage.textContent = "Perfect! You are a genius!";
        resultMessage.style.color = "green"
    } else if (percentage >= 80) {
        resultMessage.textContent = "Great job! You know your stuff!";
        resultMessage.style.color = "green"
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good effort! Keep Learning!";
        resultMessage.style.color = "yellow"
    } else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! Try again to improve!";
        resultMessage.style.color = "orange"
    } else {
        resultMessage.textContent = "Keep studying! You'll get better!";
        resultMessage.style.color = "red"
    }
}


function restartQuiz() {
    resultScreen.classList.remove("active");
    startQuiz();

}


