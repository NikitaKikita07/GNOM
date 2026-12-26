function PlayerUseItem(index){
        const item = this.inventory[index];
        if(!item){
            console.log("Такого предмета нет в инвентаре!");
        }else{
            item.use(this);
            this.inventory.splice(index, 1);
        }
    }
