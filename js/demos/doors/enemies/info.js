Enemy.prototype.info = function(){
        console.log(`\n=== Информация про врага: ${this.nickname} ===`);
        console.log(`Здоровье: ${this.hp}/${this.maxHp}`);
        console.log(`Урон: ${this.damage}`);
        console.log(`Защита: ${this.def}`);
    };
