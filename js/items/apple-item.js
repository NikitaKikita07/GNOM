const Apple_Item = {
  id: "apple",
  name: "Яблоко",
  desc: "+15 HP",
  consumable: true,
  use() {
    const restored = Math.min(15, player.maxHp - player.hp);
    player.hp = Math.min(player.maxHp, player.hp + 15);
    console.log(`Съедено яблоко: +${restored} HP (${player.hp}/${player.maxHp}).`);
    updateHUD();
  }
};
