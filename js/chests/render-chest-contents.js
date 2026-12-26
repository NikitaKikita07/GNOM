function renderChestContents() {
  const lootGrid = document.getElementById("chestLootGrid");
  const playerGrid = document.getElementById("chestPlayerGrid");
  if (!lootGrid || !playerGrid || !activeChestData) return;

  lootGrid.innerHTML = "";
  playerGrid.innerHTML = "";
  const contents = getChestContents(activeChestData);

  for (let i = 0; i < 27; i++) {
    const item = contents[i];
    const slot = document.createElement(item ? "button" : "div");
    slot.className = item ? "chest-slot chest-slot-filled" : "chest-slot chest-slot-empty";
    if (item) {
      const details = getChestItemDetails(item);
      slot.type = "button";
      slot.title = details.description;
      slot.setAttribute("aria-label", `Забрать: ${details.name}`);
      slot.innerHTML = `<span class="chest-slot-icon"></span><span class="chest-slot-label"></span>`;
      slot.querySelector(".chest-slot-icon").textContent = details.icon;
      slot.querySelector(".chest-slot-label").textContent = details.name;
      slot.addEventListener("click", () => takeChestItem(i));
    }
    lootGrid.appendChild(slot);
  }

  for (let i = 0; i < 15; i++) {
    const isQuickSlot = i >= inventory.maxSlots;
    const itemIndex = isQuickSlot ? i - inventory.maxSlots : i;
    const playerItem = isQuickSlot ? inventory.quickSlots[itemIndex] : inventory.items[itemIndex];
    const playerSlot = document.createElement(playerItem ? "button" : "div");
    playerSlot.className = playerItem ? "chest-slot chest-slot-filled" : "chest-slot chest-slot-empty";
    if (playerItem) {
      playerSlot.type = "button";
      const playerItemName = typeof localizeItemName === "function" ? localizeItemName(playerItem) : playerItem.name;
      playerSlot.title = `${chestText("Положить в сундук", "Store in chest")}: ${playerItemName}` + (playerItem.desc ? `\n${playerItem.desc}` : "");
      playerSlot.innerHTML = `<span class="chest-slot-icon"></span><span class="chest-slot-label"></span>`;
      playerSlot.querySelector(".chest-slot-icon").textContent = playerItemName.charAt(0).toUpperCase();
      playerSlot.querySelector(".chest-slot-label").textContent = playerItemName;
      playerSlot.addEventListener("click", () => storePlayerItem(isQuickSlot ? "quick" : "inventory", itemIndex));
    }
    playerGrid.appendChild(playerSlot);
  }
}
