function castAard(target) {
      const signDamage = 15;
      console.log(`💨 ${this.nickname} сбил врага волной Аард! ${target.nickname} получает ${signDamage} урона.`);
      target.takeDamage(signDamage);
}
