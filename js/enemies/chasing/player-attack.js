function attackNearestMapEnemy() {
  if (player.hp <= 0) return;

  const enemy = getMapEnemies().find(candidate =>
    Math.abs(playerX - candidate.x) + Math.abs(playerY - candidate.y) === 1
  );

  if (!enemy) {
    console.log("Подойди вплотную к врагу, чтобы ударить. Клавиша J.");
    return;
  }

  console.log(`Гном наносит ${player.damage} урона: ${enemy.name || "враг"}.`);
  takeMapEnemyDamage(enemy, player.damage);
  window.gameSounds?.play("sword");

  resolveEnemyAction();
}
