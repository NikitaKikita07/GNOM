function play(name) {
    switch (name) {
      case "chest-open":
        playChestLid();
        break;
      case "chest-close":
        playChestClose();
        break;
      case "grass-step":
        playGrassStep();
        break;
      case "sand-step":
        playSandStep();
        break;
      case "coin":
        playCoin();
        break;
      case "pickup":
        playPickup();
        break;
      case "ability":
        playAbility();
        break;
      case "sword":
        playSword();
        break;
      case "store":
        playStore();
        break;
      case "use":
        playUse();
        break;
    }
  }
