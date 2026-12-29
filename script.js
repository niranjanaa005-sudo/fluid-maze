const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gameState = {
  width: canvas.width,
  height: canvas.height,
  lastTime: 0,
  running: true,
};

function update(deltaTime) {
  // Game logic updates will be added in upcoming phases.
}

function render() {
  ctx.fillStyle = "#060913";
  ctx.fillRect(0, 0, gameState.width, gameState.height);

  // Subtle background grid for spatial reference
  ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
  ctx.lineWidth = 1;
  const gridSize = 40;

  for (let x = 0; x <= gameState.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, gameState.height);
    ctx.stroke();
  }

  for (let y = 0; y <= gameState.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(gameState.width, y);
    ctx.stroke();
  }

  // Center title placeholder
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 24px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Fluid Maze — Canvas Ready", gameState.width / 2, gameState.height / 2);
}

function gameLoop(timestamp) {
  const deltaTime = (timestamp - gameState.lastTime) / 1000;
  gameState.lastTime = timestamp;

  if (gameState.running) {
    update(deltaTime);
    render();
  }

  requestAnimationFrame(gameLoop);
}

function init() {
  requestAnimationFrame((timestamp) => {
    gameState.lastTime = timestamp;
    requestAnimationFrame(gameLoop);
  });
}

init();
