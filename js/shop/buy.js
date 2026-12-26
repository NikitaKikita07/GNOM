function ShopBuy(index) {
    const product = this.items[index];
    if (!product) {
      console.log("Такого товара нет!");
      return;
    }
    if (player.money < product.price) {
      console.log("Не хватает денег!");
      return;
    }
    player.money -= product.price;
    product.item.use(player);
    this.items.splice(index, 1);
    console.log(`Куплено и применено: ${product.item.name}`);
    updateHUD();
    resolveEnemyAction();
  }
