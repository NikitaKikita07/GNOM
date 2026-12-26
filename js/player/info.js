function PlayerInfo() {
    console.log("\n=== Информация про игрока ===");
    console.log("Имя: ", this.nickname);
    console.log("Здоровье: ", `${this.hp}/${this.maxHp}`);
    console.log("Выносливость: ", `${this.stamina}/${this.maxstamina}`);
    console.log("Деньги: ", this.money);
    console.log("Урон: ", this.damage);
    console.log("Защита: ", this.def);
  }
