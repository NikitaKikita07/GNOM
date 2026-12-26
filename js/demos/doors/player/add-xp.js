function PlayerAddXp(amount){
        this.xp += amount;
        console.log(`Получено ${amount} XP! (${this.xp}/${this.maxXp})`);
        while(this.xp >= this.maxXp){
            this.xp -= this.maxXp;
            this.levelUp();
        }
    }
