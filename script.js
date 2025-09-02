const quizData = [
    {
        question: "What does CSS stand for?",
        answers: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
        correctAnswer: "Cascading Style Sheets"
    },
    {
        question: "Which CSS property controls the text size?",
        answers: ["text-size", "font-style", "font-size", "text-transform"],
        correctAnswer: "font-size"
    },
    {
        question: "How do you change the background color of an element?",
        answers: ["background-color:", "bgcolor:", "color:", "background-image:"],
        correctAnswer: "background-color:"
    },
    {
        question: "Which HTML tag is used to link an external stylesheet?",
        answers: ["<style>", "<link>", "<css>", "<script>"],
        correctAnswer: "<link>"
    },
    {
        question: "How do you select an element with id='header'?",
        answers: [".header", "#header", "header", "*header"],
        correctAnswer: "#header"
    }
];

// DOM elements
const welcomeSection = document.getElementById('welcome-section');
const loginForm = document.getElementById('login-form');
const quizSection = document.getElementById('quiz-section');
const apiSection = document.getElementById('api-section');
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const submitBtn = document.getElementById('submit-btn');
const resultEl = document.getElementById('result');
const jokeContainerEl = document.getElementById('joke-container');
const fetchJokeBtn = document.getElementById('fetch-joke-btn');

let currentQuiz = 0;
let selectedAnswer = null;
let score = 0;

function loadQuiz() {
    if (currentQuiz < quizData.length) {
        const currentQuestionData = quizData[currentQuiz];
        questionEl.textContent = currentQuestionData.question;
        answersEl.innerHTML = '';
        
        currentQuestionData.answers.forEach(answer => {
            const button = document.createElement('button');
            button.classList.add('answer-btn');
            button.textContent = answer;
            button.addEventListener('click', () => selectAnswer(button, answer));
            answersEl.appendChild(button);
        });
        
        submitBtn.disabled = true;
        resultEl.textContent = '';
    }
}
function selectAnswer(button, answer) {
    document.querySelectorAll('.answer-btn').forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');
    selectedAnswer = answer;
    submitBtn.disabled = false;
}
loginForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    welcomeSection.style.display = 'none';
    quizSection.style.display = 'block';
    loadQuiz();
});
submitBtn.addEventListener('click', () => {
    if (selectedAnswer) {
        const currentQuestionData = quizData[currentQuiz];
        if (selectedAnswer === currentQuestionData.correctAnswer) {
            score++;
            resultEl.textContent = "Correct! ✅";
            resultEl.classList.remove('incorrect');
            resultEl.classList.add('correct');
        } else {
            resultEl.textContent = `Incorrect. The correct answer is: ${currentQuestionData.correctAnswer}. ❌`;
            resultEl.classList.remove('correct');
            resultEl.classList.add('incorrect');
        }
        
        setTimeout(() => {
            currentQuiz++;
            if (currentQuiz < quizData.length) {
                loadQuiz();
            } else {
                questionEl.textContent = "Quiz Complete! 🎉";
                answersEl.innerHTML = '';
                submitBtn.style.display = 'none';
                resultEl.textContent = `Your final score is ${score} out of ${quizData.length}!`;
                
                setTimeout(() => {
                    quizSection.style.display = 'none';
                    apiSection.style.display = 'block';
                    fetchJoke();
                }, 3000); 
            }
        }, 2000); 
    }
});
async function fetchJoke() {
    jokeContainerEl.textContent = 'Loading a joke...';
    try {
        const response = await fetch('https://v2.jokeapi.dev/joke/Any?type=single');
        const data = await response.json();
        jokeContainerEl.textContent = data.joke || 'Failed to fetch a joke. Please try again.';
    } catch (error) {
        console.error('Error fetching joke:', error);
        jokeContainerEl.textContent = 'An error occurred. Check the console for details.';
    }
}

fetchJokeBtn.addEventListener('click', fetchJoke);