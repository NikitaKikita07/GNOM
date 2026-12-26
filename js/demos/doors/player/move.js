function PlayerMove(){
        if(this.stamina <= 0){
            console.log("Не хватает стамины для движения!");
            return false;
        }
        this.stamina -= 1;
        updateEnergy();
        return true;
    }
