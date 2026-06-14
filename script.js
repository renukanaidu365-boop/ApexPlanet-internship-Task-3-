const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Markup Language", "Hyper Text Making Language"],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        options: ["Colorful Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets"],
        correct: 2
    },
    {
        question: "What does JavaScript do?",
        options: ["Styles web pages", "Adds interactivity to web pages", "Creates HTML structure", "Manages databases"],
        correct: 1
    },
    {
        question: "Which tag is used to link CSS to HTML?",
        options: ["<css>", "<link>", "<style>", "<script>"],
        correct: 1
    },
    {
        question: "Which symbol is used for ID selector in CSS?",
        options: [".", "#", "@", "$"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionText = document.getElementById('questionText');
const optionsArea = document.getElementById('optionsArea');
const nextBtn = document.getElementById('nextBtn');
const scoreSpan = document.getElementById('score');
const totalSpan = document.getElementById('totalQuestions');
const resultArea = document.getElementById('resultArea');

totalSpan.textContent = questions.length;

function loadQuestion() {
    selectedOption = null;
    const q = questions[currentQuestion];
    questionText.textContent = `${currentQuestion + 1}. ${q.question}`;
    
    optionsArea.innerHTML = '';
    q.options.forEach((opt, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = opt;
        optionDiv.onclick = () => selectOption(optionDiv, index);
        optionsArea.appendChild(optionDiv);
    });
}

function selectOption(optionDiv, index) {
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    optionDiv.classList.add('selected');
    selectedOption = index;
}

function checkAnswer() {
    if (selectedOption === null) {
        alert('Please select an answer!');
        return false;
    }
    
    if (selectedOption === questions[currentQuestion].correct) {
        score++;
    }
    return true;
}

function showResult() {
    const percentage = (score / questions.length) * 100;
    let message = '';
    if (percentage === 100) {
        message = '🏆 Perfect! Excellent work!';
    } else if (percentage >= 80) {
        message = '🎉 Great job! You did very well!';
    } else if (percentage >= 60) {
        message = '👍 Good! Keep learning!';
    } else {
        message = '📚 Keep practicing! You will improve!';
    }
    resultArea.innerHTML = `Quiz Completed! Your Score: ${score}/${questions.length} (${percentage}%)<br>${message}`;
    nextBtn.style.display = 'none';
    document.querySelector('.question-area h3').style.display = 'none';
    optionsArea.style.display = 'none';
    scoreSpan.textContent = score;
}

function nextQuestion() {
    if (!checkAnswer()) {
        return;
    }
    
    scoreSpan.textContent = score;
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

nextBtn.addEventListener('click', nextQuestion);
loadQuestion();

const fetchJokeBtn = document.getElementById('fetchJokeBtn');
const jokeDisplay = document.getElementById('jokeDisplay');

async function fetchJoke() {
    jokeDisplay.innerHTML = '⏳ Loading a funny joke...';
    jokeDisplay.style.opacity = '0.5';
    
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const joke = await response.json();
        
        jokeDisplay.innerHTML = `
            <strong>😂 ${joke.setup}</strong><br><br>
            <em>${joke.punchline}</em>
        `;
        jokeDisplay.style.opacity = '1';
    } catch (error) {
        jokeDisplay.innerHTML = '❌ Oops! Could not fetch joke. Please try again!';
        jokeDisplay.style.opacity = '1';
    }
}

fetchJokeBtn.addEventListener('click', fetchJoke);