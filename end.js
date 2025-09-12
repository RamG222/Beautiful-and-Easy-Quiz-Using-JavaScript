const username = document.getElementById("username");
const saveScoreBtn = document.getElementById("saveScoreBtn");
const finalScore = document.getElementById("finalScore");

const mostRecentScore = localStorage.getItem("mostRecentScore");

// Fix: Use the same key for reading and writing
const highScores = JSON.parse(localStorage.getItem('highScores')) || [];

finalScore.innerText = "Your Score is: " + mostRecentScore;

const MAX_HIGH_SCORES = 5;

username.addEventListener("keyup", () => {
    saveScoreBtn.disabled = !username.value;
});

saveHighScore = e => {
    e.preventDefault();
    const score = {
        score: mostRecentScore,
        name: username.value,
    };
    highScores.push(score);
    highScores.sort((a, b) => b.score - a.score);
    highScores.splice(MAX_HIGH_SCORES); // keep only top 5

    localStorage.setItem("highScores", JSON.stringify(highScores));
    window.location.assign("./index.html");
};
