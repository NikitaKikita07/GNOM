function PlayerLevelUp(){
        this.lvl += 1;
        this.damage += 5;
        this.maxXp += 20;
        this.hp = this.maxHp;
        console.log(`🎉 Уровень повышен! Текущий LVL: ${this.lvl}`);
    }
