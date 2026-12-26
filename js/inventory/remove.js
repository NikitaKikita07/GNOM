function InventoryRemove(index) {
    if (!this.items[index]) return false;
    const removed = this.items.splice(index, 1)[0];
    console.log(`🗑️ Удалено: ${removed.name}`);
    this.render();
    return removed;
  }
