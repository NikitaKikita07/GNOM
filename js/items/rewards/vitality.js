function createVitalityLoot() {
  return {
    id: "vitality",
    name: "Живучесть",
    desc: "+25 к текущему и максимальному HP (одноразово)",
    consumable: true,
    use() {
      player.maxHp += 25;
      player.hp += 25;
      console.log(`Живучесть: +25 к текущему и максимальному HP (${player.hp}/${player.maxHp}).`);
      updateHUD();
    }
  };
}
