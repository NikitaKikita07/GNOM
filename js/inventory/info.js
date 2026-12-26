function InventoryInfo() {
    console.log("\n=== 🎒 ИНВЕНТАРЬ ===");
    if (!this.items.length) return console.log("Пусто.");
    this.items.forEach((item, index) => console.log(`[${index}] ${item.name}${item.desc ? ` — ${item.desc}` : ""}`));
  }
