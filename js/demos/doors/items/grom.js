const Grom = {
    name: "Grom",
    use(target){
        target.damage += 15;
        console.log(`Урон увеличен на 15. Текущий урон: ${target.damage}`);
    }
};
