function pickUpApple() {
   const tile = game.querySelector(`.tile[data-x="${playerX}"][data-y="${playerY}"]`);
   const apple = tile?.querySelector(".apple");
   if (apple) {
     if (inventory.add(Apple_Item)) {
       window.gameSounds?.play("pickup");
       apple.remove();
       tile.dataset.type = "grass";
       console.log("Поднято яблоко. Нажми E (У), чтобы открыть инвентарь.");
       resolveEnemyAction();
     }
   } else {
     console.log("Здесь нет яблока.");
   }
}
