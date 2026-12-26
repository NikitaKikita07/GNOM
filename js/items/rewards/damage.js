function createDamageLoot() {
  return {
      id: "damage",
      name: "Сила удара",
      desc: "+5 к силе удара (одноразово)",
      consumable: true,
      use() {
        player.damage += 5;
        console.log(`Сила удара увеличена на 5. Теперь урон: ${player.damage}.`);
        updateHUD();
      }
    };
}
