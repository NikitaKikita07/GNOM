function takeMapEnemyDamage(enemy, damage) {
  const currentHp = Number.isFinite(enemy.hp) ? enemy.hp : enemy.maxHp || 40;
  enemy.hp = Math.max(0, currentHp - Math.max(0, damage));

  if (enemy.hp === 0) {
    const enemies = getMapEnemies();
    const enemyIndex = enemies.indexOf(enemy);
    if (enemyIndex !== -1) enemies.splice(enemyIndex, 1);
    console.log(`${enemy.name || "Враг"} повержен.`);
  } else {
    console.log(`${enemy.name || "Враг"}: ${enemy.hp}/${enemy.maxHp || 40} HP`);
  }

  renderMapEnemies();
}
