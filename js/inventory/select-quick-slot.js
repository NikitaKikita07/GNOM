function InventorySelectQuickSlot(index) {
    if (index < 0 || index >= this.quickSlots.length) return;
    if (index === this.selectedQuickSlot) return;
    this.selectedQuickSlot = index;
    this.renderQuickbar();
    resolveEnemyAction();
  }
