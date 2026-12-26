function takeChestItem(index) {
  const contents = getChestContents(activeChestData);
  const item = contents[index];
  if (!item) return;

  if (item.id === "coins") {
    player.money += item.amount;
    updateHUD();
    window.gameSounds?.play("coin");
  } else if (item.id === "stored") {
    if (!inventory.add(item.item)) {
      document.getElementById("chestMessage").textContent = chestText("Инвентарь полон. Освободи место и попробуй снова.", "Inventory full. Make room and try again.");
      return;
    }
    window.gameSounds?.play(item.item.id === "electro-sword" ? "sword" : "pickup");
  } else {
    const inventoryItem = item.id === "apple" ? { ...Apple_Item } : createChestReward(item.id);
    if (!inventoryItem) return;
    if (!inventory.add(inventoryItem)) {
      document.getElementById("chestMessage").textContent = chestText("Инвентарь полон. Освободи место и попробуй снова.", "Inventory full. Make room and try again.");
      return;
    }
    const isAbility = ["vitality", "stamina", "damage"].includes(item.id);
    window.gameSounds?.play(item.id === "electro-sword" ? "sword" : isAbility ? "ability" : "pickup");
  }

  contents.splice(index, 1);
  document.getElementById("chestMessage").textContent = contents.length === 0
    ? chestText("Сундук пуст. Нажми предмет в инвентаре, чтобы положить его.", "Chest is empty. Click an inventory item to store it.")
    : chestText("Предмет перемещён в инвентарь.", "Item moved to inventory.");
  renderChestContents();
  resolveEnemyAction();
}
