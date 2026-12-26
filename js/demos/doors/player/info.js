function PlayerInfo(){
        console.log("\n=== Информация про игрока ===");
        console.log("Здоровье:", this.hp, "/", this.maxHp);
        console.log("Выносливость:", this.stamina, "/", this.maxstamina);
        console.log("Уровень:", this.lvl);
        console.log("Опыт:", this.xp, "/", this.maxXp);
        console.log("Деньги:", this.money);
        console.log("Урон:", this.damage);
        console.log("Защита:", this.def);
        console.log("Имя:", this.nickname);
        console.log("Инвентарь:");
        this.inventory.forEach((item, i) => console.log(`${i}: ${item.name}`));
    }
