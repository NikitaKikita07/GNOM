function InventoryAdd(item) {
    if (this.items.length >= this.maxSlots) {
      console.log("❌ Инвентарь полон!");
      return false;
    }
    this.items.push(item);
    console.log(`📦 Добавлено: ${item.name}`);
    this.render();
    return true;
  }
