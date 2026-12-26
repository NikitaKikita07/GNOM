class Enemy {
constructor(nickname, hp, damage, def, award){
        this.nickname = nickname;
        this.hp = hp;
        this.maxHp = hp;
        this.damage = damage;
        this.def = def;
        this.award = award;
        this.isStunned = false;
        this.lootable = false;
    }
}
