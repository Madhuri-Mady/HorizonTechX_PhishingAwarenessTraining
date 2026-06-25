const questions = [
    {
        question: "Which is a common sign of a phishing email?",
        options: [
            "Verified domain",
            "Urgent password request",
            "Official contact page",
            "Secure website"
        ],
        answer: 1
    },
    {
        question: "What should you do before clicking a link?",
        options: [
            "Click immediately",
            "Verify the URL",
            "Disable antivirus",
            "Ignore the sender"
        ],
        answer: 1
    },
    {
        question: "What is spear phishing?",
        options: [
            "Random mass emails",
            "Phone scams",
            "Targeted phishing attacks",
            "Antivirus software"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = questions[currentQuestion];
    document.getElementById("question").innerText = q.question;
    document.getElementById("question-number").innerText =
`Question ${currentQuestion + 1} of ${questions.length}`;


    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {
        const btn = document.createElement("button");

        btn.innerText = option;

        btn.onclick = () => checkAnswer(index);

        optionsDiv.appendChild(btn);

        const progress =
((currentQuestion) / questions.length) * 100;

document.getElementById("progress-bar").style.width =
`${progress}%`;
    });
}

function checkAnswer(selected) {

    if (selected === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("progress-bar").style.width = "100%";
        document.getElementById("quiz").innerHTML = `
            <h2>Quiz Completed!</h2>
            <p>Your Score: ${score}/${questions.length}</p>
        `;
    }
}

window.onload = loadQuestion;