function moveMapEnemies() {
  const enemies = getMapEnemies();

  enemies.forEach(enemy => {
    if (!canMapEnemySeePlayer(enemy)) return;

    const distanceToPlayer = Math.abs(playerX - enemy.x) + Math.abs(playerY - enemy.y);
    if (distanceToPlayer <= 1) return;

    const steps = [
      { x: enemy.x + Math.sign(playerX - enemy.x), y: enemy.y },
      { x: enemy.x, y: enemy.y + Math.sign(playerY - enemy.y) }
    ].filter((step, index, all) =>
      all.findIndex(other => other.x === step.x && other.y === step.y) === index
    );

    const nextStep = steps
      .filter(step => step.x !== enemy.x || step.y !== enemy.y)
      .filter(step => canMoveTo(step.x, step.y))
      .filter(step => step.x !== playerX || step.y !== playerY)
      .filter(step => !enemies.some(other => other !== enemy && other.x === step.x && other.y === step.y))
      .sort((a, b) => {
        const distanceA = Math.abs(playerX - a.x) + Math.abs(playerY - a.y);
        const distanceB = Math.abs(playerX - b.x) + Math.abs(playerY - b.y);
        return distanceA - distanceB;
      })[0];

    if (!nextStep) return;
    enemy.x = nextStep.x;
    enemy.y = nextStep.y;

  });

  renderMapEnemies();
}
