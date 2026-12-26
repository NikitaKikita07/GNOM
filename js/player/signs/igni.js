function castIgni(target) {
      const signDamage = 25;
      console.log(`🔥 ${this.nickname} использовал Игни! ${target.nickname} получает ${signDamage} урона огнем.`);
      target.takeDamage(signDamage);
}
