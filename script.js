const box = document.getElementById("box");
const scoreDisplay = document.getElementById("score");
const game = document.getElementById("game");

let score = 0;
let speed = 1000; // box movement speed (in ms)

// Move box randomly within the game area
function moveBox() {
  const maxX = game.clientWidth - box.clientWidth;
  const maxY = game.clientHeight - box.clientHeight;

  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  box.style.left = x + "px";
  box.style.top = y + "px";
}

// Increase score and speed up the game
box.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;

  if (speed > 300) speed -= 50; // Increase speed after each catch

  clearInterval(gameLoop);
  gameLoop = setInterval(moveBox, speed);
});

// Start game loop
let gameLoop = setInterval(moveBox, speed);
