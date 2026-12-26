function PlayerAttack(target){
        if(target.hp <= 0){
            console.log(`${target.nickname} уже убит.`);
            return;
        }
        const wasAlive = target.hp > 0;
        target.takeDamage(this.damage);
        if(target.hp > 0){
            target.attack(this);
            console.log("Тебя атаковали в ответ!");
        }
        if(wasAlive && target.hp <= 0){
            this.addCoins(target.award);
            this.addXp(30);
            console.log(`Вы убили ${target.nickname} и получили ${target.award} монет!`);
        }
    }
