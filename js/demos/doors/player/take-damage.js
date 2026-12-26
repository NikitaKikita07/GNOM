function PlayerTakeDamage(damage){
        if(this.hasQuen){
            console.log("🛡️ Квен поглотил весь урон!");
            this.hasQuen = false;
            return;
        }
        this.hp -= damage - damage / 100 * this.def;
        if(this.hp <= 0){
            this.hp = 0;
            console.log('wasted. Нажмите "ctrl + R", чтобы начать заново.');
        }
    }
