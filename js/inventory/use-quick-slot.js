function InventoryUseQuickSlot() {
    const index = this.selectedQuickSlot;
    const item = this.quickSlots[index];
    if (!item) return console.log("Выбранный быстрый слот пуст.");
    if (typeof item.use !== "function") return console.log(`${item.name} пока нельзя использовать.`);

    window.gameSounds?.play(getItemUseSound(item));
    item.use();
    if (item.consumable !== false) this.quickSlots[index] = null;
    this.render();
    resolveEnemyAction();
  }
