function shootBullet() {
  const bullet = document.createElement('div');
  bullet.classList.add('bullet');
  bullet.style.left = (player.offsetLeft + player.offsetWidth / 2 - 2.5) + 'px';
  bullet.style.bottom = '90px';
  gameArea.appendChild(bullet);

  bullets.push({
    element: bullet,
    x: parseInt(bullet.style.left),
    y: 100
  });

  // Aumentamos o tempo de vida da bala para 2 segundos
  setTimeout(() => {
    if (bullet.parentElement) bullet.remove();
    bullets = bullets.filter(b => b.element !== bullet);
  }, 2000); // de 1000 para 2000ms
}

// Criar inimigos
function createEnemies() {
  const count = 5 + level * 2; // Aumenta com a fase
  for (let i = 0; i < count; i++) {
    const enemy = document.createElement('div');
    enemy.classList.add('enemy');
    enemy.style.left = Math.random() * (gameArea.offsetWidth - 50) + 'px';
    enemy.style.top = '20px';
    gameArea.appendChild(enemy);

    enemies.push({
      element: enemy,
      x: parseFloat(enemy.style.left),
      y: 20,
      width: 50,
      height: 40
    });
  }
}

// Mover balas
function moveBullets() {
  bullets.forEach((b, index) => {
    b.y += 25; // Aumentamos de 10 para 15 (mais rápido)
    b.element.style.bottom = b.y + 'px';

    if (b.y > gameArea.offsetHeight) {
      b.element.remove();
      bullets.splice(index, 1);
    }
  });
}

// Mover inimigos
function moveEnemies() {
  enemies.forEach((e, index) => {
    e.y += enemySpeed;
    e.element.style.top = e.y + 'px';

    // Colisão com jogador
    if (
      e.y + e.height >= player.offsetTop &&
      e.x < player.offsetLeft + player.offsetWidth &&
      e.x + e.width > player.offsetLeft
    ) {
      endGame(false);
    }
  });
}

// Verificar colisões
function checkCollisions() {
  bullets.forEach((b, bIndex) => {
    enemies.forEach((e, eIndex) => {
      if (
        b.x >= e.x && b.x <= e.x + e.width &&
        gameArea.offsetHeight - b.y <= e.y + e.height &&
        gameArea.offsetHeight - b.y >= e.y
      ) {
        // Colisão detectada
        e.element.remove();
        b.element.remove();
        enemies.splice(eIndex, 1);
        bullets.splice(bIndex, 1);
        score += 10;
        scoreDisplay.textContent = `Pontos: ${score}`;
      }
    });
  });
}

// Verificar vitória
function checkWinCondition() {
  if (enemies.length === 0) {
    if (level < 3) {
      level++;
      enemySpeed += 0.5;
      levelDisplay.textContent = `Fase: ${level}`;
      createEnemies();
    } else {
      endGame(true);
    }
  }
}

// Fim do jogo
function endGame(victory) {
  clearInterval(gameLoop);
  if (victory) {
    gameWon.style.display = 'block';
  } else {
    gameOver.style.display = 'block';
  }
}