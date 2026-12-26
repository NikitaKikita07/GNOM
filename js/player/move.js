function PlayerMove() {
    if (this.stamina > 0) {
      this.stamina--;
      updateHUD();
      return true;
    } else {
      console.log("Не хватает стамины для движения!");
      return false;
    }
  }
