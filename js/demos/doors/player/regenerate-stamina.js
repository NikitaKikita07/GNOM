setInterval(() => {
    if(player.stamina < player.maxstamina){
        player.stamina++;
        updateEnergy();
    }
}, 1000);
