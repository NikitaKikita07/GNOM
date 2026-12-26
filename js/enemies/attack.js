Enemy.prototype.attack = function(target) {
    if (this.hp <= 0) return;
    if (this.isStunned) {
      console.log(`💫 ${this.nickname} оглушен и не может атаковать!`);
      this.isStunned = false;
      return;
    }
    target.takeDamage(this.damage);
  };


// lksjdlaksjd

  // 67