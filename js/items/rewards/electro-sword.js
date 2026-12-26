function createElectroSwordLoot() {
  return {
      id: "electro-sword",
      name: "Электромеч",
      desc: "Электрическое оружие. Боевые свойства добавим позже.",
      consumable: false,
      use() {
        player.equippedWeapon = this;
        console.log("Электромеч экипирован. Боевые свойства добавим позже.");
      }
    };
}
