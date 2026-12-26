function storePlayerItem(source, index) {
  const contents = getChestContents(activeChestData);
  if (contents.length >= 27) {
    document.getElementById("chestMessage").textContent = chestText("Сундук полон.", "Chest is full.");
    return;
  }

  let item;
  if (source === "quick") {
    item = inventory.quickSlots[index];
    if (!item) return;
    inventory.quickSlots[index] = null;
  } else {
    item = inventory.items[index];
    if (!item) return;
    inventory.items.splice(index, 1);
  }

  if (player.equippedWeapon === item) player.equippedWeapon = null;

  contents.push({ id: "stored", item });
  inventory.render();
  renderChestContents();
  const itemName = typeof localizeItemName === "function" ? localizeItemName(item) : item.name;
  document.getElementById("chestMessage").textContent = `${itemName} ${chestText("положен в сундук.", "stored in chest.")}`;
  window.gameSounds?.play("store");
  resolveEnemyAction();
}
