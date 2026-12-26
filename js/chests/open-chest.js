function openChest(tile, chest) {
  if (chestModal.classList.contains("open")) return;

  const chestData = currentMapData?.entities?.chests?.find(item =>
    item.x === Number(tile.dataset.x) && item.y === Number(tile.dataset.y)
  );
  if (!chestData || chestData.collected) return;

  activeChestData = chestData;
  activeChestElement = chest;
  activeChestTile = tile;
  getChestContents(chestData);
  window.gameSounds?.play("chest-open");

  if (inventory.isOpen) inventory.close(false);
  chest.dataset.opened = "true";
  if (chestData.type === "unique") {
    clearTimeout(chestAnimationTimer);
    clearTimeout(chestCloseFrameTimer1);
    clearTimeout(chestCloseFrameTimer2);
    chest.classList.remove("chest-frame-2");
    chest.classList.add("chest-frame-1");
    chestAnimationTimer = setTimeout(() => chest.classList.add("chest-frame-2"), 180);
  }

  chestModal.classList.add("open");
  chestModal.setAttribute("aria-hidden", "false");
  document.getElementById("chestMessage").textContent = chestText("Нажми предмет в сундуке, чтобы забрать, или в инвентаре, чтобы положить.", "Click an item in the chest to take it, or in your inventory to store it.");
  document.body.classList.add("chest-ui-open");
  renderChestContents();
  resolveEnemyAction();
}
