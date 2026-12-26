Enemy.prototype.takeDamage = function(damage){
        this.hp -= damage - damage / 100 * this.def;
        if(this.hp <= 0){
            this.hp = 0;
            this.lootable = true;
        }
    };
