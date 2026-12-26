const Witcher_Jacket = {
    name: "Witcher Jacket",
    use(target){
        target.def += 50;
        console.log(`Защита увеличена на 50. Текущая защита: ${target.def}`);
    }
};
