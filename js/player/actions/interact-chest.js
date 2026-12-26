function interactWithChest() {
    const chestTargets = [
      { x: playerX, y: playerY },
      { x: playerX + playerFacingX, y: playerY + playerFacingY }
    ];
    const chestTarget = chestTargets.find(({ x, y }) =>
      game.querySelector(`.tile[data-x="${x}"][data-y="${y}"] .chest, .tile[data-x="${x}"][data-y="${y}"] .unique-chest`)
    );

    if (chestTarget) checkChest(chestTarget.x, chestTarget.y);
    else console.log("Подойди к сундуку и нажми R (К).");
}
