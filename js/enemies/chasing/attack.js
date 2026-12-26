function attackPlayer(enemy) {
  const damage = Number.isFinite(enemy.damage) ? enemy.damage : 8;
  console.log(`${enemy.name || "Враг"} атакует и наносит ${damage} урона.`);
  player.takeDamage(damage);
}

function resolveEnemyAction() {
  if (player.hp <= 0) return;

  getMapEnemies().forEach(enemy => {
    if (player.hp <= 0 || !canMapEnemySeePlayer(enemy)) return;
    const distance = Math.abs(playerX - enemy.x) + Math.abs(playerY - enemy.y);
    if (distance === 1) attackPlayer(enemy);
  });
}
