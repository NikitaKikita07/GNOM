function InventoryMoveQuickItemToInventory(quickIndex, inventoryIndex) {
    const item = this.quickSlots[quickIndex];
    if (!item) return;

    if (inventoryIndex < this.items.length) {
      this.quickSlots[quickIndex] = this.items[inventoryIndex];
      this.items[inventoryIndex] = item;
    } else if (this.items.length < this.maxSlots) {
      this.quickSlots[quickIndex] = null;
      this.items.push(item);
    } else {
      console.log("❌ Инвентарь полон!");
      return;
    }
    this.render();
    resolveEnemyAction();
  }
