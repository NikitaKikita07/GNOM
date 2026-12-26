function createStaminaLoot() {
  return {
      id: "stamina",
      name: "Запас энергии",
      desc: "+25 к текущей и максимальной энергии (одноразово)",
      consumable: true,
      use() {
        player.maxstamina += 25;
        player.stamina += 25;
        console.log(`Запас энергии: +25 (${player.stamina}/${player.maxstamina}).`);
        updateHUD();
      }
    };
}
