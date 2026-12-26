function ShopBuy(index){
        const product = this.items[index];
        if(!product){
            console.log("Такого товара нет!");
        }else if(player.money >= product.price){
            player.money -= product.price;
            player.inventory.push(product.item);
            console.log(`Куплено: ${product.item.name}`);
            this.items.splice(index, 1);
        }else{
            console.log("Не хватает денег!");
        }
    }
