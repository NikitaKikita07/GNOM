function InventoryMoveInventoryItemToQuick(inventoryIndex, quickIndex) {
    const item = this.items[inventoryIndex];
    if (!item) return;

    this.items.splice(inventoryIndex, 1);
    const replaced = this.quickSlots[quickIndex];
    this.quickSlots[quickIndex] = item;
    if (replaced) this.items.splice(Math.min(inventoryIndex, this.items.length), 0, replaced);
    this.render();
    resolveEnemyAction();
  }
