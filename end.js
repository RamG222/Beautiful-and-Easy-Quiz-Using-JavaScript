const username = document.getElementById("username");
const saveScoreBtn = document.getElementById("saveScoreBtn");
const finalScore = document.getElementById("finalScore");

const mostRecentScore = localStorage.getItem("mostRecentScore");
const highScores = JSON.parse(localStorage.getItem("highScores")) || [];

finalScore.innerText = "Your Score is: " + mostRecentScore;

const MAX_HIGH_SCORES = 5;

username.addEventListener("keyup", () => {
  saveScoreBtn.disabled = !username.value;
});

saveHighScore = (e) => {
  e.preventDefault();
  const score = {
    score: mostRecentScore,
    name: username.value,
  };
  highScores.push(score);
  highScores.sort((a, b) => b.score - a.score);
  highScores.splice(MAX_HIGH_SCORES);

  localStorage.setItem("highScores", JSON.stringify(highScores));
  window.location.assign("./index.html");
};

const shareScoreBtn = document.getElementById("shareScoreBtn");
const scoreCardText = document.getElementById("scoreCardText");


function dataURLtoFile(dataurl, filename) {
  let arr = dataurl.split(","),
    mime = arr[0].match(/:(.*?);/)[1],
    bstr = atob(arr[arr.length - 1]),
    n = bstr.length,
    u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
}

shareScoreBtn.addEventListener("click", async () => {
  scoreCardText.innerText = mostRecentScore;

  try {
    const canvas = await html2canvas(document.getElementById("scoreCard"), {
      backgroundColor: null,
      scale: 2, 
      useCORS: true,
    });

    const imageDataUrl = canvas.toDataURL("image/png");
    const imageFile = dataURLtoFile(imageDataUrl, "quick-quiz-score.png");

    
    if (navigator.share && navigator.canShare({ files: [imageFile] })) {
      await navigator.share({
        title: "My Quick Quiz Score!",
        text: `I scored ${mostRecentScore} in Quick Quiz! Can you beat me?`,
        files: [imageFile],
      });
      console.log("Successfully shared score image.");
    } else {
      
      const link = document.createElement("a");
      link.href = imageDataUrl;
      link.download = "quick-quiz-score.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      alert(
        "Sharing not supported on your browser, but your score image has been downloaded!"
      );
    }
  } catch (error) {
    console.error("Error generating image:", error);
    alert("Sorry, there was an error creating your score image.");
  }
});
