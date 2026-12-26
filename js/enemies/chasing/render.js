function renderMapEnemies() {
  game.querySelectorAll(".map-enemy").forEach(element => element.remove());

  getMapEnemies().forEach(enemy => {
    const element = document.createElement("div");
    element.className = "map-enemy";
    element.dataset.enemyId = enemy.id;
    element.setAttribute("role", "img");
    const hp = Number.isFinite(enemy.hp) ? enemy.hp : enemy.maxHp || 40;
    const maxHp = Number.isFinite(enemy.maxHp) ? enemy.maxHp : 40;
    element.setAttribute("aria-label", `${enemy.name || "Враг"}: ${hp}/${maxHp} HP`);
    element.style.setProperty("--enemy-health", `${Math.max(0, hp / maxHp * 100)}%`);
    if (typeof hasWallBetween === "function") {
      element.style.visibility = hasWallBetween(playerX, playerY, enemy.x, enemy.y) ? "hidden" : "visible";
    }
    element.style.left = `${enemy.x * TILE_SIZE + 9}px`;
    element.style.top = `${enemy.y * TILE_SIZE + 9}px`;
    game.appendChild(element);
  });
}
