const Life_Fruit = {
    name: "Life Fruit",
    use(target){
        target.maxHp += 50;
        console.log(`Максимальное HP ${target.nickname} увеличено на 50!`);
    }
};
