const Healing_Potion = {
    name: "Healing Potion",
    use(target){
        target.hp = Math.min(target.maxHp, target.hp + 25);
        console.log(`${target.nickname} восстановил 25 HP. Текущее HP: ${target.hp}/${target.maxHp}`);
    }
};
