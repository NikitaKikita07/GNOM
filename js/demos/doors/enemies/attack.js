Enemy.prototype.attack = function(target){
        if(this.isStunned){
            console.log(`💫 ${this.nickname} оглушен и не может атаковать!`);
            this.isStunned = false;
            return;
        }
        target.takeDamage(this.damage);
    };
