function InventoryUse(index) {
    const item = this.items[index];
    if (!item) return console.log("Нет такого предмета!");
    if (typeof item.use !== "function") return console.log(`❌ ${item.name} нельзя использовать`);
    window.gameSounds?.play(getItemUseSound(item));
    item.use();
    if (item.consumable !== false) this.remove(index);
    this.render();
    resolveEnemyAction();
  }
