let randomNumber = Math.floor(Math.random() * 1000) + 1;
  let score = 20;

  let highScore = localStorage.getItem("highScore") || 0;
  document.getElementById("highScore").textContent = highScore;

  function checkGuess() {
    const userGuess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");

    if (!userGuess) {
      message.textContent = "⚠️ Enter a number!";
      return;
    }

    if (userGuess === randomNumber) {
      message.textContent = "🎉 Correct! You won!";
      message.style.color = "#00ffcc";

      if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
        document.getElementById("highScore").textContent = highScore;
        message.textContent += " 🏆 New High Score!";
      }

    } else {
      if (score > 1) {
        message.textContent = userGuess > randomNumber ? "📉 Too high!" : "📈 Too low!";
        score--;
        document.getElementById("score").textContent = score;
      } else {
        message.textContent = "💀 You lost! Number was " + randomNumber;
        document.getElementById("score").textContent = 0;
      }
    }
  }

  function resetGame() {
    randomNumber = Math.floor(Math.random() * 1000) + 1;
    score = 20;
    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent = "";
    document.getElementById("guessInput").value = "";
  }