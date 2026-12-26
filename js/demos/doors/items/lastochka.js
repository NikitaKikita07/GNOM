const Lastochka = {
    name: "Lastochka",
    use(target){
        target.hp = target.maxHp;
        console.log(`${target.nickname} полностью восстановил здоровье!`);
    }
};
