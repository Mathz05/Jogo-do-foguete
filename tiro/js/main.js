// main.js - Lógica principal do jogo
const player = document.getElementById('player');
const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score-display');
const levelDisplay = document.getElementById('level-display');
const gameOver = document.getElementById('game-over');
const gameWon = document.getElementById('game-won');
const restartButton = document.getElementById('restart-button');
const restartButtonWin = document.getElementById('restart-button-win');

let score = 0;
let level = 1;
let enemySpeed = 1;
let enemies = [];
let bullets = [];
let keys = {};
let gameLoop;

// Iniciar jogo
function startGame() {
  resetGame();
  createEnemies();
  gameLoop = setInterval(update, 50);
}

// Resetar jogo
function resetGame() {
  score = 0;
  level = 1;
  enemySpeed = 1;
  enemies = [];
  bullets = [];

  // Limpar elementos do DOM
  document.querySelectorAll('.enemy, .bullet').forEach(el => el.remove());
  gameOver.style.display = 'none';
  gameWon.style.display = 'none';

  scoreDisplay.textContent = `Pontos: ${score}`;
  levelDisplay.textContent = `Fase: ${level}`;
  player.style.left = '380px';
}

// Atualizar jogo
function update() {
  movePlayer();
  moveBullets();
  moveEnemies();
  checkCollisions();
  checkWinCondition();
}

// Mover jogador
function movePlayer() {
  const playerRect = player.getBoundingClientRect();
  const gameRect = gameArea.getBoundingClientRect();

  if (keys['ArrowLeft'] && playerRect.left > gameRect.left) {
    player.style.left = (parseInt(player.style.left) || 0) - 10 + 'px';
  }
  if (keys['ArrowRight'] && playerRect.right < gameRect.right) {
    player.style.left = (parseInt(player.style.left) || 0) + 10 + 'px';
  }
  if ((keys[' '] || keys['Enter']) && !keys.shooting) {
    shootBullet();
    keys.shooting = true;
    setTimeout(() => { keys.shooting = false; }, 300); // Delay de tiro
  }
}

// Eventos de teclado
window.addEventListener('keydown', (e) => { keys[e.key] = true; });
window.addEventListener('keyup', (e) => { keys[e.key] = false; });

// Iniciar ao carregar
window.onload = startGame;

// Botões de reinício
restartButton.addEventListener('click', startGame);
restartButtonWin.addEventListener('click', startGame);