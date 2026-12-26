function ShopInfo(){
        console.log("\n=== АССОРТИМЕНТ МАГАЗИНА ===");
        if(this.items.length === 0){
            console.log("Магазин пуст!");
            return;
        }
        this.items.forEach((product, i) => {
            console.log(`[${i}] ${product.item.name} — ${product.price} монет`);
        });
    }
