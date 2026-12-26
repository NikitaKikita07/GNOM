// Предметы для отдельной страницы инвентаря.
const Inventory_Apple = {
  name: "Яблоко",
  desc: "+15 HP",
  consumable: true,
  use() {
    if (typeof player === "undefined") return;
    const restored = Math.min(15, player.maxHp - player.hp);
    player.hp = Math.min(player.maxHp, player.hp + 15);
    console.log(`Съедено яблоко: +${restored} HP.`);
    if (typeof updateHUD === "function") updateHUD();
  }
};

if (typeof inventory !== "undefined") inventory.add(Inventory_Apple);
