function PlayerCastSign(signName, target){
        if(this.stamina < 3){
            console.log("Не хватает стамины для знака!");
            return;
        }
        if(!["igni", "quen", "axii", "aard"].includes(signName)){
            console.log('Нет такого знака! Доступны: "igni", "quen", "axii", "aard"');
            return;
        }
        this.stamina -= 3;
        if(signName === "igni"){
            console.log(`🔥 Игни! ${target.nickname} получает 25 урона.`);
            target.takeDamage(25);
        }else if(signName === "quen"){
            this.hasQuen = true;
            console.log("🛡️ Квен заблокирует следующую атаку.");
        }else if(signName === "axii"){
            target.isStunned = true;
            console.log(`💫 ${target.nickname} оглушен.`);
        }else if(signName === "aard"){
            console.log(`💨 Аард! ${target.nickname} получает 15 урона.`);
            target.takeDamage(15);
        }
        updateEnergy();
    }
